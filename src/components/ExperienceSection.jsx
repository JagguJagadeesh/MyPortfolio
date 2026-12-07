import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCode } from "react-icons/fa";
import { profile } from "../data/profile";

export default function ExperienceSection() {
  const { experience } = profile;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section id="experience" className="section bg-surface relative">
        {/* Background Accent */}
        <div className="absolute top-0 left-0 w-full h-full max-w-[500px] max-h-[500px] bg-gradient-to-br from-gold/5 via-transparent to-accent-primary/5 rounded-full blur-3xl" />

        <div className="max-w-4xl mx-auto relative">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <span className="badge badge-gold font-mono text-xs mb-4">EXPERIENCE.LOG</span>
            <h2 className="section-title">Experience</h2>
            <div className="section-divider" />
            <p className="section-description">
              My journey building scalable solutions and leading technical initiatives.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="timeline">
            {experience.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="timeline-item"
              >
                {/* Card */}
                <div className="card card-hover p-6 sm:p-8">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="badge badge-primary font-mono text-xs">{job.type}</span>
                        <span className="text-text-muted text-sm font-mono">{job.period}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-text-primary mb-1">
                        {job.role}
                      </h3>
                      <p className="text-gold font-semibold text-lg">{job.company}</p>
                    </div>
                    <div className="flex flex-col items-end sm:items-end text-right gap-2">
                      <div className="flex items-center gap-1 text-text-muted text-sm">
                        <FaMapMarkerAlt className="w-4 h-4 text-gold" />
                        <span>{job.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-3 mb-6">
                    {job.description.map((desc, descIndex) => (
                      <motion.p
                        key={descIndex}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + descIndex * 0.05 }}
                        className="text-text-secondary leading-relaxed relative pl-4 border-l-2 border-border"
                      >
                        {desc}
                      </motion.p>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-text-muted text-sm mb-3">
                      <FaCode className="w-4 h-4 text-accent" />
                      <span className="font-medium text-text-secondary">Technologies:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {job.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2 + techIndex * 0.03, type: "spring", stiffness: 300 }}
                          className="skill-tag"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}