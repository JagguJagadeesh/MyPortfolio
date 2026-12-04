import { ArrowUpRight, Bot } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import { featuredProject } from "../../data/projects.js";
import Reveal from "../ui/Reveal.jsx";
import Tag from "../ui/Tag.jsx";

function ContributionList({ title, items }) {
  return (
    <div>
      <h4 className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
        {title}
      </h4>
      <ul className="mt-4 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
            <span
              aria-hidden="true"
              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FeaturedProject() {
  const { aiFeature } = featuredProject;

  return (
    <Reveal>
      <article className="overflow-hidden rounded-2xl border border-accent/30 bg-surface">
        {/* Header band */}
        <div className="grid gap-8 border-b border-border p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
              {featuredProject.eyebrow}
            </p>

            <h3 className="mt-4 text-3xl font-semibold text-ink sm:text-4xl">
              {featuredProject.title}
            </h3>
            <p className="mt-2 text-base text-ink-muted">{featuredProject.tagline}</p>

            <p className="mt-6 max-w-xl leading-relaxed text-ink-muted">
              {featuredProject.description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={featuredProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast transition-opacity duration-200 hover:opacity-90"
              >
                View live app
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={featuredProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                <FaGithub className="h-4 w-4" aria-hidden="true" />
                Backend repository
              </a>
            </div>
          </div>

          {/* Preview image */}
          <div className="overflow-hidden rounded-xl border border-border bg-surface-2">
            <img
              src={featuredProject.image}
              alt="FocusMate application interface showing the task calendar and focus tools"
              width={631}
              height={378}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Detail grid */}
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:gap-12">
          <ContributionList
            title="Backend & deployment"
            items={featuredProject.backendContributions}
          />
          <ContributionList title="Features" items={featuredProject.features} />
        </div>

        {/* AI ChatMate */}
        <div className="border-t border-border bg-surface-2 p-6 sm:p-8">
          <div className="flex gap-4">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border bg-surface text-accent">
              <Bot className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h4 className="text-base font-semibold text-ink">
                {aiFeature.title}
              </h4>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
                {aiFeature.description}
              </p>
            </div>
          </div>
        </div>

        {/* Tech tags */}
        <div className="border-t border-border p-6 sm:p-8">
          <p className="mb-4 font-mono text-xs tracking-[0.18em] text-ink-faint uppercase">
            Stack
          </p>
          <ul className="flex flex-wrap gap-2">
            {featuredProject.tech.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}
