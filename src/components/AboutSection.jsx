import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import AboutImage from "../assets/aboutImg.png";
import { profile } from "../data/profile";

export default function AboutSection() {
  const { name, summary } = profile;

  return (
    <section
      id="about"
      className="section bg-primary relative overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full blur-3xl opacity-45"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-accent-primary) 16%, transparent), color-mix(in srgb, var(--color-accent-secondary) 10%, transparent) 55%, transparent 75%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true, amount: "some" }}
          className="section-header"
        >
          <h2 id="about-heading" className="section-title">
            About Me
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Circular Doodle Medallion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: -20 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            viewport={{ once: true, amount: "some" }}
            className="lg:col-span-5 relative flex flex-col items-center group"
          >
            {/* Outer Accent Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full blur-2xl opacity-45 group-hover:opacity-75 transition-opacity duration-500"
              style={{
                background:
                  "radial-gradient(circle, color-mix(in srgb, var(--color-accent-primary) 30%, transparent), color-mix(in srgb, var(--color-accent-secondary) 22%, transparent) 60%, transparent 75%)",
              }}
            />

            {/* Circular Frame */}
            <div
              className="relative w-72 h-72 sm:w-[22rem] sm:h-[22rem] md:w-[24rem] md:h-[24rem] rounded-full p-[3px] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary))",
                boxShadow: "var(--shadow-elevated)",
              }}
            >
              <div
                className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "3px solid var(--color-surface)",
                }}
              >
                <img
                  src={AboutImage}
                  alt={
                    name
                      ? `${name} developer illustration`
                      : "About Me illustration"
                  }
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Soft Inner Edge Vignette to Blend White Canvas */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    boxShadow: "inset 0 0 28px rgba(15, 18, 24, 0.14)",
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Bio & Core Stack */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
            viewport={{ once: true, amount: "some" }}
            className="lg:col-span-7 space-y-7"
          >
            <p
              className="leading-relaxed text-base sm:text-lg"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {summary}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <a href="#projects" className="btn btn-primary w-full sm:w-auto">
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
