import { useEffect, useRef } from "react";
import { useDevicePerformance } from "@/hooks/useDevicePerformance";
import { cn } from "@/lib/utils";

interface GlowFieldCanvasProps {
  variant?: "hero" | "card" | "cta";
  interactive?: boolean;
  className?: string;
}

interface PaletteColors {
  core: [number, number, number];
  warm: [number, number, number];
  mid: [number, number, number];
  deep: [number, number, number];
  gridLine: string;
}

function hexToRgb(hex: string, fallback: [number, number, number]): [number, number, number] {
  const clean = hex.trim().replace("#", "");
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return [r, g, b];
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return [r, g, b];
  }
  return fallback;
}

function readThemeColors(): PaletteColors {
  const styles = getComputedStyle(document.documentElement);
  const isDark = document.documentElement.classList.contains("dark");
  return {
    core: hexToRgb(styles.getPropertyValue("--glow-core"), [255, 242, 227]),
    warm: hexToRgb(styles.getPropertyValue("--glow-warm"), [255, 177, 105]),
    mid: hexToRgb(styles.getPropertyValue("--glow-mid"), [241, 96, 31]),
    deep: hexToRgb(styles.getPropertyValue("--glow-deep"), [150, 48, 26]),
    gridLine: isDark ? "rgba(255, 255, 255, 0.045)" : "rgba(12, 12, 13, 0.055)",
  };
}

function mixRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  const clamped = Math.max(0, Math.min(1, t));
  return [
    Math.round(a[0] + (b[0] - a[0]) * clamped),
    Math.round(a[1] + (b[1] - a[1]) * clamped),
    Math.round(a[2] + (b[2] - a[2]) * clamped),
  ];
}

function hashCell(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

export function GlowFieldCanvas({
  variant = "hero",
  interactive = true,
  className,
}: GlowFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { prefersReducedMotion: prefersReduced, isLowEnd, isCoarsePointer } =
    useDevicePerformance();
  const staticMode = prefersReduced || isLowEnd || isCoarsePointer;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let colors = readThemeColors();
    let rafId = 0;
    let lastTimeSec = 0;
    let lastPaintMs = 0;
    let hasActiveTrail = false;
    let isInView = true;
    let isTabVisible = !document.hidden;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    const cellSize = variant === "card" ? 22 : 26;
    let trail = new Float32Array(0);

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      cols = Math.ceil(width / cellSize);
      rows = Math.ceil(height / cellSize);
      if (trail.length !== cols * rows) {
        trail = new Float32Array(cols * rows);
      }
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function paintCursorCluster(clientX: number, clientY: number) {
      if (!canvas || !interactive || prefersReduced || cols === 0 || rows === 0) return;
      const rect = canvas.getBoundingClientRect();
      const lx = clientX - rect.left;
      const ly = clientY - rect.top;

      if (
        lx < -cellSize * 2 ||
        lx > rect.width + cellSize * 2 ||
        ly < -cellSize * 2 ||
        ly > rect.height + cellSize * 2
      ) {
        pointer.active = false;
        return;
      }

      pointer.x = lx;
      pointer.y = ly;
      pointer.active = true;

      const centerCol = Math.floor(lx / cellSize);
      const centerRow = Math.floor(ly / cellSize);
      const brushRadius = 3;

      for (let dr = -brushRadius; dr <= brushRadius; dr++) {
        const r = centerRow + dr;
        if (r < 0 || r >= rows) continue;
        for (let dc = -brushRadius; dc <= brushRadius; dc++) {
          const c = centerCol + dc;
          if (c < 0 || c >= cols) continue;

          const cellCx = (c + 0.5) * cellSize;
          const cellCy = (r + 0.5) * cellSize;
          const distCells = Math.hypot(cellCx - lx, cellCy - ly) / cellSize;
          if (distCells > 3.2) continue;

          // Organic pixelated falloff (some cells brighter, some dimmer like a mosaic)
          const seed = hashCell(c, r);
          const falloff = Math.max(0, 1 - distCells / 3.2);
          const mosaicWeight = 0.35 + seed * 0.65;
          const target = Math.min(1, Math.pow(falloff, 1.35) * mosaicWeight);
          const idx = r * cols + c;
          if (target > trail[idx]) {
            trail[idx] = target;
          }
        }
      }
    }

    function handlePointerMove(event: PointerEvent) {
      paintCursorCluster(event.clientX, event.clientY);
    }

    function handleWindowLeave() {
      pointer.active = false;
    }

    function drawFrame(timeSec: number) {
      if (!ctx || width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");

      // 1. Smooth Continuous Color Fade Aura (Matches Screenshot Fade)
      if (variant === "hero") {
        // Soft radial bloom rising behind the workspace preview, fading cleanly into dark top
        const swayX = prefersReduced ? 0 : Math.sin(timeSec * 0.32) * width * 0.04;
        const centerX = width * 0.5 + swayX;
        const centerY = height * 0.72;
        const radius = Math.max(width * 0.58, height * 0.62);

        const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        if (isDark) {
          grad.addColorStop(0, `rgba(${colors.warm[0]}, ${colors.warm[1]}, ${colors.warm[2]}, 0.34)`);
          grad.addColorStop(0.28, `rgba(${colors.mid[0]}, ${colors.mid[1]}, ${colors.mid[2]}, 0.38)`);
          grad.addColorStop(0.58, `rgba(${colors.deep[0]}, ${colors.deep[1]}, ${colors.deep[2]}, 0.24)`);
          grad.addColorStop(1, "transparent");
        } else {
          grad.addColorStop(0, `rgba(${colors.warm[0]}, ${colors.warm[1]}, ${colors.warm[2]}, 0.42)`);
          grad.addColorStop(0.35, `rgba(${colors.mid[0]}, ${colors.mid[1]}, ${colors.mid[2]}, 0.24)`);
          grad.addColorStop(0.68, `rgba(${colors.deep[0]}, ${colors.deep[1]}, ${colors.deep[2]}, 0.09)`);
          grad.addColorStop(1, "transparent");
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      } else {
        // Bottom/Card smooth radial fade
        const centerX = width * 0.5 + (prefersReduced ? 0 : Math.sin(timeSec * 0.36) * width * 0.04);
        const centerY = height * 1.04;
        const radius = Math.max(width * 0.66, height * 0.92);

        const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        grad.addColorStop(0, `rgba(${colors.core[0]}, ${colors.core[1]}, ${colors.core[2]}, ${isDark ? 0.36 : 0.48})`);
        grad.addColorStop(0.25, `rgba(${colors.warm[0]}, ${colors.warm[1]}, ${colors.warm[2]}, ${isDark ? 0.42 : 0.38})`);
        grad.addColorStop(0.55, `rgba(${colors.mid[0]}, ${colors.mid[1]}, ${colors.mid[2]}, ${isDark ? 0.34 : 0.22})`);
        grad.addColorStop(0.82, `rgba(${colors.deep[0]}, ${colors.deep[1]}, ${colors.deep[2]}, ${isDark ? 0.18 : 0.08})`);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Crisp 1px Architectural Grid Lines Underneath
      ctx.strokeStyle = colors.gridLine;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = c * cellSize + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = r * cellSize + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 3. Soft Quantized Mosaic Squares (Cursor Trail Only)
      let anyTrailLeft = pointer.active;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const seed = hashCell(c, r);

          // Decay cursor mosaic smoothly
          if (trail[idx] > 0.004) {
            trail[idx] *= 0.952;
            anyTrailLeft = true;
          } else {
            trail[idx] = 0;
          }

          // Active cursor resting glow
          let hoverSquare = 0;
          if (interactive && !prefersReduced && pointer.active) {
            const cellCx = (c + 0.5) * cellSize;
            const cellCy = (r + 0.5) * cellSize;
            const distCells = Math.hypot(cellCx - pointer.x, cellCy - pointer.y) / cellSize;
            if (distCells < 3.0) {
              const falloff = Math.max(0, 1 - distCells / 3.0);
              hoverSquare = Math.pow(falloff, 1.4) * (0.35 + seed * 0.55) * 0.65;
            }
          }

          const energy = Math.min(1, Math.max(trail[idx], hoverSquare));
          if (energy <= 0.02) continue;

          const rgb = mixRgb(colors.mid, colors.warm, Math.min(1, energy * 1.1));
          const alpha = energy * (isDark ? 0.44 : 0.48);

          ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;
          ctx.fillRect(c * cellSize + 1, r * cellSize + 1, cellSize - 1, cellSize - 1);
        }
      }
      hasActiveTrail = anyTrailLeft;
    }

    resize();
    drawFrame(0);

    const startTime = performance.now();

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function tick(now: number) {
      if (!isInView || !isTabVisible || staticMode) {
        rafId = 0;
        return;
      }
      // 60fps when painting cursor trail; ~28fps when idle breathing to save CPU/GPU on older OS
      const minInterval = hasActiveTrail ? 15 : 35;
      if (now - lastPaintMs >= minInterval) {
        lastPaintMs = now;
        lastTimeSec = (now - startTime) / 1000;
        drawFrame(lastTimeSec);
      }
      rafId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (!staticMode && isInView && isTabVisible && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      drawFrame(lastTimeSec);
    });
    resizeObserver.observe(canvas);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        isInView = entries.some((e) => e.isIntersecting);
        if (isInView) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    viewObserver.observe(canvas);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const syncColorsNow = () => {
      colors = readThemeColors();
      drawFrame(lastTimeSec);
    };

    const attrObserver = new MutationObserver(syncColorsNow);
    attrObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-accent"],
    });
    window.addEventListener("netguru:theme-changed", syncColorsNow);

    if (interactive && !staticMode) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", handleWindowLeave);
    }

    if (!staticMode) {
      startLoop();
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      attrObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("netguru:theme-changed", syncColorsNow);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handleWindowLeave);
    };
  }, [interactive, prefersReduced, staticMode, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full opacity-100 transition-opacity duration-1000",
        className
      )}
    />
  );
}
