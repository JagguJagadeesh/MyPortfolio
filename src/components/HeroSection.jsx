import { motion } from "framer-motion";
import { Typewriter } from 'react-simple-typewriter';
import CvBtn from "./CvBtn.jsx";
import Hero3DCard from "./Hero3DCard.jsx";

const roles = ['JAGADEESH', 'a Coder', 'a Learner', 'an Explorer'];

const particleData = [...Array(8)].map(() => ({
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: 3 + Math.random() * 2,
  delay: Math.random() * 2,
}));

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col-reverse lg:flex-row items-center justify-center gap-12 px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center lg:text-left overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        {/* Floating particles - Arc Reactor Blue */}
        {[...Array(8)].map((_, i) => {
          const { left, top, duration, delay } = particleData[i];
          return (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[var(--color-arc-reactor-blue)]/30 rounded-full"
              style={{
                left: `${left}%`,
                top: `${top}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration,
                repeat: Infinity,
                delay,
              }}
            />
          );
        })}
      </div>

      {/* Enhanced Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-2xl z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-2xl sm:text-4xl lg:text-4xl xl:text-5xl font-bold mb-6 leading-tight">
            <span className="block mb-2 text-[var(--color-text-primary)]">HEY,&nbsp;I&#39;M</span>
            <span className="bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent">
              <Typewriter
                words={roles}
                loop
                cursor
                cursorStyle="_"
                typeSpeed={120}
                deleteSpeed={80}
                delaySpeed={2000}
              />
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg sm:text-xl lg:text-2xl mb-10 text-[var(--color-text-secondary)] leading-relaxed max-w-3xl"
        >
          <span className="font-semibold text-[var(--color-armor-red)]">MERN Stack Developer</span> and Computer Engineering Student crafting
          <span className="text-[var(--color-armor-red)] font-semibold"> fast, responsive, and modern </span>
          web applications that make a difference.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start"
        >
          <CvBtn />
        </motion.div>
      </motion.div>

      {/* Enhanced Hero Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
        className="relative z-10"
      >
        <Hero3DCard />
      </motion.div>
    </section>
  );
}