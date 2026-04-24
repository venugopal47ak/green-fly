import { Link, useNavigate } from 'react-router-dom';
import { MessageCircleMore, ShoppingBag, Trash2 } from 'lucide-react';
import Container from '../components/common/Container';
import EmptyState from '../components/common/EmptyState';
import LazyImage from '../components/common/LazyImage';
import QuantitySelector from '../components/common/QuantitySelector';
import { useAppContext } from '../hooks/useAppContext';
import { formatCurrency } from '../utils/currency';

const CartPage = () => {
  const { cartItems, cartSubtotal, removeCartItem, updateCartItem } = useAppContext();
  const navigate = useNavigate();

  if (!cartItems.length) {
    return (
      <section className="page-pad py-10">
        <Container>
          <EmptyState
            title="Your cart is empty"
            description="Add a few pickle jars to see pricing, quantity controls, and checkout details here."
            action={<Link to="/products" className="btn-primary">Start shopping</Link>}
          />
        </Container>
      </section>
    );
  }

  const whatsappLink = `https://wa.me/919999999999?text=${encodeURIComponent(
    `Hi, I want to place this Green Fly order: ${cartItems
      .map((item) => `${item.title} x${item.quantity}`)
      .join(', ')}.`,
  )}`;

  return (
    <section className="page-pad py-8 sm:py-12">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <article
                key={item.itemId}
                className="rustic-card grid gap-5 p-4 sm:grid-cols-[160px_1fr]"
              >
                <LazyImage src={item.image} alt={item.title} className="h-40 rounded-[24px]" />
                <div className="flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">
                      {item.selectedSize.label}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-moss">{item.title}</h2>
                    <p className="mt-2 text-lg font-bold text-ink">
                      {formatCurrency(item.selectedSize.price)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <QuantitySelector
                      quantity={item.quantity}
                      onDecrease={() => updateCartItem(item.itemId, item.quantity - 1)}
                      onIncrease={() => updateCartItem(item.itemId, item.quantity + 1)}
                    />
                    <button
                      type="button"
                      onClick={() => removeCartItem(item.itemId)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#fce3d4] px-4 py-2.5 text-sm font-semibold text-[#9c4e2d]"
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="sticky top-24 h-fit rounded-[32px] border border-[#e0cf9d] bg-moss p-6 text-ivory shadow-card">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sand">
              Cart summary
            </p>
            <h2 className="mt-4 font-display text-4xl text-ivory">Ready to checkout</h2>
            <div className="mt-6 space-y-4 border-y border-white/10 py-6">
              <div className="flex items-center justify-between text-sm text-sand/85">
                <span>Subtotal</span>
                <span>{formatCurrency(cartSubtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-sand/85">
                <span>Shipping</span>
                <span>{formatCurrency(6)}</span>
              </div>
              <div className="flex items-center justify-between text-lg font-bold text-ivory">
                <span>Total</span>
                <span>{formatCurrency(cartSubtotal + 6)}</span>
              </div>
            </div>
            <div className="mt-6 grid gap-3">
              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ember px-5 py-3 text-sm font-semibold text-ink transition hover:scale-[1.02]"
              >
                <ShoppingBag size={16} />
                Proceed to checkout
              </button>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-white/15"
              >
                <MessageCircleMore size={16} />
                Order via WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
};

export default CartPage;
