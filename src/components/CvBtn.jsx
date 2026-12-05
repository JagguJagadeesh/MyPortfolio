import { motion } from "framer-motion";
// import { FaEye, FaDownload } from 'react-icons/fa';
import Cv from '/JAGADEESH_CHAKALI_RESUME.pdf';

const CvBtn = () => {
  const handleDownload = (e) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = Cv;
    link.download = 'JAGADEESH_CHAKALI_RESUME.pdf';
    link.click();
    // Optional: Add toast success
  };

  const handlePreview = () => {
    window.open(Cv, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Preview Button - Armor Red gradient */}
      <motion.button
        onClick={handlePreview}
        className="group relative px-8 py-4 bg-gradient-to-r from-[var(--color-armor-red)] to-[var(--color-iron-man-crimson)] bg-[length:200%_200%] animate-shimmer text-[var(--color-reactor-white)] font-bold rounded-2xl shadow-2xl hover:shadow-3xl border border-[var(--color-arc-reactor-blue)]/50 backdrop-blur-sm transition-all duration-500 hover:from-[var(--color-iron-man-crimson)] hover:to-[var(--color-armor-red)] hover:scale-105 hover:-translate-y-1"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* <FaEye className="mr-3 w-5 h-5 group-hover:animate-pulse" /> */}
        <span>View Resume</span>
        {/* Shimmer overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-armor-gold)]/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-shimmer" />
      </motion.button>

      {/* Download Button - Metallic Gold gradient */}
      <motion.button
        onClick={handleDownload}
        className="group px-8 py-4 bg-gradient-to-r from-[var(--color-metallic-gold)] to-[var(--color-armor-gold)] hover:from-[var(--color-armor-gold)] hover:to-[var(--color-metallic-gold)] text-[var(--color-obsidian-black)] font-bold rounded-2xl shadow-2xl hover:shadow-[var(--color-armor-gold)]/25 border border-[var(--color-metallic-gold)]/50 backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:-translate-y-1"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* <FaDownload className="mr-3 w-5 h-5 group-hover:rotate-180 transition-transform duration-500" /> */}
        Download CV
      </motion.button>
    </div>
  );
};

export default CvBtn;