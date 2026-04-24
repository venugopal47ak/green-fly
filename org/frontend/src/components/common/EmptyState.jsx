const EmptyState = ({ title, description, action }) => (
  <div className="section-shell px-6 py-12 text-center">
    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
      Nothing here yet
    </p>
    <h3 className="mt-4 font-display text-3xl text-ink">{title}</h3>
    <p className="mx-auto mt-3 max-w-xl subtle-copy">{description}</p>
    {action ? <div className="mt-6">{action}</div> : null}
  </div>
);

export default EmptyState;
