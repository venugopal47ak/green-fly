import { ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';

const SuperAdminPage = () => {
  const { user, products, orders } = useAppContext();

  return (
    <section className="page-pad py-8">
      <div className="mx-auto max-w-5xl">
        <div className="section-shell overflow-hidden p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
            Super admin
          </p>
          <h1 className="mt-4 font-display text-4xl text-ink">
            Elevated controls for {user?.name}
          </h1>
          <p className="mt-4 subtle-copy">
            This route demonstrates role-based UI separation for a super admin view.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: 'Global visibility',
                copy: `${products.length} products and ${orders.length} orders available across the storefront.`,
              },
              {
                icon: Zap,
                title: 'Fast operations',
                copy: 'Dedicated overview route reserved for elevated roles only.',
              },
              {
                icon: Sparkles,
                title: 'Ready for expansion',
                copy: 'Ideal place for analytics, permissions, or environment controls.',
              },
            ].map(({ icon: Icon, title, copy }) => (
              <div key={title} className="rounded-[30px] bg-[#f4eadf] p-5">
                <Icon size={20} className="text-ember" />
                <h2 className="mt-4 text-xl font-bold text-ink">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink/70">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuperAdminPage;
