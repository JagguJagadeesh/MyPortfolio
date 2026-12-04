/**
 * Technology pill. One visual definition for every tag in the portfolio.
 * Quiet mono text on a neutral surface with a hairline border.
 */
export default function Tag({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded border border-border bg-surface-2 px-2 py-0.5 font-mono text-xs text-ink-muted ${className}`}
    >
      {children}
    </span>
  );
}
