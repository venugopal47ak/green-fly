import { Link, useLocation } from 'react-router-dom';
import { MailCheck, MessageCircleMore, PackageCheck } from 'lucide-react';
import Container from '../components/common/Container';
import OrderTimeline from '../components/orders/OrderTimeline';
import { formatCurrency } from '../utils/currency';

const OrderConfirmationPage = () => {
  const { state } = useLocation();
  const order = state?.order;
  const customer = state?.customer;

  if (!order) {
    return (
      <section className="page-pad py-10">
        <Container>
          <div className="section-shell p-8 text-center">
            <h1 className="font-display text-5xl text-moss">No recent order found</h1>
            <p className="mt-4 subtle-copy">
              Place a new order to view the confirmation experience.
            </p>
            <div className="mt-6">
              <Link to="/products" className="btn-primary">
                Back to products
              </Link>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="page-pad py-8 sm:py-12">
      <Container>
        <div className="section-shell texture-panel overflow-hidden p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-moss text-ivory">
                <PackageCheck size={24} />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.35em] text-clay">
                Order confirmed
              </p>
              <h1 className="mt-4 font-display text-5xl text-moss sm:text-6xl">
                Thank you, {customer?.fullName || 'shopper'}.
              </h1>
              <p className="mt-4 subtle-copy">
                Your order has been placed successfully. This screen acts as the email
                confirmation UI and shows the current order tracking status.
              </p>

              <div className="mt-8 rounded-[28px] bg-[#fff1c4] p-5">
                <div className="flex items-center gap-3">
                  <MailCheck size={20} className="text-moss" />
                  <div>
                    <p className="font-semibold text-ink">Confirmation email UI</p>
                    <p className="text-sm text-ink/65">
                      Sent to {customer?.email || 'your inbox'} with order summary and status.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <OrderTimeline status={order.status} />
              </div>
            </div>

            <div className="rounded-[32px] bg-moss p-6 text-ivory">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sand/65">
                {order.id}
              </p>
              <div className="mt-6 space-y-4 border-b border-white/10 pb-6">
                {order.items.map((item) => (
                  <div key={item.title} className="flex items-center justify-between gap-3">
                    <span>{item.title}</span>
                    <span className="text-sand/75">x{item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between text-lg font-bold">
                <span>{order.paymentMethod === 'Cash on Delivery' ? 'Total to pay' : 'Total paid'}</span>
                <span>{formatCurrency(order.total)}</span>
              </div>
              
              {order.paymentMethod === 'Cash on Delivery' && (
                <div className="mt-2 text-right text-sm font-semibold text-sand/80">
                  Payment Method: Cash on Delivery
                </div>
              )}

              <a
                href={`https://wa.me/919999999999?text=${encodeURIComponent(
                  `Hi, I want an update on order ${order.id}.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink"
              >
                <MessageCircleMore size={16} />
                Get updates on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default OrderConfirmationPage;
