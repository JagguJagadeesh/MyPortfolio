import { skillGroups } from "../../data/skills.js";
import Section from "../layout/Section.jsx";
import Tag from "../ui/Tag.jsx";
import Reveal from "../ui/Reveal.jsx";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="Stack categories, not percentages"
      description="I don't use skill bars — a percentage implies a level of expertise I haven't claimed. These are grouped by how I actually work with them."
      headingId="skills-heading"
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
        {skillGroups.map((group) => (
          <Reveal
            key={group.id}
            className="rounded-xl border border-border bg-surface p-5 sm:p-6"
          >
            <div className="flex flex-col gap-4">
              <p className="font-mono text-xs tracking-tight text-accent uppercase">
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
