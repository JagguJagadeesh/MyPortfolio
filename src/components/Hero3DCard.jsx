import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useContext } from "react";
import HeroImage from "../assets/myimage.png";
import { ModalContext } from "./ModalContext.jsx";

const HeroImageCard = () => {
  const modalContext = useContext(ModalContext);
  const isModalOpen = Boolean(modalContext?.isResumeOpen);

  // Interactive 3D tilt physics tailored for a low-poly 3D portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 20, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [9, -9]),
    springConfig,
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-10, 10]),
    springConfig,
  );
  const sheenX = useSpring(
    useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]),
    springConfig,
  );
  const sheenY = useSpring(
    useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]),
    springConfig,
  );

  const handlePointerMove = (e) => {
    if (isModalOpen) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      style={{ perspective: 1000 }}
      className={`relative select-none transition-opacity duration-300 ${
        isModalOpen ? "z-0 opacity-40 pointer-events-none" : "z-10"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 20,
        }}
        style={{
          rotateX: isModalOpen ? 0 : rotateX,
          rotateY: isModalOpen ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative group cursor-pointer"
      >
        {/* Ambient Dual-Tone Glow (Cyan/Red + Gold) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-3xl blur-2xl opacity-40 group-hover:opacity-85 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(circle at 25% 25%, color-mix(in srgb, var(--color-accent-primary) 35%, transparent), color-mix(in srgb, var(--color-accent-secondary) 28%, transparent) 55%, transparent 80%)",
          }}
        />

        {/* Outer Bezel */}
        <div
          className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[22rem] md:h-[22rem] rounded-2xl p-[2px] transition-all duration-300"
          style={{
            background:
              "linear-gradient(135deg, var(--color-accent-primary), var(--color-border-strong) 50%, var(--color-accent-secondary))",
            boxShadow: "var(--shadow-elevated)",
          }}
        >
          {/* Inner 3D Viewport */}
          <div
            className="relative w-full h-full rounded-[14px] overflow-hidden"
            style={{ backgroundColor: "var(--color-surface-elevated)" }}
          >
            {/* Low-Poly Avatar Image */}
            <img
              src={HeroImage}
              alt="Jagadeesh Chakali 3D Avatar"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />

            {/* Edge Vignette to Harmonize Lavender Backdrop with Stark Theme */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 42%, transparent 52%, rgba(8, 10, 15, 0.55) 100%)",
              }}
            />

            {/* Dynamic Specular Sheen Following Pointer */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-35 transition-opacity duration-300"
              style={{
                background: useTransform(
                  [sheenX, sheenY],
                  ([x, y]) =>
                    `radial-gradient(circle at ${x} ${y}, rgba(255, 255, 255, 0.45), transparent 55%)`,
                ),
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroImageCard;
