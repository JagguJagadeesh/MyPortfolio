/**
 * Dot-separated meta line — the portfolio's one recurring detail.
 *
 * Items render inline as `2025 · Client project · Next.js · Live`, wrapping
 * the way text wraps. An item may be `{ label, accent }` to tint that one
 * segment with the accent colour.
 */
export default function Meta({ items, className = "" }) {
  return (
    <p className={`font-mono text-xs leading-relaxed text-ink-faint ${className}`}>
      {items.map((item, index) => {
        const label = typeof item === "string" ? item : item.label;
        const isAccent = typeof item === "object" && item.accent;

        return (
          <span key={`${label}-${index}`}>
            {index > 0 && (
              <span aria-hidden="true" className="px-1 text-ink-faint/50">
                ·
              </span>
            )}
            <span className={isAccent ? "text-accent" : undefined}>{label}</span>
          </span>
        );
      })}
    </p>
  );
}
