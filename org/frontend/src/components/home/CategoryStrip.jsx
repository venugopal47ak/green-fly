import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Container from '../common/Container';

import mangoImg from '../../images/products/mango_product.png';
import lemonImg from '../../images/products/lemon_product.png';
import garlicImg from '../../images/products/garlic_product.png';
import mixedImg from '../../images/products/mixed_product.png';

const categoryCards = [
  {
    title: 'Mango Product',
    subtitle: 'Bold, spicy, classic',
    image: mangoImg,
  },
  {
    title: 'Lemon Product',
    subtitle: 'Tangy and bright',
    image: lemonImg,
  },
  {
    title: 'Garlic Product',
    subtitle: 'Savory homemade depth',
    image: garlicImg,
  },
  {
    title: 'Mixed Product',
    subtitle: 'Family-style variety',
    image: mixedImg,
  },
];

const CategoryStrip = () => (
  <section className="page-pad py-8">
    <Container>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
            Categories
          </p>
          <h2 className="mt-3 font-display text-4xl text-moss">
            Products for every plate and spice preference.
          </h2>
        </div>
        <Link to="/products" className="hidden text-sm font-semibold text-moss md:block">
          View full catalogue
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {categoryCards.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
          >
            <Link
              to="/products"
              className="group block overflow-hidden rounded-[30px] border border-[#ead6a8] bg-white shadow-card"
            >
              <div className="overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <div className="bg-[#fff9e7] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-clay">
                  Handcrafted
                </p>
                <h3 className="mt-3 text-2xl font-bold text-moss">{category.title}</h3>
                <p className="mt-2 text-sm text-ink/70">{category.subtitle}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </Container>
  </section>
);

export default CategoryStrip;
