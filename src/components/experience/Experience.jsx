
import { achievements, roles } from "../../data/experience.js";
import Approach from "./Approach.jsx";
import Reveal from "../ui/Reveal.jsx";
import RoleCard from "./RoleCard.jsx";
import Section from "../layout/Section.jsx";

export default function Experience() {
  const professional = roles.filter((r) => r.type === "professional");
  const personal = roles.filter((r) => r.type === "personal");

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've built things"
      description="Professional client work and independent projects, kept separate so it's clear which is which."
      headingId="experience-heading"
    >
      <div className="space-y-8">
        {professional.map((role, index) => (
          <RoleCard key={role.id} role={role} index={index} />
        ))}
      </div>

      {achievements.map((achievement, index) => (
        <Reveal key={achievement.id} delay={index * 0.05}>
          <article className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="grid gap-4 border-b border-border p-5 sm:p-6 lg:grid-cols-[14rem_1fr]">
              <img
                src={achievement.image}
                alt={`${achievement.organization} hackathon prize`}
                width={736}
                height={545}
                loading="lazy"
                className="h-32 w-full object-cover sm:h-full"
              />
              <div className="p-4 sm:p-0">
                <p className="font-mono text-xs tracking-tight text-accent uppercase">
                  {achievement.position}
                </p>
                <h3 className="mt-2 text-base font-semibold text-ink">
                  {achievement.title}
                </h3>
                <p className="mt-1 text-xs text-ink-faint">
                  {achievement.organization} · {achievement.year}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {achievement.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {achievement.tags.map((tag) => (
                    <li key={tag}>
                      <span className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-ink-muted">
                        {tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </Reveal>
      ))}

      <div className="mt-12">
        <Reveal>
          <p className="font-mono text-xs tracking-tight text-ink-faint uppercase">
            Personal projects
          </p>
        </Reveal>
        <div className="mt-4 space-y-6">
          {personal.map((role, index) => (
            <RoleCard key={role.id} role={role} index={index} />
          ))}
        </div>
      </div>

      <Approach />
    </Section>
  );
}
