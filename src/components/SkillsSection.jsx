import { motion } from "framer-motion";

const skills = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "Python", "Java"],
  },
  {
    title: "Database & ORM",
    items: ["MongoDB", "PostgreSQL", "Prisma"],
  },
  {
    title: "Tools & State Management",
    items: ["Git", "Redux", "Zustand", "VS Code"],
  },
];

export default function SkillsSection() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section className="py-20 bg-[var(--color-bg-primary)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-14">
            <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent">
              Tech Stack
            </h2>
            <p className="mt-3 text-[var(--color-text-muted)]">
              Technologies I use to build reliable, scalable applications.
            </p>
            <div className="mt-5 w-16 h-1 bg-[var(--color-arc-reactor-blue)] mx-auto rounded-full" />
          </div>

          {/* Skills */}
          <div className="space-y-10">
            {skills.map((group, i) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="border border-[var(--color-border-subtle)] bg-[var(--color-bg-card)] rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:border-[var(--color-arc-reactor-blue)]/30"
              >
                <h3 className="text-xl font-semibold mb-5 bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent">
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-lg text-sm sm:text-base font-medium
                                 bg-[var(--color-titanium-silver)]/10 dark:bg-[var(--color-titanium-silver)]/20
                                 text-[var(--color-text-primary)]
                                 border border-[var(--color-border-subtle)]
                                 hover:border-[var(--color-arc-reactor-blue)] hover:text-[var(--color-arc-reactor-blue)]
                                 transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}