import { motion } from "framer-motion";
import { profile } from "../data/profile";

const skillCategories = [
  { key: "languages", title: "Languages", color: "accent" },
  { key: "frontend", title: "Frontend", color: "gold" },
  { key: "backend", title: "Backend", color: "accent" },
  { key: "databases", title: "Databases", color: "gold" },
  { key: "deployment", title: "Deployment & Tools", color: "accent" },
  { key: "automation", title: "Automation & AI", color: "gold" },
  { key: "fundamentals", title: "Fundamentals", color: "accent" },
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
      <section id="skills" className="section bg-surface relative">
        {/* Background Grid */}
        <div className="absolute inset-0 grid-pattern opacity-30" />

        <div className="max-w-6xl mx-auto relative">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <span className="badge badge-gold font-mono text-xs mb-4">TECH.STACK</span>
            <h2 className="section-title">Tech Stack</h2>
            <div className="section-divider" />
            <p className="section-description">
              Technologies I use to build reliable, scalable applications.
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, i) => {
              const items = skills[category.key] || [];
              if (items.length === 0) return null;

              const isGold = category.color === "gold";

              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="card card-hover group relative overflow-hidden"
                >
                  {/* Top Accent Bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${isGold ? 'from-gold to-gold/20' : 'from-accent to-accent/20'}`} />

                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isGold ? 'bg-gold/10 text-gold' : 'bg-accent-primary-light text-accent'
                      }`}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 16l4-16M6 16l-4-16m16 16l-4-16M3 12h18" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-text-primary">{category.title}</h3>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {items.map((skill, skillIndex) => (
                        <motion.span
                          key={skillIndex}
                          initial={{ opacity: 0, scale: 0.9, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ delay: 0.1 + skillIndex * 0.03, type: "spring", stiffness: 300 }}
                          className="skill-tag group-hover:scale-105"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Hover Indicator */}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              );
            })}
          </div>

          {/* Stats Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { label: "Languages", value: skills.languages.length, icon: "{}", color: "accent" },
              { label: "Frameworks", value: skills.frontend.length + skills.backend.length, icon: "⚛", color: "gold" },
              { label: "Databases", value: skills.databases.length, icon: "🗄", color: "accent" },
              { label: "Tools", value: skills.deployment.length, icon: "⚙", color: "gold" },
            ].map((stat) => (
              <div key={stat.label} className="card text-center p-6">
                <div className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center text-xl ${
                  stat.color === 'gold' ? 'bg-gold/10 text-gold' : 'bg-accent-primary-light text-accent'
                }`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-text-primary font-mono">{stat.value}</div>
                <div className="text-text-muted text-sm font-medium uppercase tracking-wide mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}