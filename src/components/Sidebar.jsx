import { motion } from "framer-motion";
import { Mail, Globe } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { profile } from "../data/profile";

const ICON_MAP = {
  FiGithub,
  Github: FiGithub,
  SlSocialLinkedin: FiLinkedin,
  FaXTwitter,
  SiLeetcode,
  FaEnvelope: Mail,
  MdOutlineWidgets: Globe,
};

const Sidebar = () => {
  const socialLinks = profile?.socialLinks || [];

  if (!socialLinks.length) return null;

  return (
    <motion.aside
      aria-label="Social links"
      className="hidden md:flex stark-sidebar"
      initial={{ opacity: 0, x: -24, y: "-50%" }}
      animate={{ opacity: 1, x: 0, y: "-50%" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {socialLinks.map((social) => {
        const IconComponent = ICON_MAP[social.icon] || FiGithub;
        return (
          <motion.a
            key={social.label || social.href}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            className="stark-sidebar-item relative group"
            aria-label={social.label}
          >
            <IconComponent size={20} />

            <span
              className="pointer-events-none absolute left-14 px-2.5 py-1 rounded-md font-mono text-[11px] uppercase tracking-wider whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
              style={{
                backgroundColor: "var(--color-surface-elevated)",
                color: "var(--color-accent-primary)",
                border: "1px solid var(--color-border-strong)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              {social.label}
            </span>
          </motion.a>
        );
      })}
    </motion.aside>
  );
};

export default Sidebar;
