import Reveal from "../ui/Reveal.jsx";

export default function RoleCard({ role, index }) {
  const isProfessional = role.type === "professional";

  return (
    <Reveal delay={index * 0.05}>
      <article className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span
              className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[10px] tracking-tight uppercase ${
                isProfessional
                  ? "border-accent/40 bg-accent-soft text-accent"
                  : "border-border bg-surface-2 text-ink-faint"
              }`}
            >
              {role.typeLabel}
            </span>
            <h3 className="mt-2.5 text-base font-semibold text-ink sm:text-lg">
              {role.title}
            </h3>
            <p className="mt-1 text-xs text-ink-faint">
              {role.company} · {role.location}
            </p>
          </div>
          <p className="shrink-0 font-mono text-xs text-ink-faint">
            {role.period}
          </p>
        </div>
        <p className="mt-4 leading-relaxed text-ink-muted">{role.summary}</p>
        <ul className="mt-5 space-y-2.5">
          {role.responsibilities.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
              <span
                aria-hidden="true"
                className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}
