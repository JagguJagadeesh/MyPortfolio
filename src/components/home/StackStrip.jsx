import { stackPreview } from "../../data/profile.js";
import Reveal from "../ui/Reveal.jsx";

export default function StackStrip() {
  return (
    <section aria-label="Technology stack" className="pt-20 pb-24">
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-xs tracking-tight text-ink-faint uppercase">
            Working with
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="flex flex-wrap gap-2">
            {stackPreview.map((tech) => (
              <li key={tech}>
                <span className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-ink-muted transition-colors duration-200 hover:border-accent hover:text-accent">
                  {tech}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
