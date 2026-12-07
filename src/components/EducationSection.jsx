import { motion } from "framer-motion";
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaAward, FaBook } from "react-icons/fa";
import { profile } from "../data/profile";

export default function EducationSection() {
  const { education } = profile;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section id="education" className="section bg-primary relative">
        {/* Background Accent */}
        <div className="absolute top-0 left-0 w-full h-full max-w-[500px] max-h-[500px] bg-gradient-to-br from-accent-primary/5 via-transparent to-gold/5 rounded-full blur-3xl" />

        <div className="max-w-4xl mx-auto relative">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <span className="badge badge-gold font-mono text-xs mb-4">EDUCATION.LOG</span>
            <h2 className="section-title">Education</h2>
            <div className="section-divider" />
            <p className="section-description">
              Academic background and relevant coursework that shaped my engineering foundation.
            </p>
          </motion.div>

          {/* Education Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="card card-hover relative overflow-hidden"
              >
                {/* Gradient Top Border */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-primary to-gold" />

                {/* Header */}
                <div className="flex items-start gap-4 mb-6 p-6">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center shadow-lg bg-gold/10">
                    <FaGraduationCap className="text-gold text-2xl" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-text-primary mb-2 truncate">
                      {edu.degree}
                    </h3>
                    <p className="text-accent font-semibold text-lg mb-3">
                      {edu.institution}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-text-muted">
                      <span className="flex items-center gap-1 font-mono">
                        <FaCalendarAlt className="w-4 h-4 text-gold" />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1 font-mono">
                        <FaMapMarkerAlt className="w-4 h-4 text-accent" />
                        {edu.location}
                      </span>
                      {edu.grade && (
                        <span className="flex items-center gap-1 font-mono">
                          <FaAward className="w-4 h-4 text-gold" />
                          {edu.grade}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="px-6 space-y-3 mb-6">
                  {edu.description.map((desc, descIndex) => (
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

                {/* Relevant Courses */}
                {edu.relevantCourses && edu.relevantCourses.length > 0 && (
                  <div className="px-6 pb-6 pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-text-muted text-sm mb-3">
                      <FaBook className="w-4 h-4 text-accent" />
                      <span className="font-medium text-text-secondary">Relevant Coursework:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.relevantCourses.map((course, courseIndex) => (
                        <motion.span
                          key={courseIndex}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2 + courseIndex * 0.03, type: "spring", stiffness: 300 }}
                          className="skill-tag"
                        >
                          {course}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}