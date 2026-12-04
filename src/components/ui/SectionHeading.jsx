import Reveal from "./Reveal.jsx";

/**
 * Consistent section header: numbered mono eyebrow, display heading and an
 * optional supporting line.
 */
export default function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <Reveal className="mb-12 sm:mb-16">
      <p className="mb-4 font-mono text-xs tracking-[0.18em] text-accent uppercase">
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl sm:text-4xl font-semibold text-ink">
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
