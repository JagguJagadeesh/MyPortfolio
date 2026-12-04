import { Copy, Mail, Phone } from "lucide-react";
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

export default function ContactLinks({ onCopyEmail }) {
  return (
    <ul className="border-t border-border">
      {contactItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <Reveal key={item.id} delay={index * 0.05}>
            <li className="border-b border-border">
              <div className="group flex items-center gap-3 py-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border bg-surface-2 text-ink-muted">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <a
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex min-w-0 flex-1 items-baseline gap-3"
                >
                  <span className="shrink-0 font-mono text-xs text-ink-faint">
                    {item.label}
                  </span>
                  <span className="min-w-0 truncate text-sm text-ink transition-colors duration-150 group-hover:text-accent">
                    {item.value}
                  </span>
                </a>

                {item.copyable && (
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    aria-label={`Copy email address ${profile.email}`}
                    className="shrink-0 rounded-md border border-border bg-surface-2 p-2 text-ink-faint transition-colors duration-150 hover:text-accent"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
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
