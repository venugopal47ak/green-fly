import { ArrowRight, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroCarousel from '../components/home/HeroCarousel';
import CategoryStrip from '../components/home/CategoryStrip';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import ProductCard from '../components/common/ProductCard';
import { testimonials } from '../data/mockData';
import { useAppContext } from '../hooks/useAppContext';

const HomePage = () => {
  const { products } = useAppContext();
  const featured = products.slice(0, 4);

  return (
    <>
      <HeroCarousel />
      <CategoryStrip />

      <section className="page-pad py-10">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: Leaf,
                title: 'Small-batch recipes',
                copy: 'Inspired by homemade organic traditions, with earthy visuals and food-brand warmth.',
              },
              {
                icon: ShieldCheck,
                title: 'Premium trust signals',
                copy: 'Ingredients, spicy level, sizing, toast feedback, and thoughtful product presentation.',
              },
              {
                icon: Truck,
                title: 'Easy order journey',
                copy: 'Cart persistence, checkout UI, WhatsApp ordering, and smooth mobile-friendly flows.',
              },
            ].map(({ icon: Icon, title, copy }) => (
              <div key={title} className="rustic-card texture-panel p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-moss text-ivory">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-moss">{title}</h3>
                <p className="mt-3 subtle-copy">{copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="page-pad py-10">
        <Container>
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Best sellers"
              title="Premium organic products with handcrafted detail."
              description="Every card is designed to feel like a premium organic product shelf, with visible sizes, offer badges, warm motion, and organic styling."
            />
            <Link to="/products" className="btn-secondary gap-2">
              View all products
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <section className="page-pad py-10">
        <Container>
          <div className="section-shell texture-panel overflow-hidden p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <SectionHeading
                eyebrow="Why this feels premium"
                title="A modern storefront wrapped in traditional organic cues."
                description="Deep green, mango yellow, creamy backgrounds, and spice-toned accents work with a clean layout and reusable React components."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[28px] bg-moss p-5 text-ivory">
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sand/70">
                    Checkout
                  </p>
                  <p className="mt-4 text-2xl font-bold">Razorpay UI ready</p>
                  <p className="mt-2 text-sm leading-6 text-sand/75">
                    Warm, reassuring payment blocks and a clear order summary.
                  </p>
                </div>
                <div className="rounded-[28px] bg-[#fff2c7] p-5 text-ink">
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-clay">
                    Support
                  </p>
                  <p className="mt-4 text-2xl font-bold text-moss">WhatsApp Icon</p>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    Let shoppers order products directly with one tap from mobile or desktop.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="page-pad py-10">
        <Container>
          <SectionHeading
            eyebrow="Customer love"
            title="Homely, premium, and easy to trust."
            description="The interface balances food-brand warmth with modern ecommerce clarity."
            align="center"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rustic-card p-6"
              >
                <p className="text-base leading-7 text-ink/75">"{item.quote}"</p>
                <div className="mt-6">
                  <p className="font-semibold text-ink">{item.name}</p>
                  <p className="text-sm text-clay">{item.role}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default HomePage;
