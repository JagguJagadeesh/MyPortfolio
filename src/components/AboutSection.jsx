import { motion } from "framer-motion";
import AboutImage from '../assets/aboutImg.png';
import { profile } from "../data/profile";

export default function AboutSection() {
  const { name, summary } = profile;

  return (
    <section id="about" className="section bg-primary relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-full h-full max-w-[600px] max-h-[600px] bg-gradient-to-bl from-accent-primary/5 via-transparent to-gold/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <span className="badge badge-gold font-mono text-xs mb-4">ABOUT.ME</span>
          <h2 className="section-title">About Me</h2>
          <div className="section-divider" />
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              {/* Frame */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/50 via-transparent to-accent-primary/50 p-[2px] rounded-2xl" />
              <div className="absolute inset-[2px] bg-surface/50 backdrop-blur-sm rounded-xl border border-border/50" />

              <div className="relative w-full h-full bg-surface-elevated rounded-xl overflow-hidden">
                <img
                  src={AboutImage}
                  alt={name}
                  className="w-full h-full object-cover"
                />
                {/* Corner Accents */}
                <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-gold/50" />
                <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-gold/50" />
                <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-gold/50" />
                <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-gold/50" />
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
              className="absolute -bottom-6 -left-6 bg-surface-elevated border border-border p-4 rounded-xl shadow-lg backdrop-blur-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent-primary/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-text-primary">Full Stack Engineer</p>
                  <p className="text-text-muted text-sm font-mono">Building since 2023</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-8 pt-4"
          >
            <div className="prose prose-invert max-w-none">
              <p className="text-text-secondary leading-relaxed text-lg mb-6">
                {summary}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3 p-4 bg-surface-elevated border border-border rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 16l4-16M6 16l-4-16m16 16l-4-16M3 12h18" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary">React & Next.js</p>
                    <p className="text-text-muted text-sm">Modern Frontend</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-surface-elevated border border-border rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary">Node.js & Express</p>
                    <p className="text-text-muted text-sm">Backend APIs</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-surface-elevated border border-border rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.2 1.3 4.1 3.2 4.9M9 3h6m-6 4h6m2 6H7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary">PostgreSQL & MongoDB</p>
                    <p className="text-text-muted text-sm">Databases</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-surface-elevated border border-border rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 3v10M6 7h12l-2 8H8l-2-8H6m14 0h2a2 2 0 012 2v2a2 2 0 01-2 2h-2" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary">Docker & Cloud</p>
                    <p className="text-text-muted text-sm">Deployment</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="btn btn-primary w-full sm:w-auto"
              >
                Get In Touch
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary w-full sm:w-auto"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}