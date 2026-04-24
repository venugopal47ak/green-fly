import { Outlet } from 'react-router-dom';
import Container from '../components/common/Container';

const AuthLayout = () => (
  <section className="page-pad py-8 sm:py-14">
    <Container>
      <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative overflow-hidden rounded-[36px] bg-spice p-8 text-ivory shadow-card sm:p-12">
          <div className="absolute inset-0 bg-grain opacity-90" />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.38em] text-sand/80">
              Welcome to Green Fly
            </p>
            <h1 className="mt-6 font-display text-6xl leading-[0.92]">
              Premium homemade achar with a warm modern storefront.
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-sand/85">
              Sign in to continue shopping, manage orders, or access admin controls.
              Demo role switching is available through email keywords.
            </p>
            <div className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-5 text-sm text-sand/90">
              Use `admin@gopalpickels.com` for admin or `super@gopalpickels.com` for super admin.
            </div>
          </div>
        </div>
        <Outlet />
      </div>
    </Container>
  </section>
);

export default AuthLayout;
