import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-[var(--color-armor-graphite)] via-[var(--color-obsidian-black)] to-[var(--color-armor-graphite)] text-[var(--color-text-primary)] border-t border-[var(--color-border-subtle)]">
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
            <h3 className="text-2xl font-bold bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent mb-2">
              Jagadeesh Chakali
            </h3>
            <p className="text-[var(--color-text-muted)]">Full Stack Developer & Problem Solver</p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex justify-center gap-6"
          >
            {[
              { icon: FaGithub, href: "https://github.com/JagguJagadeesh", label: "GitHub" },
              { icon: FaLinkedin, href: "https://linkedin.com/in/jagadeesh15", label: "LinkedIn" },
              { icon: FaTwitter, href: "https://twitter.com", label: "Twitter" },
              { icon: FaEnvelope, href: "mailto:jaggujagadeesh447@gmail.com", label: "Email" }
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-[var(--color-titanium-silver)]/20 hover:bg-[var(--color-arc-reactor-blue)] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg group"
                aria-label={social.label}
              >
                <social.icon className="text-lg text-[var(--color-text-primary)] group-hover:text-[var(--color-obsidian-black)] transition-colors duration-200" />
              </a>
            ))}
          </motion.div>

          {/* Divider - Arc Reactor Blue gradient */}
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[var(--color-arc-reactor-blue)] to-transparent mx-auto"></div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-[var(--color-text-muted)] text-sm"
          >
            <p className="flex items-center justify-center gap-2 flex-wrap text-center">
              © {currentYear} <span className="font-semibold text-[var(--color-metallic-gold)]">Jagadeesh Chakali</span>
              <span className="flex items-center gap-1">
                Made with <FaHeart className="text-[var(--color-armor-red)] text-xs animate-pulse" /> using
              </span>
              <span className="font-medium text-[var(--color-arc-reactor-blue)]">React</span> &amp;
              <span className="font-medium text-[var(--color-metallic-gold)]">TailwindCSS</span>
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;