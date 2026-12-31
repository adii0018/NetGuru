import {
  ArrowRight,
  ChevronRight,
  MessageCircle,
  Phone,
  Search,
  Star,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { GlowFieldCanvas } from "@/components/arclight/GlowFieldCanvas";
import { GetInTouchHeroCard } from "@/components/contact/GetInTouchHeroCard";
import { NetGuruArcMark } from "@/components/layout/Navbar";
import { openCommandPalette } from "@/lib/command";
import { SHOP_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const HERO_TITLES = [
  {
    id: "trusted-desk",
    lead: "Online form filling",
    highlight: "made clear and stress-free.",
  },
  {
    id: "every-portal",
    lead: "MP Online, exams, admissions",
    highlight: "and citizen services at one desk.",
  },
  {
    id: "zero-errors",
    lead: "Specification-ready scans",
    highlight: "for error-free submissions.",
  },
] as const;

interface ArclightHeroProps {
  initialService?: string;
}

export function ArclightHero({ initialService }: ArclightHeroProps) {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [titleIdx, setTitleIdx] = useState(0);
  const [titlePaused, setTitlePaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || titlePaused) return;
    const timer = setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % HERO_TITLES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [prefersReduced, titlePaused]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const previewY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -24]);
  const activeTitle = HERO_TITLES[titleIdx];

  return (
    <section
      ref={heroRef}
      id="top"
      aria-label="NetGuru Contact Hero"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-34 sm:pb-20 lg:pt-38"
    >
      {/* Top Animated Boxy Pixel-Grid Canvas Glow Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[var(--background)] [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%,black_84%,transparent_100%)]"
      >
        <GlowFieldCanvas variant="hero" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Centered Header Block */}
        <div
          onMouseEnter={() => setTitlePaused(true)}
          onMouseLeave={() => setTitlePaused(false)}
          className="mx-auto max-w-[820px] text-center"
        >
          <a
            href="#faq"
            style={{ animationDelay: "80ms" }}
            className="animate-appear group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/90 px-3.5 py-1.5 text-xs font-medium text-[var(--muted-foreground)] shadow-2xs backdrop-blur-md transition-colors duration-200 hover:border-[var(--foreground)]/20 hover:text-[var(--foreground)]"
          >
            <Star className="h-3.5 w-3.5 fill-[var(--accent)] text-[var(--accent)]" />
            <span className="font-semibold text-[var(--foreground)]">
              {SHOP_DETAILS.ratingLabel}
            </span>
            <span className="hidden sm:inline">· Bhawarkua, Indore</span>
            <ChevronRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>

          <div
            style={{ animationDelay: "160ms" }}
            className="animate-appear mt-6 flex min-h-[120px] items-center justify-center sm:min-h-[154px] lg:min-h-[190px]"
          >
            <h1 className="text-balance text-[clamp(2.4rem,5.4vw,4.35rem)] font-medium leading-[1.03] tracking-[-0.04em] text-[var(--foreground)]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeTitle.id}
                  initial={
                    prefersReduced ? false : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReduced ? undefined : { opacity: 0, y: -16 }
                  }
                  transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  <span>{activeTitle.lead} </span>
                  <motion.span
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.44, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="text-[var(--foreground)]"
                  >
                    {activeTitle.highlight}
                  </motion.span>
                </motion.span>
              </AnimatePresence>
            </h1>
          </div>

          <div
            style={{ animationDelay: "200ms" }}
            className="animate-appear mt-2 flex items-center justify-center gap-1.5"
            aria-label="Hero headline switcher"
          >
            {HERO_TITLES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show headline ${idx + 1}`}
                onClick={() => setTitleIdx(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  idx === titleIdx
                    ? "w-6 bg-[var(--accent)]"
                    : "w-1.5 bg-[var(--border)] hover:bg-[var(--muted-foreground)]"
                )}
              />
            ))}
          </div>

          <p
            style={{ animationDelay: "240ms" }}
            className="animate-appear mx-auto mt-5 max-w-[600px] text-base leading-[1.6] text-[var(--muted-foreground)] sm:text-[17.5px]"
          >
            {SHOP_DETAILS.tagline} ({SHOP_DETAILS.hindiName})
          </p>

          <div
            style={{ animationDelay: "320ms" }}
            className="animate-appear mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              to="/services"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-[var(--primary)] px-6 text-[15px] font-medium text-[var(--primary-foreground)] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)] transition-[background-color,transform] duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore services</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            <a
              href={SHOP_DETAILS.phoneHref}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/90 px-5 text-[14.5px] font-medium text-[var(--foreground)] backdrop-blur-md transition-colors hover:border-[var(--accent)]"
            >
              <Phone className="h-4 w-4 text-[var(--accent)]" />
              <span>{SHOP_DETAILS.phoneDisplay}</span>
            </a>

            <a
              href={SHOP_DETAILS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/90 px-5 text-[14.5px] font-medium text-[var(--foreground)] backdrop-blur-md transition-colors hover:border-[var(--accent)]"
            >
              <MessageCircle className="h-4 w-4 text-[var(--accent)]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Large Rounded Hero Box Containing GetInTouchForm */}
        <motion.div
          style={{ y: previewY, animationDelay: "420ms" }}
          className="animate-appear relative mt-14 rounded-[28px] border border-[var(--border)] bg-[var(--card)]/75 p-2 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.45)] backdrop-blur-md [--appear-y:48px] sm:p-2.5"
        >
          <div className="overflow-hidden rounded-[22px] border border-[#dce1d9] bg-[#fafbf8] text-[13px] leading-[20px] text-[#1e2420] transition-colors duration-250 dark:border-[#272e29] dark:bg-[#111412] dark:text-[#edf1ed]">
            {/* Top Bar Inside the Hero Frame */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dce1d9] bg-[#f3f5ef] px-4 py-3 transition-colors duration-250 sm:px-6 dark:border-[#272e29] dark:bg-[#161a17]">
              <div className="flex items-center gap-2.5">
                <span className="text-[#1e2420] dark:text-[#edf1ed]">
                  <NetGuruArcMark />
                </span>
                <span className="font-medium tracking-tight text-[#1e2420] dark:text-[#edf1ed]">
                  NetGuru Desk
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dce1d9] bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#4f6f5d] dark:border-[#272e29] dark:bg-[#1c211d] dark:text-[#82a892]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4f6f5d] dark:bg-[#82a892]" />
                  Direct Enquiry
                </span>
              </div>

              <button
                type="button"
                onClick={openCommandPalette}
                className="inline-flex items-center gap-2 rounded-full border border-[#dce1d9] bg-white px-3 py-1.5 text-xs text-[#5a625c] transition-colors hover:border-[#4f6f5d] hover:text-[#1e2420] dark:border-[#272e29] dark:bg-[#1c211d] dark:text-[#9ba59e] dark:hover:border-[#82a892] dark:hover:text-[#edf1ed]"
              >
                <Search className="h-3.5 w-3.5 text-[#4f6f5d] dark:text-[#82a892]" />
                <span className="hidden sm:inline">Search portals</span>
                <kbd className="font-mono text-[10px] opacity-80">⌘K</kbd>
              </button>
            </div>

            {/* Embedded GetInTouch Contact Component */}
            <GetInTouchHeroCard initialService={initialService} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
