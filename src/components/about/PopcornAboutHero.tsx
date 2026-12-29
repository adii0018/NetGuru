import "./PopcornAboutHero.css";

import { Check, Globe, MessageSquareMore, Phone, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { type CSSProperties, useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { SHOP_DETAILS } from "@/lib/constants";

function SoftCloud({
  className = "",
  blinkDelayed = false,
}: {
  className?: string;
  blinkDelayed?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `pc-cloud-grad-${uid}`;
  const filterId = `pc-cloud-soft-${uid}`;
  const eyeClass = blinkDelayed
    ? "popcorn-cloud-eye popcorn-cloud-eye-delayed"
    : "popcorn-cloud-eye";

  return (
    <svg
      viewBox="0 0 360 150"
      fill="none"
      aria-hidden="true"
      className={`popcorn-cloud-svg h-auto w-full select-none ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="180" y1="12" x2="180" y2="142" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: "var(--pc-cloud-top)" }} />
          <stop offset="72%" style={{ stopColor: "var(--pc-cloud-mid)" }} />
          <stop offset="100%" style={{ stopColor: "var(--pc-cloud-bot)" }} />
        </linearGradient>
        <filter id={filterId} x="-10%" y="-10%" width="120%" height="125%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`} style={{ opacity: "var(--pc-cloud-opacity)" }}>
        <ellipse
          cx="182"
          cy="108"
          rx="134"
          ry="26"
          fill={`url(#${gradId})`}
          stroke="var(--pc-cloud-stroke)"
          strokeWidth="1.5"
        />
        <circle cx="96" cy="96" r="36" fill={`url(#${gradId})`} />
        <circle cx="152" cy="68" r="50" fill={`url(#${gradId})`} />
        <circle cx="216" cy="62" r="46" fill={`url(#${gradId})`} />
        <circle cx="270" cy="90" r="34" fill={`url(#${gradId})`} />
        <path
          d="M60 96C64 70 86 58 106 60C118 26 160 14 190 30C214 12 252 22 262 54C286 54 304 72 304 94"
          stroke="var(--pc-cloud-stroke)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>

      {/* Kawaii Blinking Eyes + Rosy Cheeks */}
      <g>
        <ellipse cx="134" cy="95" rx="10" ry="5.5" fill="#FF9BB3" fillOpacity="0.58" />
        <ellipse cx="226" cy="95" rx="10" ry="5.5" fill="#FF9BB3" fillOpacity="0.58" />

        <g className={eyeClass}>
          <ellipse cx="152" cy="84" rx="6.5" ry="8.5" fill="#2B2A2E" />
          <circle cx="149.8" cy="80.8" r="2.3" fill="#FFFFFF" />
          <circle cx="154.2" cy="87.2" r="1.1" fill="#FFFFFF" fillOpacity="0.85" />
        </g>

        <g className={eyeClass}>
          <ellipse cx="208" cy="84" rx="6.5" ry="8.5" fill="#2B2A2E" />
          <circle cx="205.8" cy="80.8" r="2.3" fill="#FFFFFF" />
          <circle cx="210.2" cy="87.2" r="1.1" fill="#FFFFFF" fillOpacity="0.85" />
        </g>

        <path
          d="M172 90Q180 97 188 90"
          stroke="#2B2A2E"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

const HERO_TITLES = [
  "One trusted desk.\nNo hassle.",
  "Your digital needs.\nOne trusted place.",
  "Online services.\nMade effortless.",
  "One platform.\nEvery public service.",
  "Your work.\nOur responsibility.",
  "MP Online services.\nSimplified for everyone.",
] as const;

const FEATURES = [
  {
    id: "forms",
    label: "Error-free form filling",
    icon: Phone,
    delay: "0s",
  },
  {
    id: "portals",
    label: "Verified official portals",
    icon: Globe,
    delay: "0.12s",
  },
  {
    id: "receipts",
    label: "Instant counter receipts",
    icon: MessageSquareMore,
    delay: "0.24s",
  },
] as const;

/**
 * Hero section modeled directly on https://popcorn.space/ for NetGuru's About page,
 * leaving the existing site Navbar untouched.
 */
export function PopcornAboutHero() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [titleIdx, setTitleIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % HERO_TITLES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const portalY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [6, -16]);
  const cloudLeftX = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 16]);
  const cloudLeftY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -34]);
  const cloudRightX = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -22]);
  const cloudRightY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -64]);
  const phoneFrontY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [14, -22]);
  const phoneBackY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [18, -14]);

  return (
    <section
      aria-label="About NetGuru Hero"
      className={`popcorn-hero relative flex w-full flex-col items-center justify-center overflow-x-clip bg-[var(--pc-bg)] px-6 pt-20 pb-12 text-[var(--pc-primary)] sm:px-6 sm:pt-28 sm:pb-20 ${
        isHome ? "" : "-mt-12"
      }`}
    >
      {/* 1. Centered Text & CTA Stack */}
      <div className="flex max-w-5xl flex-col items-center gap-5 text-center sm:gap-[1.875rem]">
        <a
          href="#about-featured"
          style={{ "--reveal-delay": "0s" } as CSSProperties}
          className="popcorn-reveal popcorn-rainbow-badge inline-flex items-center rounded-full px-5 py-2.5 text-[14px] font-semibold tracking-tight text-[var(--pc-primary)] shadow-[0_6px_16px_-6px_rgba(24,28,40,0.14)] dark:shadow-none"
        >
          Now open!
        </a>

        <div
          style={{ "--reveal-delay": "0.1s" } as CSSProperties}
          className="popcorn-reveal flex min-h-[116px] w-full items-center justify-center min-[476px]:min-h-[136px] sm:min-h-[156px] lg:min-h-[186px]"
        >
          <h1
            style={{ fontFamily: "var(--pc-serif)" }}
            className="text-[2.75rem] leading-[1.03] font-normal tracking-tight whitespace-pre-line text-[var(--pc-primary)] min-[476px]:text-[3.5rem] sm:text-[4.35rem] lg:text-[5.25rem]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={titleIdx}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -14 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block will-change-transform"
              >
                {HERO_TITLES[titleIdx]}
              </motion.span>
            </AnimatePresence>
          </h1>
        </div>

        <p
          style={{ "--reveal-delay": "0.2s" } as CSSProperties}
          className="popcorn-reveal max-w-xl text-[1.125rem] leading-snug font-medium tracking-[-0.035em] text-balance whitespace-pre-line text-[var(--pc-muted)] sm:text-[1.25rem]"
        >
          {"Online form filling, xerox & money transfer.\nNo confusion, no rejected documents."}
        </p>

        <div style={{ "--reveal-delay": "0.3s" } as CSSProperties} className="popcorn-reveal">
          <Link
            to="/services"
            role="button"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--pc-primary)] px-7 py-2.5 text-[14px] font-semibold tracking-tight text-[var(--pc-primary-fg)] shadow-[0_12px_26px_-8px_rgba(24,24,28,0.38)] transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-88 active:scale-[0.97] dark:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.5)] sm:h-[46px] sm:px-8 sm:py-3.5 sm:text-[16px]"
          >
            Explore services
          </Link>
        </div>
      </div>

      {/* 2. Visual Stage: Portal Aura + Floating Clouds + Two Angled Phone Mockups */}
      <div
        ref={stageRef}
        className="relative mt-20 flex w-full max-w-4xl items-center justify-center sm:mt-24"
      >
        {/* Portal Glow Backdrop */}
        <motion.div
          aria-hidden="true"
          style={{ y: portalY }}
          className="pointer-events-none absolute inset-x-0 -top-12 bottom-0 flex items-center justify-center"
        >
          <div
            className="popcorn-portal-glow h-[440px] w-[min(100vw,820px)] scale-y-[1.24] rounded-full sm:h-[660px]"
            style={{
              maskImage: "radial-gradient(ellipse at center, black 50%, transparent 82%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 50%, transparent 82%)",
            }}
          />
        </motion.div>

        {/* Left Floating Cloud */}
        <motion.div
          aria-hidden="true"
          style={{ x: cloudLeftX, y: cloudLeftY }}
          className="pointer-events-none absolute top-0 left-0 z-30 w-[44%] max-w-96 translate-x-[-30%] translate-y-[22%] sm:w-80 sm:translate-x-[-14%] sm:translate-y-[28%]"
        >
          <div className="popcorn-cloud-left">
            <SoftCloud />
          </div>
        </motion.div>

        {/* Right Floating Cloud */}
        <motion.div
          aria-hidden="true"
          style={{ x: cloudRightX, y: cloudRightY }}
          className="pointer-events-none absolute right-0 bottom-0 z-30 w-[52%] max-w-88 translate-x-[24%] -translate-y-16 sm:w-96 sm:translate-x-[5%] sm:-translate-y-24"
        >
          <div className="popcorn-cloud-right">
            <SoftCloud blinkDelayed />
          </div>
        </motion.div>

        {/* Two Angled Tall Phone Mockups (1268:2576 aspect ratio) */}
        <div className="relative z-10 flex w-full items-center justify-center px-2 py-8 sm:py-12">
          {/* Front Left Phone (-9deg) */}
          <motion.div
            style={{ y: phoneFrontY }}
            className="relative z-20 w-[56%] max-w-[19.25rem] translate-y-1 -rotate-[9deg]"
          >
            <div className="flex aspect-[1268/2576] w-full flex-col justify-between overflow-hidden rounded-[34px] border-[7px] border-[#262525] bg-white p-3.5 text-[#1f1f1f] shadow-[0_28px_60px_-14px_rgba(20,24,36,0.28),0_10px_24px_-8px_rgba(20,24,36,0.14)] dark:border-[#343438] dark:bg-[#171719] dark:text-[#F5F4F0] dark:shadow-[0_28px_60px_-14px_rgba(0,0,0,0.65)] sm:rounded-[44px] sm:border-[8px] sm:p-4">
              <div>
                {/* Dynamic Island */}
                <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-[#191919] dark:bg-black sm:mb-4 sm:h-[18px] sm:w-24" />

                {/* Profile / Desk Header */}
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 w-12 overflow-hidden rounded-full border border-black/10 bg-[#eef2f6] dark:border-white/15 dark:bg-[#232327] sm:h-14 sm:w-14">
                    <img
                      src="/images/hero-desk.jpg"
                      alt="NetGuru Counter Desk"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="mt-2 font-mono text-[8.5px] tracking-[0.06em] text-[#7a7875] dark:text-[#9c9a95] sm:text-[9.5px]">
                    ✦ Bhawarkua, Indore ✦
                  </span>
                  <p
                    style={{ fontFamily: "var(--pc-serif)" }}
                    className="mt-0.5 text-base font-normal tracking-tight text-[#252424] dark:text-[#F5F4F0] sm:text-[22px]"
                  >
                    NetGuru Desk
                  </p>
                </div>

                {/* Quick Cards */}
                <div className="mt-3 rounded-2xl border border-black/10 bg-[#fafafa] p-2.5 shadow-[0_2px_8px_-2px_rgba(20,24,36,0.06)] dark:border-white/10 dark:bg-[#202024] dark:shadow-none sm:mt-4 sm:p-3">
                  <div className="flex items-center justify-between text-[9.5px] font-medium text-[#555555] dark:text-[#A4A29C] sm:text-[10.5px]">
                    <span>Core Services</span>
                    <span>3 Active</span>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-1.5 sm:gap-2">
                    <div className="rounded-xl border border-black/8 bg-white p-2 shadow-2xs dark:border-white/10 dark:bg-[#171719]">
                      <span className="block text-[9.5px] font-semibold text-[#1f1f1f] dark:text-[#F5F4F0] sm:text-[10.5px]">
                        Form Filling
                      </span>
                      <span className="block text-[8px] text-[#7a7875] dark:text-[#9c9a95] sm:text-[9px]">
                        MPOnline · SSC
                      </span>
                    </div>
                    <div className="rounded-xl border border-black/8 bg-white p-2 shadow-2xs dark:border-white/10 dark:bg-[#171719]">
                      <span className="block text-[9.5px] font-semibold text-[#1f1f1f] dark:text-[#F5F4F0] sm:text-[10.5px]">
                        200 DPI Scan
                      </span>
                      <span className="block text-[8px] text-[#7a7875] dark:text-[#9c9a95] sm:text-[9px]">
                        Xerox · PDF
                      </span>
                    </div>
                  </div>
                </div>

                {/* Verification Status Card */}
                <div className="mt-2.5 rounded-2xl border border-black/10 bg-[#fafafa] p-2.5 shadow-[0_2px_8px_-2px_rgba(20,24,36,0.06)] dark:border-white/10 dark:bg-[#202024] dark:shadow-none sm:mt-3 sm:p-3">
                  <div className="flex items-center gap-1.5 text-[9.5px] font-semibold text-[#252424] dark:text-[#F5F4F0] sm:text-[11px]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#16a34a] dark:text-[#4ade80]" />
                    <span>Verification</span>
                  </div>
                  <div className="mt-2 space-y-1.5 text-[9px] sm:mt-2.5 sm:space-y-2 sm:text-[10px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[#666666] dark:text-[#A4A29C]">Photo / Sign</span>
                      <span className="inline-flex items-center gap-0.5 font-medium text-[#15803d] dark:text-[#4ade80]">
                        <Check className="h-2.5 w-2.5" /> Exact KB
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#666666] dark:text-[#A4A29C]">Portal Check</span>
                      <span className="inline-flex items-center gap-0.5 font-medium text-[#15803d] dark:text-[#4ade80]">
                        <Check className="h-2.5 w-2.5" /> Official .gov.in
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#666666] dark:text-[#A4A29C]">Money Transfer</span>
                      <span className="inline-flex items-center gap-0.5 font-medium text-[#15803d] dark:text-[#4ade80]">
                        <Check className="h-2.5 w-2.5" /> Instant Slip
                      </span>
                    </div>
                  </div>
                </div>

                {/* Google Rating Summary (visible on taller stage) */}
                <div className="mt-2.5 hidden rounded-2xl border border-black/10 bg-[#fafafa] p-3 shadow-[0_2px_8px_-2px_rgba(20,24,36,0.06)] dark:border-white/10 dark:bg-[#202024] dark:shadow-none sm:block">
                  <span className="block text-[10px] font-medium text-[#555555] dark:text-[#A4A29C]">
                    Student Trust
                  </span>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-xl font-semibold tracking-tight text-[#1f1f1f] dark:text-[#F5F4F0]">
                      4.3
                    </span>
                    <span className="text-[10px] text-[#7a7875] dark:text-[#9c9a95]">
                      / 5 · 99 Reviews
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Pill Row */}
              <div className="mt-2 flex items-center justify-between pt-1">
                <div className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-[#f5f5f5] px-3 py-1.5 text-[8.5px] font-medium text-[#252424] dark:border-white/10 dark:bg-[#242428] dark:text-[#F5F4F0] sm:text-[9.5px]">
                  <span>Indrapuri</span>
                  <span className="text-[#888888] dark:text-[#9c9a95]">Indore</span>
                </div>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-black/8 bg-[#f5f5f5] text-[#252424] dark:border-white/10 dark:bg-[#242428] dark:text-[#F5F4F0] sm:h-8 sm:w-8">
                  <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </span>
              </div>
            </div>
          </motion.div>

          {/* Back Right Phone (+11deg) */}
          <motion.div
            style={{ y: phoneBackY }}
            className="relative z-10 -ml-[20%] w-[56%] max-w-[19.25rem] translate-y-3 rotate-[11deg] sm:-ml-24"
          >
            <div className="flex aspect-[1268/2576] w-full flex-col justify-between overflow-hidden rounded-[34px] border-[7px] border-[#2d2c2c] bg-white p-3.5 text-[#1f1f1f] shadow-[0_22px_48px_-14px_rgba(20,24,36,0.22),0_8px_20px_-8px_rgba(20,24,36,0.12)] dark:border-[#2c2c30] dark:bg-[#141416] dark:text-[#F5F4F0] dark:shadow-[0_24px_54px_-14px_rgba(0,0,0,0.6)] sm:rounded-[44px] sm:border-[8px] sm:p-4">
              <div>
                <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-[#191919] dark:bg-black sm:mb-4 sm:h-[18px] sm:w-24" />
                <p
                  style={{ fontFamily: "var(--pc-serif)" }}
                  className="text-base font-normal tracking-tight text-[#252424] dark:text-[#F5F4F0] sm:text-[22px]"
                >
                  My Portals
                </p>
                <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.08em] text-[#8a8884] dark:text-[#9c9a95] sm:text-[9px]">
                  OFFICIAL LINKS
                </span>

                <div className="mt-2.5 space-y-1.5 text-[9.5px] sm:mt-3 sm:space-y-2 sm:text-[10.5px]">
                  <div className="rounded-xl border border-black/8 bg-[#fafafa] px-2.5 py-2 dark:border-white/10 dark:bg-[#1d1d21] sm:px-3">
                    <span className="block font-semibold text-[#1f1f1f] dark:text-[#F5F4F0]">
                      MPOnline &amp; MPESB
                    </span>
                    <span className="block text-[8px] text-[#7a7875] dark:text-[#9c9a95] sm:text-[9px]">
                      mponline.gov.in
                    </span>
                  </div>
                  <div className="rounded-xl border border-black/8 bg-[#fafafa] px-2.5 py-2 dark:border-white/10 dark:bg-[#1d1d21] sm:px-3">
                    <span className="block font-semibold text-[#1f1f1f] dark:text-[#F5F4F0]">
                      JEE · NEET · CUET
                    </span>
                    <span className="block text-[8px] text-[#7a7875] dark:text-[#9c9a95] sm:text-[9px]">
                      nta.ac.in
                    </span>
                  </div>
                  <div className="rounded-xl border border-black/8 bg-[#fafafa] px-2.5 py-2 dark:border-white/10 dark:bg-[#1d1d21] sm:px-3">
                    <span className="block font-semibold text-[#1f1f1f] dark:text-[#F5F4F0]">
                      DAVV &amp; e-Pravesh
                    </span>
                    <span className="block text-[8px] text-[#7a7875] dark:text-[#9c9a95] sm:text-[9px]">
                      epravesh.mponline.gov.in
                    </span>
                  </div>
                  <div className="rounded-xl border border-black/8 bg-[#fafafa] px-2.5 py-2 dark:border-white/10 dark:bg-[#1d1d21] sm:px-3">
                    <span className="block font-semibold text-[#1f1f1f] dark:text-[#F5F4F0]">
                      NSP &amp; MPTAAS
                    </span>
                    <span className="block text-[8px] text-[#7a7875] dark:text-[#9c9a95] sm:text-[9px]">
                      scholarships.gov.in
                    </span>
                  </div>
                  <div className="hidden rounded-xl border border-black/8 bg-[#fafafa] px-3 py-2 dark:border-white/10 dark:bg-[#1d1d21] sm:block">
                    <span className="block font-semibold text-[#1f1f1f] dark:text-[#F5F4F0]">
                      Aadhaar &amp; DigiLocker
                    </span>
                    <span className="block text-[9px] text-[#7a7875] dark:text-[#9c9a95]">
                      digilocker.gov.in
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-2 rounded-xl border border-dashed border-black/15 px-2.5 py-2 text-[8px] text-[#666666] dark:border-white/15 dark:text-[#9c9a95] sm:px-3 sm:text-[9px]">
                {SHOP_DETAILS.hours.compact}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3. Feature List */}
      <div className="mt-20 flex w-full flex-col items-start sm:mt-32 sm:items-center">
        <ul className="flex w-full flex-col items-start gap-6 sm:grid sm:max-w-5xl sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.id}
                style={{ "--reveal-delay": item.delay } as CSSProperties}
                className="popcorn-reveal flex flex-row items-center gap-4 text-left sm:flex-col sm:items-center sm:gap-6 sm:text-center"
              >
                <span className="popcorn-feature-circle relative inline-flex size-14 shrink-0 items-center justify-center shadow-[0_8px_20px_-6px_rgba(24,32,48,0.18)] ring-1 ring-black/10 dark:shadow-none dark:ring-white/12 sm:size-16">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-white/45 backdrop-blur-md dark:bg-white/5"
                  />
                  <Icon
                    className="relative z-10 size-7 text-[#464545] dark:text-[#EDEDEA] sm:size-8"
                    strokeWidth={2}
                  />
                </span>
                <span
                  style={{ fontFamily: "var(--pc-serif)" }}
                  className="text-[1.125rem] leading-none font-normal tracking-tight text-[var(--pc-primary)] min-[390px]:text-[1.25rem] lg:text-3xl"
                >
                  {item.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
