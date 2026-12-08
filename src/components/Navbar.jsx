import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Sun,
  Moon,
  User,
  Briefcase,
  GitBranch,
  Cpu,
  GraduationCap,
  Mail,
  Globe,
} from "lucide-react";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import PropTypes from "prop-types";

import ProfilePic from "../assets/jaggu-logo.png";
import { navItems } from "../data/profile";

// Semantic icons matching each portfolio section (lucide-react)
const NAV_ICON_MAP = {
  About: User,
  Experience: Briefcase,
  Projects: GitBranch,
  Skills: Cpu,
  Education: GraduationCap,
  Contact: Mail,
};

const SOCIAL_ICON_MAP = {
  FiGithub: FiGithub,
  FiLinkedin: FiLinkedin,
  FiTwitter: FiTwitter,
  SiLeetcode: Globe,
  FaEnvelope: Mail,
  MdOutlineWidgets: Globe,
};

// ============================================================================
// MOBILE NAVIGATION DRAWER - Clean, Quiet, Functional
// ============================================================================
const MobileNav = ({
  isOpen,
  onClose,
  isDark,
  onToggleTheme,
  activeSection,
  socialLinks = [],
}) => {
  // Lock background scrolling when open
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavClick = (sectionId) => {
    onClose();
    requestAnimationFrame(() => {
      const element = document.getElementById(sectionId.toLowerCase());
      element?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dimmed Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Slide-in Drawer */}
          <motion.aside
            id="mobile-navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 340 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0, right: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 90 || info.velocity.x > 500) {
                onClose();
              }
            }}
            style={{
              backgroundColor: "var(--color-surface)",
              borderLeft: "1px solid var(--color-border)",
              boxShadow: "var(--shadow-elevated)",
            }}
            className="fixed top-0 right-0 h-dvh z-50 w-[86%] max-w-[360px] md:hidden flex flex-col overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            {/* Header */}
            <div
              className="relative z-10 flex items-center justify-between px-4 py-4"
              style={{ borderBottom: "1px solid var(--color-border)" }}
            >
              <div className="flex items-center gap-3">
                <img
                  src={ProfilePic}
                  alt={activeSection || "Jagadeesh"}
                  className="w-10 h-10 rounded-xl object-cover"
                  style={{
                    border: "1.5px solid var(--color-accent-primary)",
                  }}
                />
                <h2
                  className="text-lg font-bold tracking-tight hero-gradient-text"
                  style={{ fontFamily: "var(--font-turret)" }}
                >
                  JAGADEESH
                </h2>
              </div>

              {/* Close Button */}
              <motion.button
                type="button"
                onClick={onClose}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 flex items-center justify-center rounded-xl"
                style={{
                  backgroundColor: "var(--color-surface-elevated)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text-secondary)",
                }}
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </motion.button>
            </div>

            {/* Navigation Links */}
            <nav
              className="relative z-10 flex-1 px-3 py-4 overflow-y-auto"
              aria-label="Mobile sections"
            >
              <ul className="space-y-1.5">
                {navItems.map((item, index) => {
                  const IconComponent = NAV_ICON_MAP[item] || Globe;
                  const isActive = activeSection === item.toLowerCase();

                  return (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.02 + index * 0.03,
                        type: "spring",
                        damping: 28,
                        stiffness: 350,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleNavClick(item)}
                        style={{
                          backgroundColor: isActive
                            ? "var(--color-accent-primary-light)"
                            : "transparent",
                          borderColor: isActive
                            ? "var(--color-accent-primary)"
                            : "transparent",
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-colors duration-200 active:scale-[0.98]"
                      >
                        {/* Icon */}
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
                          style={{
                            backgroundColor: isActive
                              ? "var(--color-accent-primary)"
                              : "var(--color-surface-elevated)",
                            color: isActive
                              ? "var(--color-text-inverse)"
                              : "var(--color-text-secondary)",
                            border: "1px solid var(--color-border)",
                          }}
                        >
                          <IconComponent
                            className="w-5 h-5"
                            strokeWidth={1.5}
                          />
                        </div>

                        {/* Label */}
                        <span
                          className="font-medium text-sm"
                          style={{
                            fontFamily: "var(--font-turret)",
                            color: isActive
                              ? "var(--color-accent-primary)"
                              : "var(--color-text-primary)",
                          }}
                        >
                          {item}
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom Controls */}
            <div
              className="relative z-10 p-4 space-y-4"
              style={{
                backgroundColor: "var(--color-surface-elevated)",
                borderTop: "1px solid var(--color-border)",
              }}
            >
              {/* Theme Switcher */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
                  Theme
                </p>
                <div
                  className="grid grid-cols-2 gap-1.5 p-1 rounded-lg"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => isDark && onToggleTheme()}
                    className="flex items-center justify-center gap-2 py-2 rounded text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: !isDark
                        ? "var(--color-accent-primary)"
                        : "transparent",
                      color: !isDark
                        ? "var(--color-text-inverse)"
                        : "var(--color-text-secondary)",
                    }}
                  >
                    <Sun className="w-4 h-4" strokeWidth={2} />
                    <span>Light</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => !isDark && onToggleTheme()}
                    className="flex items-center justify-center gap-2 py-2 rounded text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: isDark
                        ? "var(--color-accent-primary)"
                        : "transparent",
                      color: isDark
                        ? "var(--color-text-inverse)"
                        : "var(--color-text-secondary)",
                    }}
                  >
                    <Moon className="w-4 h-4" strokeWidth={2} />
                    <span>Dark</span>
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
                  Connect
                </p>
                <div className="flex items-center gap-2">
                  {socialLinks.map((social) => {
                    const IconComponent =
                      SOCIAL_ICON_MAP[social.icon] || FiGithub;
                    return (
                      <a
                        key={social.label || social.href}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className="flex-1 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 active:scale-95"
                        style={{
                          backgroundColor: "var(--color-surface)",
                          border: "1px solid var(--color-border)",
                          color: "var(--color-text-secondary)",
                        }}
                        aria-label={social.label}
                      >
                        <IconComponent size={18} strokeWidth={1.5} />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 text-xs text-muted font-mono">
                <span>
                  © {new Date().getFullYear()} Jagadeesh
                </span>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

MobileNav.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  isDark: PropTypes.bool.isRequired,
  onToggleTheme: PropTypes.func.isRequired,
  activeSection: PropTypes.string.isRequired,
  socialLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
      icon: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

// ============================================================================
// MAIN NAVBAR COMPONENT
// ============================================================================
const Navbar = ({
  activeSection,
  isDark,
  onToggleTheme,
  socialLinks = [],
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Passive scroll threshold listener
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled((prev) => (prev !== currentY > 50 ? currentY > 50 : prev));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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

  const headerBg = isDark
    ? isScrolled
      ? "rgba(8, 10, 15, 0.92)"
      : "rgba(8, 10, 15, 0.75)"
    : isScrolled
    ? "rgba(250, 250, 250, 0.92)"
    : "rgba(250, 250, 250, 0.75)";

  return (
    <motion.header
      className="fixed top-0 w-full z-50 border-b backdrop-blur-xl transition-colors duration-300"
      animate={{
        backgroundColor: headerBg,
        borderBottomColor: isScrolled ? "var(--color-border)" : "transparent",
      }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <motion.a
          href="#home"
          className="flex items-center gap-3 group"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <img
            src={ProfilePic}
            alt="Profile"
            className="w-10 h-10 rounded object-cover"
            style={{
              border: "2px solid var(--color-accent-primary)",
              boxShadow: "var(--shadow-glow-primary)",
            }}
          />
          <span
            className="text-xl sm:text-2xl font-bold hero-gradient-text group-hover:scale-105 transition-transform duration-300"
            style={{ fontFamily: "var(--font-turret)" }}
          >
            JAGADEESH
          </span>
        </motion.a>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-0.5"
          aria-label="Main navigation"
        >
          {navItems.map((item, index) => {
            const isActive = activeSection === item.toLowerCase();
            return (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative py-2 px-3 font-medium rounded-lg transition-colors duration-200"
                style={{
                  color: isActive
                    ? "var(--color-accent-primary)"
                    : "var(--color-text-secondary)",
                }}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                {item}
                {/* Quiet active indicator - single accent line */}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full"
                    style={{
                      backgroundColor: "var(--color-accent-primary)",
                    }}
                  />
                )}
              </motion.a>
            );
          })}
        </nav>

        {/* Right Side Controls */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle - Desktop */}
          <motion.button
            type="button"
            onClick={onToggleTheme}
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-lg transition-colors duration-200"
            style={{
              backgroundColor: "var(--color-surface-elevated)",
              border: "1px solid var(--color-border)",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={
              isDark ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="w-5 h-5 text-gold" strokeWidth={2} />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="w-5 h-5 text-accent" strokeWidth={2} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Mobile Menu Trigger */}
          <motion.button
            type="button"
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-colors"
            style={{
              backgroundColor: "var(--color-surface-elevated)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text-secondary)",
            }}
            onClick={() => setMenuOpen((prev) => !prev)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait">
              {menuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X className="w-5 h-5" strokeWidth={2} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu className="w-5 h-5" strokeWidth={2} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <MobileNav
        isOpen={menuOpen}
        onClose={closeMenu}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        activeSection={activeSection}
        socialLinks={socialLinks}
      />
    </motion.header>
  );
};

Navbar.propTypes = {
  activeSection: PropTypes.string.isRequired,
  isDark: PropTypes.bool.isRequired,
  onToggleTheme: PropTypes.func.isRequired,
  socialLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
      icon: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default Navbar;