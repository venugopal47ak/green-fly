import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  Loader2,
  Mail,
  MapPin,
  Package,
  Phone,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Users,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppContext } from '../../hooks/useAppContext';
import { adminService } from '../../services/api';
import { formatCurrency } from '../../utils/currency';
import {
  formatDeliveryAddress,
  getOrderProductsCount,
  getOrderQuantity,
} from '../../utils/orders';

const statusStyles = {
  Pending: 'bg-amber-100 text-amber-700',
  Processing: 'bg-sky-100 text-sky-700',
  Shipped: 'bg-violet-100 text-violet-700',
  Delivered: 'bg-emerald-100 text-emerald-700',
  Cancelled: 'bg-rose-100 text-rose-700',
};

const formatJoinedDate = (value) => {
  if (!value) return 'Access active';

  const joinedDate = new Date(value);
  if (Number.isNaN(joinedDate.getTime())) return value;

  return joinedDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

const getStatusClassName = (status) =>
  statusStyles[status] || 'bg-slate-100 text-slate-700';

const OrderDetailModal = ({ order, onClose }) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[32px] bg-white shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-clay">
              Order Details
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink">{order.id}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 p-2 text-ink transition hover:bg-slate-50"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-[28px] border border-[#efe2b9] bg-[#fffdf5] p-5">
              <h3 className="text-lg font-bold text-ink">Customer</h3>
              <div className="mt-4 space-y-3 text-sm text-ink/75">
                <p>
                  <span className="font-semibold text-ink">Name:</span> {order.customer}
                </p>
                <p>
                  <span className="font-semibold text-ink">Email:</span>{' '}
                  {order.customerEmail || 'Not provided'}
                </p>
                <p>
                  <span className="font-semibold text-ink">Phone:</span>{' '}
                  {order.customerPhone || 'Not provided'}
                </p>
                <p>
                  <span className="font-semibold text-ink">Placed on:</span> {order.placedAt}
                </p>
                <p>
                  <span className="font-semibold text-ink">Status:</span>{' '}
                  <span
                    className={`ml-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClassName(order.status)}`}
                  >
                    {order.status}
                  </span>
                </p>
              </div>
            </section>

            <section className="rounded-[28px] border border-[#efe2b9] bg-[#fffdf5] p-5">
              <h3 className="text-lg font-bold text-ink">Delivery Location</h3>
              <div className="mt-4 flex items-start gap-3 text-sm text-ink/75">
                <MapPin size={18} className="mt-0.5 text-emerald-600" />
                <div>
                  <p>{order.deliveryAddress.addressLine || 'Address not provided'}</p>
                  <p>
                    {[order.deliveryAddress.city, order.deliveryAddress.state]
                      .filter(Boolean)
                      .join(', ') || 'City or state not provided'}
                  </p>
                  <p>
                    {[order.deliveryAddress.pincode, order.deliveryAddress.country]
                      .filter(Boolean)
                      .join(', ')}
                  </p>
                </div>
              </div>
            </section>
          </div>

          <section className="rounded-[28px] border border-[#efe2b9] bg-[#fffdf5] p-5">
            <h3 className="text-lg font-bold text-ink">Products In This Order</h3>
            <div className="mt-5 space-y-4">
              {order.items.map((item) => (
                <article
                  key={`${order.id}-${item.title}-${item.sizeLabel}`}
                  className="flex flex-col gap-4 rounded-[24px] border border-[#efe2b9] bg-white p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 overflow-hidden rounded-2xl bg-slate-100">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-slate-400">
                          <Package size={18} />
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-ink">{item.title}</h4>
                      <p className="mt-1 text-sm text-ink/65">
                        {item.product?.category || 'Product category unavailable'}
                      </p>
                      <p className="mt-1 text-sm text-ink/65">
                        Size: {item.sizeLabel || 'Standard'}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 text-sm md:grid-cols-3 md:items-center md:text-right">
                    <div>
                      <p className="text-ink/55">Unit price</p>
                      <p className="font-semibold text-ink">
                        {formatCurrency(item.unitPrice)}
                      </p>
                    </div>
                    <div>
                      <p className="text-ink/55">Quantity</p>
                      <p className="font-semibold text-ink">{item.quantity}</p>
                    </div>
                    <div>
                      <p className="text-ink/55">Line total</p>
                      <p className="font-semibold text-ink">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[28px] border border-[#efe2b9] bg-[#fffdf5] p-5">
            <h3 className="text-lg font-bold text-ink">Payment Summary</h3>
            <div className="mt-4 space-y-3 text-sm text-ink/75">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-ink">
                  {formatCurrency(Math.max(order.total - 6, 0))}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-ink">{formatCurrency(6)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-ink">
                <span>Total</span>
                <span>{formatCurrency(order.total)}</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const SuperAdminDashboardPage = () => {
  const { user, products, orders } = useAppContext();
  const [admins, setAdmins] = useState([]);
  const [adminsLoading, setAdminsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const loadAdmins = async ({ showToast = false } = {}) => {
    try {
      const adminUsers = await adminService.getAdmins();
      setAdmins(adminUsers);
      if (showToast) {
        toast.success('Super admin dashboard refreshed');
      }
    } catch (error) {
      setAdmins((current) =>
        current.length
          ? current
          : [
              {
                id: user?.id || 'super-admin',
                name: user?.name || 'Super Admin',
                email: user?.email || '',
                role: user?.role || 'superadmin',
              },
            ],
      );
      if (showToast) {
        toast.error('Unable to refresh admin data');
      }
    } finally {
      setAdminsLoading(false);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const ordersWithProducts = useMemo(
    () =>
      orders.map((order) => ({
        ...order,
        items: order.items.map((item) => {
          const product =
            products.find(
              (productOption) =>
                productOption.id === item.productId || productOption.title === item.title,
            ) || null;
          const sizePrice = product?.sizes?.find(
            (size) => size.label === item.sizeLabel,
          )?.price;

          return {
            ...item,
            product,
            image: item.image || product?.images?.[0] || '',
            unitPrice: item.unitPrice || sizePrice || product?.price || 0,
          };
        }),
      })),
    [orders, products],
  );

  const filteredOrders = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return ordersWithProducts.filter((order) => {
      const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
      const matchesTerm =
        !term ||
        order.id.toLowerCase().includes(term) ||
        order.customer.toLowerCase().includes(term) ||
        order.deliveryAddress.city.toLowerCase().includes(term) ||
        order.items.some((item) => item.title.toLowerCase().includes(term));

      return matchesStatus && matchesTerm;
    });
  }, [ordersWithProducts, searchTerm, statusFilter]);

  const totalRevenue = ordersWithProducts.reduce(
    (total, order) => total + Number(order.total || 0),
    0,
  );
  const totalUnits = ordersWithProducts.reduce(
    (total, order) => total + getOrderQuantity(order),
    0,
  );
  const adminCount = admins.length;
  const superAdminCount = admins.filter((admin) => admin.role === 'superadmin').length;
  const regularAdminCount = admins.filter((admin) => admin.role === 'admin').length;

  const statusOptions = useMemo(
    () => ['All', ...new Set(ordersWithProducts.map((order) => order.status))],
    [ordersWithProducts],
  );

  const topProducts = useMemo(() => {
    const summary = new Map();

    ordersWithProducts.forEach((order) => {
      order.items.forEach((item) => {
        const existing = summary.get(item.title);
        if (existing) {
          existing.quantity += item.quantity;
          existing.revenue += item.unitPrice * item.quantity;
          return;
        }

        summary.set(item.title, {
          title: item.title,
          quantity: item.quantity,
          revenue: item.unitPrice * item.quantity,
          image: item.image,
          category: item.product?.category || 'Pickle selection',
        });
      });
    });

    return Array.from(summary.values())
      .sort((left, right) => right.quantity - left.quantity)
      .slice(0, 4);
  }, [ordersWithProducts]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadAdmins({ showToast: true });
    setRefreshing(false);
  };

  const stats = [
    {
      title: 'Customer orders',
      value: ordersWithProducts.length,
      helper: 'Across the storefront',
      icon: ShoppingCart,
      iconClass: 'text-emerald-700',
      panelClass: 'bg-emerald-100',
    },
    {
      title: 'Revenue tracked',
      value: formatCurrency(totalRevenue),
      helper: 'Based on order totals',
      icon: Truck,
      iconClass: 'text-sky-700',
      panelClass: 'bg-sky-100',
    },
    {
      title: 'Units sold',
      value: totalUnits,
      helper: 'Total quantity ordered',
      icon: Package,
      iconClass: 'text-amber-700',
      panelClass: 'bg-amber-100',
    },
    {
      title: 'Admin accounts',
      value: adminsLoading ? '...' : adminCount,
      helper: 'Users with dashboard access',
      icon: Users,
      iconClass: 'text-violet-700',
      panelClass: 'bg-violet-100',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="section-shell p-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
              Separate Super Admin Dashboard
            </p>
            <h1 className="mt-4 font-display text-4xl text-ink">
              Full control for {user?.name?.split(' ')[0]}
            </h1>
            <p className="mt-3 max-w-3xl text-sm text-ink/70">
              View customer orders, delivery locations, product quantities, item
              details, and admin access from one role-specific workspace.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
              Super Admin
            </span>
            <Link to="/admin/manage-admins" className="btn-primary">
              Add admin
            </Link>
            <Link to="/admin/products/add" className="btn-accent">
              Add Product
            </Link>
            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="btn-secondary gap-2"
            >
              <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <article key={stat.title} className="section-shell p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-ink/65">{stat.title}</p>
                <p className="mt-3 text-3xl font-bold text-ink">{stat.value}</p>
                <p className="mt-2 text-sm text-ink/55">{stat.helper}</p>
              </div>
              <div className={`rounded-2xl p-3 ${stat.panelClass}`}>
                <stat.icon size={22} className={stat.iconClass} />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 border-b border-slate-200">
        {[
          ['overview', 'Overview'],
          ['orders', 'Customer Orders'],
          ['admins', 'Admin Access'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setActiveTab(value)}
            className={`rounded-t-2xl px-4 py-3 text-sm font-semibold transition ${
              activeTab === value
                ? 'border-b-2 border-emerald-600 text-emerald-600'
                : 'text-ink/60 hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <section className="section-shell p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-ink">Recent customer orders</h2>
                <p className="mt-2 text-sm text-ink/70">
                  Quickly inspect order totals, quantity, and delivery city.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className="text-sm font-semibold text-emerald-600"
              >
                View all
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {ordersWithProducts.slice(0, 5).map((order) => (
                <article
                  key={order.id}
                  className="rounded-[28px] border border-[#efe2b9] bg-[#fffdf5] p-5"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-clay">
                        {order.id}
                      </p>
                      <h3 className="mt-2 text-lg font-bold text-ink">{order.customer}</h3>
                      <p className="mt-2 flex items-center gap-2 text-sm text-ink/65">
                        <MapPin size={16} className="text-emerald-600" />
                        {[order.deliveryAddress.city, order.deliveryAddress.state]
                          .filter(Boolean)
                          .join(', ') || 'Location not provided'}
                      </p>
                    </div>

                    <div className="grid gap-3 text-sm sm:grid-cols-3 lg:text-right">
                      <div>
                        <p className="text-ink/55">Products</p>
                        <p className="font-semibold text-ink">
                          {getOrderProductsCount(order)}
                        </p>
                      </div>
                      <div>
                        <p className="text-ink/55">Quantity</p>
                        <p className="font-semibold text-ink">{getOrderQuantity(order)}</p>
                      </div>
                      <div>
                        <p className="text-ink/55">Order total</p>
                        <p className="font-semibold text-ink">
                          {formatCurrency(order.total)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClassName(order.status)}`}
                    >
                      {order.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(order)}
                      className="btn-secondary gap-2"
                    >
                      <Eye size={16} />
                      Details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="space-y-6">
            <section className="section-shell p-6">
              <h2 className="text-2xl font-bold text-ink">Top ordered products</h2>
              <div className="mt-6 space-y-4">
                {topProducts.length ? (
                  topProducts.map((product, index) => (
                    <article key={product.title} className="flex items-center gap-4">
                      <span className="w-6 text-sm font-bold text-ink/35">
                        {index + 1}
                      </span>
                      <div className="h-14 w-14 overflow-hidden rounded-2xl bg-slate-100">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-slate-400">
                            <Package size={18} />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-ink">{product.title}</p>
                        <p className="text-sm text-ink/60">{product.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-ink">{product.quantity} units</p>
                        <p className="text-sm text-ink/60">
                          {formatCurrency(product.revenue)}
                        </p>
                      </div>
                    </article>
                  ))
                ) : (
                  <p className="text-sm text-ink/65">Order volume will appear here soon.</p>
                )}
              </div>
            </section>

            <section className="section-shell p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-ink">Admin access</h2>
                  <p className="mt-2 text-sm text-ink/70">
                    Add admins who can review customer orders and product details.
                  </p>
                </div>
                <ShieldCheck size={24} className="text-violet-600" />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[24px] bg-violet-50 p-4">
                  <p className="text-sm text-ink/60">Total</p>
                  <p className="mt-2 text-2xl font-bold text-ink">
                    {adminsLoading ? '...' : adminCount}
                  </p>
                </div>
                <div className="rounded-[24px] bg-emerald-50 p-4">
                  <p className="text-sm text-ink/60">Super admins</p>
                  <p className="mt-2 text-2xl font-bold text-ink">{superAdminCount}</p>
                </div>
                <div className="rounded-[24px] bg-sky-50 p-4">
                  <p className="text-sm text-ink/60">Admins</p>
                  <p className="mt-2 text-2xl font-bold text-ink">{regularAdminCount}</p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {admins.slice(0, 3).map((admin) => (
                  <article
                    key={admin.id}
                    className="rounded-[24px] border border-[#efe2b9] bg-[#fffdf5] p-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-bold text-ink">{admin.name}</p>
                        <p className="text-sm text-ink/60">{admin.email}</p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          admin.role === 'superadmin'
                            ? 'bg-violet-100 text-violet-700'
                            : 'bg-sky-100 text-sky-700'
                        }`}
                      >
                        {admin.role === 'superadmin' ? 'Super Admin' : 'Admin'}
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/admin/manage-admins" className="btn-primary">
                  Add admin
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveTab('admins')}
                  className="btn-secondary"
                >
                  View access details
                </button>
              </div>
            </section>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-6">
          <section className="section-shell p-6">
            <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-ink">
                  Search customer orders
                </span>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  className="input-field"
                  placeholder="Order ID, customer, city, or product"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-ink">
                  Filter by status
                </span>
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="input-field"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>

          {filteredOrders.length ? (
            filteredOrders.map((order) => (
              <article key={order.id} className="section-shell p-6">
                <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-clay">
                      {order.id}
                    </p>
                    <h2 className="mt-3 text-2xl font-bold text-ink">{order.customer}</h2>
                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-ink/70">
                      <span className="inline-flex items-center gap-2">
                        <Mail size={16} className="text-emerald-600" />
                        {order.customerEmail || 'Email not provided'}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Phone size={16} className="text-emerald-600" />
                        {order.customerPhone || 'Phone not provided'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClassName(order.status)}`}
                    >
                      {order.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(order)}
                      className="btn-secondary gap-2"
                    >
                      <Eye size={16} />
                      View details
                    </button>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 lg:grid-cols-4">
                  <div className="rounded-[24px] bg-[#fffdf5] p-4">
                    <p className="text-sm text-ink/55">Delivery location</p>
                    <p className="mt-2 text-sm font-semibold text-ink">
                      {formatDeliveryAddress(order.deliveryAddress) || 'Location not provided'}
                    </p>
                  </div>
                  <div className="rounded-[24px] bg-[#fffdf5] p-4">
                    <p className="text-sm text-ink/55">Products</p>
                    <p className="mt-2 text-lg font-bold text-ink">
                      {getOrderProductsCount(order)}
                    </p>
                  </div>
                  <div className="rounded-[24px] bg-[#fffdf5] p-4">
                    <p className="text-sm text-ink/55">Total quantity</p>
                    <p className="mt-2 text-lg font-bold text-ink">
                      {getOrderQuantity(order)}
                    </p>
                  </div>
                  <div className="rounded-[24px] bg-[#fffdf5] p-4">
                    <p className="text-sm text-ink/55">Order total</p>
                    <p className="mt-2 text-lg font-bold text-ink">
                      {formatCurrency(order.total)}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 xl:grid-cols-2">
                  {order.items.map((item) => (
                    <article
                      key={`${order.id}-${item.title}-${item.sizeLabel}`}
                      className="rounded-[24px] border border-[#efe2b9] bg-[#fffdf5] p-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-16 w-16 overflow-hidden rounded-2xl bg-slate-100">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.title}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-slate-400">
                              <Package size={18} />
                            </div>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="truncate font-bold text-ink">{item.title}</h3>
                          <p className="text-sm text-ink/60">
                            {item.product?.category || 'Product details available in order'}
                          </p>
                          <p className="mt-2 text-sm text-ink/60">
                            Size: {item.sizeLabel || 'Standard'} | Qty: {item.quantity}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-sm text-ink/55">Line total</p>
                          <p className="font-semibold text-ink">
                            {formatCurrency(item.unitPrice * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </article>
            ))
          ) : (
            <section className="section-shell p-10 text-center">
              <h2 className="text-2xl font-bold text-ink">No matching orders</h2>
              <p className="mt-3 text-sm text-ink/65">
                Try a different search term or reset the status filter.
              </p>
            </section>
          )}
        </div>
      )}

      {activeTab === 'admins' && (
        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <section className="section-shell p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-ink">Access control</h2>
                <p className="mt-2 text-sm text-ink/70">
                  Super admins can create admins who review customer orders,
                  locations, quantities, and product details.
                </p>
              </div>
              <ShieldCheck size={24} className="text-violet-600" />
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-[28px] bg-violet-50 p-5">
                <p className="text-sm text-ink/60">Super admins</p>
                <p className="mt-2 text-3xl font-bold text-ink">{superAdminCount}</p>
              </div>
              <div className="rounded-[28px] bg-sky-50 p-5">
                <p className="text-sm text-ink/60">Admins</p>
                <p className="mt-2 text-3xl font-bold text-ink">{regularAdminCount}</p>
              </div>
              <div className="rounded-[28px] bg-emerald-50 p-5">
                <p className="text-sm text-ink/60">Current access owner</p>
                <p className="mt-2 text-xl font-bold text-ink">{user?.name}</p>
                <p className="mt-1 text-sm text-ink/65">{user?.email}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/admin/manage-admins" className="btn-primary">
                Add admin
              </Link>
              <Link to="/admin/orders" className="btn-secondary">
                Open customer orders
              </Link>
            </div>
          </section>

          <section className="section-shell p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-ink">Admin roster</h2>
                <p className="mt-2 text-sm text-ink/70">
                  Everyone with access to the admin dashboard.
                </p>
              </div>
              {adminsLoading && <Loader2 size={20} className="animate-spin text-emerald-600" />}
            </div>

            <div className="mt-6 space-y-4">
              {admins.map((admin) => (
                <article
                  key={admin.id}
                  className="rounded-[28px] border border-[#efe2b9] bg-[#fffdf5] p-5"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-ink">{admin.name}</h3>
                      <p className="mt-1 text-sm text-ink/65">{admin.email}</p>
                      <p className="mt-2 text-sm text-ink/55">
                        Joined: {formatJoinedDate(admin.createdAt)}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        admin.role === 'superadmin'
                          ? 'bg-violet-100 text-violet-700'
                          : 'bg-sky-100 text-sky-700'
                      }`}
                    >
                      {admin.role === 'superadmin' ? 'Super Admin' : 'Admin'}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {selectedOrder && (
        <OrderDetailModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </div>
  );
};

export default SuperAdminDashboardPage;
