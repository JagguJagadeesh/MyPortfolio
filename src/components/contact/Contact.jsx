import ContactForm from "./ContactForm.jsx";
import ContactLinks from "./ContactLinks.jsx";
import { useState } from "react";
import { Check } from "lucide-react";

import { profile } from "../../data/profile.js";
import Section from "../layout/Section.jsx";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access denied — mailto link still works.
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Get in touch"
      description={`I'm currently looking for a ${profile.careerObjective.roles[0]} role and related positions. ${profile.careerObjective.relocation}.`}
      headingId="contact-heading"
    >
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div>
          <ContactLinks onCopyEmail={copyEmail} />

          <div className="mt-8 rounded-xl border border-border bg-surface-2 p-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Prefer email? Reach me directly at{" "}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-ink underline decoration-border underline-offset-2 transition-colors duration-150 hover:text-accent hover:decoration-accent"
              >
                {profile.email}
              </a>
              {" "}
              or call{" "}
              <a
                href={`tel:${profile.phoneHref}`}
                className="font-medium text-ink underline decoration-border underline-offset-2 transition-colors duration-150 hover:text-accent hover:decoration-accent"
              >
                {profile.phone}
              </a>
              .
            </p>
            {copied && (
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-accent">
                <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                Email copied to clipboard
              </p>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
          <h3 className="font-mono text-xs tracking-tight text-ink-faint">
            Send a message
          </h3>
          <p className="mt-2 mb-5 text-sm leading-relaxed text-ink-muted">
            A short note about the role or project works best.
          </p>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
