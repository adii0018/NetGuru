import { ArrowUpRight, CheckCircle2, FileCheck2, GlobeLock, Lock, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

interface PrincipleItem {
  id: string;
  num: string;
  tag: string;
  title: string;
  summary: string;
  cardBg: string;
  cardText: string;
  accentBg: string;
  metrics: { label: string; value: string }[];
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  Icon: typeof ShieldCheck;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    id: "spec",
    num: "01",
    tag: "UPLOAD ACCURACY",
    title: "Specification-First Precision",
    summary:
      "Every photograph, signature, and category certificate is resized and verified against exact portal KB and DPI limits before upload—eliminating preventable rejections.",
    cardBg: "bg-[#0F4953]",
    cardText: "text-[#F9FCFB]",
    accentBg: "bg-[#CBF5EF] text-[#0F4953]",
    metrics: [
      { label: "Passport Photo", value: "20–50 KB" },
      { label: "Signature Crop", value: "10–20 KB" },
      { label: "Document Scan", value: "200 DPI" },
    ],
    bullets: [
      "White-background & date-stamp verification",
      "Crisp black/blue ink signature contrast check",
      "Readable multi-page PDF merge & compression",
    ],
    ctaLabel: "Check Service Workflows",
    ctaHref: "/services",
    Icon: FileCheck2,
  },
  {
    id: "official",
    num: "02",
    tag: "AUTHENTIC DOMAINS",
    title: "Verified .gov.in Portals Only",
    summary:
      "Every link across NetGuru routes directly to authentic government, examination board, and university websites—never unverified third-party mirrors or guessed deadlines.",
    cardBg: "bg-[#CBF5EF]",
    cardText: "text-[#0F4953]",
    accentBg: "bg-[#0F4953] text-[#F9FCFB]",
    metrics: [
      { label: "MP Online", value: "mponline.gov.in" },
      { label: "MPESB", value: "esb.mp.gov.in" },
      { label: "SSC / NTA", value: "ssc.gov.in" },
    ],
    bullets: [
      "Zero unofficial ad-heavy mirror links",
      "Live official notification links for deadlines",
      "20+ state, central & university portals indexed",
    ],
    ctaLabel: "Explore Official Portals",
    ctaHref: "/government-forms",
    Icon: GlobeLock,
  },
  {
    id: "clarity",
    num: "03",
    tag: "STUDENT-FIRST",
    title: "Guided Admissions & Scholarships",
    summary:
      "From MP e-Pravesh counseling choice locking to NSP and MPTAAS scholarship filings, every stage stays organized with clean confirmation printouts.",
    cardBg: "bg-[#FFCFD2]",
    cardText: "text-[#0F4953]",
    accentBg: "bg-[#F9FCFB] text-[#0F4953]",
    metrics: [
      { label: "Counseling", value: "MP e-Pravesh" },
      { label: "State Aid", value: "MPTAAS" },
      { label: "Central Aid", value: "NSP Portal" },
    ],
    bullets: [
      "Structured college & course priority sheets",
      "Fresh & renewal scholarship document checks",
      "Clean receipt archiving for seat allotment",
    ],
    ctaLabel: "View Admissions & Aid",
    ctaHref: "/services?category=college-admissions",
    Icon: ShieldCheck,
  },
  {
    id: "privacy",
    num: "04",
    tag: "DATA HYGIENE",
    title: "Respectful Privacy Handling",
    summary:
      "Sensitive student identity documents, Aadhaar numbers, and portal passwords are never collected or stored in this public web portal.",
    cardBg: "bg-[#F98E6E]",
    cardText: "text-[#0F4953]",
    accentBg: "bg-[#0F4953] text-[#CBF5EF]",
    metrics: [
      { label: "Aadhaar Web DB", value: "Zero Storage" },
      { label: "Passwords", value: "Never Saved" },
      { label: "Enquiry Check", value: "Schema Validated" },
    ],
    bullets: [
      "No public upload of Aadhaar or PAN scans",
      "Clear privacy reminders before enquiry submit",
      "Minimal metadata collection in Phase 1",
    ],
    ctaLabel: "Contact Service Desk",
    ctaHref: "/contact",
    Icon: Lock,
  },
];

export function TestimonialSlider() {
  const [activeId, setActiveId] = useState(PRINCIPLES[0].id);
  const current = PRINCIPLES.find((p) => p.id === activeId) ?? PRINCIPLES[0];
  const ActiveIcon = current.Icon;

  return (
    <section className="border-y border-[#0F4953]/10 bg-[#F9FCFB] py-20 sm:py-24">
      <div className="mx-auto max-w-[1284px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F98E6E]">
              OUR PRINCIPLES
            </p>
            <h2 className="mt-2 font-display text-[clamp(30px,4vw,46px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0F4953]">
              What Sets{" "}
              <span className="font-serif italic underline decoration-[#F98E6E] decoration-4 underline-offset-6">
                NetGuru
              </span>{" "}
              Apart
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#0F4953]/75">
            Select any pillar below to inspect how NetGuru handles document specs, authentic
            portals, admissions, and privacy.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Interactive Selector List */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-5" role="tablist" aria-label="NetGuru Principles">
            {PRINCIPLES.map((item) => {
              const isSelected = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "group relative flex w-full items-center justify-between gap-4 rounded-[22px] border p-5 text-left transition-all duration-200",
                    isSelected
                      ? "border-[#0F4953] bg-[#CBF5EF]/55 shadow-sm"
                      : "border-[#0F4953]/12 bg-[#F9FCFB] hover:border-[#0F4953]/30 hover:bg-[#CBF5EF]/20"
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="netguru-principle-bar"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute top-3 bottom-3 left-1.5 w-1 rounded-full bg-[#F98E6E]"
                      aria-hidden="true"
                    />
                  ) : null}

                  <div className="pl-3">
                    <span className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#0F4953]/65">
                      {item.num} &middot; {item.tag}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#0F4953]">
                      {item.title}
                    </h3>
                  </div>

                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors",
                      isSelected
                        ? "bg-[#0F4953] text-[#CBF5EF]"
                        : "bg-[#CBF5EF]/55 text-[#0F4953] group-hover:bg-[#0F4953] group-hover:text-[#F9FCFB]"
                    )}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Dynamic Stage Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className={cn(
                  "flex h-full flex-col justify-between rounded-[30px] border border-[#0F4953]/12 p-7 shadow-[0_20px_50px_rgba(15,73,83,0.1)] sm:p-10",
                  current.cardBg,
                  current.cardText
                )}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs font-bold",
                        current.accentBg
                      )}
                    >
                      <ActiveIcon className="h-4 w-4" />
                      {current.tag}
                    </span>
                    <span className="font-mono text-sm font-bold opacity-70">
                      {current.num} / 04
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
                    {current.title}
                  </h3>

                  <p className="mt-3 text-[15.5px] leading-[1.7] opacity-85">
                    {current.summary}
                  </p>

                  {/* Live Spec / Metric Strip */}
                  <div className="mt-7 grid gap-3 sm:grid-cols-3">
                    {current.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl border border-current/12 bg-[#F9FCFB]/12 px-4 py-3 backdrop-blur-xs"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-75">
                          {m.label}
                        </p>
                        <p className="mt-1 font-display text-sm font-bold">{m.value}</p>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {current.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2.5 text-sm font-medium opacity-90">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-current/15 pt-5">
                  <Link
                    to={current.ctaHref}
                    className="inline-flex items-center gap-2 font-display text-sm font-bold hover:underline"
                  >
                    <span>{current.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
