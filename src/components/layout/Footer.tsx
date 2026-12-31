import {
  ArrowUp,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { lazy, Suspense, type MouseEvent, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const JellyPetMascot = lazy(() =>
  import("@/components/contact/JellyPetMascot").then((m) => ({
    default: m.JellyPetMascot,
  }))
);

import { NetGuruArcMark } from "@/components/layout/Navbar";
import { RouteErrorBoundary } from "@/components/layout/RouteErrorBoundary";
import { useDevicePerformance } from "@/hooks/useDevicePerformance";
import { openCommandPalette } from "@/lib/command";
import { SHOP_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface FooterLinkItem {
  label: string;
  to?: string;
  hash?: string;
  href?: string;
  action?: "search";
}

interface FooterColumn {
  heading: string;
  dotColor: string;
  links: FooterLinkItem[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "CORE SERVICES",
    dotColor: "var(--accent)",
    links: [
      { label: "Online Form Filling", to: "/services" },
      { label: "Xerox / Photocopy", to: "/services?category=other-digital-services" },
      { label: "Domestic Money Transfer", to: "/contact" },
    ],
  },
  {
    heading: "PORTALS",
    dotColor: "var(--glow-warm)",
    links: [
      { label: "Services & Important Links", to: "/important-links" },
      { label: "MP Online Services", to: "/services?category=mp-online-services" },
      { label: "Government Forms", to: "/government-forms" },
      { label: "Entrance Exams", to: "/entrance-exams" },
    ],
  },
  {
    heading: "CENTER",
    dotColor: "var(--glow-mid)",
    links: [
      { label: "About Center", to: "/about" },
      { label: "How It Works", hash: "workflow" },
      { label: "Quick Portal Search", action: "search" },
    ],
  },
  {
    heading: "VISIT & CALL",
    dotColor: "var(--glow-core)",
    links: [
      { label: `Call ${SHOP_DETAILS.phoneDisplay}`, href: SHOP_DETAILS.phoneHref },
      { label: "WhatsApp Desk", href: SHOP_DETAILS.whatsappHref },
      { label: "Contact & Enquiry", to: "/contact" },
    ],
  },
];

function AnimatedFooterLink({
  item,
  onHashClick,
  muted = false,
}: {
  item: FooterLinkItem;
  onHashClick: (hash: string) => void;
  muted?: boolean;
}) {
  const sharedClass = cn(
    "group relative inline-flex w-fit items-center py-[3px] text-left font-medium transition-[opacity,transform] duration-200 hover:translate-x-[3px] hover:opacity-100",
    muted
      ? "text-xs text-[var(--muted-foreground)] opacity-84"
      : "text-[0.93rem] text-[var(--foreground)] opacity-82"
  );

  const underline = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
    />
  );

  if (item.action === "search") {
    return (
      <button type="button" onClick={openCommandPalette} className={sharedClass}>
        <span>{item.label}</span>
        {underline}
      </button>
    );
  }

  if (item.hash) {
    return (
      <button type="button" onClick={() => onHashClick(item.hash!)} className={sharedClass}>
        <span>{item.label}</span>
        {underline}
      </button>
    );
  }

  if (item.href) {
    const isExternal = item.href.startsWith("http");
    return (
      <a
        href={item.href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className={sharedClass}
      >
        <span>{item.label}</span>
        {underline}
      </a>
    );
  }

  return (
    <Link to={item.to ?? "/"} className={sharedClass}>
      <span>{item.label}</span>
      {underline}
    </Link>
  );
}

export function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();
  const { isUltraLowEnd } = useDevicePerformance();

  const footerRef = useRef<HTMLElement>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [watermarkHovered, setWatermarkHovered] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [shouldLoadJelly, setShouldLoadJelly] = useState(false);
  const [magOffset, setMagOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (shouldLoadJelly) return;
    const footerEl = footerRef.current;
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadJelly(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    observer.observe(footerEl);
    return () => observer.disconnect();
  }, [shouldLoadJelly]);

  function handleHashNav(hash: string) {
    if (pathname !== "/") {
      navigate(`/#${hash}`);
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 90);
      return;
    }
    document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
  }

  function handleCopyAddress() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(SHOP_DETAILS.address).catch(() => {});
    }
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  }

  function handleCtaMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
    setMagOffset({ x: dx, y: dy });
  }

  function handleCtaMouseLeave() {
    setMagOffset({ x: 0, y: 0 });
  }

  return (
    <>
      {/* Bottom-Left Floating Back-to-Top Pill */}
      <AnimatePresence>
        {showBackToTop ? (
          <motion.button
            type="button"
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-16 right-4 z-50 flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)]/95 text-[var(--foreground)] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:border-[var(--accent)] sm:bottom-16 sm:right-6"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        ) : null}
      </AnimatePresence>

      <footer
        ref={footerRef}
        aria-label="NetGuru Footer"
        className="relative mt-6 overflow-hidden border-t border-[var(--border)] bg-[var(--background)] pt-[clamp(44px,6vw,76px)] pb-[max(1.75rem,env(safe-area-inset-bottom,1.75rem))] text-[var(--foreground)] sm:mt-10"
      >
        {/* Dual-Corner Ambient Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-28"
          style={{
            background:
              "radial-gradient(60% 45% at 12% 8%, color-mix(in srgb, var(--glow-mid) 30%, transparent) 0%, transparent 65%), radial-gradient(50% 40% at 88% 12%, color-mix(in srgb, var(--glow-warm) 28%, transparent) 0%, transparent 65%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-[clamp(18px,4vw,48px)]">
          {/* 1. Heroic Rounded Footer CTA Card */}
          <motion.section
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[32px] border border-[var(--border)] p-[clamp(28px,4.5vw,56px)] shadow-[0_18px_48px_-24px_rgba(0,0,0,0.35)]"
            style={{
              background:
                "linear-gradient(135deg, color-mix(in srgb, var(--glow-deep) 24%, var(--card)) 0%, var(--card) 52%, color-mix(in srgb, var(--glow-mid) 16%, var(--card)) 100%)",
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 600 120"
              fill="none"
              className="pointer-events-none absolute -right-5 -bottom-3.5 h-auto w-[min(420px,55%)] opacity-45"
            >
              <motion.path
                d="M12 96 C 120 18, 220 112, 340 44 C 430 -4, 510 76, 588 26"
                stroke="var(--accent)"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              />
            </svg>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-7">
              <div className="max-w-[620px]">
                <div className="mb-3 inline-flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="font-mono text-[0.74rem] tracking-[0.1em] text-[var(--accent)]">
                    BHAWARKUA, INDORE · {SHOP_DETAILS.ratingLabel.toUpperCase()}
                  </span>
                </div>

                <h2 className="text-[clamp(2.1rem,4.6vw,3.7rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[var(--foreground)]">
                  <span>A local desk that </span>
                  <span className="italic text-[var(--accent)]">checks twice.</span>
                </h2>

                <p className="mt-3.5 max-w-[54ch] text-[0.98rem] leading-[1.6] text-[var(--muted-foreground)]">
                  {SHOP_DETAILS.tagline} {SHOP_DETAILS.hours.compact}.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SHOP_DETAILS.phoneHref}
                  onMouseMove={handleCtaMouseMove}
                  onMouseLeave={handleCtaMouseLeave}
                  style={{
                    transform: `translate3d(${magOffset.x}px, ${magOffset.y}px, 0)`,
                  }}
                  className="group relative inline-flex min-h-[46px] items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--foreground)] px-6 py-3 text-[0.92rem] font-medium text-[var(--background)] transition-[transform,color] duration-220 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[var(--accent-foreground)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 translate-y-[105%] bg-[var(--accent)] transition-transform duration-340 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                  />
                  <Phone className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">Call {SHOP_DETAILS.phoneDisplay}</span>
                </a>

                <a
                  href={SHOP_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-5 py-3 text-[0.9rem] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--accent)]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.section>

          {/* 2. Brand + 4-Column Navigation Grid */}
          <div className="mt-[clamp(36px,5vw,56px)] grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Brand Block (4/12) — Keep NetGuru wordmark unchanged */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4"
            >
              <div className="flex items-center gap-3 text-[var(--foreground)]">
                <NetGuruArcMark />
                <div>
                  <p className="text-[1.12rem] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                    NetGuru
                  </p>
                  <p className="font-mono text-[0.72rem] text-[var(--accent)]">
                    {SHOP_DETAILS.hindiName}
                  </p>
                </div>
              </div>

              <p className="mt-3.5 max-w-[40ch] text-[0.88rem] leading-[1.6] text-[var(--muted-foreground)]">
                <MapPin className="mr-1.5 inline h-3.5 w-3.5 text-[var(--accent)]" />
                {SHOP_DETAILS.address}
              </p>

              <p className="mt-2 flex items-start gap-1.5 text-[0.84rem] text-[var(--muted-foreground)]">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span>
                  {SHOP_DETAILS.hours.monSat} · {SHOP_DETAILS.hours.sunday}
                </span>
              </p>

              <div className="mt-4.5 flex flex-wrap gap-2">
                <a
                  href={SHOP_DETAILS.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-[0.78rem] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{SHOP_DETAILS.phoneDisplay}</span>
                </a>

                <a
                  href={SHOP_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-[0.78rem] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>WhatsApp</span>
                </a>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-[0.78rem] font-medium text-[var(--foreground)]">
                  <Star className="h-3.5 w-3.5 fill-[var(--accent)] text-[var(--accent)]" />
                  <span>{SHOP_DETAILS.ratingLabel}</span>
                </span>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-[0.78rem] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                >
                  {copiedAddress ? (
                    <Check className="h-3.5 w-3.5 text-[#00bb7f]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[var(--accent)]" />
                  )}
                  <span>{copiedAddress ? "Address Copied" : "Copy Address"}</span>
                </button>
              </div>
            </motion.div>

            {/* Right 4-Column Nav (8/12) */}
            <nav
              aria-label="Footer Navigation"
              className="grid grid-cols-[repeat(auto-fit,minmax(145px,1fr))] gap-6 lg:col-span-8"
            >
              {FOOTER_COLUMNS.map((col, idx) => (
                <motion.div
                  key={col.heading}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col gap-2.5"
                >
                  <div className="mb-1 flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full border border-[var(--border)]"
                      style={{ backgroundColor: col.dotColor }}
                    />
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                      {col.heading}
                    </span>
                  </div>

                  {col.links.map((link) => (
                    <AnimatedFooterLink
                      key={link.label}
                      item={link}
                      onHashClick={handleHashNav}
                    />
                  ))}
                </motion.div>
              ))}
            </nav>
          </div>

          {/* 3. Giant Outlined Interactive Watermark + Scoped Jelly Stage */}
          <div className="relative mt-[clamp(28px,4vw,48px)] min-h-[168px] py-6 text-center sm:min-h-[240px] sm:py-8">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setWatermarkHovered(true)}
              onMouseLeave={() => setWatermarkHovered(false)}
              className="cursor-default select-none"
            >
              <div
                aria-hidden="true"
                style={{
                  color: watermarkHovered
                    ? "var(--accent)"
                    : "color-mix(in srgb, var(--accent) 14%, transparent)",
                  WebkitTextStrokeWidth: watermarkHovered ? "1.6px" : "1.4px",
                  WebkitTextStrokeColor: "var(--accent)",
                  opacity: watermarkHovered ? 0.96 : 0.56,
                }}
                className="text-[clamp(3.4rem,16vw,13.5rem)] font-semibold leading-[0.85] tracking-[-0.045em] transition-all duration-300"
              >
                NetGuru
              </div>
            </motion.div>

            {shouldLoadJelly && !isUltraLowEnd ? (
              <RouteErrorBoundary silent>
                <Suspense fallback={null}>
                  <JellyPetMascot />
                </Suspense>
              </RouteErrorBoundary>
            ) : null}
          </div>

          {/* 4. Bottom Legal & Disclaimer Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4.5 gap-y-2 border-t border-[var(--border)] pt-4.5 font-mono text-[0.74rem] text-[var(--muted-foreground)]">
            <span>
              © {new Date().getFullYear()} Netguru Online Services · Bhawarkua, Indore (452001)
            </span>

            <div className="inline-flex flex-wrap items-center gap-4">
              <AnimatedFooterLink
                muted
                item={{ label: SHOP_DETAILS.phoneDisplay, href: SHOP_DETAILS.phoneHref }}
                onHashClick={handleHashNav}
              />
              <AnimatedFooterLink
                muted
                item={{ label: "Services", to: "/services" }}
                onHashClick={handleHashNav}
              />
              <AnimatedFooterLink
                muted
                item={{ label: "Contact Shop", to: "/contact" }}
                onHashClick={handleHashNav}
              />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
