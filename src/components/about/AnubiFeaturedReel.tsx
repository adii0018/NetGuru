import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";

interface ReelItem {
  num: string;
  title: string;
  discipline: string;
  client: string;
  href: string;
  image: string;
  accent: string;
}

const REEL_ITEMS: ReelItem[] = [
  {
    num: "01",
    title: "MP Online & Citizen Services",
    discipline: "State e-Governance",
    client: "mponline.gov.in",
    href: "/services?category=mp-online-services",
    image: "/images/hero-desk.jpg",
    accent: "#2461FF",
  },
  {
    num: "02",
    title: "MPESB & SSC OTR Profiles",
    discipline: "Govt Recruitment",
    client: "esb.mp.gov.in · ssc.gov.in",
    href: "/government-forms",
    image: "/images/workspace-study.jpg",
    accent: "#2461FF",
  },
  {
    num: "03",
    title: "NTA JEE Main & NEET UG",
    discipline: "Entrance Examinations",
    client: "nta.ac.in",
    href: "/entrance-exams",
    image: "/images/hero/card-1.jpg",
    accent: "#FF6B00",
  },
  {
    num: "04",
    title: "MP e-Pravesh College Admissions",
    discipline: "UG / PG Counseling",
    client: "Higher Education MP",
    href: "/services?category=college-admissions",
    image: "/images/hero/card-3.jpg",
    accent: "#8060F5",
  },
  {
    num: "05",
    title: "NSP & MP MPTAAS Scholarships",
    discipline: "Student Financial Aid",
    client: "scholarships.gov.in",
    href: "/services?category=scholarship-services",
    image: "/images/hero/card-4.jpg",
    accent: "#D99A6C",
  },
  {
    num: "06",
    title: "RGPV & University Exam Forms",
    discipline: "University Portals",
    client: "Samarth & State Univ",
    href: "/services?category=university-registrations",
    image: "/images/cta-banner.jpg",
    accent: "#D99A6C",
  },
];

export function AnubiFeaturedReel() {
  const prefersReduced = useReducedMotion();
  const runwayRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start end", "end start"],
  });

  const lineLength = useTransform(scrollYProgress, [0.1, 0.85], [0.22, 1]);
  const activeItem = REEL_ITEMS[activeIdx];
  const nextItem = REEL_ITEMS[(activeIdx + 1) % REEL_ITEMS.length];

  return (
    <section
      id="about-featured"
      ref={runwayRef}
      className="relative overflow-hidden bg-[#FAF9F6] py-14 text-[#111111] dark:bg-[#111111] dark:text-[#F6F5F2] sm:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-5 sm:px-10">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#555555] dark:text-[#A4A29C]">
              Service Spotlight
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
              In Spotlight
            </h2>
          </div>
          <a
            href="#about-explore"
            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#555555] transition-colors hover:text-[#111111] dark:text-[#A4A29C] dark:hover:text-white"
          >
            <span>Skip showcase</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Center Curved Stage */}
        <div className="relative mx-auto flex w-full max-w-[1140px] items-center justify-center py-2">
          {/* Trailing Stacked Edge Card Preview */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[4%] hidden h-[330px] w-[490px] translate-x-10 rotate-[5deg] overflow-hidden border border-black/10 bg-[#ECEAE4] opacity-55 dark:border-white/10 dark:bg-[#1D1D1B] lg:block"
          >
            <img
              src={nextItem.image}
              alt=""
              className="h-full w-full object-cover opacity-50"
            />
          </div>

          {/* Connector Squiggle */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 40"
            fill="none"
            className="pointer-events-none absolute -top-3 right-[18%] hidden h-8 w-24 lg:block"
          >
            <path
              d="M4 28C28 6 58 34 114 10"
              stroke={activeItem.accent}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          {/* Active Case Card */}
          <Link
            to={activeItem.href}
            className="group relative z-10 block w-full max-w-[780px] overflow-hidden border border-black/10 bg-white shadow-[0_28px_60px_-24px_rgba(0,0,0,0.28)] dark:border-white/12 dark:bg-[#1A1A18]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#181818]">
              <motion.img
                key={activeItem.num}
                src={activeItem.image}
                alt={activeItem.title}
                initial={prefersReduced ? false : { opacity: 0.6, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6">
              <div>
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] sm:text-xl">
                  {activeItem.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-[#666666] dark:text-[#A4A29C]">
                  {activeItem.discipline} · {activeItem.client}
                </p>
              </div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/12 transition-colors group-hover:bg-[#111111] group-hover:text-white dark:border-white/14 dark:group-hover:bg-white dark:group-hover:text-[#111111]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>

        {/* Interactive Selector Strip + Progress Readout */}
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {REEL_ITEMS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  isActive
                    ? "border-black/25 bg-[#111111] text-white dark:border-white/30 dark:bg-white dark:text-[#111111]"
                    : "border-black/10 bg-black/[0.03] text-[#333333] hover:border-black/25 dark:border-white/10 dark:bg-white/[0.03] dark:text-[#D2D0CA] dark:hover:border-white/25"
                }`}
              >
                <span className="block font-mono text-[10px] opacity-65">{item.num}</span>
                <span className="mt-0.5 block truncate text-xs font-medium">{item.title}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-black/10 pt-4 dark:border-white/10">
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="font-semibold">{activeItem.num}</span>
            <svg viewBox="0 0 120 12" fill="none" className="h-3 w-24 sm:w-32">
              <path
                d="M2 6C24 2 44 10 66 6C88 2 104 9 118 6"
                stroke="currentColor"
                strokeOpacity="0.18"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <motion.path
                d="M2 6C24 2 44 10 66 6C88 2 104 9 118 6"
                stroke={activeItem.accent}
                strokeWidth="2.4"
                strokeLinecap="round"
                style={{ pathLength: lineLength }}
              />
            </svg>
            <span className="opacity-55">06</span>
          </div>

          <span className="font-mono text-xs text-[#666666] dark:text-[#A4A29C]">
            Select any track to preview
          </span>
        </div>
      </div>
    </section>
  );
}
