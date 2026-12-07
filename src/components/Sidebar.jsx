import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaXTwitter } from "react-icons/fa6";
import { FiGithub } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { SlSocialLinkedin } from "react-icons/sl";
import { MdOutlineWidgets } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { FaEnvelope } from "react-icons/fa";
import { profile } from "../data/profile";

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const { socialLinks } = profile;

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.div
        className="hidden sm:flex w-14 fixed left-0 top-1/4 text-black p-4 rounded-lg z-40 dark:text-white bg-transparent flex-col items-center gap-10"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {socialLinks.map((social, index) => {
          let IconComponent;
          switch (social.icon) {
            case 'FiGithub': IconComponent = FiGithub; break;
            case 'SlSocialLinkedin': IconComponent = SlSocialLinkedin; break;
            case 'FaXTwitter': IconComponent = FaXTwitter; break;
            case 'SiLeetcode': IconComponent = SiLeetcode; break;
            case 'FaEnvelope': IconComponent = FaEnvelope; break;
            case 'MdOutlineWidgets': IconComponent = MdOutlineWidgets; break;
            default: IconComponent = FiGithub;
          }
          return (
            <motion.a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 6 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="hover:text-violet-700"
            >
              <IconComponent size={24} />
            </motion.a>
          );
        })}
      </motion.div>

      {/* Mobile Floating Button */}
      <div className="sm:hidden fixed bottom-6 left-4 z-50">
        <button
          onClick={() => setOpen(!open)}
          className="w-12 h-12 bg-violet-600 text-white rounded-full shadow-lg
                     flex items-center justify-center
                     hover:bg-violet-700 transition-colors"
          aria-label="Open social menu"
        >
          {open ? <RxCross2 size={28} /> : <MdOutlineWidgets size={28} />}
        </button>

        {/* Mobile Social Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="fixed bottom-20 left-4 flex flex-col items-center gap-3 z-50"
            >
              {socialLinks.map((social, index) => {
                let IconComponent;
                switch (social.icon) {
                  case 'FiGithub': IconComponent = FiGithub; break;
                  case 'SlSocialLinkedin': IconComponent = SlSocialLinkedin; break;
                  case 'FaXTwitter': IconComponent = FaXTwitter; break;
                  case 'SiLeetcode': IconComponent = SiLeetcode; break;
                  case 'FaEnvelope': IconComponent = FaEnvelope; break;
                  case 'MdOutlineWidgets': IconComponent = MdOutlineWidgets; break;
                  default: IconComponent = FiGithub;
                }
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05, type: "spring", stiffness: 300 }}
                    className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-full shadow-lg
                               flex items-center justify-center text-violet-600
                               hover:bg-violet-50 dark:hover:bg-violet-900/30
                               hover:text-violet-700 dark:hover:text-violet-300
                               transition-colors"
                    aria-label={social.label}
                  >
                    <IconComponent size={24} />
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