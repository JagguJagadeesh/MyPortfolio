import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Globe,
  X,
  Menu,
} from "lucide-react";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import { profile } from "../data/profile";

const ICON_MAP = {
  FiGithub: FiGithub,
  SlSocialLinkedin: FiLinkedin,
  FaXTwitter: FiTwitter,
  SiLeetcode: Globe,
  FaEnvelope: Mail,
  MdOutlineWidgets: Globe,
  Github: FiGithub,
};

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const { socialLinks } = profile;

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.div
        className="hidden sm:flex stark-sidebar"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {socialLinks.map((social, index) => {
          const IconComponent = ICON_MAP[social.icon] || FiGithub;
          return (
            <motion.a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="stark-sidebar-item"
              aria-label={social.label}
            >
              <IconComponent size={20} strokeWidth={1.5} />
            </motion.a>
          );
        })}
      </motion.div>

      {/* Mobile Floating Button */}
      <div className="sm:hidden fixed bottom-6 left-4 z-50">
        <motion.button
          onClick={() => setOpen(!open)}
          className="mobile-menu-btn"
          aria-label={open ? "Close social menu" : "Open social menu"}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {open ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
        </motion.button>

        {/* Mobile Social Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 16 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="fixed bottom-20 left-4 flex flex-col items-center gap-2.5 z-50"
            >
              {socialLinks.map((social, index) => {
                const IconComponent = ICON_MAP[social.icon] || FiGithub;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ delay: index * 0.04, type: "spring", stiffness: 400 }}
                    className="w-11 h-11 bg-surface-elevated rounded-full shadow-lg
                               flex items-center justify-center text-muted
                               hover:text-accent hover:bg-accent-primary-light
                               transition-colors duration-200 border border-border"
                    aria-label={social.label}
                  >
                    <IconComponent size={20} strokeWidth={1.5} />
                  </motion.a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Sidebar;