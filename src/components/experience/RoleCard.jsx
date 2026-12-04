import Meta from "../ui/Meta.jsx";
import Reveal from "../ui/Reveal.jsx";

export default function RoleCard({ role, index }) {
  return (
    <Reveal delay={index * 0.05}>
      <article className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <h3 className="text-base font-semibold text-ink sm:text-lg">
            {role.title}
          </h3>
          <p className="shrink-0 font-mono text-xs text-ink-faint tabular-nums">
            {role.period}
          </p>
        </div>
        <div className="mt-1.5">
          <Meta items={[role.company, role.location]} />
        </div>
        <p className="mt-4 leading-relaxed text-ink-muted">{role.summary}</p>
        <ul className="mt-5 space-y-2.5">
          {role.responsibilities.map((item) => (
            <li key={item} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
              <span
                aria-hidden="true"
                className="mt-1 h-1 w-1 shrink-0 rounded-full bg-ink-faint/40"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}
