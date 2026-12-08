import { useState, useEffect, useCallback, Suspense, lazy } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import { ArrowUp } from "lucide-react";
import { navItems, profile } from "./data/profile";

// Lazy-loaded sections
const Hero = lazy(() => import("./components/HeroSection.jsx"));
const About = lazy(() => import("./components/AboutSection.jsx"));
const Experience = lazy(() => import("./components/ExperienceSection.jsx"));
const Projects = lazy(() => import("./components/ProjectsSection.jsx"));
const Skills = lazy(() => import("./components/SkillsSection.jsx"));
const Education = lazy(() => import("./components/EducationSection.jsx"));
const Contact = lazy(() => import("./components/ContactSection.jsx"));

const SectionLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <div
        className="w-10 h-10 border-4 border-[var(--color-accent-primary)] border-t-transparent rounded-full animate-spin mx-auto mb-4"
        role="status"
        aria-label="Loading content"
      />
      <p className="text-muted font-mono text-sm tracking-wider uppercase">
        Initializing Stark Systems...
      </p>
    </div>
  </div>
);

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const storedTheme = localStorage.getItem("theme");
      if (storedTheme) return storedTheme === "dark";
    } catch {
      // Ignore storage access errors
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage write errors
    }
  }, [isDark]);

  // Passive scroll threshold listener for scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setShowScrollTop((prev) =>
        prev !== currentY > 500 ? currentY > 500 : prev,
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section in viewport for Nav highlighting
  useEffect(() => {
    const sectionIds = ["home", ...navItems.map((item) => item.toLowerCase())];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape or desktop resize
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const toggleTheme = useCallback(() => setIsDark((prev) => !prev), []);
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="bg-primary text-primary scroll-smooth overflow-x-hidden min-h-screen">
      {/* Navbar */}
      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        socialLinks={profile.socialLinks}
      />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main>
        <Suspense fallback={<SectionLoader />}>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </Suspense>
      </main>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
            style={{
              background:
                "linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-primary-hover))",
              color: "var(--color-text-inverse)",
              boxShadow: "var(--shadow-elevated), var(--shadow-glow-primary)",
            }}
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" strokeWidth={2} />
          </motion.button>
        )}
      </AnimatePresence>
      {/* Footer */}
      <Footer className="w-screen " />
    </div>
  );
}
