import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaXTwitter } from "react-icons/fa6";
import { FiGithub } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { SlSocialLinkedin } from "react-icons/sl";
import { MdOutlineWidgets } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";

const socialLinks = [
  { icon: <FiGithub size={24} />, link: "https://github.com/JagguJagadeesh" },
  { icon: <SlSocialLinkedin size={24} />, link: "https://www.linkedin.com/in/jagadeesh15/" },
  { icon: <FaXTwitter size={24} />, link: "https://x.com/JagguJagadieesh" },
  { icon: <SiLeetcode size={24} />, link: "https://leetcode.com/u/Jagadeesh02/" },
];

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.div
        className="hidden sm:flex w-14 fixed left-0 top-1/4 p-4 rounded-lg z-40 flex-col items-center gap-10"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {socialLinks.map((item, index) => (
          <motion.a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 6 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="text-[var(--color-text-primary)] hover:text-[var(--color-arc-reactor-blue)] transition-colors duration-200"
          >
            {item.icon}
          </motion.a>
        ))}
      </motion.div>

      {/* Mobile Floating Button */}
      <div className="sm:hidden fixed bottom-6 left-4 z-50">
        <button
          onClick={() => setOpen(!open)}
          className="w-12 h-12 bg-gradient-to-r from-[var(--color-armor-red)] to-[var(--color-iron-man-crimson)] text-[var(--color-reactor-white)] rounded-full shadow-lg flex items-center justify-center"
        >
          {open ? <RxCross2 size={24} /> : <MdOutlineWidgets size={24} />}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-2 p-3 rounded-lg bg-[var(--color-bg-card)] shadow-xl flex flex-col gap-4 border border-[var(--color-border-subtle)]"
            >
              {socialLinks.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-arc-reactor-blue)] hover:scale-110 transition"
                >
                  {item.icon}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Sidebar;