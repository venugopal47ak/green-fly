import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingCart, Shield, Truck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppContext } from '../../hooks/useAppContext';
import { adminService } from '../../services/api';
import { getOrderQuantity } from '../../utils/orders';

const AdminDashboardPage = () => {
  const { user, orders, products } = useAppContext();
  const isSuperAdmin = user?.role === 'superadmin';
  const [adminCount, setAdminCount] = useState(0);

  useEffect(() => {
    if (!isSuperAdmin) return;

    const loadAdmins = async () => {
      try {
        const adminUsers = await adminService.getAdmins();
        setAdminCount(adminUsers.length);
      } catch (error) {
        toast.error('Unable to load admin counts');
      }
    };

    loadAdmins();
  }, [isSuperAdmin]);

  const totalUnits = orders.reduce(
    (total, order) => total + getOrderQuantity(order),
    0,
  );

  return (
    <div className="space-y-8">
      <div className="section-shell p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
          Admin Dashboard
        </p>
        <h1 className="mt-4 font-display text-4xl text-ink">
          Operations overview for {user?.name}
        </h1>
        <p className="mt-3 text-sm text-ink/70">
          Keep customer orders moving, review catalog availability, and stay on top
          of daily order volume from one place.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <article className="section-shell p-6">
          <ShoppingCart size={20} className="text-emerald-600" />
          <p className="mt-4 text-sm font-medium text-ink/65">Customer orders</p>
          <p className="mt-2 text-3xl font-bold text-ink">{orders.length}</p>
        </article>
        <article className="section-shell p-6">
          <Package size={20} className="text-amber-600" />
          <p className="mt-4 text-sm font-medium text-ink/65">Products in catalog</p>
          <p className="mt-2 text-3xl font-bold text-ink">{products.length}</p>
        </article>
        <article className="section-shell p-6">
          <Truck size={20} className="text-sky-600" />
          <p className="mt-4 text-sm font-medium text-ink/65">Units ordered</p>
          <p className="mt-2 text-3xl font-bold text-ink">{totalUnits}</p>
        </article>
        {isSuperAdmin && (
          <article className="section-shell p-6">
            <Shield size={20} className="text-violet-600" />
            <p className="mt-4 text-sm font-medium text-ink/65">Admin accounts</p>
            <p className="mt-2 text-3xl font-bold text-ink">{adminCount}</p>
          </article>
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="section-shell p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-ink">Today&apos;s focus</h2>
              <p className="mt-2 text-sm text-ink/70">
                Review incoming customer orders and keep delivery updates moving.
              </p>
            </div>
            <Link to="/admin/orders" className="btn-primary">
              View orders
            </Link>
          </div>

          <div className="mt-6 space-y-4">
            {orders.slice(0, 3).map((order) => (
              <article
                key={order.id}
                className="rounded-[28px] border border-[#efe2b9] bg-[#fffdf5] p-5"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-clay">
                      {order.id}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-ink">{order.customer}</h3>
                    <p className="mt-1 text-sm text-ink/65">{order.placedAt}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                    {order.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell p-6">
          <h2 className="text-2xl font-bold text-ink">Quick actions</h2>
          <div className="mt-6 space-y-3">
            <Link to="/admin/orders" className="btn-secondary w-full justify-between">
              Customer orders
              <span className="text-ink/50">{orders.length}</span>
            </Link>
            <Link to="/admin/products" className="btn-secondary w-full justify-between">
              Manage products
              <span className="text-ink/50">{products.length}</span>
            </Link>
            {isSuperAdmin && (
              <>
                <Link
                  to="/admin/super-admin"
                  className="btn-secondary w-full justify-between"
                >
                  Super admin dashboard
                  <span className="text-ink/50">Details</span>
                </Link>
                <Link
                  to="/admin/manage-admins"
                  className="btn-secondary w-full justify-between"
                >
                  Manage admins
                  <span className="text-ink/50">{adminCount}</span>
                </Link>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
