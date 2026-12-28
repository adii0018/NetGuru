import { Phone } from "lucide-react";
import { type MouseEvent, useState } from "react";
import { Link } from "react-router-dom";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SHOP_DETAILS } from "@/lib/constants";

const CTA_CHARS = "Visit or Call Shop".split("");

export function AnubiCtaSection() {
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  function handleMove(event: MouseEvent<HTMLAnchorElement>) {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setOffset({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 14,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 10,
    });
  }

  function handleLeave() {
    setOffset({ x: 0, y: 0 });
    setHovered(false);
  }

  return (
    <section className="bg-[#FAF9F6] py-16 text-center text-[#111111] dark:bg-[#141414] dark:text-[#F6F5F2] sm:py-22">
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        <h2 className="font-display text-[clamp(2.35rem,5.5vw,4.35rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          Let’s file it right.
        </h2>

        <p className="mx-auto mt-4 max-w-[54ch] text-sm text-[#555555] dark:text-[#A4A29C] sm:text-base">
          {SHOP_DETAILS.address}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/contact"
            onMouseMove={handleMove}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={handleLeave}
            style={{
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            }}
            className="relative inline-flex h-15 items-center justify-center overflow-hidden rounded-full bg-[#111111] px-10 text-base font-medium text-white shadow-[0_22px_48px_-16px_rgba(0,0,0,0.45)] transition-transform duration-200 ease-out dark:bg-[#F6F5F2] dark:text-[#111111] sm:px-12"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              style={{
                opacity: hovered ? 1 : 0,
                background:
                  "radial-gradient(circle at center, rgba(255,255,255,0.18), transparent 70%)",
              }}
            />
            <span className="relative z-10 inline-flex">
              {CTA_CHARS.map((ch, idx) => (
                <span
                  key={idx}
                  style={{
                    transitionDelay: `${idx * 14}ms`,
                    transform: hovered && !prefersReduced ? "translateY(-2px)" : "translateY(0px)",
                  }}
                  className="inline-block transition-transform duration-200"
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </span>
          </Link>

          <a
            href={SHOP_DETAILS.phoneHref}
            className="inline-flex h-15 items-center gap-2 rounded-full border border-black/15 px-7 text-base font-medium transition-colors hover:border-[#FF6B00] dark:border-white/20"
          >
            <Phone className="h-4 w-4 text-[#FF6B00]" />
            <span>{SHOP_DETAILS.phoneDisplay}</span>
          </a>
        </div>

        <p className="mt-6 text-xs text-[#666666] dark:text-[#A4A29C]">
          {SHOP_DETAILS.hours.compact} · {SHOP_DETAILS.ratingLabel}
        </p>
      </div>
    </section>
  );
}
