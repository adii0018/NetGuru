import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  Hash,
  Info,
  MessageCircle,
  Paperclip,
  Phone,
  Pin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { GlowFieldCanvas } from "@/components/arclight/GlowFieldCanvas";
import { NetGuruArcMark } from "@/components/layout/Navbar";
import { openCommandPalette } from "@/lib/command";
import { SHOP_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface DeskChannel {
  id: string;
  name: string;
  badgeCount?: number;
  about: string;
  portalDomain: string;
  portalUrl: string;
  serviceHref: string;
  specs: Array<{ label: string; value: string }>;
  advisors: Array<{ name: string; role: string; initials: string }>;
  steps: Array<{
    id: string;
    author: string;
    role: string;
    initials: string;
    time: string;
    text: string;
    attachment?: string;
    status?: string;
  }>;
}

const DESK_CHANNELS: DeskChannel[] = [
  {
    id: "mp-online",
    name: "mp-online",
    badgeCount: 3,
    about:
      "Authorized MP Online kiosk workflows for domicile, income, caste, and citizen utility filings.",
    portalDomain: "mponline.gov.in",
    portalUrl: "https://mponline.gov.in",
    serviceHref: "/services?category=mp-online-services",
    specs: [
      { label: "Scan DPI", value: "200 DPI PDF" },
      { label: "Alignment", value: "Samagra & Aadhaar" },
      { label: "Output", value: "Tracking Slip" },
    ],
    advisors: [
      { name: "Aarav Sharma", role: "Kiosk Lead", initials: "AS" },
      { name: "Priya Verma", role: "e-District", initials: "PV" },
      { name: "Rohan Tiwari", role: "Spec Audit", initials: "RT" },
    ],
    steps: [
      {
        id: "m1",
        author: "Aarav Sharma",
        role: "Kiosk Lead",
        initials: "AS",
        time: "Step 01",
        text: "MP Domicile & Income pack scanned at 200 DPI. Samagra member ID and Aadhaar spelling verified.",
        attachment: "domicile_declaration_200dpi.pdf · 184 KB",
      },
      {
        id: "m2",
        author: "Priya Verma",
        role: "e-District Desk",
        initials: "PV",
        time: "Step 02",
        text: "Submitted on official mponline.gov.in e-District portal. Tracking slip printed and shared.",
        status: "Verified & Submitted",
      },
    ],
  },
  {
    id: "govt-forms",
    name: "govt-forms",
    badgeCount: 2,
    about:
      "OTR setup, photo/signature KB sizing, and final review for MPESB, MPPSC, SSC, UPSC & RRB.",
    portalDomain: "ssc.gov.in",
    portalUrl: "https://ssc.gov.in",
    serviceHref: "/government-forms",
    specs: [
      { label: "Photo", value: "20–50 KB" },
      { label: "Signature", value: "10–20 KB" },
      { label: "Profile", value: "OTR Checked" },
    ],
    advisors: [
      { name: "Rohan Tiwari", role: "SSC & UPSC", initials: "RT" },
      { name: "Aarav Sharma", role: "MPESB Desk", initials: "AS" },
    ],
    steps: [
      {
        id: "g1",
        author: "Rohan Tiwari",
        role: "OTR Specialist",
        initials: "RT",
        time: "Step 01",
        text: "SSC OTR profile verified against 10th marksheet. Photo resized cleanly to 38 KB on white backdrop.",
        attachment: "ssc_otr_photo_38kb.jpg · 3.5×4.5cm",
      },
      {
        id: "g2",
        author: "Aarav Sharma",
        role: "MPESB Desk",
        initials: "AS",
        time: "Step 02",
        text: "Preview screen verified with candidate prior to fee lock. Official PDF receipt archived.",
        status: "OTR Locked Cleanly",
      },
    ],
  },
  {
    id: "entrance-exams",
    name: "entrance-exams",
    about:
      "National entrance registrations for JEE Main, NEET UG, and CUET UG/PG with admit card support.",
    portalDomain: "nta.ac.in",
    portalUrl: "https://nta.ac.in",
    serviceHref: "/entrance-exams",
    specs: [
      { label: "Face Crop", value: "80% Clear" },
      { label: "Category PDF", value: "50–300 KB" },
      { label: "City Pref", value: "Priority Set" },
    ],
    advisors: [
      { name: "Priya Verma", role: "NTA Forms", initials: "PV" },
      { name: "Neha Kulkarni", role: "CUET Desk", initials: "NK" },
    ],
    steps: [
      {
        id: "e1",
        author: "Priya Verma",
        role: "NTA Coordinator",
        initials: "PV",
        time: "Step 01",
        text: "JEE Main & CUET subject mapping checked. Passport & postcard photos formatted within NTA bounds.",
        attachment: "nta_category_cert_210kb.pdf",
      },
      {
        id: "e2",
        author: "Neha Kulkarni",
        role: "CUET Desk",
        initials: "NK",
        time: "Step 02",
        text: "Exam city preferences verified with student. Confirmation slip saved for city slip updates.",
        status: "NTA Confirmed",
      },
    ],
  },
  {
    id: "admissions-aid",
    name: "admissions-aid",
    badgeCount: 1,
    about:
      "MP e-Pravesh UG/PG counseling, choice filling, MPTAAS, and National Scholarship Portal renewals.",
    portalDomain: "epravesh.mp.gov.in",
    portalUrl: "https://epravesh.highereducation.mp.gov.in/",
    serviceHref: "/services?category=college-admissions",
    specs: [
      { label: "Bank Link", value: "NPCI Seeded" },
      { label: "Choices", value: "Priority Lock" },
      { label: "Scholarship", value: "NSP · MPTAAS" },
    ],
    advisors: [
      { name: "Neha Kulkarni", role: "Counseling", initials: "NK" },
      { name: "Aarav Sharma", role: "Scholarships", initials: "AS" },
    ],
    steps: [
      {
        id: "a1",
        author: "Neha Kulkarni",
        role: "Counseling Lead",
        initials: "NK",
        time: "Step 01",
        text: "MP e-Pravesh college choice list prioritized and locked. Aadhaar e-KYC matched for MPTAAS & NSP.",
        attachment: "epravesh_choice_lock_slip.pdf",
      },
      {
        id: "a2",
        author: "Aarav Sharma",
        role: "Scholarship Desk",
        initials: "AS",
        time: "Step 02",
        text: "Help-centre verification receipt & renewal printout issued cleanly to student.",
        status: "Allotment Ready",
      },
    ],
  },
];

const HERO_TITLES = [
  {
    id: "main",
    lead: "Applications move faster when",
    highlight: "every document lives in one place",
  },
  {
    id: "mponline",
    lead: "MP Online & govt forms",
    highlight: "verified cleanly before submit",
  },
  {
    id: "exams",
    lead: "Entrance exams & admissions",
    highlight: "without portal guesswork",
  },
  {
    id: "aid",
    lead: "Certificates & scholarships",
    highlight: "checked to exact portal specs",
  },
];

export function ArclightHero() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [activeChannelId, setActiveChannelId] = useState<string>("mp-online");
  const [showMobileSpecs, setShowMobileSpecs] = useState(false);
  const [titleIdx, setTitleIdx] = useState(0);
  const [titlePaused, setTitlePaused] = useState(false);

  const activeChannel =
    DESK_CHANNELS.find((c) => c.id === activeChannelId) ?? DESK_CHANNELS[0];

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
      aria-label="NetGuru Digital Service Centre Hero"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-34 sm:pb-20 lg:pt-38"
    >
      {/* Top Animated Boxy Pixel-Grid Canvas Glow Field (Interactive Cursor Paint) */}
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
            href="#features"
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
            className="animate-appear mt-6 flex min-h-[130px] items-center justify-center sm:min-h-[164px] lg:min-h-[218px]"
          >
            <h1 className="text-balance text-[clamp(2.4rem,5.4vw,4.35rem)] font-medium leading-[1.03] tracking-[-0.04em] text-[var(--foreground)]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeTitle.id}
                  initial={
                    prefersReduced ? false : { opacity: 0, y: 22, filter: "blur(8px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    prefersReduced ? undefined : { opacity: 0, y: -20, filter: "blur(8px)" }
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

          {/* Subtle Cycle Indicator Pills */}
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

        {/* Modern Interactive NetGuru Desk Workspace */}
        <motion.div
          style={{ y: previewY, animationDelay: "420ms" }}
          className="animate-appear relative mt-14 rounded-[28px] border border-[var(--border)] bg-[var(--card)]/75 p-2 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.45)] backdrop-blur-md [--appear-y:48px] sm:p-2.5"
        >
          <div className="overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--card)] text-[13px] leading-[20px] text-[var(--foreground)]">
            {/* Top Modern App Bar (Visible on all screens) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--muted)]/55 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="text-[var(--foreground)]">
                  <NetGuruArcMark />
                </span>
                <span className="font-medium tracking-tight text-[var(--foreground)]">
                  NetGuru Desk
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-0.5 font-mono text-[10px] text-[#00bb7f]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00bb7f]" />
                  Live Spec Check
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={openCommandPalette}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--muted-foreground)] transition-colors hover:border-[var(--accent)]/45 hover:text-[var(--foreground)]"
                >
                  <Search className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="hidden sm:inline">Search portals</span>
                  <kbd className="font-mono text-[10px] opacity-80">⌘K</kbd>
                </button>

                {/* Mobile/Tablet Spec Toggle */}
                <button
                  type="button"
                  onClick={() => setShowMobileSpecs((prev) => !prev)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors xl:hidden",
                    showMobileSpecs
                      ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]"
                      : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]"
                  )}
                >
                  <Info className="h-3.5 w-3.5" />
                  <span>{showMobileSpecs ? "Feed" : "Specs"}</span>
                </button>
              </div>
            </div>

            {/* Mobile/Tablet Channel Pills (Horizontal Scrollable) */}
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-[var(--border)] bg-[var(--muted)]/35 px-4 py-2.5 lg:hidden">
              {DESK_CHANNELS.map((channel) => {
                const isActive = channel.id === activeChannel.id;
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => {
                      setActiveChannelId(channel.id);
                      setShowMobileSpecs(false);
                    }}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                      isActive
                        ? "border-[var(--accent)]/40 bg-[var(--card)] text-[var(--foreground)] shadow-2xs"
                        : "border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    )}
                  >
                    <Hash className="h-3 w-3 text-[var(--accent)]" />
                    <span>{channel.name}</span>
                    {channel.badgeCount ? (
                      <span className="rounded-full bg-[var(--accent)]/15 px-1.5 py-0.5 font-mono text-[9.5px] text-[var(--accent)]">
                        {channel.badgeCount}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Main 3-Column Body */}
            <div className="lg:grid lg:min-h-[430px] lg:grid-cols-[220px_1fr] xl:grid-cols-[220px_1fr_276px]">
              {/* LEFT SIDEBAR (Desktop lg+) */}
              <aside className="hidden flex-col justify-between border-r border-[var(--border)] bg-[var(--muted)]/40 p-3.5 lg:flex">
                <div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-2.5 py-2">
                      <p className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--muted-foreground)]">
                        Queue
                      </p>
                      <p className="mt-0.5 text-sm font-semibold tabular-nums">4 Active</p>
                    </div>
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-2.5 py-2">
                      <p className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--muted-foreground)]">
                        Audits
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[var(--accent)] tabular-nums">
                        100%
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 px-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                    Service Desks
                  </p>
                  <div className="mt-1.5 space-y-1">
                    {DESK_CHANNELS.map((channel) => {
                      const isActive = channel.id === activeChannel.id;
                      return (
                        <button
                          key={channel.id}
                          type="button"
                          onClick={() => setActiveChannelId(channel.id)}
                          className={cn(
                            "relative flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-[13px] transition-colors",
                            isActive
                              ? "font-medium text-[var(--foreground)]"
                              : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                          )}
                        >
                          {isActive ? (
                            <motion.span
                              layoutId="netguru-desk-pill"
                              transition={{ type: "spring", stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-2xs"
                            />
                          ) : null}
                          <span className="relative z-10 flex items-center gap-1.5 truncate">
                            <Hash
                              className={cn(
                                "h-3.5 w-3.5 shrink-0",
                                isActive ? "text-[var(--accent)]" : "opacity-60"
                              )}
                            />
                            <span className="truncate">{channel.name}</span>
                          </span>
                          {channel.badgeCount ? (
                            <span className="relative z-10 rounded-full bg-[var(--accent)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-foreground)]">
                              {channel.badgeCount}
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Compact Verified Portals List */}
                <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--card)] p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                    <ShieldCheck className="h-3 w-3 text-[var(--accent)]" />
                    <span>Official Routing</span>
                  </p>
                  <p className="mt-1.5 text-[11.5px] leading-[1.45] text-[var(--muted-foreground)]">
                    MPESB · SSC · UPSC · NTA · e-Pravesh · NSP
                  </p>
                </div>
              </aside>

              {/* CENTER PANEL: Clean Verification Stream (or Specs on Mobile Toggle) */}
              <div className="flex flex-col justify-between bg-[var(--card)]">
                {/* Active Channel Sub-header */}
                <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2">
                    <Hash className="h-4 w-4 text-[var(--accent)]" />
                    <span className="font-medium text-[var(--foreground)]">
                      {activeChannel.name}
                    </span>
                    <a
                      href={activeChannel.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--muted)]/70 px-2.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--foreground)] sm:inline-flex"
                    >
                      <span>{activeChannel.portalDomain}</span>
                      <ArrowUpRight className="h-2.5 w-2.5" />
                    </a>
                  </div>

                  <div className="flex -space-x-1.5">
                    {activeChannel.advisors.map((advisor) => (
                      <span
                        key={advisor.name}
                        title={`${advisor.name} · ${advisor.role}`}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--card)] bg-[var(--muted)] font-mono text-[9.5px] font-medium text-[var(--foreground)]"
                      >
                        {advisor.initials}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Feed vs Mobile Specs View */}
                <div className="flex-1 p-4 sm:p-5">
                  <AnimatePresence mode="wait">
                    {showMobileSpecs ? (
                      <motion.div
                        key={`${activeChannel.id}-mobile-specs`}
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4 xl:hidden"
                      >
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                            About Desk
                          </p>
                          <p className="mt-1.5 text-xs leading-[1.6] text-[var(--foreground)]/90">
                            {activeChannel.about}
                          </p>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {activeChannel.specs.map((spec) => (
                            <div
                              key={spec.label}
                              className="rounded-xl border border-[var(--border)] bg-[var(--muted)]/55 p-2.5"
                            >
                              <p className="font-mono text-[9.5px] uppercase text-[var(--muted-foreground)]">
                                {spec.label}
                              </p>
                              <p className="mt-0.5 text-xs font-medium text-[var(--foreground)]">
                                {spec.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={activeChannel.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-3.5"
                      >
                        {activeChannel.steps.map((step) => (
                          <div
                            key={step.id}
                            className="rounded-2xl border border-[var(--border)] bg-[var(--muted)]/35 p-3.5 transition-colors hover:bg-[var(--muted)]/55 sm:p-4"
                          >
                            <div className="flex items-start gap-3">
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] font-mono text-[11px] font-medium text-[var(--foreground)]">
                                {step.initials}
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium text-[var(--foreground)]">
                                      {step.author}
                                    </span>
                                    <span className="text-[11px] text-[var(--muted-foreground)]">
                                      {step.role}
                                    </span>
                                  </div>
                                  <span className="rounded-full bg-[var(--card)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                                    {step.time}
                                  </span>
                                </div>

                                <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--foreground)]/88">
                                  {step.text}
                                </p>

                                {step.attachment ? (
                                  <div className="mt-2.5 inline-flex max-w-full items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 font-mono text-[11px] text-[var(--muted-foreground)]">
                                    <Paperclip className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                                    <span className="truncate">{step.attachment}</span>
                                  </div>
                                ) : null}

                                {step.status ? (
                                  <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/12 px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)]">
                                    <CheckCircle2 className="h-3 w-3" />
                                    <span>{step.status}</span>
                                  </div>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Clean Action Footer inside Workspace */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] px-4 py-3 sm:px-5">
                  <button
                    type="button"
                    onClick={openCommandPalette}
                    className="inline-flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                  >
                    <FileCheck2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>Find form in #{activeChannel.name}</span>
                  </button>

                  <Link
                    to={activeChannel.serviceHref}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--muted)] px-3 py-1 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]"
                  >
                    <span>Open desk</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              {/* RIGHT INSPECTOR PANEL (Desktop xl+) */}
              <aside className="hidden flex-col justify-between border-l border-[var(--border)] bg-[var(--muted)]/35 p-4 xl:flex">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--foreground)]">
                      Desk Details
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                      Scope
                    </p>
                    <p className="mt-1.5 text-xs leading-[1.55] text-[var(--foreground)]/85">
                      {activeChannel.about}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                      <Pin className="h-3 w-3 text-[var(--accent)]" />
                      <span>Pinned Specs</span>
                    </p>
                    <div className="mt-2 space-y-1.5">
                      {activeChannel.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs"
                        >
                          <span className="text-[var(--muted-foreground)]">{spec.label}</span>
                          <span className="font-mono text-[11px] font-medium text-[var(--foreground)]">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href={activeChannel.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2.5 text-xs transition-colors hover:border-[var(--accent)]"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[9.5px] uppercase text-[var(--muted-foreground)]">
                      Official Portal
                    </p>
                    <p className="truncate font-mono text-[11px] font-medium text-[var(--foreground)]">
                      {activeChannel.portalDomain}
                    </p>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                </a>
              </aside>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
