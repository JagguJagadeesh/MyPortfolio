import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaCode,
  FaBriefcase,
  FaCalendarAlt,
} from "react-icons/fa";
import { profile } from "../data/profile";

export default function ExperienceSection() {
  const experience = profile?.experience || [];

  if (!experience.length) return null;

  return (
    <section
      id="experience"
      className="section bg-surface relative overflow-hidden"
      aria-labelledby="experience-heading"
    >
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 w-[520px] h-[520px] rounded-full blur-3xl opacity-45"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-accent-secondary) 16%, transparent), color-mix(in srgb, var(--color-accent-primary) 10%, transparent) 55%, transparent 75%)",
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true, amount: "some" }}
          className="section-header"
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

        {/* Timeline Track */}
        <div className="timeline">
          {experience.map((job, index) => {
            const descriptions = Array.isArray(job.description)
              ? job.description
              : [];
            const technologies = Array.isArray(job.technologies)
              ? job.technologies
              : [];

            return (
              <motion.article
                key={job.id ?? `${job.company}-${job.role}-${index}`}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index * 0.12, 0.36),
                  ease: "easeOut",
                }}
                viewport={{ once: true, amount: "some" }}
                className="timeline-item"
              >
                {/* Experience Card */}
                <div className="card p-6 sm:p-8">
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {job.type && (
                          <span className="badge badge-primary font-mono text-xs uppercase tracking-wider">
                            {job.type}
                          </span>
                        )}
                        {job.period && (
                          <span
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono"
                            style={{ color: "var(--color-text-muted)" }}
                          >
                            <FaCalendarAlt
                              className="w-3.5 h-3.5"
                              style={{ color: "var(--color-accent-primary)" }}
                            />
                            {job.period}
                          </span>
                        )}
                      </div>

                      <h3
                        className="text-xl sm:text-2xl font-bold"
                        style={{ color: "var(--color-text-primary)" }}
                      >
                        {job.role}
                      </h3>

                      <p
                        className="inline-flex items-center gap-2 font-semibold text-base sm:text-lg"
                        style={{ color: "var(--color-accent-secondary)" }}
                      >
                        <FaBriefcase className="w-4 h-4 shrink-0 opacity-85" />
                        <span>{job.company}</span>
                      </p>
                    </div>

                    {job.location && (
                      <div
                        className="flex items-center sm:justify-end gap-1.5 text-xs sm:text-sm font-mono shrink-0"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        <FaMapMarkerAlt
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: "var(--color-accent-secondary)" }}
                        />
                        <span>{job.location}</span>
                      </div>
                    )}
                  </div>

                  {/* Role Highlights */}
                  {descriptions.length > 0 && (
                    <ul className="space-y-3 mb-6">
                      {descriptions.map((desc, descIndex) => (
                        <motion.li
                          key={descIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.35,
                            delay: 0.08 + descIndex * 0.05,
                          }}
                          viewport={{ once: true, amount: "some" }}
                          className="text-sm sm:text-base leading-relaxed pl-4"
                          style={{
                            color: "var(--color-text-secondary)",
                            borderLeft: "2px solid var(--color-border-strong)",
                          }}
                        >
                          {desc}
                        </motion.li>
                      ))}
                    </ul>
                  )}

                  {/* Tech Stack */}
                  {technologies.length > 0 && (
                    <div
                      className="pt-4"
                      style={{ borderTop: "1px solid var(--color-border)" }}
                    >
                      <div
                        className="flex items-center gap-2 text-xs sm:text-sm mb-3 font-mono uppercase tracking-wider"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        <FaCode
                          className="w-4 h-4"
                          style={{ color: "var(--color-accent-primary)" }}
                        />
                        <span style={{ color: "var(--color-text-secondary)" }}>
                          Stack // Technologies
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {technologies.map((tech, techIndex) => (
                          <motion.span
                            key={`${tech}-${techIndex}`}
                            initial={{ opacity: 0, scale: 0.92 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.25,
                              delay: 0.1 + techIndex * 0.03,
                            }}
                            viewport={{ once: true, amount: "some" }}
                            className="skill-tag font-mono text-xs"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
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
