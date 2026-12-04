import { approachNote, approachSteps } from "../../data/experience.js";
import Reveal from "../ui/Reveal.jsx";

export default function Approach() {
  return (
    <div className="mt-12">
      <Reveal>
        <p className="font-mono text-xs tracking-tight text-ink-faint">
          How I work
        </p>
        <h3 className="mt-2 text-lg font-semibold text-ink">
          My engineering approach
        </h3>
      </Reveal>

      <ol className="mt-6 space-y-4">
        {approachSteps.map((step) => (
          <li key={step.number} className="grid gap-1 sm:grid-cols-[2.5rem_1fr] items-start sm:gap-4">
            <span className="font-mono text-xs text-ink-faint tabular-nums">
              {step.number}
            </span>
            <div>
              <h4 className="text-sm font-semibold text-ink">{step.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <Reveal>
        <p className="mt-6 text-sm leading-relaxed text-ink-muted">
          {approachNote}
        </p>
      </Reveal>
    </div>
  );
}
