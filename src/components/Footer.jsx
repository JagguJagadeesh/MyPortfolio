import { useEffect, useRef } from "react";
import PropTypes from "prop-types";

const WORDMARK = "JAGADEESH";
const BASE_DOT_SPACING = 5.5;
const BASE_DOT_RADIUS = 2.25;
const REPEL_FORCE = 38;
const SPRING_STIFFNESS = 0.095;
const SPRING_DAMPING = 0.77;

function resolveCssColor(varName, fallback) {
  if (typeof window === "undefined") return fallback;
  const val = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  return val || fallback;
}

function parseRgb(colorStr, fallback) {
  if (!colorStr) return fallback;
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return fallback;
  ctx.fillStyle = colorStr;
  const computed = ctx.fillStyle;
  if (computed.startsWith("#")) {
    const hex =
      computed.length === 4
        ? `#${computed[1]}${computed[1]}${computed[2]}${computed[2]}${computed[3]}${computed[3]}`
        : computed;
    const num = parseInt(hex.slice(1), 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }
  const match = computed.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (match) {
    return [Number(match[1]), Number(match[2]), Number(match[3])];
  }
  return fallback;
}

function HalftoneWordmarkCanvas({ wordmark }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({
    x: -9999,
    y: -9999,
    active: false,
    speed: 0,
  });
  const shockwavesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let animationFrameId = null;
    let dots = [];
    let cssWidth = 0;
    let cssHeight = 0;
    let repelRadius = 110;

    const baseRgb = parseRgb(
      resolveCssColor("--color-text-primary", "#0f1218"),
      [15, 18, 24],
    );
    const primaryRgb = parseRgb(
      resolveCssColor("--color-accent-primary", "#b5121b"),
      [181, 18, 27],
    );
    const secondaryRgb = parseRgb(
      resolveCssColor("--color-accent-secondary", "#d6a84f"),
      [214, 168, 79],
    );

    const buildHalftoneGrid = () => {
      const rect = canvas.getBoundingClientRect();
      cssWidth = Math.max(rect.width, 320);

      // Compute a generous, responsive height proportional to width so 9 letters stay tall
      const responsiveFactor =
        cssWidth < 640 ? 0.25 : cssWidth < 1024 ? 0.22 : 0.2;
      cssHeight = Math.max(
        150,
        Math.min(440, Math.round(cssWidth * responsiveFactor)),
      );
      canvas.style.height = `${cssHeight}px`;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(cssWidth * dpr);
      canvas.height = Math.floor(cssHeight * dpr);

      const offscreen = document.createElement("canvas");
      offscreen.width = canvas.width;
      offscreen.height = canvas.height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      offCtx.save();
      offCtx.scale(dpr, dpr);

      // Measure and fit JAGADEESH cleanly across ~96% of container width
      const baseFontSize = Math.max(64, cssHeight * 1.18);
      offCtx.font = `700 ${baseFontSize}px "Turret Road", cursive, sans-serif`;
      const measuredWidth = offCtx.measureText(wordmark).width || 1;
      const targetWidth = cssWidth * 0.96;
      const fittedFontSize = baseFontSize * (targetWidth / measuredWidth);

      offCtx.font = `700 ${fittedFontSize}px "Turret Road", cursive, sans-serif`;
      offCtx.textAlign = "center";
      offCtx.textBaseline = "alphabetic";
      offCtx.fillStyle = "#ffffff";

      // Slight bottom crop for an editorial halftone print finish
      const baselineY = cssHeight * 0.96;
      offCtx.fillText(wordmark, cssWidth / 2, baselineY);
      offCtx.restore();

      const imageData = offCtx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      const nextDots = [];

      // Scale dot spacing & dot radius smoothly with viewport size
      const uiScale = Math.max(0.75, Math.min(1.45, cssWidth / 1100));
      const spacingCss = Math.max(3.6, BASE_DOT_SPACING * uiScale);
      const stepPx = Math.max(3, Math.round(spacingCss * dpr));
      repelRadius = Math.max(70, Math.min(150, cssWidth * 0.1));

      for (let py = 0; py < canvas.height; py += stepPx) {
        const rowIndex = Math.round(py / stepPx);
        const rowOffset = (rowIndex % 2) * (stepPx * 0.42);
        for (let px = Math.floor(rowOffset); px < canvas.width; px += stepPx) {
          const alpha = pixels[(py * canvas.width + px) * 4 + 3];
          if (alpha > 75) {
            const originX = px / dpr;
            const originY = py / dpr;
            const intensity = alpha / 255;
            nextDots.push({
              originX,
              originY,
              x: originX,
              y: originY,
              vx: 0,
              vy: 0,
              heat: 0,
              radius:
                BASE_DOT_RADIUS *
                (0.7 + intensity * 0.45) *
                Math.max(0.72, Math.min(1.3, uiScale)),
            });
          }
        }
      }
      dots = nextDots;
    };

    const rebuildWhenFontsReady = () => {
      buildHalftoneGrid();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          buildHalftoneGrid();
        });
      }
    };

    rebuildWhenFontsReady();

    const themeObserver =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => {
            buildHalftoneGrid();
          })
        : null;

    if (themeObserver) {
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            buildHalftoneGrid();
          })
        : null;

    if (resizeObserver) {
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener("resize", buildHalftoneGrid);
    }

    const render = () => {
      const nextBase = parseRgb(
        resolveCssColor("--color-text-primary", "#0f1218"),
        baseRgb,
      );
      const nextPrimary = parseRgb(
        resolveCssColor("--color-accent-primary", "#b5121b"),
        primaryRgb,
      );
      const nextSecondary = parseRgb(
        resolveCssColor("--color-accent-secondary", "#d6a84f"),
        secondaryRgb,
      );

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(dpr, dpr);

      const { x: px, y: py, active, speed } = pointerRef.current;
      const movementBoost = Math.min(speed / 16, 1.4);

      const waves = shockwavesRef.current;
      for (let i = waves.length - 1; i >= 0; i--) {
        waves[i].radius += 12;
        waves[i].alpha *= 0.945;
        if (
          waves[i].alpha < 0.02 ||
          waves[i].radius > Math.max(cssWidth, cssHeight) * 0.95
        ) {
          waves.splice(i, 1);
        }
      }

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];

        if (active) {
          const dx = dot.x - px;
          const dy = dot.y - py;
          const distSq = dx * dx + dy * dy;
          if (distSq < repelRadius * repelRadius && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / repelRadius;
            const push =
              falloff * falloff * REPEL_FORCE * (0.65 + movementBoost * 0.45);
            dot.vx += (dx / dist) * push * 0.14;
            dot.vy += (dy / dist) * push * 0.14;
            dot.heat = Math.min(
              1,
              dot.heat + falloff * (0.15 + movementBoost * 0.12),
            );
          }
        }

        for (let w = 0; w < waves.length; w++) {
          const wave = waves[w];
          const dx = dot.x - wave.x;
          const dy = dot.y - wave.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const bandDist = Math.abs(dist - wave.radius);
          if (bandDist < 30) {
            const ringForce = (1 - bandDist / 30) * wave.alpha * 12.5;
            dot.vx += (dx / dist) * ringForce * 0.18;
            dot.vy += (dy / dist) * ringForce * 0.18;
            dot.heat = Math.min(1, dot.heat + wave.alpha * 0.45);
          }
        }

        const springX = (dot.originX - dot.x) * SPRING_STIFFNESS;
        const springY = (dot.originY - dot.y) * SPRING_STIFFNESS;
        dot.vx = (dot.vx + springX) * SPRING_DAMPING;
        dot.vy = (dot.vy + springY) * SPRING_DAMPING;
        dot.x += dot.vx;
        dot.y += dot.vy;
        dot.heat = Math.max(0, dot.heat - 0.018);

        let r = nextBase[0];
        let g = nextBase[1];
        let b = nextBase[2];

        if (dot.heat > 0) {
          const t = dot.heat;
          if (t < 0.55) {
            const k = t / 0.55;
            r = Math.round(nextBase[0] + (nextPrimary[0] - nextBase[0]) * k);
            g = Math.round(nextBase[1] + (nextPrimary[1] - nextBase[1]) * k);
            b = Math.round(nextBase[2] + (nextPrimary[2] - nextBase[2]) * k);
          } else {
            const k = (t - 0.55) / 0.45;
            r = Math.round(
              nextPrimary[0] + (nextSecondary[0] - nextPrimary[0]) * k,
            );
            g = Math.round(
              nextPrimary[1] + (nextSecondary[1] - nextPrimary[1]) * k,
            );
            b = Math.round(
              nextPrimary[2] + (nextSecondary[2] - nextPrimary[2]) * k,
            );
          }
        }

        const radius = dot.radius * (1 + dot.heat * 0.36);

        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      pointerRef.current.speed *= 0.85;

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (themeObserver) themeObserver.disconnect();
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener("resize", buildHalftoneGrid);
      }
    };
  }, [wordmark]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    const prev = pointerRef.current;
    const dx = prev.active ? nx - prev.x : 0;
    const dy = prev.active ? ny - prev.y : 0;
    const dist = Math.sqrt(dx * dx + dy * dy);

    pointerRef.current = {
      x: nx,
      y: ny,
      active: true,
      speed: dist,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    shockwavesRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      radius: 4,
      alpha: 1,
    });
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      aria-label={wordmark}
      className="w-full block cursor-crosshair select-none touch-none"
    />
  );
}

HalftoneWordmarkCanvas.propTypes = {
  wordmark: PropTypes.string.isRequired,
};

const Footer = () => {
  return (
    <footer className="footer relative overflow-hidden !p-0">
      <div className="w-full overflow-hidden">
        <HalftoneWordmarkCanvas wordmark={WORDMARK} />
      </div>
    </footer>
  );
};

export default Footer;
