import { ArrowUpRight, Bot } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import { featuredProject } from "../../data/projects.js";
import Reveal from "../ui/Reveal.jsx";
import Tag from "../ui/Tag.jsx";

function ContributionList({ title, items }) {
  return (
    <div>
      <h4 className="font-mono text-xs tracking-tight text-accent uppercase">
        {title}
      </h4>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
            <span
              aria-hidden="true"
              className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent"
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
      <article className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-8">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs tracking-tight text-accent uppercase">
              {featuredProject.eyebrow}
            </p>
            <h3 className="text-xl font-semibold text-ink sm:text-2xl">
              {featuredProject.title}
            </h3>
            <p className="mt-1 text-xs text-ink-faint">
              {featuredProject.tagline}
            </p>
            <p className="mt-3 max-w-xl leading-relaxed text-ink-muted">
              {featuredProject.description}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start">
              <a
                href={featuredProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                View live app
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={featuredProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                Backend repository
              </a>
            </div>
          </div>
          <div className="hidden lg:block overflow-hidden rounded-lg border border-border bg-surface-2">
            <img
              src={featuredProject.image}
              alt="FocusMate application interface"
              width={631}
              height={378}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <ContributionList
            title="Backend & deployment"
            items={featuredProject.backendContributions}
          />
          <ContributionList title="Features" items={featuredProject.features} />
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <div className="flex gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border bg-surface-2 text-accent">
              <Bot className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h4 className="text-sm font-semibold text-ink">
                {aiFeature.title}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {aiFeature.description}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <p className="mb-3 font-mono text-xs tracking-tight text-ink-faint uppercase">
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
