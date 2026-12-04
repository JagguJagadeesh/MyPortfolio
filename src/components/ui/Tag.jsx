/**
 * Technology pill. One visual definition for every tag in the portfolio.
 */
export default function Tag({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-ink-muted ${className}`}
    >
      {children}
    </span>
  );
}
