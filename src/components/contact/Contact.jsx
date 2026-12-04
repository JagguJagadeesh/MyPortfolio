import ContactForm from "./ContactForm.jsx";
import ContactLinks from "./ContactLinks.jsx";
import { profile } from "../../data/profile.js";
import Section from "../layout/Section.jsx";

export default function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Get in touch"
      description={`I'm currently looking for ${profile.careerObjective.roles[0].toLowerCase()} and related roles. ${profile.careerObjective.relocation}.`}
      headingId="contact-heading"
    >
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <ContactLinks />

          <div className="mt-8 rounded-xl border border-border bg-surface-2 p-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Prefer email? Reach me directly at{" "}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-ink underline decoration-border underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
              >
                {profile.email}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:${profile.phoneHref}`}
                className="font-medium text-ink underline decoration-border underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
              >
                {profile.phone}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
          <h3 className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
            Send a message
          </h3>
          <p className="mt-3 mb-6 text-sm leading-relaxed text-ink-muted">
            A short note about the role or the project works best.
          </p>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
