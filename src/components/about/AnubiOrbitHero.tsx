import { ArrowDown, ArrowUpRight } from "lucide-react";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SHOP_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface OrbitProject {
  id: string;
  title: string;
  image: string;
  href: string;
  baseAngle: number;
  width: number;
  aspect: string;
}

const ORBIT_PROJECTS: OrbitProject[] = [
  {
    id: "mp-online",
    title: "MP Online & Citizen Desk",
    image: "/images/hero-desk.jpg",
    href: "/services?category=mp-online-services",
    baseAngle: 0,
    width: 240,
    aspect: "aspect-[16/10]",
  },
  {
    id: "ssc-otr",
    title: "SSC OTR & Central Forms",
    image: "/images/workspace-study.jpg",
    href: "/government-forms",
    baseAngle: 36,
    width: 220,
    aspect: "aspect-[4/3]",
  },
  {
    id: "jee-neet",
    title: "JEE Main & NEET UG",
    image: "/images/hero/card-1.jpg",
    href: "/entrance-exams",
    baseAngle: 72,
    width: 250,
    aspect: "aspect-[16/10]",
  },
  {
    id: "mpesb",
    title: "MPESB State Recruitment",
    image: "/images/hero/card-2.jpg",
    href: "/government-forms",
    baseAngle: 108,
    width: 215,
    aspect: "aspect-[4/3]",
  },
  {
    id: "epravesh",
    title: "MP e-Pravesh Admissions",
    image: "/images/hero/card-3.jpg",
    href: "/services?category=college-admissions",
    baseAngle: 144,
    width: 250,
    aspect: "aspect-[16/10]",
  },
  {
    id: "nsp",
    title: "NSP & MPTAAS Scholarships",
    image: "/images/hero/card-4.jpg",
    href: "/services?category=scholarship-services",
    baseAngle: 180,
    width: 225,
    aspect: "aspect-[4/3]",
  },
  {
    id: "cuet",
    title: "CUET UG / PG Registration",
    image: "/images/hero/card-5.jpg",
    href: "/entrance-exams",
    baseAngle: 216,
    width: 235,
    aspect: "aspect-[16/10]",
  },
  {
    id: "rgpv",
    title: "University Exam & Migration",
    image: "/images/cta-banner.jpg",
    href: "/services?category=university-registrations",
    baseAngle: 252,
    width: 220,
    aspect: "aspect-[4/3]",
  },
  {
    id: "pan-passport",
    title: "PAN & Passport Seva",
    image: "/images/hero/face-1.jpg",
    href: "/services?category=other-digital-services",
    baseAngle: 288,
    width: 210,
    aspect: "aspect-[4/3]",
  },
  {
    id: "spec-lab",
    title: "200 DPI Spec Formatting",
    image: "/images/hero/face-3.jpg",
    href: "/services",
    baseAngle: 324,
    width: 235,
    aspect: "aspect-[16/10]",
  },
];

export function AnubiOrbitHero() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [orbitOffset, setOrbitOffset] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setIsVisible(entries.some((e) => e.isIntersecting)),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced || !isVisible || hoveredId) return;
    let rafId = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setOrbitOffset((prev) => (prev + dt * 4.5) % 360);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced, isVisible, hoveredId]);

  function handlePointerMove(event: MouseEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * 8 });
  }

  function handlePointerLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <section
      ref={stageRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-label="About NetGuru Orbit Showcase"
      className="relative -mt-12 flex w-full flex-col justify-between overflow-hidden bg-[#FAF9F6] px-5 pt-24 pb-8 text-[#111111] dark:bg-[#111111] dark:text-[#F6F5F2] sm:px-10"
    >
      {/* Center Orbit Stage */}
      <div className="relative mx-auto flex h-[430px] w-full max-w-[1320px] items-center justify-center sm:h-[500px] lg:h-[560px]">
        {/* Orbiting Service Thumbnails */}
        <div
          aria-label="Featured Digital Services Orbit"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {ORBIT_PROJECTS.map((item, idx) => {
            const angleDeg = (item.baseAngle + orbitOffset) % 360;
            const rad = (angleDeg * Math.PI) / 180;
            const isHovered = hoveredId === item.id;

            // Elliptical coordinates (tight & balanced around centerpiece)
            const xVw = Math.cos(rad) * 34;
            const yVh = Math.sin(rad) * 22;
            const depthScale = 0.76 + ((Math.sin(rad) + 1) / 2) * 0.22;
            const zIdx = isHovered ? 80 : Math.round(((Math.sin(rad) + 1) / 2) * 20) + 2;
            const hideOnMobile = idx >= 6;

            return (
              <Link
                key={item.id}
                to={item.href}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  width: `${item.width}px`,
                  zIndex: zIdx,
                  transform: `translate3d(calc(${xVw.toFixed(2)}vw + ${(tilt.x * depthScale).toFixed(1)}px), calc(${yVh.toFixed(2)}vh + ${(tilt.y * depthScale).toFixed(1)}px), 0) scale(${isHovered ? 1.09 : depthScale.toFixed(3)}) perspective(1100px) rotateY(${(tilt.x * 0.6).toFixed(1)}deg) rotateX(${(-tilt.y * 0.6).toFixed(1)}deg)`,
                }}
                className={cn(
                  "group pointer-events-auto absolute max-w-[155px] overflow-hidden bg-white shadow-[0_18px_42px_-16px_rgba(0,0,0,0.28)] transition-[transform,box-shadow] duration-300 ease-out sm:max-w-[230px]",
                  hideOnMobile && "hidden md:block",
                  isHovered && "shadow-[0_28px_60px_-14px_rgba(0,0,0,0.42)]"
                )}
              >
                <div className={cn("relative w-full overflow-hidden bg-[#1a1a1a]", item.aspect)}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div
                  className={cn(
                    "flex items-center justify-between gap-2 bg-white px-3 py-2 text-[11px] font-medium text-[#111111] transition-all duration-200",
                    isHovered
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none absolute inset-x-0 bottom-0 translate-y-full opacity-0"
                  )}
                >
                  <span className="truncate">{item.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Centerpiece Typography + Hand-Drawn SVG Marker Doodles */}
        <div className="relative z-30 mx-auto flex flex-col items-center text-center select-none">
          <div className="relative inline-block px-4 py-3">
            {/* Blue Tilted Ellipse Around N */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 120"
              fill="none"
              className="pointer-events-none absolute -top-3 -left-4 h-20 w-28 text-[#2461FF] sm:-top-5 sm:-left-6 sm:h-28 sm:w-40"
            >
              <ellipse
                cx="90"
                cy="60"
                rx="74"
                ry="38"
                transform="rotate(-14 90 60)"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Purple 8-Ray Marker Asterisk Top-Right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 48 48"
              fill="none"
              className="pointer-events-none absolute -top-4 right-2 h-8 w-8 text-[#8060F5] sm:-top-6 sm:right-6 sm:h-11 sm:w-11"
            >
              <path
                d="M24 4V44M4 24H44M9.8 9.8L38.2 38.2M38.2 9.8L9.8 38.2"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            <h1 className="relative font-display text-[clamp(3.25rem,11vw,8.75rem)] font-bold leading-[0.88] tracking-[-0.06em] uppercase">
              NETGURU
            </h1>

            {/* Yellow Marker Double Underline */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 26"
              fill="none"
              className="pointer-events-none mx-auto -mt-1 w-[78%] text-[#FFDA25]"
            >
              <path
                d="M6 15C112 7 268 5 414 14"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>

            {/* Orange Curly Spiral Doodle Bottom-Right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 90 48"
              fill="none"
              className="pointer-events-none absolute right-2 -bottom-6 h-8 w-16 text-[#FF6B00] sm:right-4 sm:-bottom-8 sm:h-10 sm:w-20"
            >
              <path
                d="M6 34C22 10 38 40 50 18C62 -2 76 34 86 16"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="mt-7 max-w-[46ch] rounded-2xl border border-black/10 bg-[#FAF9F6]/92 px-4 py-2 text-xs font-medium text-[#444444] backdrop-blur-sm dark:border-white/12 dark:bg-[#181818]/92 dark:text-[#C8C5BE] sm:rounded-full sm:text-sm">
            {SHOP_DETAILS.hindiName} · {SHOP_DETAILS.shortLocation}
          </p>
        </div>
      </div>

      {/* Bottom Editorial Bar */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1320px] items-end justify-between gap-4 pt-4">
        <div className="text-sm leading-snug sm:text-[15px]">
          <p className="font-medium">{SHOP_DETAILS.englishName}</p>
          <p className="text-xs text-[#666666] dark:text-[#A09E97]">
            {SHOP_DETAILS.ratingLabel}
          </p>
        </div>

        <a
          href="#about-portals"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          <span>Explore</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
