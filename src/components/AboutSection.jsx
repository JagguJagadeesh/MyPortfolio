import { motion } from "framer-motion";
import AboutImage from '../assets/aboutImg.png';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 bg-white dark:bg-zinc-950">
      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
            About Me
          </h2>
          <div className="w-16 h-1 bg-violet-600 rounded"></div>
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
            <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-violet-600 to-violet-700 overflow-hidden">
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
              <p>
                I&#39;m Jagadeesh Chakali, a full-stack developer specializing in React and Node.js. I&#39;ve developed
                multiple web applications including FocusMate and StayFinder, and placed 2nd at the GDSC Hackathon
                competing against 30+ teams. I&#39;m passionate about creating user-friendly applications and constantly
                learning new technologies to stay ahead in the ever-evolving world of web development.

              </p>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 text-white font-semibold rounded-lg hover:bg-violet-700 transition-all hover:scale-105"
              >
                Get In Touch
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}