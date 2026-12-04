import { ArrowRight, Download, MapPin } from "lucide-react";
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
    <section
      id="home"
      className="relative flex items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Primary column */}
          <div>
            <Reveal>
              <p className="mb-6 font-mono text-xs tracking-[0.18em] text-accent uppercase">
                {profile.title}
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="text-4xl leading-[1.05] font-semibold text-balance text-ink sm:text-5xl lg:text-6xl">
                {profile.name}
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
                {profile.headline}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-4 max-w-xl leading-relaxed text-ink-muted">
                {profile.intro}
              </p>
            </Reveal>

            {/* Calls to action */}
            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast transition-opacity duration-200 hover:opacity-90"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  Contact Me
                </a>
                <a
                  href={profile.resume.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-1 py-3 text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-accent"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Resume
                </a>
              </div>
            </Reveal>

            {/* Social links */}
            <Reveal delay={0.25}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                {socials.map((social) => {
                  const Icon = socialIcons[social.label];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-ink-muted transition-colors duration-200 hover:text-accent"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {social.label}
                    </a>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Portrait column */}
          <Reveal delay={0.15} className="justify-self-center lg:justify-self-end">
            <figure className="w-full max-w-[19rem] sm:max-w-sm">
              <div className="relative rounded-2xl border border-border bg-surface p-2">
                <div className="overflow-hidden rounded-xl bg-surface-2">
                  <img
                    src={Avatar}
                    alt={`Illustration of ${profile.name}`}
                    width={672}
                    height={672}
                    className="aspect-square w-full object-cover object-top"
                  />
                </div>

                <span className="absolute -bottom-3 left-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  Open to work
                </span>
              </div>

              <figcaption className="mt-5 flex items-center gap-2 font-mono text-xs text-ink-faint">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.location.display}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
