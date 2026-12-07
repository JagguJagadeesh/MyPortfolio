import { motion } from "framer-motion";
import { profile } from "../data/profile";

const skillCategories = [
  { key: "languages", title: "Languages", icon: "💻" },
  { key: "frontend", title: "Frontend", icon: "🎨" },
  { key: "backend", title: "Backend", icon: "⚙️" },
  { key: "databases", title: "Databases", icon: "🗄️" },
  { key: "deployment", title: "Deployment & Tools", icon: "☁️" },
  { key: "automation", title: "Automation & AI", icon: "🤖" },
  { key: "fundamentals", title: "Fundamentals", icon: "📚" },
];

export default function SkillsSection() {
  const { skills } = profile;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section id="skills" className="py-20 bg-white dark:bg-zinc-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-14">
            <h2 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-zinc-100">
              Tech Stack
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              Technologies I use to build reliable, scalable applications.
            </p>
            <div className="mt-5 w-16 h-1 bg-violet-600 mx-auto rounded-full" />
          </div>

          {/* Skills */}
          <div className="space-y-10">
            {skillCategories.map((category, i) => {
              const items = skills[category.key] || [];
              if (items.length === 0) return null;

              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-2xl">{category.icon}</span>
                    <h3 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {items.map((skill, skillIndex) => (
                      <motion.span
                        key={skillIndex}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 + skillIndex * 0.02 }}
                        className="px-4 py-2 rounded-lg text-sm sm:text-base font-medium
                                   bg-zinc-100 dark:bg-zinc-900
                                   text-zinc-800 dark:text-zinc-200
                                   border border-zinc-200 dark:border-zinc-800
                                   hover:border-violet-500 hover:text-violet-600
                                   transition"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
}