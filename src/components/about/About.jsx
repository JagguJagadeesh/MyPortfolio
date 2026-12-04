import { Briefcase, GraduationCap, MapPin } from "lucide-react";

import { profile } from "../../data/profile.js";
import Reveal from "../ui/Reveal.jsx";
import Section from "../layout/Section.jsx";

const paragraphs = [
  "I'm an early-career software engineer interested in backend engineering and full-stack development. I enjoy understanding how systems work behind the scenes — the databases, APIs and deployment infrastructure that hold up the interfaces people use — and solving technical problems with practical solutions.",
  "I've built websites for real clients at Galacticos Media and independently developed full-stack applications end to end. I like exploring different technologies and finding cost-effective ways to solve engineering problems, which is why I've shipped applications on Vercel, Render, Hostinger and Cloudflare Pages.",
  "I believe in understanding the problem before choosing the technology, and I'm continuously improving my understanding of backend architecture, databases, APIs, deployment and software engineering practices.",
];

const facts = [
  {
    icon: MapPin,
    label: "Location",
    value: profile.location.display,
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: "B.Tech CSE — Internet of Things (CSE-IoT), 2025",
    detail: profile.education.institution,
  },
  {
    icon: Briefcase,
    label: "Looking for",
    value: "Junior Backend Developer, Node.js Developer, Software Engineer, Backend-Focused Full-Stack Developer",
    detail: "Open to relocation to Bengaluru and Hyderabad",
  },
];

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title="Working with code, not just for it"
      headingId="about-heading"
    >
      <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        {/* Text column */}
        <div>
          {paragraphs.map((paragraph, index) => (
            <Reveal key={index} delay={index * 0.05}>
              <p className="mb-6 leading-relaxed text-ink-muted last:mb-0">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Facts column */}
        <div className="flex flex-col gap-4">
          {facts.map((fact, index) => {
            const Icon = fact.icon;
            return (
              <Reveal key={fact.label} delay={index * 0.05}>
                <div className="h-full rounded-xl border border-border bg-surface p-4 sm:p-5">
                  <p className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-ink-faint uppercase">
                    <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {fact.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed font-medium text-ink">
                    {fact.value}
                  </p>
                  {fact.detail && (
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {fact.detail}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
