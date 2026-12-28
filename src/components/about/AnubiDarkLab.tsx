import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

import { SHOP_DETAILS } from "@/lib/constants";

const TORUS_RINGS = Array.from({ length: 26 }, (_, i) => {
  const angle = (i / 26) * Math.PI * 2;
  const cx = 320 + Math.cos(angle) * 112;
  const cy = 216 + Math.sin(angle) * 58;
  const rx = 92 + Math.cos(angle * 2) * 18;
  const ry = 66 + Math.sin(angle * 2) * 14;
  const rot = (angle * 180) / Math.PI;
  const isAccent = i % 5 === 0 || i % 7 === 0;
  return { id: i, cx, cy, rx, ry, rot, isAccent };
});

export function AnubiDarkLab() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about-lab"
      className="bg-[#111111] py-16 text-[#EEEAE1] sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        {/* Top Eyebrow Rule */}
        <motion.div
          initial={prefersReduced ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-full origin-left bg-white/15"
        />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A4A29C]">
          LAB / VERIFICATION &amp; PRECISION
        </p>

        {/* 2-Column Editorial Split */}
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Generative 3D Torus Wireframe SVG Sculpture */}
          <div className="lg:col-span-6">
            <svg
              viewBox="0 0 640 432"
              fill="none"
              aria-label="3D Wireframe Precision Sculpture"
              className="mx-auto h-auto w-full max-w-[540px]"
            >
              {TORUS_RINGS.map((ring) => (
                <ellipse
                  key={ring.id}
                  cx={ring.cx}
                  cy={ring.cy}
                  rx={ring.rx}
                  ry={ring.ry}
                  transform={`rotate(${ring.rot.toFixed(1)} ${ring.cx.toFixed(1)} ${ring.cy.toFixed(1)})`}
                  stroke={ring.isAccent ? "#FF6B00" : "#EEEAE1"}
                  strokeOpacity={ring.isAccent ? 0.72 : 0.24}
                  strokeWidth={ring.isAccent ? 1.4 : 1}
                />
              ))}
            </svg>

            <div className="mt-4 flex items-center justify-between border-t border-white/14 pt-3">
              <span className="font-mono text-xs text-[#EEEAE1]">Geometry of accuracy</span>
              <span className="flex h-3 items-end gap-1" aria-hidden="true">
                <span className="h-2 w-0.5 bg-[#FF6B00]" />
                <span className="h-3 w-0.5 bg-[#EEEAE1]" />
                <span className="h-1.5 w-0.5 bg-[#FF6B00]" />
              </span>
            </div>

            <div className="mt-3 space-y-1 text-xs leading-relaxed text-[#A4A29C]">
              <p>Document audits, DPI resizing, and authentic .gov.in portal checks.</p>
              <p>Handled directly step by step — from first scan to printed acknowledgement.</p>
            </div>
          </div>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2rem,4.2vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F3EE]">
              {SHOP_DETAILS.hindiName} · Bhawarkua, Indore
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.7] text-[#C8C5BE]">
              <p>
                Visit us at {SHOP_DETAILS.address}. We handle Online Form Filling, Xerox /
                Photocopy, and Domestic Money Transfer with full transparency.
              </p>
              <p>
                {SHOP_DETAILS.hours.monSat} · {SHOP_DETAILS.hours.sunday}.{" "}
                {SHOP_DETAILS.disclaimer}
              </p>
            </div>

            <Link
              to="/government-forms"
              className="group mt-8 flex w-full items-center justify-between border-b border-white/25 pb-3 text-sm font-medium text-[#EEEAE1] transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00]"
            >
              <span>Explore verified government portals</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
