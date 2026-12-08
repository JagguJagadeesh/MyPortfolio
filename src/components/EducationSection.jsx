import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaAward,
} from "react-icons/fa";
import { profile } from "../data/profile";

export default function EducationSection() {
  const education = Array.isArray(profile?.education) ? profile.education : [];

  if (!education.length) return null;

  return (
    <section
      id="education"
      className="section relative"
      aria-labelledby="education-heading"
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
          <h2 id="education-heading" className="section-title">
            Education
          </h2>
          <div className="section-divider" />
          <p
            className="section-description"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Academic background and coursework that shaped my engineering
            foundation.
          </p>
        </motion.div>

        {/* Two-Column Academic Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden"
          style={{
            border: "1px solid var(--color-border)",
            backgroundColor: "var(--color-surface-elevated)",
          }}
        >
          {education.map((edu, index) => {
            const descriptions = Array.isArray(edu.description)
              ? edu.description
              : [];
            const isOddLast =
              education.length % 2 === 1 && index === education.length - 1;

            return (
              <motion.article
                key={edu.id ?? `${edu.institution}-${edu.degree}-${index}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.06, 0.25),
                  ease: "easeOut",
                }}
                viewport={{ once: true, amount: "some" }}
                className={`p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:bg-[var(--color-surface)] ${
                  isOddLast ? "md:col-span-2" : ""
                }`}
                style={{
                  borderBottom: "1px solid var(--color-border)",
                  borderRight: "1px solid var(--color-border)",
                }}
              >
                <div>
                  {/* Top Bar: Index + Grade */}
                  <div className="flex items-center justify-between gap-2 mb-5 font-mono text-xs">
                    {edu.grade && (
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-semibold text-[11px]"
                        style={{
                          backgroundColor: "var(--color-surface)",
                          color: "var(--color-accent-secondary)",
                          border: "1px solid var(--color-border)",
                        }}
                      >
                        <FaAward className="w-3 h-3 shrink-0" />
                        <span>{edu.grade}</span>
                      </span>
                    )}
                  </div>

                  {/* Degree Title */}
                  <h3
                    className="text-lg sm:text-xl font-bold tracking-tight mb-2"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {edu.degree}
                  </h3>

                  {/* Institution */}
                  <p
                    className="inline-flex items-center gap-2 font-semibold text-sm sm:text-base mb-4"
                    style={{ color: "var(--color-accent-secondary)" }}
                  >
                    <FaGraduationCap className="w-4 h-4 shrink-0" />
                    <span>{edu.institution}</span>
                  </p>

                  {/* Coursework / Notes */}
                  {descriptions.length > 0 && (
                    <div className="space-y-2 mb-6">
                      {descriptions.map((desc, descIndex) => (
                        <p
                          key={descIndex}
                          className="text-sm leading-relaxed"
                          style={{ color: "var(--color-text-secondary)" }}
                        >
                          {desc}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Meta: Period & Location */}
                <div
                  className="pt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs"
                  style={{
                    borderTop: "1px solid var(--color-border)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {edu.period && (
                    <span className="inline-flex items-center gap-1.5">
                      <FaCalendarAlt
                        className="w-3 h-3 shrink-0"
                        style={{ color: "var(--color-accent-primary)" }}
                      />
                      <span>{edu.period}</span>
                    </span>
                  )}

                  {edu.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <FaMapMarkerAlt
                        className="w-3 h-3 shrink-0"
                        style={{ color: "var(--color-accent-secondary)" }}
                      />
                      <span>{edu.location}</span>
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
