import { motion } from "framer-motion";
import AboutImage from '../assets/aboutImg.png';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 bg-[var(--color-bg-primary)]">
      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl font-bold mb-3 bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-16 h-1 bg-[var(--color-arc-reactor-blue)] rounded"></div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-5 gap-12 items-start">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-[var(--color-armor-red)]/20 to-[var(--color-iron-man-crimson)]/20 border border-[var(--color-titanium-silver)]/30 overflow-hidden">
              <img
                src={AboutImage}
                alt="Jagadeesh Chakali"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="md:col-span-3 space-y-6"
          >
            <div>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                I&apos;m Jagadeesh Chakali, a full-stack developer specializing in React and Node.js. I&apos;m
                passionate about building scalable web applications with clean, maintainable code.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl font-bold text-[var(--color-text-primary)]">
                What I Do
              </h3>
              <ul className="space-y-2 text-[var(--color-text-secondary)]">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[var(--color-arc-reactor-blue)] rounded-full"></span>
                  Building responsive web applications with React &amp; Next.js
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[var(--color-arc-reactor-blue)] rounded-full"></span>
                  Developing RESTful APIs with Node.js &amp; Express
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[var(--color-arc-reactor-blue)] rounded-full"></span>
                  Database design with MongoDB &amp; PostgreSQL
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[var(--color-arc-reactor-blue)] rounded-full"></span>
                  Cloud deployment with Vercel, Netlify &amp; AWS
                </li>
              </ul>
            </div>

            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[var(--color-armor-red)] to-[var(--color-iron-man-crimson)] hover:from-[var(--color-iron-man-crimson)] hover:to-[var(--color-armor-red)] text-[var(--color-reactor-white)] font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Let&apos;s Collaborate
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}