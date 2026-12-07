import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Bot,
  Cpu,
} from "lucide-react";
import { profile } from "../data/profile";

const SKILL_CATEGORIES = [
  { key: "languages", title: "Languages", color: "accent", Icon: Code2 },
  { key: "frontend", title: "Frontend", color: "gold", Icon: Layout },
  { key: "backend", title: "Backend", color: "accent", Icon: Server },
  { key: "databases", title: "Databases", color: "gold", Icon: Database },
  {
    key: "deployment",
    title: "Deployment & Tools",
    color: "accent",
    Icon: Wrench,
  },
  { key: "automation", title: "Automation & AI", color: "gold", Icon: Bot },
  { key: "fundamentals", title: "Fundamentals", color: "accent", Icon: Cpu },
];

export default function SkillsSection() {
  const skills = profile?.skills || {};

  return (
    <section
      id="skills"
      className="section bg-surface relative overflow-hidden"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true, amount: "some" }}
          className="section-header"
        >
          <h2 id="skills-heading" className="section-title">
            Tech Stack
          </h2>
          <div className="section-divider" />
          <p
            className="section-description"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Technologies and systems I use to engineer reliable, scalable
            applications.
          </p>
        </motion.div>

        {/* Skills Category Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map(({ key, title, color, Icon }, index) => {
            const items = Array.isArray(skills[key]) ? skills[key] : [];
            if (items.length === 0) return null;

            const isGold = color === "gold";
            const accentColor = isGold
              ? "var(--color-accent-secondary)"
              : "var(--color-accent-primary)";
            const iconBg = isGold
              ? "color-mix(in srgb, var(--color-accent-secondary) 14%, transparent)"
              : "var(--color-accent-primary-light)";

            return (
              <motion.article
                key={key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.07, 0.35),
                  ease: "easeOut",
                }}
                className="card group relative overflow-hidden flex flex-col"
              >
                {/* Top Accent Bar */}
                <div
                  aria-hidden="true"
                  className="h-1 w-full"
                  style={{
                    background: `linear-gradient(90deg, ${accentColor}, transparent 85%)`,
                  }}
                />

                <div className="p-6 flex-1 flex flex-col">
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
                        style={{
                          backgroundColor: iconBg,
                          color: accentColor,
                        }}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.8} />
                      </div>
                      <h3
                        className="text-lg font-bold truncate"
                        style={{ color: "var(--color-text-primary)" }}
                      >
                        {title}
                      </h3>
                    </div>

                    <span
                      className="font-mono text-[11px] px-2 py-0.5 rounded-md shrink-0"
                      style={{
                        backgroundColor: "var(--color-surface-elevated)",
                        color: "var(--color-text-muted)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      {String(items.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Skill Pills */}
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill, skillIndex) => (
                      <motion.span
                        key={`${skill}-${skillIndex}`}
                        initial={{ opacity: 0, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.25,
                          delay: Math.min(0.05 + skillIndex * 0.025, 0.3),
                        }}
                        className="skill-tag font-mono text-xs"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Bottom Hover Glow Line */}
                <div
                  aria-hidden="true"
                  className="h-px w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
                  }}
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
