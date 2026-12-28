import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { SHOP_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type DisciplineKey = "forms" | "xerox" | "transfer";

interface DisciplineNode {
  key: DisciplineKey;
  label: string;
  color: string;
  satellites: string[];
}

const DISCIPLINES: DisciplineNode[] = [
  {
    key: "forms",
    label: "Online Form Filling",
    color: "#2461FF",
    satellites: ["MP Online", "MPESB", "SSC OTR", "JEE / NEET / e-Pravesh"],
  },
  {
    key: "xerox",
    label: "Xerox / Photocopy",
    color: "#FF6B00",
    satellites: ["Sharp B&W Xerox", "200 DPI Scan", "Admit Card Printouts"],
  },
  {
    key: "transfer",
    label: "Money Transfer",
    color: "#8060F5",
    satellites: ["Domestic Transfer", "Bank Account Credit", "Printed Receipt"],
  },
];

export function AnubiServicesConstellation() {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState<DisciplineKey>("forms");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = 440;
    const h = 340;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let progress = prefersReduced ? 1 : 0;
    let rafId = 0;

    const colorMap: Record<DisciplineKey, string> = {
      forms: "#2461FF",
      xerox: "#FF6B00",
      transfer: "#8060F5",
    };

    function drawArtwork(t: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 3.8;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = colorMap[active];

      ctx.save();
      ctx.setLineDash([1400]);
      ctx.lineDashOffset = 1400 * (1 - t);

      if (active === "forms") {
        const centers = [
          { x: 220, y: 122 },
          { x: 162, y: 214 },
          { x: 278, y: 214 },
        ];
        centers.forEach((c) => {
          ctx.beginPath();
          ctx.ellipse(c.x, c.y, 76, 70, 0, 0, Math.PI * 2);
          ctx.stroke();
        });
      } else if (active === "xerox") {
        ctx.beginPath();
        ctx.moveTo(52, 255);
        ctx.bezierCurveTo(80, 58, 165, 58, 220, 198);
        ctx.bezierCurveTo(275, 338, 355, 58, 388, 255);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(220, 170);
        ctx.bezierCurveTo(145, 70, 62, 132, 78, 208);
        ctx.bezierCurveTo(94, 280, 182, 258, 220, 170);
        ctx.bezierCurveTo(258, 82, 352, 72, 368, 148);
        ctx.bezierCurveTo(384, 224, 292, 274, 220, 170);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (prefersReduced) {
      drawArtwork(1);
      return;
    }

    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = Math.min((now - start) / 650, 1);
      progress = 1 - Math.pow(1 - elapsed, 3);
      drawArtwork(progress);
      if (elapsed < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [active, prefersReduced]);

  return (
    <section
      id="about-services"
      className="bg-[#FAF9F6] py-14 text-[#111111] dark:bg-[#111111] dark:text-[#F6F5F2] sm:py-20"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
        {/* Manifesto Header */}
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className="font-display text-[clamp(1.9rem,4.2vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.035em]">
            Form Filling, Xerox &amp;{" "}
            <span className="relative inline-block">
              Money Transfer
              <svg
                aria-hidden="true"
                viewBox="0 0 320 20"
                fill="none"
                className="pointer-events-none absolute -bottom-2 left-0 w-full text-[#FFDA25]"
              >
                <motion.path
                  d="M4 13C92 5 215 4 316 12"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={prefersReduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[56ch] text-base leading-[1.6] text-[#555555] dark:text-[#A4A29C] sm:text-[17px]">
            {SHOP_DETAILS.tagline}
          </p>

          {/* Rotating Purple Marker Asterisk */}
          <motion.div
            initial={prefersReduced ? false : { rotate: -35 }}
            whileInView={{ rotate: 18 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="mx-auto mt-6 inline-flex"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 48 48"
              fill="none"
              className="h-9 w-9 text-[#8060F5]"
            >
              <path
                d="M24 4V44M4 24H44M9.8 9.8L38.2 38.2M38.2 9.8L9.8 38.2"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        </div>

        {/* 2-Column Interactive Stage */}
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
          <div className="flex items-center justify-center lg:col-span-6">
            <canvas
              ref={canvasRef}
              aria-label={`Illustration for ${active}`}
              className="h-[240px] w-auto max-w-full sm:h-[310px]"
            />
          </div>

          <div
            role="group"
            aria-label="NetGuru Core Services"
            className="flex flex-col gap-5 lg:col-span-6"
          >
            {DISCIPLINES.map((item) => {
              const isSelected = active === item.key;
              return (
                <div key={item.key} className="border-b border-black/10 pb-4 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setActive(item.key)}
                    style={{
                      color: isSelected ? item.color : undefined,
                    }}
                    className={cn(
                      "flex w-full items-center justify-between text-left font-display text-[clamp(1.55rem,3vw,2.35rem)] font-semibold tracking-[-0.03em] transition-colors duration-200",
                      !isSelected &&
                        "text-[#111111]/60 hover:text-[#111111] dark:text-[#F6F5F2]/55 dark:hover:text-[#F6F5F2]"
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-200"
                      style={{
                        backgroundColor: item.color,
                        transform: isSelected ? "scale(1.3)" : "scale(0.8)",
                      }}
                    />
                  </button>

                  {isSelected ? (
                    <motion.div
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                      className="mt-3 flex flex-wrap gap-2"
                    >
                      {item.satellites.map((sat) => (
                        <span
                          key={sat}
                          className="rounded-full border border-black/12 bg-white px-3 py-1 font-mono text-xs font-medium text-[#111111] dark:border-white/14 dark:bg-[#1D1D1B] dark:text-[#F6F5F2]"
                        >
                          {sat}
                        </span>
                      ))}
                    </motion.div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Callout + Disclaimer */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-6 dark:border-white/10 sm:flex-row sm:items-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 90 42"
            fill="none"
            className="h-7 w-14 shrink-0 text-[#FF6B00]"
          >
            <path
              d="M6 30C20 10 34 36 46 16C58 -2 72 30 84 14"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
          <p className="max-w-[68ch] text-sm leading-relaxed text-[#555555] dark:text-[#A4A29C]">
            {SHOP_DETAILS.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
