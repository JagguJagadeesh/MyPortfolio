import { motion } from 'framer-motion';
import { FaEnvelope, FaHeart } from 'react-icons/fa';
import { SlSocialLinkedin } from 'react-icons/sl';
import { SiLeetcode } from 'react-icons/si';
import { FaXTwitter } from 'react-icons/fa6';
import { FiGithub } from 'react-icons/fi';
import { MdOutlineWidgets } from 'react-icons/md';
import { profile } from "../data/profile";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { name, tagline, socialLinks } = profile;

  return (
    <footer className="bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 text-white border-t border-zinc-700 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Main Content */}
        <div className="text-center space-y-6">
          {/* Name & Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent mb-2">
              {name}
            </h3>
            <p className="text-zinc-400">{tagline}</p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex justify-center gap-6"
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
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 hover:text-violet-400 hover:bg-zinc-700 transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <IconComponent className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
              );
            })}
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-zinc-500 text-sm"
          >
            <p>
              © {currentYear} {name}. Built with{' '}
              <span className="text-violet-500">&hearts;</span> and React.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;