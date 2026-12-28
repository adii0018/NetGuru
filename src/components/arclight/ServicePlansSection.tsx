import { ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { GlowFieldCanvas } from "@/components/arclight/GlowFieldCanvas";
import { Reveal } from "@/components/arclight/Reveal";
import { TestimonialDeckPro } from "@/components/arclight/TestimonialDeckPro";
import { SHOP_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type BillingCycle = "single" | "season";
type PlanKey = "standard" | "exam" | "admission";

interface PlanTier {
  key: PlanKey;
  name: string;
  tagline: string;
  singleLabel: string;
  singleNote: string;
  seasonLabel: string;
  seasonNote: string;
  popular?: boolean;
  cta: string;
  href: string;
  highlights: string[];
}

const PLANS: PlanTier[] = [
  {
    key: "standard",
    name: "Online Form Filling & Apply",
    tagline: "For MP Online certificates, government job forms, entrance exams & scholarships.",
    singleLabel: "Form Apply",
    singleNote: "Single portal submission & preview",
    seasonLabel: "Full Cycle",
    seasonNote: "OTR profile + multi-exam filing",
    cta: "Explore form services",
    href: "/services",
    highlights: [
      "MP Online, MPESB, SSC, UPSC & NTA forms",
      "Photo 20–50 KB & 200 DPI PDF formatting",
      "Candidate screen review before final lock",
      "Printed acknowledgement & tracking ID",
    ],
  },
  {
    key: "exam",
    name: "Xerox / Photocopy & Print",
    tagline: "Fast, crisp photocopying, high-resolution scanning & admit card printouts.",
    singleLabel: "Xerox & Print",
    singleNote: "Instant counter photocopy & print",
    seasonLabel: "Doc Pack",
    seasonNote: "Complete admission & exam document set",
    popular: true,
    cta: "Visit Bhawarkua shop",
    href: "/contact",
    highlights: [
      "Sharp B&W photocopy & document sets",
      "200 DPI PDF scanning & KB resizing",
      "Resume, admit card & allotment printouts",
      "Mon–Sat 10 AM – 10 PM · Sun 4 PM – 6 PM",
    ],
  },
  {
    key: "admission",
    name: "Domestic Money Transfer",
    tagline: "Trusted local domestic money transfer with instant receipt confirmation.",
    singleLabel: "Instant",
    singleNote: "Quick counter transfer & slip",
    seasonLabel: "Verified",
    seasonNote: "Transparent support & confirmation",
    cta: `Call ${SHOP_DETAILS.phoneDisplay}`,
    href: "/contact",
    highlights: [
      "Fast domestic bank account transfers",
      "Verified beneficiary details check",
      "Printed transaction confirmation slip",
      "Direct support at Shop No 1, Indrapuri",
    ],
  },
];

export function ServicePlansSection() {
  const prefersReduced = useReducedMotion();
  const [cycle, setCycle] = useState<BillingCycle>("season");

  return (
    <section id="pricing" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
      <Reveal className="mx-auto max-w-[660px] text-center">
        <h2 className="text-balance text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--foreground)]">
          Guidance built for every form cycle
        </h2>
        <p className="mt-4 text-base leading-[1.6] text-[var(--muted-foreground)] sm:text-[17px]">
          Choose single-form filing or full-season exam and admission assistance — transparent
          official portal fees, zero hidden steps.
        </p>

        {/* Shared-Layout Gliding Pill Switch */}
        <div className="mt-7 inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--muted)] p-1">
          <button
            type="button"
            onClick={() => setCycle("single")}
            className={cn(
              "relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200",
              cycle === "single"
                ? "text-[var(--foreground)]"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            )}
          >
            {cycle === "single" ? (
              <motion.span
                layoutId="netguru-cycle-pill"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-full bg-[var(--card)] shadow-sm"
              />
            ) : null}
            <span className="relative z-10">Single Form</span>
          </button>

          <button
            type="button"
            onClick={() => setCycle("season")}
            className={cn(
              "relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200",
              cycle === "season"
                ? "text-[var(--foreground)]"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            )}
          >
            {cycle === "season" ? (
              <motion.span
                layoutId="netguru-cycle-pill"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-full bg-[var(--card)] shadow-sm"
              />
            ) : null}
            <span className="relative z-10">Full Season</span>
            <span className="relative z-10 font-mono text-[10.5px] text-[var(--accent)]">
              Multi-Portal
            </span>
          </button>
        </div>
      </Reveal>

      {/* 3 Plan Cards */}
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {PLANS.map((plan, idx) => (
          <Reveal key={plan.key} delay={idx * 0.06}>
            <div
              className={cn(
                "relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border bg-[var(--card)] p-7",
                plan.popular
                  ? "border-[var(--accent)]/45 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)]"
                  : "border-[var(--border)]"
              )}
            >
              {plan.popular ? (
                <div aria-hidden="true" className="pointer-events-none absolute -inset-4">
                  <GlowFieldCanvas variant="card" />
                </div>
              ) : null}

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-medium tracking-[-0.02em] text-[var(--foreground)]">
                    {plan.name}
                  </h3>
                  {plan.popular ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)]/15 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[var(--accent)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                      Most popular
                    </span>
                  ) : null}
                </div>

                <p className="mt-2 text-sm leading-[1.55] text-[var(--muted-foreground)]">
                  {plan.tagline}
                </p>

                <div className="mt-6 border-b border-[var(--border)] pb-6">
                  <div className="inline-flex overflow-hidden py-1">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={`${plan.key}-${cycle}`}
                        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -14 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[2.15rem] font-medium leading-none tracking-[-0.04em] text-[var(--foreground)]"
                      >
                        {cycle === "single" ? plan.singleLabel : plan.seasonLabel}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">
                    {cycle === "single" ? plan.singleNote : plan.seasonNote}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-[var(--foreground)]/90">
                  {plan.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-8">
                <Link
                  to={plan.href}
                  className={cn(
                    "group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-medium transition-[background-color,transform] duration-200 active:scale-[0.98]",
                    plan.popular
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] hover:border-[var(--foreground)]/30"
                  )}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-[var(--muted-foreground)]">
        {SHOP_DETAILS.disclaimer}
      </p>

      {/* Fanned Interactive 6-Card Testimonial Deck (Replaces Compare Assistance) */}
      <TestimonialDeckPro />
    </section>
  );
}
