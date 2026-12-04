import { useState } from "react";
import { Check, Copy, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

import { profile } from "../../data/profile.js";
import Reveal from "../ui/Reveal.jsx";

const contactItems = [
  {
    id: "email",
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    copyable: true,
    external: false,
  },
  {
    id: "phone",
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    icon: Phone,
    copyable: false,
    external: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/JagguJagadeesh",
    href: profile.github,
    icon: FaGithub,
    copyable: false,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/jagadeesh15",
    href: profile.linkedin,
    icon: FaLinkedin,
    copyable: false,
    external: true,
  },
];

export default function ContactLinks() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be denied — the mailto link still works.
    }
  };

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {contactItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <Reveal key={item.id} delay={index * 0.05}>
            <li className="h-full">
              <div className="group flex h-full items-start justify-between gap-4 rounded-xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-accent/40">
                <a
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex min-w-0 gap-4"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border bg-surface-2 text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-xs tracking-[0.18em] text-ink-faint uppercase">
                      {item.label}
                    </span>
                    <span className="mt-1 block truncate text-sm font-medium text-ink transition-colors duration-200 group-hover:text-accent">
                      {item.value}
                    </span>
                  </span>
                </a>

                {item.copyable && (
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={`Copy email address ${profile.email}`}
                    className="shrink-0 rounded-md border border-border bg-surface-2 p-2 text-ink-faint transition-colors duration-200 hover:text-accent"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>
            </li>
          </Reveal>
        );
      })}
    </ul>
  );
}
