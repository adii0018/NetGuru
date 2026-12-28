import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import { useReducedMotion } from "@/hooks/useReducedMotion";

export function AnubiDarkCode() {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isInView = true;
    const pointer = { x: 0, y: 0 };

    const particles = Array.from({ length: 140 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 0.9 + (i % 3) * 0.5,
      speed: 0.25 + (i % 5) * 0.12,
      phase: i * 0.4,
    }));

    function draw(timeSec: number) {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Draw drifting dot-matrix field
      for (const p of particles) {
        const px = p.x * w + pointer.x * 18 + Math.sin(timeSec * p.speed + p.phase) * 8;
        const py = p.y * h + pointer.y * 14 + Math.cos(timeSec * p.speed + p.phase) * 6;
        const alpha = 0.12 + 0.16 * (0.5 + 0.5 * Math.sin(timeSec * 1.1 + p.phase));
        ctx.fillStyle = `rgba(238, 234, 225, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    draw(0);

    const observer = new IntersectionObserver(
      (entries) => {
        isInView = entries.some((e) => e.isIntersecting);
        if (isInView && !prefersReduced && !rafId) start();
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    function onMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    }

    window.addEventListener("pointermove", onMove, { passive: true });

    const startTime = performance.now();
    function tick(now: number) {
      if (!isInView || prefersReduced) {
        rafId = 0;
        return;
      }
      draw((now - startTime) / 1000);
      rafId = requestAnimationFrame(tick);
    }

    function start() {
      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick);
      }
    }

    start();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [prefersReduced]);

  return (
    <section className="relative overflow-hidden border-t border-white/12 bg-[#111111] text-[#EEEAE1]">
      <Link to="/entrance-exams" className="group relative block py-18 sm:py-24">
        {/* Radial Vignette Glow Behind Centerpiece */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(255, 107, 0, 0.14) 0%, rgba(128, 96, 245, 0.08) 32%, transparent 64%)",
          }}
        />

        {/* Interactive Dot-Matrix Particle Canvas (Desktop) */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
        />

        <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col justify-between px-5 sm:px-10">
          {/* Top Header Row */}
          <div className="flex flex-col justify-between gap-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A4A29C] sm:flex-row">
            <span>DIGITAL STANDARDS &amp; EXAMS</span>
            <span>/SPECS</span>
          </div>

          {/* Centerpiece Wordmark */}
          <div className="my-14 text-center sm:my-20">
            <div className="font-display text-[clamp(4rem,15vw,10.5rem)] font-bold leading-[0.88] tracking-[-0.06em] text-[#F5F3EE]">
              specs
            </div>
            <p className="mx-auto mt-6 max-w-[54ch] text-sm leading-relaxed text-[#C8C5BE] sm:text-base">
              Structured preparation across Engineering, Medical, Government Recruitment, Banking,
              and University Entrance portals — verified photo sizes, legible PDFs, zero guesswork.
            </p>
          </div>

          {/* Bottom Footer Row */}
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <p className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[#A4A29C] sm:block">
              200 DPI PDF • PHOTO 20–50 KB • OFFICIAL .GOV.IN
            </p>

            <div className="flex items-center justify-between gap-6 border border-white/25 bg-[#111111]/90 px-5 py-3.5 transition-colors group-hover:border-[#FF6B00]">
              <span className="text-sm font-medium text-[#F5F3EE]">Explore Exams</span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#A4A29C] group-hover:text-[#FF6B00]">
                GO TO EXAMS
              </span>
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}
