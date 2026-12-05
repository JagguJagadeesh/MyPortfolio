import { useState, useEffect, Suspense, lazy } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

import { BsList } from "react-icons/bs";
import { BiMoon, BiSun } from "react-icons/bi";
import { FaArrowUp } from "react-icons/fa6";

import ProfilePic from "./assets/jaggu-logo.png";

const navItems = ["Home", "About", "Projects", "Contact"];

const Hero = lazy(() => import("./components/HeroSection.jsx"));
const About = lazy(() => import("./components/AboutSection.jsx"));
const Projects = lazy(() => import("./components/ProjectsSection.jsx"));
const Skills = lazy(() => import("./components/SkillsSection.jsx"));
const Achievements = lazy(() => import("./components/AchievementsSection.jsx"));
const Contact = lazy(() => import("./components/ContactSection.jsx"));

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    const storedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return storedTheme === "dark" || (!storedTheme && prefersDark);
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuOpen && !event.target.closest('.mobile-menu')) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  return (
    <div className="bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] scroll-smooth overflow-x-hidden">
      {/* HUD Scan Line - shows on scroll */}
      {scrollY > 100 && (
        <div className="hud-line" aria-hidden="true" />
      )}

      {/* Navbar */}
      <motion.header
        className="fixed top-0 w-full z-50 transition-all duration-300 border-b border-[var(--color-border-subtle)]"
        style={{
          backdropFilter: 'blur(20px)',
          backgroundColor: scrollY > 50
            ? 'rgba(23, 27, 34, 0.9)'
            : 'rgba(23, 27, 34, 0.8)',
        }}
        animate={{
          backgroundColor: isDark
            ? scrollY > 50
              ? 'rgba(23, 27, 34, 0.95)'
              : 'rgba(23, 27, 34, 0.8)'
            : scrollY > 50
              ? 'rgba(245, 247, 250, 0.95)'
              : 'rgba(245, 247, 250, 0.8)',
          borderColor: scrollY > 50
            ? 'rgba(167, 173, 180, 0.4)'
            : 'rgba(167, 173, 180, 0.2)'
        }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
          {/* Logo Section */}
          <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <div className="relative">
              <img
                src={ProfilePic}
                alt="Profile"
                className="w-10 h-10 rounded-lg border-2 border-[var(--color-armor-red)] shadow-lg"
              />
            </div>
            <a href="#home" className="group">
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[var(--color-armor-red)] via-[var(--color-iron-man-crimson)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                Jagadeesh Chakali
              </h1>
            </a>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item, index) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative py-2 px-4 text-[var(--color-text-secondary)] hover:text-[var(--color-arc-reactor-blue)] font-medium transition-all duration-300 rounded-lg group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {item}
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-[var(--color-arc-reactor-blue)] group-hover:w-8 transition-all duration-300 rounded-full"></span>
              </motion.a>
            ))}
          </nav>

          {/* Right Side Controls */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <motion.button
              onClick={() => setIsDark((prev) => !prev)}
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--color-bg-card)] hover:bg-[var(--color-bg-hover)] border border-[var(--color-border-subtle)] transition-all duration-300 group"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <BiSun className="w-5 h-5 text-[var(--color-arc-reactor-blue)]" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <BiMoon className="w-5 h-5 text-[var(--color-arc-reactor-blue)]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <motion.button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-bg-card)] hover:bg-[var(--color-bg-hover)] border border-[var(--color-border-subtle)] transition-all duration-300 mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle menu"
            >
              <motion.div
                animate={{ rotate: menuOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <BsList className="w-5 h-5 text-[var(--color-text-secondary)]" />
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Enhanced Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-[var(--color-obsidian-black)]/20 backdrop-blur-sm md:hidden"
                onClick={() => setMenuOpen(false)}
              />

              {/* Menu */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="absolute right-4 top-20 w-64 bg-[var(--color-bg-card)]/95 backdrop-blur-xl rounded-2xl shadow-xl border border-[var(--color-border-subtle)] overflow-hidden mobile-menu"
              >
                <div className="py-2">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center px-4 py-3 text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-arc-reactor-blue)] font-medium transition-all duration-200"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ x: 4 }}
                    >
                      <span className="w-2 h-2 bg-[var(--color-arc-reactor-blue)] rounded-full mr-3 opacity-60"></span>
                      {item}
                    </motion.a>
                  ))}

                  <div className="mx-4 my-2 h-px bg-[var(--color-border-subtle)]"></div>

                  <motion.button
                    onClick={() => {
                      setIsDark((prev) => !prev);
                      setMenuOpen(false);
                    }}
                    className="flex items-center w-full px-4 py-3 text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-arc-reactor-blue)] font-medium transition-all duration-200"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--color-bg-hover)] mr-3">
                      {isDark ? (
                        <BiSun className="w-4 h-4 text-[var(--color-arc-reactor-blue)]" />
                      ) : (
                        <BiMoon className="w-4 h-4 text-[var(--color-arc-reactor-blue)]" />
                      )}
                    </div>
                    <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
                  </motion.button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Enhanced Sidebar */}
      <Sidebar />

      <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </Suspense>

      {/* Enhanced Footer */}
      <Footer />

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-gradient-to-r from-[var(--color-armor-red)] to-[var(--color-iron-man-crimson)] hover:from-[var(--color-iron-man-crimson)] hover:to-[var(--color-armor-red)] text-[var(--color-reactor-white)] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 100 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Scroll to top"
          >
            <FaArrowUp className="text-sm" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}