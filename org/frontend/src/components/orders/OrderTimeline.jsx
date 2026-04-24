import { Check, CircleDotDashed, Truck } from 'lucide-react';

const iconMap = {
  Pending: CircleDotDashed,
  Shipped: Truck,
  Delivered: Check,
};

const states = ['Pending', 'Shipped', 'Delivered'];

const OrderTimeline = ({ status }) => (
  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-3">
    {states.map((step, index) => {
      const Icon = iconMap[step];
      const active = states.indexOf(status) >= index;

      return (
        <div key={step} className="flex items-center gap-3 sm:flex-1">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-full ${
              active ? 'bg-ink text-ivory' : 'bg-[#efe3d2] text-ink/35'
            }`}
          >
            <Icon size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink">{step}</p>
            <p className="text-xs text-ink/55">
              {active ? 'Reached' : 'Awaiting update'}
            </p>
          </div>
          {index !== states.length - 1 ? (
            <div className="hidden h-px flex-1 bg-[#e1d2bf] sm:block" />
          ) : null}
        </div>
      );
    })}
  </div>
);

export default OrderTimeline;
