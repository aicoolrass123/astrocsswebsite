const Reveal = ({ children, className = "", delay = 0 }) => (
  <div
    className={`reveal ${className}`}
    style={{ "--reveal-delay": `${delay}s` }}
  >
    {children}
  </div>
);

export default Reveal;
