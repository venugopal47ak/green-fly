import { useState } from 'react';
import { CreditCard, MailCheck, MessageCircleMore, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Container from '../components/common/Container';
import EmptyState from '../components/common/EmptyState';
import { useAppContext } from '../hooks/useAppContext';
import { formatCurrency } from '../utils/currency';
import { paymentService, orderService } from '../services/api';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const { cartItems, cartSubtotal, placeOrder, user } = useAppContext();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
    phone: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('online'); // 'online' or 'cod'

  if (!cartItems.length) {
    return (
      <section className="page-pad py-10">
        <Container>
          <EmptyState
            title="Add products before checkout"
            description="Your cart is empty right now, so the checkout UI has nothing to process."
          />
        </Container>
      </section>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const totalAmount = cartSubtotal + 6;

    if (paymentMethod === 'cod') {
      try {
        const response = await orderService.placeCodOrder({
          customerData: form,
          cartItems: cartItems,
          total: totalAmount,
        });

        toast.success('Order placed successfully (COD)');
        navigate('/order-confirmation', {
          state: {
            order: {
              id: response.orderId,
              total: totalAmount,
              status: 'Pending',
              paymentMethod: 'Cash on Delivery',
              items: cartItems,
            },
            customer: form,
          },
        });
      } catch (error) {
        toast.error('Failed to place COD order');
        console.error(error);
      }
      return;
    }
    
    try {
      // 1. Create Razorpay order on backend
      console.log('Initiating online payment for amount:', totalAmount);
      const orderData = await paymentService.createOrder(totalAmount, `receipt_${Date.now()}`);
      console.log('Razorpay Order created on backend:', orderData);
      
      // 2. Open Razorpay modal
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID, 
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Green Fly',
        description: 'Order Payment',
        order_id: orderData.id,
        handler: async (response) => {
          console.log('Razorpay Payment Response received:', response);
          try {
            // 3. Verify payment on backend
            const verification = await paymentService.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              customerData: form,
              cartItems: cartItems,
              total: totalAmount,
            });
            
            console.log('Payment verification response:', verification);
            toast.success('Payment successful!');
            navigate('/order-confirmation', {
              state: {
                order: {
                  id: verification.orderId,
                  total: totalAmount,
                  status: 'Pending',
                  paymentMethod: 'Online',
                  items: cartItems,
                },
                customer: form,
              },
            });
          } catch (error) {
            toast.error('Payment verification failed');
            console.error('Verification error:', error);
          }
        },
        prefill: {
          name: form.fullName,
          email: form.email,
          contact: form.phone,
        },
        theme: {
          color: '#1b5e20',
        },
      };
      
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response) {
        toast.error('Payment failed: ' + response.error.description);
      });
      rzp.open();
      
    } catch (error) {
      toast.error('Could not initiate payment');
      console.error(error);
    }
  };

  return (
    <section className="page-pad py-8 sm:py-12">
      <Container>
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
            Checkout
          </p>
          <h1 className="mt-4 font-display text-5xl text-moss sm:text-6xl">
            Fresh achar, warm checkout experience.
          </h1>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <form onSubmit={handleSubmit} className="section-shell texture-panel p-6">
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                ['fullName', 'Full name'],
                ['email', 'Email'],
                ['phone', 'Phone'],
                ['city', 'City'],
                ['state', 'State'],
                ['pincode', 'Pincode'],
              ].map(([key, label]) => (
                <label key={key} className="block">
                  <span className="mb-2 block text-sm font-semibold text-ink">
                    {label}
                  </span>
                  <input
                    required
                    type={key === 'email' ? 'email' : 'text'}
                    value={form[key]}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, [key]: event.target.value }))
                    }
                    className="input-field"
                  />
                </label>
              ))}
            </div>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-semibold text-ink">Address</span>
              <textarea
                required
                rows="4"
                value={form.address}
                onChange={(event) =>
                  setForm((current) => ({ ...current, address: event.target.value }))
                }
                className="input-field"
              />
            </label>

            <div className="mt-8">
              <span className="mb-4 block text-sm font-semibold text-ink">Select Payment Method</span>
              <div className="grid gap-4 md:grid-cols-2">
                <div 
                  onClick={() => setPaymentMethod('online')}
                  className={`cursor-pointer rounded-[28px] p-5 shadow-card transition-all ${
                    paymentMethod === 'online' ? 'bg-moss text-white ring-4 ring-moss/20' : 'bg-white/80 text-moss'
                  }`}
                >
                  <CreditCard size={20} className={paymentMethod === 'online' ? 'text-white' : 'text-moss'} />
                  <p className={`mt-3 font-bold ${paymentMethod === 'online' ? 'text-white' : 'text-moss'}`}>Online Payment</p>
                  <p className={`mt-2 text-sm ${paymentMethod === 'online' ? 'text-white/80' : 'text-ink/70'}`}>
                    Secure payment via Razorpay (UPI, Cards, Wallets, NetBanking).
                  </p>
                </div>
                <div 
                  onClick={() => setPaymentMethod('cod')}
                  className={`cursor-pointer rounded-[28px] p-5 shadow-card transition-all ${
                    paymentMethod === 'cod' ? 'bg-moss text-white ring-4 ring-moss/20' : 'bg-white/80 text-moss'
                  }`}
                >
                  <MessageCircleMore size={20} className={paymentMethod === 'cod' ? 'text-white' : 'text-moss'} />
                  <p className={`mt-3 font-bold ${paymentMethod === 'cod' ? 'text-white' : 'text-moss'}`}>Cash on Delivery</p>
                  <p className={`mt-2 text-sm ${paymentMethod === 'cod' ? 'text-white/80' : 'text-ink/70'}`}>
                    Pay when your organic achar reaches your doorstep.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" className="btn-accent gap-2">
                {paymentMethod === 'online' ? (
                  <>
                    <CreditCard size={16} />
                    Pay with Razorpay
                  </>
                ) : (
                  <>
                    <ShieldCheck size={16} />
                    Place Order (COD)
                  </>
                )}
              </button>
              <a
                href={`https://wa.me/919999999999?text=${encodeURIComponent(
                  `Hi, I need help completing my Gopal Pickels order for ${form.fullName || 'a customer'}.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary gap-2"
              >
                <MessageCircleMore size={16} />
                Need help on WhatsApp
              </a>
            </div>
          </form>

          <aside className="sticky top-24 h-fit rounded-[32px] border border-[#e0cf9d] bg-[#fffdf5] p-6 shadow-card">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-clay">
              Order total
            </p>
            <div className="mt-6 space-y-3 border-b border-[#eadbc8] pb-6">
              {cartItems.map((item) => (
                <div key={item.itemId} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{item.title}</p>
                    <p className="text-sm text-ink/60">
                      {item.selectedSize.label} x {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-ink">
                    {formatCurrency(item.selectedSize.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between text-sm text-ink/70">
                <span>Subtotal</span>
                <span>{formatCurrency(cartSubtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-ink/70">
                <span>Shipping</span>
                <span>{formatCurrency(6)}</span>
              </div>
              <div className="flex items-center justify-between text-lg font-bold text-moss">
                <span>Total</span>
                <span>{formatCurrency(cartSubtotal + 6)}</span>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
};

export default CheckoutPage;
