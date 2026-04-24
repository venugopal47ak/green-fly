const QuantitySelector = ({ quantity, onDecrease, onIncrease }) => (
  <div className="inline-flex items-center rounded-full border border-moss/10 bg-white p-1 shadow-card">
    <button
      type="button"
      onClick={onDecrease}
      className="h-9 w-9 rounded-full text-lg font-semibold text-moss transition hover:bg-[#f6eab8]"
    >
      -
    </button>
    <span className="min-w-10 text-center text-sm font-semibold text-ink">
      {quantity}
    </span>
    <button
      type="button"
      onClick={onIncrease}
      className="h-9 w-9 rounded-full text-lg font-semibold text-moss transition hover:bg-[#f6eab8]"
    >
      +
    </button>
  </div>
);

export default QuantitySelector;
