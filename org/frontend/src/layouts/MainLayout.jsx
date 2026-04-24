import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Home,
  Leaf,
  Menu,
  Search,
  ShoppingBag,
  Store,
  User,
  MessageCircleMore,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Container from '../components/common/Container';
import { useAppContext } from '../hooks/useAppContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/checkout', label: 'Checkout' },
];

const mobileLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/products', label: 'Shop', icon: Store },
  { to: '/cart', label: 'Cart', icon: ShoppingBag },
  { to: '/login', label: 'Profile', icon: User },
];

import Ticker from '../components/common/Ticker';

const MainLayout = () => {
  const { cartCount, user, logout, setSearch } = useAppContext();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navSearch, setNavSearch] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setSearch(navSearch);
    navigate('/products');
    closeMenu();
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(255,179,0,0.18),transparent_18%),radial-gradient(circle_at_bottom_left,rgba(27,94,32,0.12),transparent_25%),linear-gradient(180deg,#fff8e1_0%,#fff3d6_45%,#fff8e8_100%)]">
      <Ticker />
      <header
        className={`sticky top-9 z-50 transition ${
          scrolled
            ? 'border-b border-[#ead9b1] bg-[#fff8e1]/95 shadow-card backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <Container className="page-pad">
          <div className="flex min-h-20 items-center gap-3 py-3">
            <Link
              to="/"
              className="flex items-center gap-3 rounded-full bg-white/80 px-4 py-3 shadow-card"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-moss text-ivory">
                <Leaf size={18} />
              </span>
              <div>
                <p className="font-display text-3xl leading-none text-moss">Green Fly</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-clay">
                  Organic Products
                </p>
              </div>
            </Link>

            <nav className="hidden items-center gap-7 px-4 lg:flex">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-semibold transition ${
                      isActive ? 'text-moss' : 'text-ink/65 hover:text-moss'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <form
              onSubmit={handleSearchSubmit}
              className="relative hidden flex-1 md:block"
            >
              <Search
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-moss/50"
              />
              <input
                value={navSearch}
                onChange={(event) => setNavSearch(event.target.value)}
                className="input-field rounded-full border-[#dccc9f] bg-white/80 pl-11 pr-4 shadow-card"
                placeholder="Search organic products..."
              />
            </form>

            <div className="ml-auto hidden items-center gap-3 md:flex">
              <button
                type="button"
                onClick={() => navigate('/cart')}
                className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-moss shadow-card transition hover:scale-[1.03]"
              >
                <ShoppingBag size={18} />
                <span className="absolute -right-1 -top-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-ember text-xs font-bold text-ink">
                  {cartCount}
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-ink shadow-card transition hover:scale-[1.02]"
              >
                <User size={16} />
                {user ? (user.role === 'superadmin' ? 'Super Admin' : user.role) : 'Profile'}
              </button>
              {user ? (
                <button type="button" onClick={logout} className="btn-secondary">
                  Logout
                </button>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              className="ml-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-moss shadow-card md:hidden"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </Container>

        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-[#ead9b1] bg-[#fff8e8] px-4 py-4 md:hidden"
          >
            <form onSubmit={handleSearchSubmit} className="relative mb-4">
              <Search
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-moss/50"
              />
              <input
                value={navSearch}
                onChange={(event) => setNavSearch(event.target.value)}
                className="input-field pl-11"
                placeholder="Search products"
              />
            </form>
            <div className="space-y-2">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={closeMenu}
                  className="block rounded-2xl px-4 py-3 text-sm font-semibold text-ink/80 hover:bg-[#f7edc8]"
                >
                  {link.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  navigate('/cart');
                  closeMenu();
                }}
                className="block w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold text-ink/80 hover:bg-[#f7edc8]"
              >
                Cart ({cartCount})
              </button>
            </div>
          </motion.div>
        ) : null}
      </header>

      <main className="pb-24 md:pb-0">
        <Outlet />
      </main>

      <a
        href="https://wa.me/916380954432?text=Hi%2C%20I%20want%20to%20order%20organic%20products%20from%20Green%20Fly."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-moss text-ivory shadow-card transition hover:scale-[1.1] md:bottom-6"
      >
        <MessageCircleMore size={24} />
      </a>

      <footer className="page-pad pb-8 pt-16">
        <Container>
          <div className="section-shell texture-panel overflow-hidden px-6 py-10 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.38em] text-clay">
                  Traditional achar house
                </p>
                <h2 className="mt-4 font-display text-5xl text-moss">
                  Crafted with spice, sun, and homemade care.
                </h2>
                <p className="mt-4 max-w-xl subtle-copy">
                  Green Fly - Your destination for organic products with warm colors, rustic textures,
                  reusable React components, and practical ecommerce flows.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-bold text-ink">Explore</p>
                  <div className="mt-3 grid gap-2 text-sm text-ink/70">
                    <Link to="/products">Shop products</Link>
                    <Link to="/cart">Cart</Link>
                    <Link to="/checkout">Checkout</Link>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">Support</p>
                  <div className="mt-3 grid gap-2 text-sm text-ink/70">
                    <a href="mailto:hello@greenfly.com">hello@greenfly.com</a>
                    <a href="https://wa.me/919999999999" className="flex items-center gap-2">
                      <MessageCircleMore size={16} />
                      WhatsApp
                    </a>
                    <span>Mon - Sat, 9 AM - 8 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </footer>

      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e1cf9d] bg-[#fff8e1]/98 px-3 py-2 shadow-[0_-10px_24px_rgba(0,0,0,0.08)] md:hidden">
        <div className="grid grid-cols-4 gap-2">
          {mobileLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center rounded-2xl px-2 py-2 text-[11px] font-semibold transition ${
                  isActive ? 'bg-[#f3e3a8] text-moss' : 'text-ink/60'
                }`
              }
            >
              <div className="relative">
                <Icon size={18} />
                {label === 'Cart' && cartCount ? (
                  <span className="absolute -right-2 -top-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-ember px-1 text-[10px] font-bold text-ink">
                    {cartCount}
                  </span>
                ) : null}
              </div>
              <span className="mt-1">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default MainLayout;
