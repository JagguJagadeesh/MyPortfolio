import { motion } from "framer-motion";
import { FaTrophy, FaCalendarAlt, FaUsers, FaCode } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import HackathonImg from "../assets/gdsc.jpeg";

const achievements = [
  {
    title: "GDSC Hackathon – 2nd Place",
    description: "Happy to announce our team's success in securing 2nd place at the college GDSC hackathon! Collaborative coding and determination led us to this achievement. Thank you GDSC GPCET for organizing this program!",
    image: HackathonImg,
    date: "2024",
    category: "Hackathon",
    position: "2nd Place",
    organization: "GDSC GPCET",
    skills: ["React", "Node.js", "Team Work", "Problem Solving"]
  },
];

export default function AchievementsSection() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <section id="achievements" className="py-20 bg-[var(--color-bg-primary)] relative overflow-hidden">
        {/* Background Elements - Arc Reactor Blue and Armor Red glows */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-[var(--color-arc-reactor-blue)]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[var(--color-armor-red)]/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <HiSparkles className="text-3xl text-[var(--color-arc-reactor-blue)]" />
              <h2 className="text-4xl sm:text-5xl font-bold">
                <span className="bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent">
                  Achievements
                </span>
              </h2>
              <HiSparkles className="text-3xl text-[var(--color-arc-reactor-blue)]" />
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-[var(--color-arc-reactor-blue)] to-[var(--color-metallic-gold)] mx-auto rounded-full mb-6"></div>
          </motion.div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {achievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group relative bg-[var(--color-bg-card)]/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl border border-[var(--color-border-subtle)] overflow-hidden transition-all duration-500"
              >
                {/* Achievement Badge - Armor Gold gradient */}
                <div className="absolute top-4 right-4 z-10">
                  <div className="bg-gradient-to-r from-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] text-[var(--color-obsidian-black)] px-3 py-1 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
                    <FaTrophy className="text-xs" />
                    {item.position}
                  </div>
                </div>

                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Overlay - Arc Reactor Blue gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-arc-reactor-blue)]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Overlay Content */}
                  <div className="absolute bottom-4 left-4 right-4 text-[var(--color-reactor-white)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                      <FaCalendarAlt className="text-[var(--color-arc-reactor-blue)]" />
                      <span>{item.date}</span>
                      <span className="mx-2">•</span>
                      <span>{item.category}</span>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-arc-reactor-blue)] transition-colors duration-300 bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] mb-3">
                      <FaUsers className="text-[var(--color-arc-reactor-blue)]" />
                      <span>{item.organization}</span>
                    </div>
                  </div>

                  <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                    {item.description.length > 120
                      ? `${item.description.substring(0, 120)}...`
                      : item.description}
                  </p>

                  {/* Skills Tags - Armor Red background with Armor Gold text */}
                  <div className="flex flex-wrap gap-2">
                    {item.skills.slice(0, 3).map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 text-xs font-medium bg-[var(--color-armor-red)]/20 text-[var(--color-armor-gold)] rounded-full border border-[var(--color-armor-red)]/30"
                      >
                        {skill}
                      </span>
                    ))}
                    {item.skills.length > 3 && (
                      <span className="px-3 py-1 text-xs font-medium bg-[var(--color-titanium-silver)]/10 dark:bg-[var(--color-titanium-silver)]/20 text-[var(--color-text-muted)] rounded-full border border-[var(--color-border-subtle)]">
                        +{item.skills.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Achievement Stats */}
                  <div className="pt-4 border-t border-[var(--color-border-subtle)]">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1 text-[var(--color-arc-reactor-blue)]">
                        <FaCode />
                        <span className="font-medium">Tech Event</span>
                      </div>
                      <div className="text-[var(--color-text-muted)]">
                        {item.date}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Glow Effect - Arc Reactor Blue */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-arc-reactor-blue)]/0 via-transparent to-[var(--color-armor-red)]/0 group-hover:from-[var(--color-arc-reactor-blue)]/10 group-hover:to-[var(--color-armor-red)]/10 transition-all duration-500 pointer-events-none"></div>
              </motion.div>
            ))}
          </div>

          {/* Add Achievement CTA - Armor Red themed */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--color-armor-red)]/10 dark:bg-[var(--color-armor-red)]/20 rounded-2xl border border-[var(--color-armor-red)]/30">
              <div className="text-2xl">🎯</div>
              <div className="text-left">
                <p className="text-[var(--color-armor-gold)] font-semibold">More achievements coming soon!</p>
                <p className="text-[var(--color-text-muted)] text-sm">Stay tuned for more milestones</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}