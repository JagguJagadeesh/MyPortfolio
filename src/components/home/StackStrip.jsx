import { stackPreview } from "../../data/profile.js";
import Reveal from "../ui/Reveal.jsx";
import Tag from "../ui/Tag.jsx";

export default function StackStrip() {
  return (
    <section aria-label="Technology stack" className="pb-20 sm:pb-24">
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-xs tracking-tight text-ink-faint">
            Working with
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="flex flex-wrap gap-2">
            {stackPreview.map((tech) => (
              <li key={tech}>
                <Tag className="transition-colors duration-150 hover:border-accent/40 hover:text-ink">
                  {tech}
                </Tag>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
