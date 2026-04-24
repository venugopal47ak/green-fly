const Container = ({ children, className = '' }) => (
  <div className={`mx-auto w-full max-w-7xl ${className}`}>{children}</div>
);

export default Container;
