import { createContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  categories,
  products as sampleProducts,
  sampleOrders,
} from '../data/mockData';
import { orderService, productService, authService } from '../services/api';
import { normalizeOrder, normalizeOrders } from '../utils/orders';

export const AppContext = createContext(null);

const CART_STORAGE_KEY = 'greenfly_cart_v1';
const USER_STORAGE_KEY = 'greenfly_user';
const TOKEN_STORAGE_KEY = 'greenfly_token';
const PRODUCTS_STORAGE_KEY = 'greenfly_products_v1';
const ORDERS_STORAGE_KEY = 'greenfly_orders_v1';
const USERS_STORAGE_KEY = 'greenfly_users';

const defaultFilters = {
  search: '',
  category: 'All',
  spicyLevel: 'All',
  price: 80,
};

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsHydrated, setProductsHydrated] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Failed to parse cart items:', e);
      return [];
    }
  });
  const [filters, setFilters] = useState(defaultFilters);
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(USER_STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      console.error('Failed to parse user data:', e);
      return null;
    }
  });
  const [orders, setOrders] = useState(() => {
    try {
      const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
      return stored ? normalizeOrders(JSON.parse(stored)) : normalizeOrders(sampleOrders);
    } catch (e) {
      console.error('Failed to parse orders:', e);
      return normalizeOrders(sampleOrders);
    }
  });
  const [ordersHydrated, setOrdersHydrated] = useState(false);
  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem(USERS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    const loadProducts = async () => {
      setProductsLoading(true);
      const storedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (storedProducts) {
        setProducts(JSON.parse(storedProducts));
        setProductsLoading(false);
        setProductsHydrated(true);
        return;
      }

      try {
        const data = await productService.getAll();
        setProducts(data);
        localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(data));
        
        // Pre-seed cart if empty and products available
        const currentCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
        if (currentCart.length === 0 && data.length > 0) {
          const honey = data.find(p => p.title.includes('Honey')) || data[0];
          const ghee = data.find(p => p.title.includes('Ghee')) || data[1];
          if (honey) addToCart(honey, honey.sizes[0], 1);
          if (ghee) addToCart(ghee, ghee.sizes[0], 2);
        }
      } catch (error) {
        setProducts(sampleProducts);
        localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(sampleProducts));
      } finally {
        setProductsLoading(false);
        setProductsHydrated(true);
      }
    };

    loadProducts();
  }, []);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const orderData = await orderService.getAll();
        const normalizedOrders = normalizeOrders(orderData);
        setOrders(normalizedOrders);
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(normalizedOrders));
      } catch (error) {
        console.error('Failed to load orders:', error);
        // Fallback only if no stored orders
        const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
        if (!stored) {
          const fallback = normalizeOrders(sampleOrders);
          setOrders(fallback);
          localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(fallback));
        }
      } finally {
        setOrdersHydrated(true);
      }
    };

    loadOrders();
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    localStorage.setItem(TOKEN_STORAGE_KEY, user?.token || '');
  }, [user]);

  useEffect(() => {
    if (!productsHydrated) return;
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  }, [products, productsHydrated]);

  useEffect(() => {
    if (!ordersHydrated) return;
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }, [orders, ordersHydrated]);

  useEffect(() => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  const filteredProducts = useMemo(() => {
    const term = filters.search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesSearch =
        term.length === 0 ||
        product.title.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term);
      const matchesCategory =
        filters.category === 'All' || product.category === filters.category;
      const matchesSpicyLevel =
        filters.spicyLevel === 'All' || product.spicyLevel === filters.spicyLevel;
      const lowestPrice = Math.min(...product.sizes.map((size) => size.price));
      const matchesPrice = lowestPrice <= filters.price;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSpicyLevel &&
        matchesPrice
      );
    });
  }, [filters, products]);

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  const cartSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.quantity * item.selectedSize.price,
        0,
      ),
    [cartItems],
  );

  const setSearch = (search) =>
    setFilters((current) => ({ ...current, search }));

  const updateFilter = (key, value) =>
    setFilters((current) => ({ ...current, [key]: value }));

  const resetFilters = () => setFilters(defaultFilters);

  const addToCart = (product, selectedSize, quantity = 1) => {
    const itemId = `${product.id}-${selectedSize.label}`;
    setCartItems((current) => {
      const existing = current.find((item) => item.itemId === itemId);
      if (existing) {
        return current.map((item) =>
          item.itemId === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...current,
        {
          itemId,
          productId: product.id,
          title: product.title,
          image: product.images[0],
          quantity,
          selectedSize,
        },
      ];
    });
    toast.success(`${product.title} added to cart`);
  };

  const updateCartItem = (itemId, quantity) => {
    if (quantity < 1) {
      removeCartItem(itemId);
      return;
    }
    setCartItems((current) =>
      current.map((item) =>
        item.itemId === itemId ? { ...item, quantity } : item,
      ),
    );
  };

  const removeCartItem = (itemId) => {
    setCartItems((current) => current.filter((item) => item.itemId !== itemId));
    toast.success('Item removed from cart');
  };

  const login = async ({ email, password }) => {
    try {
      const response = await authService.login(email, password);
      const userData = { ...response.user, token: response.token };
      setUser(userData);
      toast.success(`Welcome back, ${response.user.name}`);
      return userData;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed. Please check your credentials.');
      return null;
    }
  };

  const register = async ({ name, email, password }) => {
    try {
      const response = await authService.register(name, email, password);
      const userData = { ...response.user, token: 'registered' };
      setUser(userData);
      toast.success('Account created successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  const logout = () => {
    setUser(null);
    toast.success('Signed out');
  };

  const addProduct = async (product, isFormData = false) => {
    try {
      const nextProduct = await productService.create(product, isFormData);
      setProducts((current) => [nextProduct, ...current]);
      toast.success('Product added successfully to shop');
      return true;
    } catch (error) {
      console.error('Add product error:', error);
      const errorMessage = error.response?.data?.message || error.response?.data?.error || 'Failed to add product persistence';
      toast.error(errorMessage);
      return false;
    }
  };

  const updateProduct = async (productId, updates) => {
    try {
      const updatedProduct = await productService.update(productId, updates);
      setProducts((current) =>
        current.map((product) =>
          product.id === productId ? updatedProduct : product,
        ),
      );
      toast.success('Product updated');
      return true;
    } catch (error) {
      console.error('Update product error:', error);
      const errorMessage = error.response?.data?.message || error.response?.data?.error || 'Failed to update product';
      toast.error(errorMessage);
      return false;
    }
  };

  const deleteProduct = async (productId) => {
    try {
      await productService.delete(productId);
      setProducts((current) => current.filter((product) => product.id !== productId));
      toast.success('Product deleted');
    } catch (error) {
      console.error('Delete product error:', error);
      toast.error('Failed to delete product');
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await orderService.updateStatus(orderId, status);
      setOrders((current) =>
        current.map((order) => (order.id === orderId ? { ...order, status } : order)),
      );
      toast.success('Order status updated');
    } catch (error) {
      toast.error('Failed to update order status');
      console.error(error);
    }
  };

  const placeOrder = (customerInfo = {}) => {
    const nextOrder = normalizeOrder({
      id: `ORD-${Math.floor(Math.random() * 9000) + 1000}`,
      customer: customerInfo.fullName || user?.name || 'Guest',
      customerEmail: customerInfo.email || user?.email || '',
      customerPhone: customerInfo.phone || '',
      total: Number((cartSubtotal + 6).toFixed(2)),
      status: 'Pending',
      placedAt: new Date().toISOString().slice(0, 10),
      deliveryAddress: {
        addressLine: customerInfo.address || '',
        city: customerInfo.city || '',
        state: customerInfo.state || '',
        pincode: customerInfo.pincode || '',
        country: customerInfo.country || 'India',
      },
      items: cartItems.map((item) => ({
        productId: item.productId,
        title: item.title,
        image: item.image,
        sizeLabel: item.selectedSize.label,
        unitPrice: item.selectedSize.price,
        quantity: item.quantity,
      })),
    });
    setOrders((current) => [nextOrder, ...current]);
    setCartItems([]);
    toast.success('Order placed successfully');
    return nextOrder;
  };

  const value = {
    products,
    productsLoading,
    filteredProducts,
    categories: ['All', ...categories],
    filters,
    setSearch,
    updateFilter,
    resetFilters,
    cartItems,
    cartCount,
    cartSubtotal,
    addToCart,
    updateCartItem,
    removeCartItem,
    user,
    login,
    logout,
    register,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    placeOrder,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
