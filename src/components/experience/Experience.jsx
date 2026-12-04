import { Trophy } from "lucide-react";

import { achievements, roles } from "../../data/experience.js";
import Approach from "./Approach.jsx";
import Reveal from "../ui/Reveal.jsx";
import RoleCard from "./RoleCard.jsx";
import Section from "../layout/Section.jsx";

export default function Experience() {
  const professional = roles.filter((role) => role.type === "professional");
  const personal = roles.filter((role) => role.type === "personal");

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've built things"
      description="Professional client work and independent projects, kept separate so it&apos;s clear which is which."
      headingId="experience-heading"
    >
      <div className="flex flex-col gap-10">
        {professional.map((role, index) => (
          <RoleCard key={role.id} role={role} index={index} />
        ))}

        {/* Achievement highlight — genuine award, no inflated statistics. */}
        {achievements.map((achievement, index) => (
          <Reveal key={achievement.id} delay={index * 0.05}>
            <article className="overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="grid gap-6 sm:grid-cols-[13rem_1fr] sm:items-center">
                <img
                  src={achievement.image}
                  alt={`${achievement.organization} hackathon team receiving a prize`}
                  width={736}
                  height={545}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />

                <div className="p-6 sm:p-8">
                  <p className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-accent uppercase">
                    <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                    {achievement.position}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-ink">
                    {achievement.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-faint">
                    {achievement.organization} · {achievement.year}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    {achievement.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {achievement.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-ink-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Personal projects */}
      <div className="mt-16">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.18em] text-ink-faint uppercase">
            Personal projects
          </p>
        </Reveal>

        <div className="mt-6 flex flex-col gap-10">
          {personal.map((role, index) => (
            <RoleCard key={role.id} role={role} index={index} />
          ))}
        </div>
      </div>

      <Approach />
    </Section>
  );
}
