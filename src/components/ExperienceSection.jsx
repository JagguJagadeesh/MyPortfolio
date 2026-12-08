import { useState } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaBriefcase,
  FaCalendarAlt,
  FaChevronRight,
} from "react-icons/fa";
import { profile } from "../data/profile";

function RoleLedgerEntry({ job, index, onSelect }) {
  const descriptions = Array.isArray(job.description) ? job.description : [];
  const technologies = Array.isArray(job.technologies) ? job.technologies : [];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.08, 0.28),
        ease: "easeOut",
      }}
      viewport={{ once: true, amount: "some" }}
      onViewportEnter={() => onSelect(index)}
      className="relative py-8 sm:py-10 first:pt-2 last:pb-2"
    >
      {/* Top Meta Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          {job.type && (
            <span
              className="px-2.5 py-0.5 rounded uppercase tracking-wider text-[10px] font-semibold"
              style={{
                backgroundColor: "var(--color-surface-elevated)",
                color: "var(--color-accent-primary)",
                border: "1px solid var(--color-border)",
              }}
            >
              {job.type}
            </span>
          )}

          {job.period && (
            <span
              className="inline-flex items-center gap-1.5"
              style={{ color: "var(--color-text-muted)" }}
            >
              <FaCalendarAlt className="w-3 h-3" />
              <span>{job.period}</span>
            </span>
          )}
        </div>

        {job.location && (
          <span
            className="inline-flex items-center gap-1.5 font-mono text-xs"
            style={{ color: "var(--color-text-muted)" }}
          >
            <FaMapMarkerAlt
              className="w-3 h-3 shrink-0"
              style={{ color: "var(--color-accent-secondary)" }}
            />
            <span>{job.location}</span>
          </span>
        )}
      </div>

      {/* Role & Company Heading */}
      <h3
        className="text-xl sm:text-2xl font-bold tracking-tight mb-1"
        style={{ color: "var(--color-text-primary)" }}
      >
        {job.role}
      </h3>

      <p
        className="inline-flex items-center gap-2 text-sm sm:text-base font-medium mb-5"
        style={{ color: "var(--color-accent-secondary)" }}
      >
        <FaBriefcase className="w-3.5 h-3.5 shrink-0" />
        <span>{job.company}</span>
      </p>

      {/* Highlights with Clean Bullet Indents */}
      {descriptions.length > 0 && (
        <ul className="space-y-2.5 mb-5">
          {descriptions.map((desc, descIndex) => (
            <li
              key={descIndex}
              className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed"
              style={{ color: "var(--color-text-secondary)" }}
            >
              <FaChevronRight
                className="w-3 h-3 mt-1.5 shrink-0"
                style={{ color: "var(--color-accent-primary)" }}
              />
              <span>{desc}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Inline Stack Strip */}
      {technologies.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-2">
          {technologies.map((tech, techIndex) => (
            <span
              key={`${tech}-${techIndex}`}
              className="px-2.5 py-1 rounded-md font-mono text-[11px]"
              style={{
                backgroundColor: "var(--color-surface-elevated)",
                color: "var(--color-text-secondary)",
                border: "1px solid var(--color-border)",
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </motion.article>
  );
}

RoleLedgerEntry.propTypes = {
  job: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    role: PropTypes.string.isRequired,
    company: PropTypes.string.isRequired,
    type: PropTypes.string,
    period: PropTypes.string,
    location: PropTypes.string,
    description: PropTypes.arrayOf(PropTypes.string),
    technologies: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  index: PropTypes.number.isRequired,
  isActive: PropTypes.bool.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default function ExperienceSection() {
  const experience = Array.isArray(profile?.experience)
    ? profile.experience
    : [];
  const [activeIndex, setActiveIndex] = useState(0);

  if (!experience.length) return null;

  const currentJob = experience[activeIndex] || experience[0];

  const scrollToRole = (idx) => {
    setActiveIndex(idx);
    const el = document.getElementById(`exp-role-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      id="experience"
      className="section relative"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true, amount: "some" }}
          className="section-header !mb-12"
        >
          <h2 id="experience-heading" className="section-title">
            Experience
          </h2>
          <div className="section-divider" />
          <p
            className="section-description"
            style={{ color: "var(--color-text-secondary)" }}
          >
            My journey building scalable solutions and leading technical
            initiatives.
          </p>
        </motion.div>

        {/* Split Rail + Ledger Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Index Rail (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24">
            <div
              className="p-4 rounded-2xl"
              style={{
                backgroundColor: "var(--color-surface-elevated)",
                border: "1px solid var(--color-border)",
              }}
            >
              <div
                className="font-mono text-[11px] uppercase tracking-widest px-2 pb-3 mb-2"
                style={{
                  color: "var(--color-text-muted)",
                  borderBottom: "1px solid var(--color-border)",
                }}
              >
                Career Index
              </div>

              <nav aria-label="Experience roles" className="space-y-1">
                {experience.map((job, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={job.id ?? `${job.company}-${idx}`}
                      type="button"
                      onClick={() => scrollToRole(idx)}
                      className="w-full text-left px-3 py-2.5 transition-all duration-200 cursor-pointer flex items-start gap-2.5"
                      style={{
                        backgroundColor: selected
                          ? "var(--color-surface)"
                          : "transparent",
                        border: selected
                          ? "1px solid var(--color-border)"
                          : "1px solid transparent",
                      }}
                    >
                      <span
                        className="font-mono text-xs pt-0.5 shrink-0"
                        style={{
                          color: selected
                            ? "var(--color-accent-primary)"
                            : "var(--color-text-muted)",
                        }}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <div
                          className="text-xs font-semibold truncate"
                          style={{
                            color: selected
                              ? "var(--color-text-primary)"
                              : "var(--color-text-secondary)",
                          }}
                        >
                          {job.role}
                        </div>
                        <div
                          className="font-mono text-[11px] truncate"
                          style={{
                            color: selected
                              ? "var(--color-accent-secondary)"
                              : "var(--color-text-muted)",
                          }}
                        >
                          {job.company}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </nav>

              {/* Active Role Quick Summary */}
              <AnimatePresence mode="wait">
                {currentJob?.period && (
                  <motion.div
                    key={currentJob.period}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 pt-3 px-2 font-mono text-[11px] flex items-center justify-between"
                    style={{
                      borderTop: "1px solid var(--color-border)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    <span>ACTIVE TENURE</span>
                    <span style={{ color: "var(--color-accent-primary)" }}>
                      {currentJob.period}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </aside>

          {/* Right Typographic Ledger */}
          <div
            className="lg:col-span-8 divide-y"
            style={{ borderColor: "var(--color-border)" }}
          >
            {experience.map((job, index) => (
              <div
                key={job.id ?? `${job.company}-${job.role}-${index}`}
                id={`exp-role-${index}`}
              >
                <RoleLedgerEntry
                  job={job}
                  index={index}
                  isActive={index === activeIndex}
                  onSelect={setActiveIndex}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
