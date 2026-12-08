import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import {
  Menu,
  Sun,
  Moon,
  User,
  Briefcase,
  FolderGit2,
  Cpu,
  GraduationCap,
  Mail,
  Compass,
} from "lucide-react";
import { navItems } from "../data/profile";
import PropTypes from "prop-types";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const NAV_ICONS = {
  about: User,
  experience: Briefcase,
  projects: FolderGit2,
  skills: Cpu,
  education: GraduationCap,
  contact: Mail,
};

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < breakpoint : false,
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(mq.matches);
    update();

    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [breakpoint]);

  return isMobile;
}

const containerVariants = {
  expanded: {
    y: 0,
    opacity: 1,
    width: "auto",
    transition: {
      y: { type: "spring", damping: 20, stiffness: 260 },
      opacity: { duration: 0.25 },
      width: { type: "spring", damping: 24, stiffness: 280 },
      staggerChildren: 0.04,
      delayChildren: 0.08,
    },
  },
  collapsed: {
    y: 0,
    opacity: 1,
    width: "3rem",
    transition: {
      width: { type: "spring", damping: 24, stiffness: 280 },
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

const itemVariants = {
  expanded: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { type: "spring", damping: 20, stiffness: 300 },
  },
  collapsed: {
    opacity: 0,
    scale: 0.85,
    x: -8,
    transition: { duration: 0.15 },
  },
};

const collapsedTriggerVariants = {
  expanded: {
    opacity: 0,
    scale: 0.75,
    rotate: 90,
    transition: { duration: 0.18 },
  },
  collapsed: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      damping: 18,
      stiffness: 300,
      delay: 0.12,
    },
  },
};

const FloatingNav = ({ isDark, onToggleTheme, activeSection }) => {
  const isMobile = useIsMobile(768);
  const [isExpanded, setIsExpanded] = useState(true);

  const { scrollY } = useScroll();
  const lastScrollY = useRef(0);
  const scrollPosOnCollapse = useRef(0);

  const EXPAND_SCROLL_DELTA = 70;
  const COLLAPSE_SCROLL_THRESHOLD = 140;

  // Unified scroll-to-collapse / scroll-up-to-expand on both desktop & mobile
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = lastScrollY.current;
    lastScrollY.current = latest;

    if (isExpanded && latest > prev && latest > COLLAPSE_SCROLL_THRESHOLD) {
      setIsExpanded(false);
      scrollPosOnCollapse.current = latest;
    } else if (
      !isExpanded &&
      latest < prev &&
      scrollPosOnCollapse.current - latest > EXPAND_SCROLL_DELTA
    ) {
      setIsExpanded(true);
    }
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsExpanded(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handlePillClick = () => {
    if (!isExpanded) {
      setIsExpanded(true);
    }
  };

  const handleNavigate = (e, item) => {
    e.stopPropagation();
    if (!isExpanded) {
      setIsExpanded(true);
      return;
    }
    const id = item.toLowerCase();
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const items = Array.isArray(navItems) ? navItems : [];

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex justify-center px-3 w-full">
      <motion.nav
        initial={{ y: -64, opacity: 0 }}
        animate={isExpanded ? "expanded" : "collapsed"}
        variants={containerVariants}
        whileHover={!isExpanded ? { scale: 1.06 } : undefined}
        whileTap={!isExpanded ? { scale: 0.94 } : undefined}
        onClick={handlePillClick}
        aria-label="Main navigation"
        className={cn(
          "pointer-events-auto relative flex items-center h-12 rounded-full overflow-hidden",
          !isExpanded && "cursor-pointer justify-center",
        )}
        style={{
          backgroundColor: "var(--color-surface-translucent)",
          border: "1px solid var(--color-border-strong)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          boxShadow: "var(--shadow-elevated)",
        }}
      >
        {/* Collapsed Menu Trigger (Desktop & Mobile) */}
        <div
          aria-hidden={isExpanded}
          className={cn(
            "absolute inset-0 flex items-center justify-center",
            isExpanded ? "pointer-events-none" : "pointer-events-auto",
          )}
        >
          <motion.span
            variants={collapsedTriggerVariants}
            className="flex items-center justify-center"
            style={{ color: "var(--color-accent-primary)" }}
          >
            <Menu className="w-4 h-4" strokeWidth={2.2} />
          </motion.span>
        </div>

        {/* Expanded Pill Content */}
        <div
          className={cn(
            "flex items-center gap-1 sm:gap-2 px-2.5 sm:px-3",
            !isExpanded && "pointer-events-none",
          )}
        >
          {/* "J" Brand Monogram */}
          <motion.a
            href="#home"
            variants={itemVariants}
            onClick={(e) => {
              e.stopPropagation();
              const hero = document.getElementById("hero");
              if (hero) {
                e.preventDefault();
                hero.scrollIntoView({ behavior: "smooth" });
              }
            }}
            aria-label="Home"
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-sm tracking-tight select-none transition-transform duration-150 hover:scale-105"
            style={{
              fontFamily: "var(--font-display)",
              backgroundColor: "var(--color-accent-primary)",
              color: "var(--color-text-inverse)",
              boxShadow: "var(--shadow-subtle)",
            }}
          >
            J
          </motion.a>

          {/* Navigation Items: Text Labels on Desktop, Icons on Mobile */}
          <div className="flex items-center gap-0.5 sm:gap-1">
            {items.map((item) => {
              const keyLower = item.toLowerCase();
              const isActive = activeSection === keyLower;
              const Icon = NAV_ICONS[keyLower] || Compass;

              return (
                <motion.a
                  key={item}
                  href={`#${keyLower}`}
                  variants={itemVariants}
                  onClick={(e) => handleNavigate(e, item)}
                  aria-label={item}
                  title={item}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-full transition-colors duration-200 flex items-center justify-center whitespace-nowrap",
                    isMobile
                      ? "w-8 h-8"
                      : "px-3 py-1.5 text-xs sm:text-sm font-medium",
                  )}
                  style={{
                    backgroundColor: isActive
                      ? "var(--color-accent-primary-light)"
                      : "transparent",
                    color: isActive
                      ? "var(--color-accent-primary)"
                      : "var(--color-text-secondary)",
                    fontWeight: isActive ? 600 : 500,
                  }}
                >
                  {isMobile ? (
                    <Icon className="w-4 h-4 shrink-0" strokeWidth={2} />
                  ) : (
                    <span>{item}</span>
                  )}
                </motion.a>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <motion.div
            variants={itemVariants}
            className="pl-1.5 sm:pl-2 ml-0.5 flex items-center shrink-0"
            style={{ borderLeft: "1px solid var(--color-border)" }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleTheme();
              }}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              className="w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 cursor-pointer"
              style={{
                backgroundColor: "var(--color-surface-elevated)",
                border: "1px solid var(--color-border)",
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center justify-center"
                  >
                    <Sun
                      className="w-4 h-4"
                      style={{ color: "var(--color-accent-secondary)" }}
                    />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center justify-center"
                  >
                    <Moon
                      className="w-4 h-4"
                      style={{ color: "var(--color-accent-primary)" }}
                    />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        </div>
      </motion.nav>
    </div>
  );
};

FloatingNav.propTypes = {
  isDark: PropTypes.bool.isRequired,
  onToggleTheme: PropTypes.func.isRequired,
  activeSection: PropTypes.string.isRequired,
};

const Navbar = ({ activeSection, isDark, onToggleTheme }) => {
  return (
    <FloatingNav
      isDark={isDark}
      onToggleTheme={onToggleTheme}
      activeSection={activeSection}
    />
  );
};

Navbar.propTypes = {
  activeSection: PropTypes.string.isRequired,
  isDark: PropTypes.bool.isRequired,
  onToggleTheme: PropTypes.func.isRequired,
};

export default Navbar;
