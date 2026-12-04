import Reveal from "./Reveal.jsx";

/**
 * Consistent section header: quiet mono eyebrow (accent-tinted), bold h2 with
 * a border-b hairline underneath, and an optional supporting line.
 */
export default function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <Reveal className="mb-12 sm:mb-16">
      {eyebrow && (
        <p className="mb-4 font-mono text-xs tracking-tight text-ink-faint">
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="text-3xl sm:text-4xl font-semibold text-ink border-b border-border pb-3">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
    </Reveal>
  );
}
