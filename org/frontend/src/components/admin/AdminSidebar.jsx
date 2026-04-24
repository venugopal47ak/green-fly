import { NavLink } from 'react-router-dom';
import {
  Boxes,
  LayoutDashboard,
  PackagePlus,
  ShoppingCart,
  UserCog,
} from 'lucide-react';

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products/new', label: 'Add Product', icon: PackagePlus },
  { to: '/admin/products/manage', label: 'Edit / Delete', icon: Boxes },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/admin/super', label: 'Super Admin', icon: UserCog },
];

const AdminSidebar = () => (
  <aside className="sticky top-24 h-fit overflow-hidden rounded-[32px] bg-moss p-4 text-ivory shadow-card">
    <p className="px-3 text-xs font-semibold uppercase tracking-[0.35em] text-sand">
      Control panel
    </p>
    <nav className="mt-4 grid gap-2">
      {links.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
              isActive
                ? 'bg-[#fff1be] text-moss'
                : 'text-ivory/80 hover:bg-white/10 hover:text-ivory'
            }`
          }
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default AdminSidebar;
