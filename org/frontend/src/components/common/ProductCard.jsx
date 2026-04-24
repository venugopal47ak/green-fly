import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import { formatCurrency } from '../../utils/currency';
import LazyImage from './LazyImage';
import RatingStars from './RatingStars';

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart } = useAppContext();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      className="group rustic-card overflow-hidden transition hover:-translate-y-1"
    >
      <Link to={`/products/${product.slug}`} className="block">
        <div className="relative h-72 overflow-hidden">
          <LazyImage
            src={product.images[0]}
            alt={product.title}
            className="h-full w-full transition duration-700 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 rounded-full bg-ember px-3 py-1 text-xs font-semibold tracking-[0.22em] text-ink">
            {product.badge}
          </div>
          <div className="absolute bottom-4 left-4 rounded-full bg-moss/90 px-3 py-1 text-xs font-semibold tracking-[0.26em] text-ivory">
            {product.spicyLevel}
          </div>
        </div>
      </Link>

      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
            {product.category}
          </p>
          <Link
            to={`/products/${product.slug}`}
            className="block text-2xl font-semibold text-ink transition group-hover:text-moss"
          >
            {product.title}
          </Link>
          <RatingStars rating={product.rating} />
        </div>

        <div className="flex flex-wrap gap-2">
          {product.sizes.map((size) => (
            <button
              key={size.label}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                selectedSize.label === size.label
                  ? 'bg-[#f3df94] text-moss'
                  : 'bg-[#faf2d5] text-ink/60'
              }`}
            >
              {size.label}
            </button>
          ))}
        </div>

        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xl font-extrabold text-ink">
              {formatCurrency(selectedSize.price)}
            </p>
            <p className="text-sm text-clay/70 line-through">
              {formatCurrency(product.originalPrice)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product, selectedSize)}
            className="btn-primary gap-2 px-4 py-2.5"
          >
            <ShoppingBag size={16} />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;
