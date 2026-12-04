import { ArrowRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

import Avatar from "../../assets/myimage.png";
import { profile, socials } from "../../data/profile.js";
import Reveal from "../ui/Reveal.jsx";

const socialIcons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
};

export default function Hero() {
  return (
    <section id="home" className="relative pt-16 pb-20 sm:pt-20 sm:pb-24">
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <Reveal>
              <p className="mb-4 font-mono text-xs tracking-tight text-accent uppercase">
                {profile.title}
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
                {profile.name}
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-4 max-w-lg leading-relaxed text-ink-muted sm:text-lg">
                {profile.headline}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-2 text-xs text-ink-faint">
                {profile.intro}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  View Projects
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  Contact Me
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                {socials.map((social) => {
                  const Icon = socialIcons[social.label];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors duration-200 hover:text-accent"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {social.label}
                    </a>
                  );
                })}
                <a
                  href={profile.resume.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors duration-200 hover:text-accent"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Resume
                </a>
              </div>
            </Reveal>
          </div>

          <div className="hidden lg:block self-center">
            <figure className="w-full max-w-[20rem]">
              <div className="relative rounded-xl border border-border bg-surface p-2">
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={Avatar}
                    alt={profile.name}
                    width={672}
                    height={672}
                    className="aspect-square w-full object-cover object-top"
                  />
                </div>
                <span className="absolute -bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[10px] font-semibold text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                  Open to work
                </span>
              </div>
              <figcaption className="mt-3 flex items-center gap-1.5 font-mono text-xs text-ink-faint">
                <span className="h-3.5 w-3.5 flex shrink-0" />
                {profile.location.display}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
