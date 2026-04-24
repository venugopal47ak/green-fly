import { useAppContext } from '../../hooks/useAppContext';
import OrderTimeline from '../../components/orders/OrderTimeline';
import { orderStatuses } from '../../data/mockData';
import { formatCurrency } from '../../utils/currency';

const AdminOrdersPage = () => {
  const { orders, updateOrderStatus } = useAppContext();

  return (
    <div className="space-y-6">
      <div className="section-shell p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
          Order tracking
        </p>
        <h1 className="mt-4 font-display text-4xl text-ink">Track customer orders</h1>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <article key={order.id} className="section-shell p-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-clay">
                  {order.id}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-ink">{order.customer}</h2>
                <p className="mt-1 text-sm text-ink/60">
                  Placed on {order.placedAt} • {formatCurrency(order.total)}
                </p>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-ink">
                  Update status
                </span>
                <select
                  value={order.status}
                  onChange={(event) =>
                    updateOrderStatus(order.id, event.target.value)
                  }
                  className="input-field min-w-44"
                >
                  {orderStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="mt-6">
              <OrderTimeline status={order.status} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default AdminOrdersPage;
