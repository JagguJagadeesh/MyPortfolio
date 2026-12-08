import { useState, useEffect, useRef, useMemo } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaArrowRight,
  FaGlobe,
} from "react-icons/fa";
import { data } from "../data";

const INITIAL_VISIBLE = 4;
const LOAD_STEP = 6;
const VIEWPORT_WIDTH = 1280;
const VIEWPORT_HEIGHT = 800;

function ScaledIframe({ url, title, active, onLoad }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.35);

  useEffect(() => {
    if (!active) return;
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const updateScale = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width > 0 && height > 0) {
        const nextScale = Math.max(
          width / VIEWPORT_WIDTH,
          height / VIEWPORT_HEIGHT,
        );
        setScale(Number(nextScale.toFixed(4)));
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  if (!url || !active) return null;

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video overflow-hidden pointer-events-none"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <iframe
        src={url}
        title={`${title || "Project"} live preview`}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        referrerPolicy="no-referrer-when-downgrade"
        loading="lazy"
        tabIndex={-1}
        onLoad={onLoad}
        className="origin-top-left border-0"
        style={{
          width: `${VIEWPORT_WIDTH}px`,
          height: `${VIEWPORT_HEIGHT}px`,
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
}

ScaledIframe.propTypes = {
  url: PropTypes.string,
  title: PropTypes.string,
  active: PropTypes.bool.isRequired,
  onLoad: PropTypes.func,
};

function MobilePreviewContainer({ url, title, imgSrc }) {
  const containerRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!url || isLoaded) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsLoaded(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "100px", threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [url, isLoaded]);

  if (!url && !imgSrc) return null;

  return (
    <div
      ref={containerRef}
      onClick={() => url && setIsLoaded(true)}
      role={url ? "button" : undefined}
      tabIndex={url ? 0 : undefined}
      onKeyDown={(e) => {
        if (url && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          setIsLoaded(true);
        }
      }}
      aria-label={url ? `Load live preview for ${title}` : undefined}
      className={`md:hidden relative w-full rounded-2xl overflow-hidden mb-6 select-none group ${
        url ? "cursor-pointer" : ""
      }`}
      style={{
        backgroundColor: "var(--color-surface-elevated)",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-subtle)",
      }}
    >
      {/* Mini Browser Top Chrome */}
      <div
        className="px-3.5 py-2 flex items-center justify-between gap-2"
        style={{
          backgroundColor: "var(--color-surface)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        </div>

        {url && (
          <span
            className="px-2 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider flex items-center gap-1.5"
            style={{
              backgroundColor: "var(--color-surface-elevated)",
              color: isLoaded
                ? "var(--color-accent-primary)"
                : "var(--color-text-secondary)",
              border: "1px solid var(--color-border)",
            }}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                iframeLoaded ? "animate-pulse" : ""
              }`}
              style={{
                backgroundColor: iframeLoaded
                  ? "var(--color-accent-primary)"
                  : "var(--color-text-muted)",
              }}
            />
            {isLoaded ? (iframeLoaded ? "Live" : "Loading") : "Tap to Preview"}
          </span>
        )}
      </div>

      {/* Preview Viewport */}
      <div className="relative w-full aspect-video">
        {(!isLoaded || !iframeLoaded) &&
          (imgSrc ? (
            <img
              src={imgSrc}
              alt={title || "Project preview"}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className="w-full h-full flex flex-col items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest px-4 text-center"
              style={{ color: "var(--color-text-muted)" }}
            >
              <FaGlobe className="w-5 h-5 opacity-50" />
              <span>
                {isLoaded ? "Initializing Live View..." : "Tap to Load Preview"}
              </span>
            </div>
          ))}

        {url && isLoaded && (
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{ opacity: iframeLoaded ? 1 : 0 }}
          >
            <ScaledIframe
              url={url}
              title={title}
              active={isLoaded}
              onLoad={() => {
                if (mountedRef.current) setIframeLoaded(true);
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

MobilePreviewContainer.propTypes = {
  url: PropTypes.string,
  title: PropTypes.string,
  imgSrc: PropTypes.string,
};

function PopupFrameContent({ url, title, isOpen }) {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const cleanDomain = (url || "")
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");

  return (
    <>
      {/* Browser Chrome Header */}
      <div
        className="px-4 py-2.5 flex items-center justify-between gap-3 font-mono text-[11px]"
        style={{
          backgroundColor: "var(--color-surface)",
          borderBottom: "1px solid var(--color-border)",
          color: "var(--color-text-secondary)",
        }}
      >
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>

        {/* Simulated Address Pill */}
        <div
          className="flex-1 min-w-0 px-3 py-1 rounded-md flex items-center gap-2 text-[10px] truncate"
          style={{
            backgroundColor: "var(--color-surface-elevated)",
            border: "1px solid var(--color-border)",
            color: "var(--color-text-muted)",
          }}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
              iframeLoaded ? "animate-pulse" : ""
            }`}
            style={{
              backgroundColor: iframeLoaded
                ? "var(--color-accent-primary)"
                : "var(--color-accent-secondary)",
            }}
          />
          <span className="truncate">{cleanDomain}</span>
        </div>

        <span
          className="text-[10px] uppercase tracking-wider shrink-0 font-semibold"
          style={{
            color: iframeLoaded
              ? "var(--color-accent-primary)"
              : "var(--color-text-muted)",
          }}
        >
          {iframeLoaded ? "LIVE" : "SYNC"}
        </span>
      </div>

      {/* Scaled Live Frame */}
      <div className="relative w-full aspect-video">
        {!iframeLoaded && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 font-mono text-xs uppercase tracking-widest"
            style={{
              backgroundColor: "var(--color-surface)",
              color: "var(--color-text-muted)",
            }}
          >
            <span className="w-5 h-5 border-2 border-current/25 border-t-current rounded-full animate-spin" />
            <span>Rendering Preview...</span>
          </div>
        )}
        <div
          className="w-full h-full transition-opacity duration-300"
          style={{ opacity: iframeLoaded ? 1 : 0 }}
        >
          <ScaledIframe
            url={url}
            title={`${title || "Project"} popup preview`}
            active={isOpen}
            onLoad={() => {
              if (mountedRef.current) setIframeLoaded(true);
            }}
          />
        </div>
      </div>
    </>
  );
}

PopupFrameContent.propTypes = {
  url: PropTypes.string.isRequired,
  title: PropTypes.string,
  isOpen: PropTypes.bool.isRequired,
};

function DesktopHoverPopup({
  url,
  title,
  isOpen,
  openUpward,
  onMouseEnter,
  onMouseLeave,
}) {
  if (!url) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: openUpward ? 12 : -12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: openUpward ? 8 : -8 }}
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          aria-hidden="true"
          className={`hidden md:flex flex-col absolute right-6 ${
            openUpward ? "bottom-full mb-3" : "top-full mt-3"
          } w-[440px] lg:w-[500px] z-40 rounded-2xl overflow-hidden pointer-events-auto`}
          style={{
            backgroundColor: "var(--color-surface-elevated)",
            border: "1px solid var(--color-accent-primary)",
            boxShadow:
              "0 28px 70px -12px rgba(0, 0, 0, 0.45), var(--shadow-elevated)",
          }}
        >
          <PopupFrameContent
            key={url}
            url={url}
            title={title}
            isOpen={isOpen}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

DesktopHoverPopup.propTypes = {
  url: PropTypes.string,
  title: PropTypes.string,
  isOpen: PropTypes.bool.isRequired,
  openUpward: PropTypes.bool.isRequired,
  onMouseEnter: PropTypes.func.isRequired,
  onMouseLeave: PropTypes.func.isRequired,
};

function ProjectRow({ project, index, isHovered, onHoverStart, onHoverEnd }) {
  const rowRef = useRef(null);
  const [openUpward, setOpenUpward] = useState(false);

  const imgSrc = useMemo(
    () =>
      typeof project.imgul === "object" && project.imgul !== null
        ? project.imgul.src
        : project.imgul,
    [project.imgul],
  );

  const description = useMemo(
    () => project.des || project.description || "",
    [project.des, project.description],
  );

  const tags = useMemo(
    () =>
      Array.isArray(project.tech)
        ? project.tech
        : Array.isArray(project.technologies)
          ? project.technologies
          : [],
    [project.tech, project.technologies],
  );

  const handleMouseEnter = () => {
    if (rowRef.current && typeof window !== "undefined") {
      const rect = rowRef.current.getBoundingClientRect();
      setOpenUpward(window.innerHeight - rect.bottom < 340);
    }
    onHoverStart();
  };

  return (
    <motion.article
      ref={rowRef}
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.05, 0.25),
        ease: "easeOut",
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={onHoverEnd}
      className="group relative py-8 sm:py-10 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-2xl transition-colors duration-200"
    >
      {/* Sliding Hover Spotlight Backdrop */}
      {isHovered && (
        <motion.div
          layoutId="project-hover-spotlight"
          transition={{ type: "spring", stiffness: 360, damping: 32 }}
          className="hidden md:block absolute inset-0 rounded-2xl -z-10 pointer-events-none"
          style={{
            backgroundColor: "var(--color-surface-elevated)",
            border: "1px solid var(--color-border)",
            boxShadow: "var(--shadow-subtle)",
          }}
        />
      )}

      {/* Mobile Live / Thumbnail Preview */}
      <MobilePreviewContainer
        url={project.view}
        title={project.title}
        imgSrc={imgSrc}
      />

      {/* 12-Column Editorial Row Layout */}
      <div className="flex justify-around items-start">
        {/* Left Column: Index & Category Badge */}
        <div className="flex md:flex-col items-center md:items-start justify-between gap-2 pt-1">
          {project.badge && (
            <span
              className="inline-flex items-center px-2.5 py-0.5 rounded-md font-mono text-[10px] uppercase tracking-wider"
              style={{
                backgroundColor: "var(--color-surface-elevated)",
                color: "var(--color-accent-secondary)",
                border: "1px solid var(--color-border)",
              }}
            >
              {project.badge}
            </span>
          )}
        </div>

        {/* Center Column: Title, Description & Tech Stack */}
        <div className="md:col-span-7 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <h3
              className="text-xl sm:text-2xl font-bold tracking-tight transition-transform duration-200 md:group-hover:translate-x-1"
              style={{
                color: isHovered
                  ? "var(--color-accent-primary)"
                  : "var(--color-text-primary)",
              }}
            >
              {project.title}
            </h3>

            {project.view && (
              <span
                className="hidden md:inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ color: "var(--color-accent-primary)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping" />
                <span>Preview</span>
              </span>
            )}
          </div>

          {description && (
            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {description}
            </p>
          )}

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1.5">
              {tags.map((tech, tagIdx) => (
                <span
                  key={`${tech}-${tagIdx}`}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors duration-200"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    color: isHovered
                      ? "var(--color-text-primary)"
                      : "var(--color-text-secondary)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Action Buttons */}
        <div className="md:col-span-3 flex items-center md:justify-end gap-2.5 pt-1 shrink-0">
          {project.git && (
            <a
              href={project.git}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              style={{
                backgroundColor: "var(--color-surface)",
                color: "var(--color-text-primary)",
                border: "1px solid var(--color-border)",
              }}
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
              style={{
                backgroundColor: "var(--color-accent-primary)",
                color: "var(--color-text-inverse)",
              }}
            >
              <span>Live</span>
              <FaExternalLinkAlt className="w-2.5 h-2.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>

      {/* Desktop Browser Pop-Up Frame */}
      <DesktopHoverPopup
        url={project.view}
        title={project.title}
        isOpen={isHovered && Boolean(project.view)}
        openUpward={openUpward}
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
      />
    </motion.article>
  );
}

ProjectRow.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    title: PropTypes.string.isRequired,
    badge: PropTypes.string,
    des: PropTypes.string,
    description: PropTypes.string,
    tech: PropTypes.arrayOf(PropTypes.string),
    technologies: PropTypes.arrayOf(PropTypes.string),
    git: PropTypes.string,
    view: PropTypes.string,
    imgul: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({ src: PropTypes.string }),
    ]),
  }).isRequired,
  index: PropTypes.number.isRequired,
  isHovered: PropTypes.bool.isRequired,
  onHoverStart: PropTypes.func.isRequired,
  onHoverEnd: PropTypes.func.isRequired,
};

export default function ProjectsSection() {
  const projects = useMemo(() => (Array.isArray(data) ? data : []), []);

  const [selectedTag, setSelectedTag] = useState("All");
  const [visibleProjects, setVisibleProjects] = useState(INITIAL_VISIBLE);
  const [hoveredKey, setHoveredKey] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const enterTimerRef = useRef(null);
  const leaveTimerRef = useRef(null);
  const loadTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
      if (loadTimerRef.current) clearTimeout(loadTimerRef.current);
    };
  }, []);

  const filterTags = useMemo(() => {
    const counts = new Map();
    projects.forEach((p) => {
      const list = Array.isArray(p.tech)
        ? p.tech
        : Array.isArray(p.technologies)
          ? p.technologies
          : [];
      list.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
    });
    const topTags = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([tag]) => tag);

    return topTags.length > 1 ? ["All", ...topTags] : [];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedTag === "All") return projects;
    return projects.filter((p) => {
      const list = Array.isArray(p.tech)
        ? p.tech
        : Array.isArray(p.technologies)
          ? p.technologies
          : [];
      return list.includes(selectedTag);
    });
  }, [projects, selectedTag]);

  if (!projects.length) return null;

  const handleTagSelect = (tag) => {
    if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    if (loadTimerRef.current) {
      clearTimeout(loadTimerRef.current);
      loadTimerRef.current = null;
    }
    setIsLoading(false);
    setSelectedTag(tag);
    setVisibleProjects(INITIAL_VISIBLE);
    setHoveredKey(null);
  };

  const handleRowHoverStart = (key) => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
    enterTimerRef.current = setTimeout(() => {
      setHoveredKey(key);
    }, 90);
  };

  const handleRowHoverEnd = () => {
    if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = setTimeout(() => {
      setHoveredKey(null);
    }, 120);
  };

  const handleLoadMore = () => {
    if (isLoading) return;
    setIsLoading(true);
    loadTimerRef.current = setTimeout(() => {
      setVisibleProjects((prev) =>
        Math.min(prev + LOAD_STEP, filteredProjects.length),
      );
      setIsLoading(false);
    }, 300);
  };

  const displayedProjects = filteredProjects.slice(0, visibleProjects);
  const hasMore = visibleProjects < filteredProjects.length;

  return (
    <section
      id="projects"
      className="section bg-primary relative isolate"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true, amount: "some" }}
          className="section-header !mb-10"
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
            practical engineering. Hover any row on desktop for a live
            interactive feed.
          </p>

          {/* Interactive Tech Filter Pills */}
          {filterTags.length > 0 && (
            <div
              role="tablist"
              aria-label="Filter projects by technology"
              className="flex flex-wrap items-center justify-center gap-2 mt-7"
            >
              {filterTags.map((tag) => {
                const active = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleTagSelect(tag)}
                    className="px-3.5 py-1.5 rounded-full font-mono text-xs transition-all duration-200 cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? "var(--color-accent-primary)"
                        : "var(--color-surface-elevated)",
                      color: active
                        ? "var(--color-text-inverse)"
                        : "var(--color-text-secondary)",
                      border: `1px solid ${
                        active
                          ? "var(--color-accent-primary)"
                          : "var(--color-border)"
                      }`,
                    }}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Projects List */}
        <div
          className="divide-y"
          style={{
            borderTop: "1px solid var(--color-border)",
            borderBottom: "1px solid var(--color-border)",
            borderColor: "var(--color-border)",
          }}
        >
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => {
              const rowKey = project.id ?? `${project.title}-${index}`;
              return (
                <ProjectRow
                  key={rowKey}
                  project={project}
                  index={index}
                  isHovered={hoveredKey === rowKey}
                  onHoverStart={() => handleRowHoverStart(rowKey)}
                  onHoverEnd={handleRowHoverEnd}
                />
              );
            })}
          </AnimatePresence>
        </div>

        {/* Load More */}
        {hasMore && (
          <div className="text-center mt-12">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={isLoading}
              className="btn btn-primary px-8 py-3.5 rounded-xl font-mono text-xs uppercase tracking-wider cursor-pointer disabled:opacity-60 inline-flex items-center gap-2.5 transition-transform duration-200 hover:-translate-y-0.5"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                  <span>Loading Builds...</span>
                </>
              ) : (
                <>
                  <span>
                    Show More ({filteredProjects.length - visibleProjects}{" "}
                    remaining)
                  </span>
                  <FaArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
