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
          <section id="projects" className="section bg-primary relative">
            {/* Background Grid */}
            <div className="absolute inset-0 grid-pattern opacity-30" />

            <div className="max-w-7xl mx-auto relative">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="section-header"
              >
                <span className="badge badge-gold font-mono text-xs mb-4">PROJECTS.ARCHIVE</span>
                <h2 className="section-title">My Projects</h2>
                <div className="section-divider" />
                <p className="section-description">
                  Here are some of my recent projects that showcase my skills and experience
                </p>
              </motion.div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.slice(0, visibleProjects).map((project, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="project-card card card-hover group"
                  >
                    {/* Image */}
                    <div className="project-card-image relative">
                      <img
                        src={project.imgul.src || project.imgul}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="project-card-overlay">
                        <div className="absolute bottom-4 left-4 right-4 flex gap-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <a
                            href={project.git}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 btn btn-secondary text-center justify-center"
                          >
                            <FaGithub className="w-4 h-4" />
                            <span className="text-sm font-medium">Code</span>
                          </a>
                          <a
                            href={project.view}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 btn btn-primary text-center justify-center"
                          >
                            <CiLink className="w-4 h-4" />
                            <span className="text-sm font-medium">Live</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="project-card-content">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="badge badge-primary text-xs font-mono">Featured</span>
                      </div>
                      <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h3>

                      <p className="text-text-secondary text-sm leading-relaxed mb-4 flex-1">
                        {project.des.length > 120
                          ? `${project.des.substring(0, 120)}...`
                          : project.des}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {['React', 'Node.js', 'TypeScript'].map((tech, i) => (
                          <span key={i} className="badge badge-primary text-xs">{tech}</span>
                        ))}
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
                    className="load-more-btn btn btn-primary px-10 py-4"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-current/30 border-t-current rounded-full animate-spin"></div>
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
                    </span>
                  </button>

                  {/* Progress Indicator */}
                  <p className="text-text-muted text-sm mt-3">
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
                  className="text-center mt-12 p-8 card card-featured"
                >
                  <div className="text-gold text-lg font-semibold mb-2">
                    🎉 That&apos;s all folks!
                  </div>
                  <p className="text-text-secondary mb-4">
                    You&apos;ve seen all {data.length} projects. Want to work together?
                  </p>
                  <a
                    href="#contact"
                    className="btn btn-primary inline-flex items-center gap-2"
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