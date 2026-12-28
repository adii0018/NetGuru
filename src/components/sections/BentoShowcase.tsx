import { CheckCircle2, FileCheck2, GlobeLock, ShieldCheck } from "lucide-react";
import { useState } from "react";

import CountUp from "@/components/CountUp";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";

const SPEC_TABS = [
  {
    id: "photo",
    label: "Passport Photo",
    dimensions: "3.5 cm × 4.5 cm (200 × 230 px)",
    fileSize: "20 KB – 50 KB",
    format: "JPEG / JPG",
    tip: "Light/white background, clear face visibility, recent date stamp when required.",
  },
  {
    id: "sign",
    label: "Signature Crop",
    dimensions: "140 × 60 px (aspect ~3:1)",
    fileSize: "10 KB – 20 KB",
    format: "JPEG / JPG",
    tip: "Black or dark blue ink on plain white unruled paper—never cropped too tightly.",
  },
  {
    id: "pdf",
    label: "Certificate PDF",
    dimensions: "A4 Portrait · 200 DPI",
    fileSize: "100 KB – 300 KB",
    format: "PDF (Readable)",
    tip: "Domicile, caste, income & marksheet scans verified for crisp text before upload.",
  },
];

const VERIFIED_DOMAINS = [
  { name: "MP Online", domain: "mponline.gov.in" },
  { name: "MPESB", domain: "esb.mp.gov.in" },
  { name: "MPPSC", domain: "mppsc.mp.gov.in" },
  { name: "SSC India", domain: "ssc.gov.in" },
  { name: "UPSC", domain: "upsc.gov.in" },
  { name: "NTA", domain: "nta.ac.in" },
  { name: "MP e-Pravesh", domain: "epravesh.highereducation.mp.gov.in" },
  { name: "NSP Aid", domain: "scholarships.gov.in" },
];

export function BentoShowcase() {
  const [activeSpec, setActiveSpec] = useState("photo");
  const currentSpec = SPEC_TABS.find((t) => t.id === activeSpec) ?? SPEC_TABS[0];

  return (
    <section className="border-y border-[#0F4953]/10 bg-[#F9FCFB] py-20 sm:py-24">
      <div className="mx-auto max-w-[1284px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F98E6E]">
              WHY CHOOSE NETGURU
            </p>
            <h2 className="mt-2 font-display text-[clamp(30px,4vw,46px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0F4953]">
              Built Around Accuracy &amp; Trust
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#0F4953]/75">
            Every section of our desk workflow prevents upload errors, fake mirror redirects, and
            last-minute rejections.
          </p>
        </div>

        {/* Asymmetric 4-Tile Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Tile 1: Interactive Pre-Flight Spec Checker */}
          <div className="min-w-0 overflow-hidden rounded-[28px] border border-[#0F4953]/12 bg-[#CBF5EF]/45 p-5 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F9FCFB] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#0F4953]">
                <FileCheck2 className="h-3.5 w-3.5 text-[#F98E6E]" />
                INTERACTIVE SPEC CHECKER
              </span>

              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Document spec checker">
                {SPEC_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSpec === tab.id}
                    onClick={() => setActiveSpec(tab.id)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                      activeSpec === tab.id
                        ? "bg-[#0F4953] text-[#F9FCFB]"
                        : "bg-[#F9FCFB]/80 text-[#0F4953] hover:bg-[#F9FCFB]"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-4 rounded-2xl border border-[#0F4953]/10 bg-[#F9FCFB] p-5 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F4953]/60">
                  Target Dimensions
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[#0F4953]">
                  {currentSpec.dimensions}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F4953]/60">
                  File Size Limit
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[#F98E6E]">
                  {currentSpec.fileSize}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0F4953]/60">
                  Format
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[#0F4953]">
                  {currentSpec.format}
                </p>
              </div>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#0F4953]/80">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4953]" />
              <span>{currentSpec.tip}</span>
            </p>
          </div>

          {/* Tile 2: Privacy Hygiene */}
          <div className="flex min-w-0 flex-col justify-between rounded-[28px] border border-[#0F4953]/12 bg-[#FFCFD2]/55 p-6 text-[#0F4953] sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F4953] text-[#F9FCFB]">
                <ShieldCheck className="h-6 w-6 text-[#CBF5EF]" />
              </span>
              <span className="rounded-full bg-[#F9FCFB] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">
                PRIVACY HYGIENE
              </span>
            </div>

            <div className="mt-8">
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
                Zero Aadhaar Web Storage
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0F4953]/85">
                Sensitive identity documents, Aadhaar numbers, and portal passwords are never
                collected or persisted in this web interface.
              </p>
            </div>
          </div>

          {/* Tile 3: AnimatedStatCounter */}
          <div className="flex min-w-0 flex-col justify-between rounded-[28px] bg-[#0F4953] p-6 text-[#F9FCFB] sm:p-7 lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CBF5EF]">
              PLATFORM COVERAGE
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-6">
              {[
                { to: 7, suffix: "", label: "Service Verticals", accent: "text-[#CBF5EF]" },
                { to: 20, suffix: "+", label: "Verified Portals", accent: "text-[#F98E6E]" },
                { to: 15, suffix: "+", label: "Guided Workflows", accent: "text-[#FFCFD2]" },
                { to: 5, suffix: "", label: "Exam Streams", accent: "text-[#F9FCFB]" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dd className={`font-display text-4xl font-bold leading-none ${stat.accent}`}>
                    <CountUp to={stat.to} suffix={stat.suffix} mode="roll" easing="easeOut" duration={1.1} />
                  </dd>
                  <dt className="mt-1.5 text-xs text-[#CBF5EF]/80">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Tile 4: InfiniteMarquee of Official Portals */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-[28px] border border-[#0F4953]/12 bg-[#F9FCFB] p-6 shadow-xs sm:p-7 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#CBF5EF] px-3 py-1 font-mono text-[11px] font-semibold text-[#0F4953]">
                  <GlobeLock className="h-3.5 w-3.5" />
                  OFFICIAL PORTALS ONLY
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-[#0F4953]">
                  Direct Routing to Authentic Government Domains
                </h3>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 overflow-hidden rounded-2xl border border-[#0F4953]/10 bg-[#CBF5EF]/30 py-3">
              <Marquee pauseOnHover className="p-0 [--duration:25s] [--gap:0.75rem]">
                {VERIFIED_DOMAINS.map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-full border border-[#0F4953]/12 bg-[#F9FCFB] px-4 py-1.5 font-mono text-xs text-[#0F4953]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#F98E6E]" />
                    <span className="font-bold">{item.name}</span>
                    <span className="text-[#0F4953]/65">{item.domain}</span>
                  </span>
                ))}
              </Marquee>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
