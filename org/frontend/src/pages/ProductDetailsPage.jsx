import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  Leaf,
  MessageCircleMore,
  ShoppingBag,
  Soup,
} from 'lucide-react';
import Container from '../components/common/Container';
import EmptyState from '../components/common/EmptyState';
import RatingStars from '../components/common/RatingStars';
import QuantitySelector from '../components/common/QuantitySelector';
import ProductGallery from '../components/products/ProductGallery';
import { useAppContext } from '../hooks/useAppContext';
import { formatCurrency } from '../utils/currency';

const spicyLevelMap = {
  Mild: '🌶️',
  Medium: '🌶️🌶️',
  Hot: '🌶️🌶️🌶️',
};

const ProductDetailsPage = () => {
  const { slug } = useParams();
  const { products, addToCart } = useAppContext();
  const product = useMemo(
    () => products.find((item) => item.slug === slug),
    [products, slug],
  );
  const [activeSize, setActiveSize] = useState(product?.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setActiveSize(product.sizes[0]);
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return (
      <section className="page-pad py-10">
        <Container>
          <EmptyState
            title="Product not found"
            description="The achar jar you are looking for could not be loaded."
            action={<Link to="/products" className="btn-primary">Return to shop</Link>}
          />
        </Container>
      </section>
    );
  }

  if (!activeSize) {
    return null;
  }

  const whatsappLink = `https://wa.me/919999999999?text=${encodeURIComponent(
    `Hi, I want to order ${product.title} (${activeSize.label}) from Green Fly.`,
  )}`;

  return (
    <section className="page-pad py-8 sm:py-12">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr]">
          <ProductGallery images={product.images} title={product.title} />

          <div className="section-shell texture-panel p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
                {product.category}
              </p>
              <span className="rounded-full bg-moss px-3 py-1 text-xs font-semibold tracking-[0.26em] text-ivory">
                {product.spicyLevel} {spicyLevelMap[product.spicyLevel]}
              </span>
            </div>

            <h1 className="mt-4 font-display text-5xl text-moss sm:text-6xl">
              {product.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <RatingStars rating={product.rating} />
              <span className="text-sm text-ink/60">{product.reviews} reviews</span>
              <span className="rounded-full bg-ember px-3 py-1 text-xs font-semibold tracking-[0.28em] text-ink">
                {product.badge}
              </span>
            </div>

            <p className="mt-6 subtle-copy">{product.description}</p>
            <p className="mt-4 text-sm leading-7 text-ink/75">{product.details}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[26px] bg-white/80 p-5 shadow-card">
                <div className="flex items-center gap-3">
                  <Leaf size={18} className="text-moss" />
                  <p className="font-semibold text-ink">Ingredients</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-ink/70">
                  {product.ingredients.join(', ')}
                </p>
              </div>
              <div className="rounded-[26px] bg-white/80 p-5 shadow-card">
                <div className="flex items-center gap-3">
                  <Soup size={18} className="text-moss" />
                  <p className="font-semibold text-ink">Homemade info</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-ink/70">
                  Small-batch preparation, rustic spice layering, and a premium jar-style presentation.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold text-ink">Choose size</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setActiveSize(size)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                      activeSize.label === size.label
                        ? 'border-moss bg-[#f3e39e] text-moss'
                        : 'border-[#dfcfab] bg-white text-ink/70'
                    }`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div>
                <p className="text-sm font-semibold text-ink/55">Current price</p>
                <p className="mt-1 text-4xl font-extrabold text-moss">
                  {formatCurrency(activeSize.price)}
                </p>
              </div>
              <div className="rounded-[24px] bg-[#fff2c7] px-5 py-4">
                <p className="text-sm font-semibold text-ink">Why shoppers love it</p>
                <div className="mt-2 grid gap-2 text-sm text-ink/70">
                  <div className="flex items-center gap-2">
                    <Check size={16} className="text-moss" />
                    Traditional homemade flavor
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={16} className="text-moss" />
                    Fresh jars and easy ordering
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuantitySelector
                quantity={quantity}
                onDecrease={() => setQuantity((value) => Math.max(1, value - 1))}
                onIncrease={() => setQuantity((value) => value + 1)}
              />
              <button
                type="button"
                onClick={() => addToCart(product, activeSize, quantity)}
                className="btn-primary gap-2"
              >
                <ShoppingBag size={16} />
                Add to Cart
              </button>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary gap-2"
              >
                <MessageCircleMore size={16} />
                Order via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProductDetailsPage;
