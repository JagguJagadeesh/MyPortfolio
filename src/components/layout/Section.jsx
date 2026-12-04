import SectionHeading from "../ui/SectionHeading.jsx";

/**
 * Section shell — consistent padding, hairline separator and content width.
 */
export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  headingId,
}) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`border-t border-border py-20 sm:py-28 ${className}`}
    >
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-6 lg:px-8">
        {(eyebrow || title) && (
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            id={headingId}
          />
        )}
        {children}
      </div>
    </section>
  );
}
