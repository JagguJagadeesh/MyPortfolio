import { motion } from 'framer-motion';
import { useState } from 'react';
import { data } from '../data';
import { FaGithub } from 'react-icons/fa';
import { CiLink } from 'react-icons/ci';

export default function ProjectsSection() {
    const [visibleProjects, setVisibleProjects] = useState(4);
    const [isLoading, setIsLoading] = useState(false);

    const loadMore = () => {
        setIsLoading(true);
        setTimeout(() => {
            setVisibleProjects(prev => prev + 6);
            setIsLoading(false);
        }, 500);
    };

    const hasMore = visibleProjects < data.length;

    return (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <section id="projects" className="py-20 bg-[var(--color-bg-primary)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[var(--color-metallic-gold)] via-[var(--color-armor-gold)] to-[var(--color-metallic-gold)] bg-clip-text text-transparent">
                  My Projects
                </h2>
                <div className="w-20 h-1 bg-[var(--color-arc-reactor-blue)] mx-auto rounded-full"></div>
                <p className="text-[var(--color-text-muted)] mt-4 max-w-2xl mx-auto">
                  Here are some of my recent projects that showcase my skills and experience
                </p>
              </motion.div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.slice(0, visibleProjects).map((project, index) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="group bg-[var(--color-bg-card)] rounded-2xl overflow-hidden shadow-xl border border-[var(--color-border-subtle)] transition-all duration-300 hover:shadow-2xl hover:border-[var(--color-arc-reactor-blue)]/30 hover:-translate-y-1">
                      {/* Project Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={project.imgul}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        {/* Image Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-obsidian-black)]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>

                      {/* Project Content */}
                      <div className="p-6 space-y-4">
                        <h3 className="text-xl font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-arc-reactor-blue)] transition-colors duration-300">
                          {project.title}
                        </h3>

                        <p className="text-[var(--color-text-secondary)] leading-relaxed line-clamp-3">
                          {project.des}
                        </p>

                        {/* Project Links */}
                        <div className="flex items-center gap-4 pt-2 border-t border-[var(--color-border-subtle)]">
                          <a
                            href={project.git}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-arc-reactor-blue)] border border-[var(--color-border-subtle)] rounded-lg transition-all duration-200 hover:border-[var(--color-arc-reactor-blue)]"
                          >
                            <FaGithub className="w-4 h-4" />
                            Code
                          </a>

                          {project.view && (
                            <a
                              href={project.view}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[var(--color-reactor-white)] bg-gradient-to-r from-[var(--color-armor-red)] to-[var(--color-iron-man-crimson)] rounded-lg shadow-lg hover:shadow-xl hover:from-[var(--color-iron-man-crimson)] hover:to-[var(--color-armor-red)] transition-all duration-200"
                            >
                              <CiLink className="w-4 h-4" />
                              Live
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Load More Button */}
              {hasMore && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="text-center mt-12"
                >
                  <button
                    onClick={loadMore}
                    disabled={isLoading}
                    className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[var(--color-armor-red)] to-[var(--color-iron-man-crimson)] text-[var(--color-reactor-white)] font-semibold rounded-lg hover:from-[var(--color-iron-man-crimson)] hover:to-[var(--color-armor-red)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[var(--color-reactor-white)]/30 border-t-[var(--color-reactor-white)] rounded-full animate-spin"></div>
                        Loading...
                      </>
                    ) : (
                      <>
                        Load More Projects
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </>
                    )}
                  </button>

                  {/* Progress Indicator */}
                  <p className="text-[var(--color-text-muted)] text-sm mt-3">
                    Showing {visibleProjects} of {data.length} projects
                  </p>
                </motion.div>
              )}

              {/* All Projects Loaded Message */}
              {!hasMore && data.length > 6 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-center mt-12 p-6 bg-[var(--color-armor-red)]/10 dark:bg-[var(--color-armor-red)]/20 rounded-xl border border-[var(--color-armor-red)]/30"
                >
                  <div className="text-[var(--color-armor-gold)] text-lg font-semibold mb-2">
                    🎉 That&apos;s all folks!
                  </div>
                  <p className="text-[var(--color-text-secondary)]">
                    You&apos;ve seen all {data.length} projects. Want to work together?
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 mt-4 px-6 py-2 bg-gradient-to-r from-[var(--color-armor-red)] to-[var(--color-iron-man-crimson)] text-[var(--color-reactor-white)] rounded-lg hover:from-[var(--color-iron-man-crimson)] hover:to-[var(--color-armor-red)] transition-colors duration-200"
                  >
                    Get In Touch
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </motion.div>
              )}
            </div>
          </section>
        </motion.div>
    );
}