import { motion } from "framer-motion";
import { Typewriter } from 'react-simple-typewriter';
import CvBtn from "./CvBtn.jsx";
import Hero3DCard from "./Hero3DCard.jsx";
import { profile } from "../data/profile";

// Generate static particle data once at module load
const generateParticles = () => {
  const particles = [];
  for (let i = 0; i < 6; i++) {
    particles.push({
      left: `${10 + Math.random() * 80}%`,
      top: `${10 + Math.random() * 80}%`,
      duration: 4 + Math.random() * 2,
      delay: Math.random() * 2,
    });
  }
  return particles;
};

const particleData = generateParticles();

export default function HeroSection() {
  const { roles, title } = profile;

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col-reverse lg:flex-row items-center justify-center gap-12 px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center lg:text-left overflow-hidden"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 -z-20 grid-pattern opacity-50" />

      {/* Arc Reactor Glow */}
      <div className="absolute top-1/4 right-1/4 -z-10 w-96 h-96 bg-accent-primary/10 rounded-full blur-3xl animate-float" />

      {/* Floating Particles */}
      <div className="absolute inset-0 -z-10">
        {particleData.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-accent-primary/40 rounded-full"
            style={{
              left: particle.left,
              top: particle.top,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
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
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-primary-light text-accent text-sm font-medium font-mono mb-6 border border-accent/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            ONLINE
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
            <span className="block mb-2 text-text-primary dark:text-text-primary">HEY, I&apos;M</span>
            <span className="hero-gradient-text">
              <Typewriter
                words={roles}
                loop
                cursor
                cursorStyle="|"
                cursorClassName="text-accent animate-pulse"
                typeSpeed={100}
                deleteSpeed={60}
                delaySpeed={2000}
              />
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg sm:text-xl lg:text-2xl mb-10 text-text-secondary leading-relaxed max-w-3xl"
        >
          <span className="font-semibold text-accent">{title}</span> crafting
          <span className="text-gold font-semibold"> high-performance </span>
          web applications that make a difference.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start"
        >
          <CvBtn />
          <a
            href="#contact"
            className="btn btn-secondary w-full sm:w-auto"
          >
            Get In Touch
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

        {/* Tech Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-3"
        >
          <span className="badge badge-primary">React</span>
          <span className="badge badge-primary">Node.js</span>
          <span className="badge badge-primary">TypeScript</span>
          <span className="badge badge-gold">Full Stack</span>
          <span className="badge badge-gold">IoT</span>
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