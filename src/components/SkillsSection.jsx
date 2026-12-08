import { useMemo, useState } from "react";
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

const REQUIRED_LANGUAGES = ["Python", "Java"];

function mergeUniqueSkills(existing = [], required = []) {
  const seen = new Set(existing.map((item) => item.toLowerCase()));
  const additions = required.filter((item) => !seen.has(item.toLowerCase()));
  return [...additions, ...existing];
}

export default function SkillsSection() {
  const { categories, flatSkills } = useMemo(() => {
    const rawSkills = profile?.skills || {};

    const resolvedCategories = SKILL_CATEGORIES.map((category) => {
      const baseItems = Array.isArray(rawSkills[category.key])
        ? rawSkills[category.key]
        : [];
      const items =
        category.key === "languages"
          ? mergeUniqueSkills(baseItems, REQUIRED_LANGUAGES)
          : baseItems;

      return { ...category, items };
    }).filter((category) => category.items.length > 0);

    const all = resolvedCategories.flatMap((cat) =>
      cat.items.map((name) => ({
        name,
        categoryKey: cat.key,
        categoryTitle: cat.title,
        color: cat.color,
        Icon: cat.Icon,
      })),
    );

    return { categories: resolvedCategories, flatSkills: all };
  }, []);

  const [activeSkill, setActiveSkill] = useState(() => flatSkills[0] || null);

  if (!categories.length) return null;

  const midpoint = Math.ceil(flatSkills.length / 2);
  const topTrack = flatSkills.slice(0, midpoint);
  const bottomTrack = flatSkills.slice(midpoint);

  const activeCategory =
    categories.find((c) => c.key === activeSkill?.categoryKey) || categories[0];
  const isGold = activeCategory.color === "gold";
  const accentColor = isGold
    ? "var(--color-accent-secondary)"
    : "var(--color-accent-primary)";
  const accentTint = isGold
    ? "color-mix(in srgb, var(--color-accent-secondary) 14%, transparent)"
    : "var(--color-accent-primary-light)";

  return (
    <section
      id="skills"
      className="section relative overflow-hidden"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          viewport={{ once: true, amount: "some" }}
          className="section-header !mb-12"
        >
          <h2 id="skills-heading" className="section-title">
            Tech Stack
          </h2>
          <div className="section-divider" />
          <p
            className="section-description"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Select any technology across the stream to inspect its architectural
            domain.
          </p>
        </motion.div>

        {/* Kinetic Dual-Ribbon Stream */}
        <div
          className="relative py-6 mb-10 rounded-3xl overflow-hidden"
          style={{
            backgroundColor: "var(--color-surface-elevated)",
            border: "1px solid var(--color-border)",
          }}
        >
          {/* Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 z-10"
            style={{
              background:
                "linear-gradient(90deg, var(--color-surface-elevated), transparent)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 z-10"
            style={{
              background:
                "linear-gradient(270deg, var(--color-surface-elevated), transparent)",
            }}
          />

          {/* Track 1: Leftward Stream */}
          <div className="flex overflow-hidden mb-3.5">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                ease: "linear",
                duration: 28,
              }}
              className="flex gap-3 shrink-0 pr-3"
            >
              {[...topTrack, ...topTrack].map((item, idx) => {
                const selected = activeSkill?.name === item.name;
                const itemAccent =
                  item.color === "gold"
                    ? "var(--color-accent-secondary)"
                    : "var(--color-accent-primary)";

                return (
                  <button
                    key={`top-${item.name}-${idx}`}
                    type="button"
                    onMouseEnter={() => setActiveSkill(item)}
                    onClick={() => setActiveSkill(item)}
                    className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full font-mono text-xs sm:text-sm whitespace-nowrap transition-transform duration-150 hover:scale-105 cursor-pointer"
                    style={{
                      backgroundColor: selected
                        ? itemAccent
                        : "var(--color-surface)",
                      color: selected
                        ? "var(--color-text-inverse)"
                        : "var(--color-text-primary)",
                      border: `1px solid ${
                        selected ? itemAccent : "var(--color-border)"
                      }`,
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor: selected
                          ? "var(--color-text-inverse)"
                          : itemAccent,
                      }}
                    />
                    <span className="font-semibold">{item.name}</span>
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* Track 2: Rightward Stream */}
          {bottomTrack.length > 0 && (
            <div className="flex overflow-hidden">
              <motion.div
                animate={{ x: ["-50%", "0%"] }}
                transition={{
                  repeat: Infinity,
                  ease: "linear",
                  duration: 32,
                }}
                className="flex gap-3 shrink-0 pr-3"
              >
                {[...bottomTrack, ...bottomTrack].map((item, idx) => {
                  const selected = activeSkill?.name === item.name;
                  const itemAccent =
                    item.color === "gold"
                      ? "var(--color-accent-secondary)"
                      : "var(--color-accent-primary)";

                  return (
                    <button
                      key={`bottom-${item.name}-${idx}`}
                      type="button"
                      onMouseEnter={() => setActiveSkill(item)}
                      onClick={() => setActiveSkill(item)}
                      className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full font-mono text-xs sm:text-sm whitespace-nowrap transition-transform duration-150 hover:scale-105 cursor-pointer"
                      style={{
                        backgroundColor: selected
                          ? itemAccent
                          : "var(--color-surface)",
                        color: selected
                          ? "var(--color-text-inverse)"
                          : "var(--color-text-primary)",
                        border: `1px solid ${
                          selected ? itemAccent : "var(--color-border)"
                        }`,
                      }}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          backgroundColor: selected
                            ? "var(--color-text-inverse)"
                            : itemAccent,
                        }}
                      />
                      <span className="font-semibold">{item.name}</span>
                    </button>
                  );
                })}
              </motion.div>
            </div>
          )}
        </div>

        {/* Interactive Stage + Domain Orbit Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Active Focus Stage */}
          <div
            className="lg:col-span-5 rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            style={{
              backgroundColor: "var(--color-surface-elevated)",
              border: `1px solid ${accentColor}`,
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <span
                  className="px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider font-semibold"
                  style={{
                    backgroundColor: accentTint,
                    color: accentColor,
                  }}
                >
                  {activeCategory.title}
                </span>

                <activeCategory.Icon
                  className="w-5 h-5"
                  style={{ color: accentColor }}
                />
              </div>

              <div
                className="text-3xl sm:text-4xl font-bold tracking-tight mb-2"
                style={{ color: "var(--color-text-primary)" }}
              >
                {activeSkill?.name}
              </div>

              <p
                className="font-mono text-xs"
                style={{ color: "var(--color-text-muted)" }}
              >
                Part of {activeCategory.title} ({activeCategory.items.length}{" "}
                technologies in layer)
              </p>
            </div>

            {/* Sibling Chips in Same Layer */}
            <div
              className="mt-6 pt-5 flex flex-wrap gap-1.5"
              style={{ borderTop: "1px solid var(--color-border)" }}
            >
              {activeCategory.items.map((sibling) => {
                const isCurrent = sibling === activeSkill?.name;
                return (
                  <button
                    key={sibling}
                    type="button"
                    onClick={() =>
                      setActiveSkill({
                        name: sibling,
                        categoryKey: activeCategory.key,
                        categoryTitle: activeCategory.title,
                        color: activeCategory.color,
                        Icon: activeCategory.Icon,
                      })
                    }
                    className="px-2.5 py-1 rounded-md font-mono text-xs cursor-pointer transition-colors"
                    style={{
                      backgroundColor: isCurrent
                        ? accentTint
                        : "var(--color-surface)",
                      color: isCurrent
                        ? accentColor
                        : "var(--color-text-secondary)",
                      border: `1px solid ${
                        isCurrent ? accentColor : "var(--color-border)"
                      }`,
                    }}
                  >
                    {sibling}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Domain Node Constellation */}
          <div className="lg:col-span-7 flex flex-wrap content-center gap-3">
            {categories.map((cat) => {
              const isLayerActive = cat.key === activeCategory.key;
              const catAccent =
                cat.color === "gold"
                  ? "var(--color-accent-secondary)"
                  : "var(--color-accent-primary)";
              const catTint =
                cat.color === "gold"
                  ? "color-mix(in srgb, var(--color-accent-secondary) 12%, transparent)"
                  : "var(--color-accent-primary-light)";

              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() =>
                    setActiveSkill({
                      name: cat.items[0],
                      categoryKey: cat.key,
                      categoryTitle: cat.title,
                      color: cat.color,
                      Icon: cat.Icon,
                    })
                  }
                  className="flex-1 min-w-[165px] text-left p-4 rounded-2xl transition-all duration-200 cursor-pointer flex items-center gap-3.5"
                  style={{
                    backgroundColor: isLayerActive
                      ? catTint
                      : "var(--color-surface-elevated)",
                    border: `1px solid ${
                      isLayerActive ? catAccent : "var(--color-border)"
                    }`,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: "var(--color-surface)",
                      color: catAccent,
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <cat.Icon className="w-4 h-4" />
                  </div>

                  <div className="min-w-0">
                    <div
                      className="text-sm font-bold truncate"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {cat.title}
                    </div>
                    <div
                      className="font-mono text-[11px]"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {cat.items.length} nodes
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
