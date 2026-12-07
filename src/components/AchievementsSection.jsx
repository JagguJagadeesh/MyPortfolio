import { motion } from "framer-motion";
import { FaTrophy, FaCalendarAlt, FaUsers, FaCode } from "react-icons/fa";
import { profile } from "../data/profile";

export default function AchievementsSection() {
  const { achievements } = profile;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section id="achievements" className="section bg-surface relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-gold/5 via-transparent to-accent-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-accent-primary/5 via-transparent to-gold/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <span className="badge badge-gold font-mono text-xs mb-4">ACHIEVEMENTS.LOG</span>
            <h2 className="section-title">Achievements</h2>
            <div className="section-divider" />
            <p className="section-description">
              Milestones and recognitions from my journey as a developer.
            </p>
          </motion.div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {achievements.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="card card-featured group relative overflow-hidden"
              >
                {/* Achievement Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <div className="badge badge-gold font-bold flex items-center gap-1">
                    <FaTrophy className="text-xs" />
                    {item.position}
                  </div>
                </div>

                {/* Image Section */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Overlay Meta */}
                  <div className="absolute bottom-4 left-4 right-4 text-text-secondary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-mono">
                      <span className="flex items-center gap-1">
                        <FaCalendarAlt className="w-3 h-3 text-gold" />
                        {item.date}
                      </span>
                      <span className="text-text-muted">•</span>
                      <span className="flex items-center gap-1">
                        <FaCode className="w-3 h-3 text-accent" />
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-1 group-hover:text-accent transition-colors duration-300">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 text-text-muted text-sm">
                      <FaUsers className="w-4 h-4 text-gold" />
                      <span>{item.organization}</span>
                    </div>
                  </div>

                  <p className="text-text-secondary text-sm leading-relaxed">
                    {item.description.length > 120
                      ? `${item.description.substring(0, 120)}...`
                      : item.description}
                  </p>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.skills.slice(0, 4).map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="badge badge-primary text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                    {item.skills.length > 4 && (
                      <span className="badge text-xs bg-border text-text-muted">
                        +{item.skills.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Footer Meta */}
                  <div className="pt-3 border-t border-border flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-accent">
                      <FaCode className="w-3 h-3" />
                      <span className="font-medium font-mono">Tech Event</span>
                    </div>
                    <div className="text-text-muted font-mono">
                      {item.date}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="inline-flex items-center gap-3 px-6 py-4 card card-featured">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold text-xl">
                <FaTrophy />
              </div>
              <div className="text-left">
                <p className="text-text-primary font-semibold">More achievements coming soon!</p>
                <p className="text-text-muted text-sm">Stay tuned for more milestones</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}