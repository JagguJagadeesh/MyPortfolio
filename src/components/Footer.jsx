import { motion } from 'framer-motion';
import { FaEnvelope } from 'react-icons/fa';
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
    <footer className="footer relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="max-w-6xl mx-auto px-4 relative">
        {/* Top Border */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent mb-8" />

        {/* Main Content */}
        <div className="text-center space-y-8">
          {/* Name & Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold mb-2 hero-gradient-text">
              {name}
            </h3>
            <p className="text-text-secondary">{tagline}</p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex justify-center gap-4"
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
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.08, type: "spring", stiffness: 300 }}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-surface-elevated border border-border rounded-xl flex items-center justify-center text-text-muted
                             hover:text-accent hover:border-accent hover:bg-accent-primary-light
                             dark:hover:bg-accent-primary-light
                             transition-all duration-300"
                  aria-label={social.label}
                >
                  <IconComponent size={20} />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="w-full h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
          />

          {/* Bottom Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-text-muted text-sm font-mono"
          >
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link hover:text-accent"
              >
                Resume
              </a>
              <span className="text-text-muted">•</span>
              <a
                href="mailto:{profile.email}"
                className="footer-link hover:text-accent"
              >
                {profile.email}
              </a>
              <span className="text-text-muted">•</span>
              <a
                href={profile.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link hover:text-accent"
              >
                Portfolio
              </a>
            </div>

            <p className="text-text-muted">
              © {currentYear} {name}. Built with React & Tailwind CSS.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;