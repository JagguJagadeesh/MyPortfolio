import { skillGroups } from "../../data/skills.js";
import Reveal from "../ui/Reveal.jsx";
import Section from "../layout/Section.jsx";
import Tag from "../ui/Tag.jsx";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="Stack categories, not percentages"
      description="I don&apos;t use skill bars — a percentage implies a level of expertise I haven&apos;t claimed. These are grouped by how I actually work with them."
      headingId="skills-heading"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
        {skillGroups.map((group) => (
          <Reveal
            key={group.id}
            className="rounded-xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="flex flex-col gap-5">
              <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
                {group.label}
              </p>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
