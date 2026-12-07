import { motion } from "framer-motion";
import { profile } from "../data/profile";

const CvBtn = () => {
  const { resume, name } = profile;

  const handleDownload = (e) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = resume;
    link.download = `${name.replace(/\s+/g, '_')}_Resume.pdf`;
    link.click();
  };

  const handlePreview = () => {
    window.open(resume, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Preview Button */}
      <motion.button
        onClick={handlePreview}
        className="group relative px-8 py-4 bg-gradient-to-r from-violet-600/90 to-purple-600/90 bg-[length:200%_200%] animate-shimmer text-white font-bold rounded-2xl shadow-2xl hover:shadow-3xl border border-violet-500/50 backdrop-blur-sm transition-all duration-500 hover:from-violet-700 hover:to-purple-700 hover:scale-105 hover:-translate-y-1"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        <span>View Resume</span>
        {/* Shimmer overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-shimmer" />
      </motion.button>

      {/* Download Button */}
      <motion.button
        onClick={handleDownload}
        className="group px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold rounded-2xl shadow-2xl hover:shadow-emerald-500/25 border border-emerald-500/50 backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:-translate-y-1"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        Download CV
      </motion.button>
    </div>
  );
};

export default CvBtn;
