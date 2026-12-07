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
      className="section bg-primary"
      aria-labelledby="education-heading"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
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

        {/* Clean Editorial List */}
        <div
          className="divide-y"
          style={{
            borderTop: "1px solid var(--color-border)",
            borderBottom: "1px solid var(--color-border)",
            borderColor: "var(--color-border)",
          }}
        >
          {education.map((edu, index) => {
            const descriptions = Array.isArray(edu.description)
              ? edu.description
              : [];
            const courses = Array.isArray(edu.relevantCourses)
              ? edu.relevantCourses
              : [];

            return (
              <motion.article
                key={edu.id ?? `${edu.institution}-${edu.degree}-${index}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.08, 0.25),
                  ease: "easeOut",
                }}
                viewport={{ once: true, amount: "some" }}
                className="py-8 sm:py-10"
              >
                {/* Degree & Institution Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <FaGraduationCap
                        className="w-4 h-4 shrink-0"
                        style={{ color: "var(--color-accent-secondary)" }}
                      />
                      <h3
                        className="text-xl sm:text-2xl font-bold"
                        style={{ color: "var(--color-text-primary)" }}
                      >
                        {edu.degree}
                      </h3>
                    </div>

                    <p
                      className="font-semibold text-base sm:text-lg pl-6.5"
                      style={{ color: "var(--color-accent-primary)" }}
                    >
                      {edu.institution}
                    </p>
                  </div>

                  {/* Period, Location & Grade */}
                  <div
                    className="flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-1 text-xs sm:text-sm font-mono pl-6.5 sm:pl-0 shrink-0"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {edu.period && (
                      <span className="inline-flex items-center gap-1.5">
                        <FaCalendarAlt
                          className="w-3.5 h-3.5"
                          style={{ color: "var(--color-accent-secondary)" }}
                        />
                        {edu.period}
                      </span>
                    )}
                    {edu.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <FaMapMarkerAlt
                          className="w-3.5 h-3.5"
                          style={{ color: "var(--color-accent-primary)" }}
                        />
                        {edu.location}
                      </span>
                    )}
                    {edu.grade && (
                      <span
                        className="inline-flex items-center gap-1.5 font-semibold"
                        style={{ color: "var(--color-accent-secondary)" }}
                      >
                        <FaAward className="w-3.5 h-3.5" />
                        {edu.grade}
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                {descriptions.length > 0 && (
                  <div className="space-y-2.5 mb-5 pl-6.5">
                    {descriptions.map((desc, descIndex) => (
                      <p
                        key={descIndex}
                        className="text-sm sm:text-base leading-relaxed"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        {desc}
                      </p>
                    ))}
                  </div>
                )}

                {/* Coursework Inline List */}
                {courses.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pl-6.5 pt-1">
                    <span
                      className="text-xs font-mono uppercase tracking-wider mr-1"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      Coursework:
                    </span>
                    {courses.map((course, courseIndex) => (
                      <span
                        key={`${course}-${courseIndex}`}
                        className="px-3 py-1 rounded-full text-xs font-mono"
                        style={{
                          backgroundColor: "var(--color-surface-elevated)",
                          color: "var(--color-text-secondary)",
                          border: "1px solid var(--color-border)",
                        }}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
