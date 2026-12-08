import { motion } from "framer-motion";
import { Mail, Globe } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { FaXTwitter, FaWhatsapp } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { profile } from "../data/profile";

const ICON_MAP = {
  figithub: FiGithub,
  github: FiGithub,
  filinkedin: FiLinkedin,
  linkedin: FiLinkedin,
  slsociallinkedin: FiLinkedin,
  faxtwitter: FaXTwitter,
  xtwitter: FaXTwitter,
  twitter: FaXTwitter,
  sileetcode: SiLeetcode,
  leetcode: SiLeetcode,
  faenvelope: Mail,
  envelope: Mail,
  mail: Mail,
  fawhatsapp: FaWhatsapp,
  whatsapp: FaWhatsapp,
  mdoutlinewidgets: Globe,
  globe: Globe,
};

function resolveIcon(iconName) {
  if (!iconName || typeof iconName !== "string") return Globe;
  return ICON_MAP[iconName.trim().toLowerCase()] || Globe;
}

const Sidebar = () => {
  const socialLinks = Array.isArray(profile?.socialLinks)
    ? profile.socialLinks.filter((item) => item?.href)
    : [];

  if (!socialLinks.length) return null;

  return (
    <motion.aside
      aria-label="Social and contact links"
      className="hidden md:flex fixed left-0 top-1/2 z-40 flex-col items-center gap-3.5 min-w-[60px] py-4 pl-3.5 pr-4 rounded-r-2xl
        bg-gradient-to-b from-white/[0.06] via-white/[0.02] to-black/[0.03]
        dark:from-cyan-500/[0.04] dark:via-cyan-500/[0.015] dark:to-black/[0.12]
        border-y border-r border-[var(--color-border)]
        backdrop-blur-[20px] backdrop-saturate-180
        shadow-[0_0_0_1px_rgba(255,255,255,0.05)_inset,0_4px_16px_rgba(0,0,0,0.08)]
        dark:shadow-[0_0_0_1px_rgba(0,217,255,0.04)_inset,0_6px_24px_rgba(0,0,0,0.22)]
        before:content-[''] before:pointer-events-none before:absolute before:top-0 before:left-0 before:right-0 before:h-px before:rounded-tr-2xl
        before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent
        dark:before:via-cyan-400/20
        after:content-[''] after:pointer-events-none after:absolute after:top-0 after:right-0 after:bottom-0 after:w-px after:rounded-r-2xl
        after:bg-gradient-to-b after:from-white/15 after:to-white/[0.03]
        dark:after:from-cyan-400/15 dark:after:to-cyan-400/[0.03]"
      initial={{ opacity: 0, x: -24, y: "-50%" }}
      animate={{ opacity: 1, x: 0, y: "-50%" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {socialLinks.map((social, index) => {
        const IconComponent = resolveIcon(social.icon);
        const label = social.label || "Link";
        const isMailto = social.href.startsWith("mailto:");

        return (
          <motion.a
            key={`${label}-${social.href}-${index}`}
            href={social.href}
            target={isMailto ? undefined : "_blank"}
            rel={isMailto ? undefined : "noopener noreferrer"}
            whileHover={{ scale: 1.08, y: -1 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 20 }}
            className="relative group w-10 h-10 flex items-center justify-center rounded-xl
              text-[var(--color-text-muted)]
              bg-transparent border border-transparent
              transition-colors duration-150
              hover:text-[var(--color-accent-primary)]
              hover:bg-[var(--color-accent-primary-light)]
              hover:border-[var(--color-border-strong)]
              hover:shadow-[0_2px_10px_rgba(0,0,0,0.08)]
              dark:hover:border-cyan-400/20
              dark:hover:shadow-[0_0_14px_rgba(0,217,255,0.12)]
              focus-visible:outline-2 focus-visible:outline-[var(--color-accent-secondary)] focus-visible:outline-offset-2"
            aria-label={label}
          >
            <IconComponent size={19} strokeWidth={1.85} />

            {/* HUD Tooltip on Hover & Keyboard Focus */}
            <span
              role="tooltip"
              className="pointer-events-none absolute left-full ml-3.5 px-3 py-1.5 rounded-lg font-mono text-[11px] uppercase tracking-wider whitespace-nowrap
                opacity-0 -translate-x-2
                group-hover:opacity-100 group-hover:translate-x-0
                group-focus-visible:opacity-100 group-focus-visible:translate-x-0
                transition-all duration-200 flex items-center gap-2
                bg-[var(--color-surface-elevated)]
                backdrop-blur-[12px] backdrop-saturate-150
                text-[var(--color-text-primary)]
                border border-[var(--color-border-strong)]
                shadow-[var(--shadow-elevated)]"
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full shrink-0 bg-[var(--color-accent-primary)]"
              />
              <span>{label}</span>
            </span>
          </motion.a>
        );
      })}
    </motion.aside>
  );
};

export default Sidebar;
