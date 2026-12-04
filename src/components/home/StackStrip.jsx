import { stackPreview } from "../../data/profile.js";
import Reveal from "../ui/Reveal.jsx";

/**
 * Small technology preview that sits below the hero.
 */
export default function StackStrip() {
  return (
    <section aria-label="Technology stack" className="pb-20 sm:pb-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-xs tracking-[0.18em] text-ink-faint uppercase">
            Working with
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="flex flex-wrap gap-x-2 gap-y-2">
            {stackPreview.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-ink-muted transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                {tech}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
