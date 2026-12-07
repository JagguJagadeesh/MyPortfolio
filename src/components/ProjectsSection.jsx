import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import { data } from "../data";

const INITIAL_VISIBLE = 4;
const LOAD_STEP = 6;

export default function ProjectsSection() {
  const projects = Array.isArray(data) ? data : [];
  const [visibleProjects, setVisibleProjects] = useState(INITIAL_VISIBLE);
  const [isLoading, setIsLoading] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  if (!projects.length) return null;

  const handleLoadMore = () => {
    if (isLoading) return;
    setIsLoading(true);
    timeoutRef.current = setTimeout(() => {
      setVisibleProjects((prev) => Math.min(prev + LOAD_STEP, projects.length));
      setIsLoading(false);
    }, 350);
  };

  const displayedProjects = projects.slice(0, visibleProjects);
  const hasMore = visibleProjects < projects.length;

  return (
    <section
      id="projects"
      className="section bg-primary relative overflow-hidden"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true, amount: "some" }}
          className="section-header"
        >
          <h2 id="projects-heading" className="section-title">
            My Projects
          </h2>
          <div className="section-divider" />
          <p
            className="section-description"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Selected builds showcasing full-stack architecture, UI craft, and
            practical engineering.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project, index) => {
            const imgSrc =
              typeof project.imgul === "object" && project.imgul !== null
                ? project.imgul.src
                : project.imgul;
            const description = project.des || project.description || "";
            const truncatedDesc =
              description.length > 125
                ? `${description.slice(0, 125).trimEnd()}...`
                : description;

            return (
              <motion.article
                key={project.id ?? `${project.title}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.08, 0.32),
                  ease: "easeOut",
                }}
                viewport={{ once: true, amount: "some" }}
                className="project-card card group flex flex-col"
              >
                {/* Preview Image */}
                <div className="project-card-image relative overflow-hidden">
                  {imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={project.title || "Project preview"}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center font-mono text-xs uppercase tracking-widest"
                      style={{
                        backgroundColor: "var(--color-surface-elevated)",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      NO_PREVIEW_FEED
                    </div>
                  )}

                  {/* Quick Action Overlay */}
                  <div className="project-card-overlay flex items-end p-4">
                    <div className="w-full flex gap-2.5 translate-y-2 opacity-95 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      {project.git && (
                        <a
                          href={project.git}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source code on GitHub`}
                          className="flex-1 btn btn-secondary py-2 px-3 text-xs font-mono justify-center"
                        >
                          <FaGithub className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                      )}
                      {project.view && (
                        <a
                          href={project.view}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live demo of ${project.title}`}
                          className="flex-1 btn btn-primary py-2 px-3 text-xs font-mono justify-center"
                        >
                          <FaExternalLinkAlt className="w-3 h-3" />
                          <span>Live</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="project-card-content flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="badge badge-primary text-[11px] font-mono uppercase tracking-wider">
                      {project.badge || "Featured"}
                    </span>
                    <span
                      className="font-mono text-[11px]"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3
                    className="text-lg font-bold mb-2 transition-colors duration-200"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {project.title}
                  </h3>

                  {truncatedDesc && (
                    <p
                      className="text-sm leading-relaxed mb-4 flex-1"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {truncatedDesc}
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Load More Control */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true, amount: "some" }}
            className="text-center mt-12"
          >
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={isLoading}
              className="btn btn-primary px-8 py-3.5 font-mono text-xs uppercase tracking-wider cursor-pointer disabled:opacity-60"
            >
              {isLoading ? (
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                  <span>Loading Modules...</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <span>Load More Projects</span>
                  <FaArrowRight className="w-3.5 h-3.5" />
                </span>
              )}
            </button>

            <p
              className="font-mono text-xs mt-3"
              style={{ color: "var(--color-text-muted)" }}
            >
              DISPLAYING {displayedProjects.length} OF {projects.length}{" "}
              ARCHIVED BUILDS
            </p>
          </motion.div>
        )}

        {/* Archive Complete Banner */}
        {!hasMore && projects.length > INITIAL_VISIBLE && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true, amount: "some" }}
            className="text-center mt-12 p-7 sm:p-8 rounded-2xl"
            style={{
              backgroundColor: "var(--color-surface-elevated)",
              border: "1px solid var(--color-border-strong)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <h3
              className="text-lg sm:text-xl font-bold mb-2"
              style={{ color: "var(--color-text-primary)" }}
            >
              All {projects.length} projects loaded
            </h3>
            <p
              className="text-sm mb-5 max-w-md mx-auto"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Interested in collaborating or seeing a deeper walkthrough of any
              build?
            </p>
            <a
              href="#contact"
              className="btn btn-primary inline-flex items-center gap-2"
            >
              <span>Get In Touch</span>
              <FaArrowRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
