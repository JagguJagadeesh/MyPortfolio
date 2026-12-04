import { approachNote, approachSteps } from "../../data/experience.js";
import Reveal from "../ui/Reveal.jsx";

/**
 * The five-step engineering approach, presented as a numbered sequence.
 */
export default function Approach() {
  return (
    <div className="mt-16">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
          How I work
        </p>
        <h3 className="mt-4 text-2xl font-semibold text-ink sm:text-3xl">
          My engineering approach
        </h3>
      </Reveal>

      <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {approachSteps.map((step, index) => (
          <li key={step.number} className="bg-surface p-5 sm:p-6">
            <Reveal delay={index * 0.05}>
              <span className="font-mono text-xs text-accent">{step.number}</span>
              <h4 className="mt-3 text-sm font-semibold text-ink">
                {step.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal delay={0.1}>
        <p className="mt-8 max-w-3xl leading-relaxed text-ink-muted">
          {approachNote}
        </p>
      </Reveal>
    </div>
  );
}
