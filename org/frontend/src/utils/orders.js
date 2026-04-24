const DEFAULT_COUNTRY = 'India';

const toNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export const normalizeOrder = (order = {}) => {
  const deliveryAddress = order.deliveryAddress ?? {};

  return {
    ...order,
    customer: order.customer || order.customerDetails?.fullName || 'Guest',
    customerEmail: order.customerEmail || order.customerDetails?.email || '',
    customerPhone: order.customerPhone || order.customerDetails?.phone || '',
    deliveryAddress: {
      addressLine: deliveryAddress.addressLine || order.address || '',
      city: deliveryAddress.city || order.city || '',
      state: deliveryAddress.state || '',
      pincode: deliveryAddress.pincode || order.pincode || '',
      country: deliveryAddress.country || order.country || DEFAULT_COUNTRY,
    },
    items: (order.items ?? []).map((item) => ({
      ...item,
      productId: item.productId || '',
      title: item.title || 'Untitled product',
      quantity: toNumber(item.quantity),
      sizeLabel: item.sizeLabel || item.selectedSize?.label || '',
      unitPrice: toNumber(item.unitPrice ?? item.price ?? item.selectedSize?.price),
      image: item.image || '',
    })),
  };
};

export const normalizeOrders = (orders = []) => orders.map(normalizeOrder);

export const getOrderQuantity = (order) =>
  (order.items ?? []).reduce((total, item) => total + toNumber(item.quantity), 0);

export const getOrderProductsCount = (order) => (order.items ?? []).length;

export const formatDeliveryAddress = (deliveryAddress = {}) =>
  [
    deliveryAddress.addressLine,
    [deliveryAddress.city, deliveryAddress.state].filter(Boolean).join(', '),
    deliveryAddress.pincode,
    deliveryAddress.country,
  ]
    .filter(Boolean)
    .join(', ');
