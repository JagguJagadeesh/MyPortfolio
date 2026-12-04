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
    <footer className="border-t border-border py-10">
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs font-semibold tracking-tight text-ink">
              {profile.name}
            </p>
            <p className="mt-1 text-xs text-ink-faint">{profile.title}</p>
          </div>

          <div className="flex items-center gap-4">
            {socials.map((social) => {
              const Icon = socialIcons[social.label];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.name} on ${social.label}`}
                  className="rounded-md border border-border bg-surface p-2 text-ink-muted transition-colors duration-200 hover:text-accent"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.name}`}
              className="rounded-md border border-border bg-surface p-2 text-ink-muted transition-colors duration-200 hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="mt-6 text-xs text-ink-faint">
          © {year} {profile.name}.
        </p>
      </div>
    </footer>
  );
}
