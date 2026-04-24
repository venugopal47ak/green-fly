import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X, Leaf } from 'lucide-react';
import { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import Container from '../components/common/Container';

const AdminLayout = () => {
  const { user, logout } = useAppContext();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isSuperAdmin = user?.role === 'superadmin';
  const dashboardPath = isSuperAdmin ? '/admin/super-admin' : '/admin';

  const adminLinks = isSuperAdmin
    ? [
        { to: '/admin/super-admin', label: 'Dashboard', end: true },
        { to: '/admin/orders', label: 'Customer Orders' },
        { to: '/admin/products', label: 'Products', end: true },
        { to: '/admin/products/add', label: 'Add Product' },
        { to: '/admin/manage-admins', label: 'Manage Admins' },
      ]
    : [
        { to: '/admin', label: 'Dashboard', end: true },
        { to: '/admin/orders', label: 'Customer Orders' },
        { to: '/admin/products', label: 'Products', end: true },
        { to: '/admin/products/add', label: 'Add Product' },
      ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
        <Container className="page-pad">
          <div className="flex min-h-16 items-center justify-between">
            <Link to={dashboardPath} className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <Leaf size={20} />
              </div>
              <div>
                <p className="font-bold text-slate-900">Green Fly</p>
                <p className="text-xs font-semibold text-emerald-600">
                  {isSuperAdmin ? 'Super Admin' : 'Admin'} Panel
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg md:hidden"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="hidden items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100 md:flex"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileOpen && (
            <nav className="border-t border-slate-200 py-4">
              {adminLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          )}
        </Container>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden w-64 border-r border-slate-200 bg-white shadow-sm md:block">
          <nav className="space-y-1 p-4">
            {adminLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={handleLogout}
              className="mt-6 flex w-full items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
            >
              <LogOut size={16} />
              Logout
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <Container className="page-pad py-8">
            <Outlet />
          </Container>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
