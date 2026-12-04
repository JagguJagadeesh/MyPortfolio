import Reveal from "../ui/Reveal.jsx";

/**
 * A single role entry. The `professional` vs `personal` distinction is carried
 * by an explicit label rather than left to inference.
 */
export default function RoleCard({ role, index }) {
  const isProfessional = role.type === "professional";

  return (
    <Reveal delay={index * 0.05}>
      <article className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span
              className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs tracking-[0.14em] uppercase ${
                isProfessional
                  ? "border-accent/40 bg-accent-soft text-accent"
                  : "border-border bg-surface-2 text-ink-faint"
              }`}
            >
              {role.typeLabel}
            </span>

            <h3 className="mt-4 text-xl font-semibold text-ink sm:text-2xl">
              {role.title}
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              {role.company} · {role.location}
            </p>
          </div>

          <p className="shrink-0 font-mono text-xs text-ink-faint sm:pt-1">
            {role.period}
          </p>
        </div>

        <p className="mt-5 leading-relaxed text-ink-muted">{role.summary}</p>

        <ul className="mt-6 flex flex-col gap-3">
          {role.responsibilities.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
              <span
                aria-hidden="true"
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}
