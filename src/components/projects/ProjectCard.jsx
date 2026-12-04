import { ArrowUpRight } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import Tag from "../ui/Tag.jsx";

const statusStyles = {
  live: "border-accent/40 bg-accent-soft text-accent",
  "in-development":
    "border-amber-500/40 bg-amber-500/10 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400",
};

export default function ProjectCard({ project, index }) {
  const isLive = project.status === "live";

  return (
    <Reveal delay={index * 0.05}>
      <article className="group flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-accent/40">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-ink">{project.title}</h3>
          <span
            className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] tracking-tight uppercase ${statusStyles[project.status]}`}
          >
            {project.statusLabel}
          </span>
        </div>
        <p className="mt-1.5 font-mono text-xs text-ink-faint">
          {project.context}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
          {project.description}
        </p>
        {project.notes && project.notes.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {project.notes.map((note) => (
              <li key={note} className="flex gap-2 text-xs leading-relaxed text-ink-faint">
                <span
                  aria-hidden="true"
                  className="mt-1 h-1 w-1 shrink-0 rounded-full bg-ink-faint"
                />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1 border-t border-border pt-3 text-xs font-medium text-ink transition-colors duration-200 group-hover:text-accent"
        >
          {isLive ? "Visit website" : "View preview"}
          <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5" aria-hidden="true" />
          <span className="sr-only">{`${project.title} — ${isLive ? "visit website" : "view preview"}`}</span>
        </a>
      </article>
    </Reveal>
  );
}
