import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { banners } from '../../data/mockData';
import Container from '../common/Container';

const HeroCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % banners.length);
    }, 4800);
    return () => window.clearInterval(interval);
  }, []);

  const activeBanner = banners[activeIndex];

  return (
    <section className="page-pad pt-6 sm:pt-10">
      <Container>
        <div className="relative overflow-hidden rounded-[40px] border border-[#ead7a6] bg-spice text-ivory shadow-card">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,179,0,0.18),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(255,248,225,0.08),transparent_22%)]" />
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBanner.id}
              initial={{ opacity: 0.2, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.2, scale: 0.98 }}
              transition={{ duration: 0.8 }}
              className="grid min-h-[590px] gap-8 lg:grid-cols-[1.05fr_0.95fr]"
            >
              <div className="relative z-10 flex flex-col justify-center p-8 sm:p-12 lg:p-16">
                <p className="text-xs font-semibold uppercase tracking-[0.42em] text-sand/85">
                  {activeBanner.eyebrow}
                </p>
                <h1 className="mt-6 max-w-xl font-display text-6xl leading-[0.92] text-ivory sm:text-7xl">
                  {activeBanner.title}
                </h1>
                <p className="mt-6 max-w-lg text-base leading-7 text-sand/85 sm:text-lg">
                  {activeBanner.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to={activeBanner.action} className="btn-accent gap-2">
                    {activeBanner.accent}
                    <ArrowRight size={18} />
                  </Link>
                  <Link
                    to="/products"
                    className="btn-secondary border-white/15 bg-white/10 text-ivory hover:bg-white/20"
                  >
                    Browse Catalogue
                  </Link>
                </div>
                <div className="mt-10 flex flex-wrap gap-4">
                  {[
                    ['Sun-cured spice', 'Traditional achar process'],
                    ['No fuss checkout', 'Cart, Razorpay UI, WhatsApp'],
                  ].map(([title, copy]) => (
                    <div
                      key={title}
                      className="rounded-[24px] border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-sm"
                    >
                      <p className="text-sm font-semibold text-ivory">{title}</p>
                      <p className="mt-1 text-xs text-sand/80">{copy}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative min-h-[360px] overflow-hidden p-4 sm:p-6">
                <div className="relative h-full overflow-hidden rounded-[32px] border border-white/10">
                  <img
                    src={activeBanner.image}
                    alt={activeBanner.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/55 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 rounded-[24px] bg-[#fff8e1]/88 px-4 py-3 text-ink shadow-card">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
                      Handcrafted batches
                    </p>
                    <p className="mt-2 text-lg font-bold text-moss">Traditional recipes, modern UI</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-6 left-8 z-20 flex gap-2">
            {banners.map((banner, index) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition ${
                  activeIndex === index ? 'w-10 bg-ember' : 'w-2.5 bg-white/35'
                }`}
                aria-label={`Show ${banner.title}`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroCarousel;
