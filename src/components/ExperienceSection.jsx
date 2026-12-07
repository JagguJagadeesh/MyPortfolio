import { motion } from "framer-motion";
import { FaBuilding, FaCalendarAlt, FaMapMarkerAlt, FaCode } from "react-icons/fa";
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
      <section id="experience" className="py-20 bg-white dark:bg-zinc-950">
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
              Experience
            </h2>
            <div className="w-16 h-1 bg-violet-600 mx-auto rounded"></div>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 to-purple-500" />

            {experience.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative pl-20 pb-12 last:pb-0"
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 top-1 w-8 h-8 bg-white dark:bg-zinc-900 border-4 border-violet-600 rounded-full flex items-center justify-center z-10 shadow-lg">
                  <FaCode className="text-violet-600 text-sm" />
                </div>

                {/* Card */}
                <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 sm:p-8 shadow-lg border border-zinc-200 dark:border-zinc-700 hover:shadow-xl hover:border-violet-200 dark:hover:border-violet-800 transition-all duration-300">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-1">
                        {job.role}
                      </h3>
                      <p className="text-violet-600 dark:text-violet-400 font-semibold text-lg">
                        {job.company}
                      </p>
                    </div>
                    <div className="flex flex-col items-end sm:items-end text-right">
                      <span className="px-3 py-1 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 rounded-full text-sm font-medium">
                        {job.type}
                      </span>
                      <div className="flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400 mt-2">
                        <FaCalendarAlt className="w-4 h-4" />
                        <span>{job.period}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400">
                        <FaMapMarkerAlt className="w-4 h-4" />
                        <span>{job.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-3">
                    {job.description.map((desc, descIndex) => (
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

                  {/* Technologies */}
                  <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-700">
                    <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 mb-3">
                      <FaCode className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                      <span className="font-medium">Technologies:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {job.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2 + techIndex * 0.03 }}
                          className="px-3 py-1 text-sm font-medium bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300 rounded-full border border-violet-200 dark:border-violet-800"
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