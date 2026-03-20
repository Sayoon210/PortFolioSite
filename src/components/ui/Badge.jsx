const Badge = ({ children }) => (
  <span className="inline-block bg-surface border border-line rounded-md px-3 py-1 text-sm font-mono text-secondary hover:text-primary hover:border-line transition-colors duration-300">
    {children}
  </span>
);

export default Badge;
