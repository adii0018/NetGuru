import {
  CheckCircle2,
  FileCheck2,
  Hash,
  Headphones,
  Lock,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/arclight/Reveal";
import { openCommandPalette } from "@/lib/command";
import { SHOP_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const CHANNEL_ROWS = [
  { name: "online-form-filling", count: "MP Online · Govt", active: true },
  { name: "xerox-photocopy", count: "Print · Scan", active: false },
  { name: "domestic-money-transfer", count: "Instant Slip", active: false },
  { name: "entrance-examination-forms", count: "JEE · NEET · CUET", active: false },
  { name: "admissions-scholarships", count: "e-Pravesh · NSP", active: false },
];

const PRIVACY_TOGGLES = [
  { id: "preview", label: "Candidate screen preview", defaultOn: true },
  { id: "spec", label: "Exact KB & DPI resizing", defaultOn: true },
  { id: "mirror", label: "Block third-party mirrors", defaultOn: true },
  { id: "purge", label: "Auto-purge temporary scans", defaultOn: false },
];

export function FeaturesBento() {
  const [toggles, setToggles] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(PRIVACY_TOGGLES.map((t) => [t.id, t.defaultOn]))
  );

  function toggleSetting(id: string) {
    setToggles((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section id="features" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
      <Reveal className="max-w-[700px]">
        <h2 className="text-balance text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--foreground)]">
          Online form filling, xerox &amp; money transfer in Bhawarkua
        </h2>
        <p className="mt-4 text-base leading-[1.6] text-[var(--muted-foreground)] sm:text-[17px]">
          {SHOP_DETAILS.disclaimer}
        </p>
      </Reveal>

      {/* Row 1: 2 Wide Cards */}
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {/* Card 1: A vertical for every official portal */}
        <Reveal delay={0.04}>
          <article className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-7">
            <div>
              <h3 className="text-xl font-medium leading-snug tracking-[-0.02em] text-[var(--foreground)]">
                A dedicated desk for every portal
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-[var(--muted-foreground)]">
                MP Online certificates, central recruitment OTRs, entrance tests, and university
                registrations stay organized cleanly by portal rules.
              </p>
            </div>

            <div className="arc-grid-field mt-6 rounded-2xl border border-[var(--border)] p-4">
              <div className="space-y-2 [mask-image:linear-gradient(to_bottom,black_66%,transparent)]">
                {CHANNEL_ROWS.map((row) => (
                  <div
                    key={row.name}
                    className={cn(
                      "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs transition-colors duration-200 hover:bg-[var(--muted)]",
                      row.active
                        ? "border-[var(--accent)]/40 bg-[var(--card)] text-[var(--foreground)]"
                        : "border-[var(--border)] bg-[var(--card)]/75 text-[var(--muted-foreground)]"
                    )}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <Hash className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>{row.name}</span>
                    </span>
                    <span className="rounded-full bg-[var(--muted)] px-2 py-0.5 font-mono text-[10px]">
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </Reveal>

        {/* Card 2: Specifications that stay crystal clear */}
        <Reveal delay={0.1}>
          <article className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-7">
            <div>
              <h3 className="text-xl font-medium leading-snug tracking-[-0.02em] text-[var(--foreground)]">
                Specs checked before any upload
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-[var(--muted-foreground)]">
                Photo KB limits, white-background signatures, and 200 DPI PDF scans are verified
                before your form ever touches the final submit button.
              </p>
            </div>

            <div className="arc-grid-field mt-6 rounded-2xl border border-[var(--border)] p-4">
              <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--foreground)]">
                    Candidate Document Thread
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)]/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)]">
                    <CheckCircle2 className="h-3 w-3" />
                    200 DPI · Verified
                  </span>
                </div>
                <div className="space-y-2.5 border-l-2 border-[var(--accent)]/40 pl-3 text-xs">
                  <div>
                    <span className="font-medium text-[var(--foreground)]">Passport Photo</span>{" "}
                    <span className="text-[var(--muted-foreground)]">— resized to 38 KB (JPEG)</span>
                  </div>
                  <div>
                    <span className="font-medium text-[var(--foreground)]">Signature Scan</span>{" "}
                    <span className="text-[var(--muted-foreground)]">— cropped cleanly to 16 KB</span>
                  </div>
                  <div>
                    <span className="font-medium text-[var(--foreground)]">Category PDF</span>{" "}
                    <span className="text-[var(--muted-foreground)]">
                      — legible 195 KB, ready for NTA/SSC
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>

      {/* Row 2: 3 Cards */}
      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {/* Card 3: Find any portal in seconds (Blinking Caret + Mark Highlights) */}
        <Reveal delay={0.06}>
          <article className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6">
            <div>
              <h3 className="text-xl font-medium leading-snug tracking-[-0.02em] text-[var(--foreground)]">
                Find any portal in seconds
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-[var(--muted-foreground)]">
                Jump straight to verified MP Online, recruitment, exam, or scholarship guides using
                instant search.
              </p>
            </div>

            <div className="arc-grid-field mt-6 rounded-2xl border border-[var(--border)] p-3.5">
              <button
                type="button"
                onClick={openCommandPalette}
                className="flex w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-left text-xs transition-colors hover:border-[var(--foreground)]/25"
              >
                <span className="flex items-center gap-2 text-[var(--foreground)]">
                  <Search className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="inline-flex items-center">
                    mpesb patwari
                    <span
                      aria-hidden="true"
                      className="animate-caret ml-0.5 inline-block h-3.5 w-[1.5px] bg-[var(--accent)]"
                    />
                  </span>
                </span>
                <kbd className="font-mono text-[10px] text-[var(--muted-foreground)]">⌘K</kbd>
              </button>

              <div className="mt-2.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between rounded-lg bg-[var(--card)] px-2.5 py-2">
                  <span className="font-medium">
                    <mark className="rounded bg-[var(--accent-soft)] px-1 text-[var(--accent-ink)]">
                      MPESB
                    </mark>{" "}
                    State Recruitment
                  </span>
                  <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                    esb.mp.gov.in
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[var(--card)]/75 px-2.5 py-2 text-[var(--muted-foreground)]">
                  <span>
                    <mark className="rounded bg-[var(--accent-soft)] px-1 text-[var(--accent-ink)]">
                      MP
                    </mark>{" "}
                    Domicile &amp; Income
                  </span>
                  <span className="font-mono text-[10px]">mponline.gov.in</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[var(--card)]/75 px-2.5 py-2 text-[var(--muted-foreground)]">
                  <span>JEE Main / NEET (NTA)</span>
                  <span className="font-mono text-[10px]">nta.ac.in</span>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Card 4: Guided counseling & review (Animated 3-Bar Equalizer + Speaking Ring) */}
        <Reveal delay={0.12}>
          <article className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6">
            <div>
              <h3 className="text-xl font-medium leading-snug tracking-[-0.02em] text-[var(--foreground)]">
                Guided 1-on-1 desk review
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-[var(--muted-foreground)]">
                Walk through e-Pravesh college choice filling, OTR checks, and scholarship renewals
                with live desk guidance.
              </p>
            </div>

            <div className="arc-grid-field mt-6 rounded-2xl border border-[var(--border)] p-3.5">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
                      <Headphones className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[var(--foreground)]">
                        Counseling in #e-pravesh
                      </p>
                      <p className="font-mono text-[10px] tabular-nums text-[var(--muted-foreground)]">
                        UG/PG Rounds · 12:04
                      </p>
                    </div>
                  </div>

                  {/* Animated 3-Bar Equalizer Badge */}
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-2.5 py-1 text-[10px] font-medium text-[var(--accent-foreground)]">
                    <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                      <span
                        className="animate-equalize w-[2px] origin-bottom rounded-full bg-current"
                        style={{ height: "11px", animationDelay: "0ms" }}
                      />
                      <span
                        className="animate-equalize w-[2px] origin-bottom rounded-full bg-current"
                        style={{ height: "11px", animationDelay: "-300ms" }}
                      />
                      <span
                        className="animate-equalize w-[2px] origin-bottom rounded-full bg-current"
                        style={{ height: "11px", animationDelay: "-600ms" }}
                      />
                    </span>
                    <span>Live</span>
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                  <div className="flex items-center -space-x-2">
                    <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--muted)] font-mono text-[10px] font-medium ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--card)]">
                      AS
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--card)] bg-[var(--muted)] font-mono text-[10px] font-medium">
                      PV
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--card)] bg-[var(--muted)] font-mono text-[10px] font-medium">
                      RT
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--card)] bg-[var(--accent)] font-mono text-[10px] font-semibold text-[var(--accent-foreground)]">
                      +2
                    </span>
                  </div>
                  <span className="flex items-center gap-1 font-mono text-[10px] text-[var(--muted-foreground)]">
                    <FileCheck2 className="h-3 w-3 text-[var(--accent)]" />
                    Receipt ready
                  </span>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Card 5: Private & verified by default (4 Interactive Toggles with Cubic-Bezier Glide) */}
        <Reveal delay={0.18} className="md:col-span-2 lg:col-span-1">
          <article className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6">
            <div>
              <h3 className="text-xl font-medium leading-snug tracking-[-0.02em] text-[var(--foreground)]">
                Private &amp; verified by default
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-[var(--muted-foreground)]">
                Respectful document hygiene with official-only routing and zero unnecessary scan
                retention.
              </p>
            </div>

            <div className="arc-grid-field mt-6 rounded-2xl border border-[var(--border)] p-3.5">
              <div className="space-y-2">
                {PRIVACY_TOGGLES.map((item) => {
                  const isOn = Boolean(toggles[item.id]);
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2"
                    >
                      <span className="flex items-center gap-2 text-xs font-medium text-[var(--foreground)]">
                        {item.id === "purge" ? (
                          <Lock className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
                        ) : (
                          <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
                        )}
                        <span>{item.label}</span>
                      </span>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={isOn}
                        aria-label={item.label}
                        onClick={() => toggleSetting(item.id)}
                        className="group relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full bg-[var(--foreground)]/15 transition-colors duration-200 aria-checked:bg-[var(--accent)]"
                      >
                        <span className="inline-block h-3.5 w-3.5 translate-x-1 rounded-full bg-white shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-aria-checked:translate-x-4.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
