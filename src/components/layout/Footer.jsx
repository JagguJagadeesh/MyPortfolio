import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { Mail } from "lucide-react";

import { profile, socials } from "../../data/profile.js";

const socialIcons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-semibold text-ink">
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-ink-muted">{profile.title}</p>
          </div>

          <div className="flex items-center gap-2">
            {socials.map((social) => {
              const Icon = socialIcons[social.label];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.name} on ${social.label}`}
                  className="grid h-9 w-9 place-items-center rounded-md border border-border bg-surface text-ink-muted transition-colors duration-200 hover:text-accent"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.name}`}
              className="grid h-9 w-9 place-items-center rounded-md border border-border bg-surface text-ink-muted transition-colors duration-200 hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. Built with React and Tailwind CSS.
          </p>
          <p className="font-mono">{profile.location.display}</p>
        </div>
      </div>
    </footer>
  );
}
