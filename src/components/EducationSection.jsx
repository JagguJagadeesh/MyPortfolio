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
      <section id="education" className="py-20 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
              Education
            </h2>
            <div className="w-16 h-1 bg-violet-600 mx-auto rounded"></div>
          </motion.div>

          {/* Education Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="relative bg-white dark:bg-zinc-900 rounded-2xl p-6 sm:p-8 shadow-lg border border-zinc-200 dark:border-zinc-700 hover:shadow-xl hover:border-violet-200 dark:hover:border-violet-800 transition-all duration-300 overflow-hidden"
              >
                {/* Gradient Top Border */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-600 to-purple-600" />

                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <FaGraduationCap className="text-white text-2xl" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-2 truncate">
                      {edu.degree}
                    </h3>
                    <p className="text-violet-600 dark:text-violet-400 font-semibold text-lg mb-3">
                      {edu.institution}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                      <span className="flex items-center gap-1">
                        <FaCalendarAlt className="w-4 h-4" />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaMapMarkerAlt className="w-4 h-4" />
                        {edu.location}
                      </span>
                      {edu.grade && (
                        <span className="flex items-center gap-1">
                          <FaAward className="w-4 h-4" />
                          {edu.grade}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-3 mb-6">
                  {edu.description.map((desc, descIndex) => (
                    <motion.p
                      key={descIndex}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + descIndex * 0.05 }}
                      className="text-zinc-700 dark:text-zinc-300 leading-relaxed relative pl-4 border-l-2 border-violet-200 dark:border-violet-800"
                    >
                      {desc}
                    </motion.p>
                  ))}
                </div>

                {/* Relevant Courses */}
                {edu.relevantCourses && edu.relevantCourses.length > 0 && (
                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-700">
                    <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 mb-3">
                      <FaBook className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                      <span className="font-medium">Relevant Coursework:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.relevantCourses.map((course, courseIndex) => (
                        <motion.span
                          key={courseIndex}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2 + courseIndex * 0.03 }}
                          className="px-3 py-1 text-sm font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-full border border-zinc-200 dark:border-zinc-700 hover:border-violet-500 hover:text-violet-600 transition"
                        >
                          {course}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-purple-500/0 to-indigo-500/0 group-hover:from-violet-500/5 group-hover:via-purple-500/0 group-hover:to-indigo-500/5 transition-all duration-500 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}