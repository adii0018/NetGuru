import {
  Bell,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Hash,
  Pin,
  Sparkles,
} from "lucide-react";
import { motion, type MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useRef, useState } from "react";

import { Reveal } from "@/components/arclight/Reveal";
import { cn } from "@/lib/utils";

const STEP_1_DOCS = [
  { name: "Aadhaar & Samagra", tag: "Identity", initials: "ID" },
  { name: "10th / 12th Marksheet", tag: "Academic", initials: "ED" },
  { name: "Photo & Signature", tag: "20–50 KB", initials: "KB" },
];

const INITIAL_PINS = [
  { id: "mp-online", label: "mp-online-certificates", pinned: true },
  { id: "govt-otr", label: "ssc-mpesb-otr-forms", pinned: false },
  { id: "nta-exams", label: "nta-jee-neet-cuet", pinned: false },
  { id: "e-pravesh", label: "mp-epravesh-counseling", pinned: false },
];

const STEP_3_CHECKS = [
  { id: "kb", label: "Photo & signature KB verified", defaultChecked: true },
  { id: "review", label: "Candidate reviewed all form fields", defaultChecked: true },
  { id: "receipt", label: "Download & print stamped receipt", defaultChecked: true },
];

function StickyOverlapCard({
  index,
  progress,
  range,
  targetScale,
  topClass,
  zClass,
  children,
}: {
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  topClass: string;
  zClass: string;
  children: ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const scale = useTransform(
    progress,
    range,
    prefersReduced ? [1, 1] : [1, targetScale]
  );
  const dimOpacity = useTransform(
    progress,
    range,
    prefersReduced ? [1, 1] : [1, index === 2 ? 1 : 0.82]
  );

  return (
    <li className={cn("lg:sticky", topClass, zClass)}>
      <motion.article
        style={{ scale, opacity: dimOpacity }}
        className="grid min-h-[430px] origin-top overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--card)] shadow-[0_28px_72px_-26px_rgba(0,0,0,0.55)] lg:grid-cols-12"
      >
        {children}
      </motion.article>
    </li>
  );
}

export function WorkflowStepsSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 15%", "end 85%"],
  });

  const [copied, setCopied] = useState(false);
  const [verifiedDocs, setVerifiedDocs] = useState(false);
  const [pins, setPins] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(INITIAL_PINS.map((p) => [p.id, p.pinned]))
  );
  const [checks, setChecks] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(STEP_3_CHECKS.map((c) => [c.id, c.defaultChecked]))
  );

  function handleCopy() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("https://netguru.desk/checklist/mp-online").catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function togglePin(id: string) {
    setPins((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function toggleCheck(id: string) {
    setChecks((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section id="workflow" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
      <Reveal className="max-w-[680px]">
        <h2 className="text-balance text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--foreground)]">
          Verified and submitted in one visit
        </h2>
        <p className="mt-4 text-base leading-[1.6] text-[var(--muted-foreground)] sm:text-[17px]">
          Three calm steps replace portal errors, wrong image sizes, and last-minute rejections.
        </p>
      </Reveal>

      <ol ref={listRef} className="mt-10 space-y-8 pb-4 lg:space-y-16 lg:pb-12">
        {/* STEP 01 */}
        <StickyOverlapCard
          index={0}
          progress={scrollYProgress}
          range={[0.05, 0.55]}
          targetScale={0.91}
          topClass="lg:top-22"
          zClass="z-10"
        >
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--muted)] font-mono text-xs font-medium text-[var(--muted-foreground)]">
                01
              </span>
              <h3 className="mt-8 text-[clamp(1.65rem,2.7vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--foreground)]">
                Prepare your documents
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
                Bring your originals or digital scans and verify eligibility rules for the exact
                official notification before opening any portal.
              </p>
            </div>

            <ul className="mt-8 space-y-3 text-sm text-[var(--muted-foreground)]">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>Clear pre-submission checklist for every form</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>Name &amp; date-of-birth cross-checked with ID</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>Zero unverified third-party mirror links</span>
              </li>
            </ul>
          </div>

          <div className="p-4 sm:p-6 lg:col-span-7">
            <div className="relative flex h-full min-h-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--field-base)] p-5 sm:p-8">
              <div
                aria-hidden="true"
                className="arc-grid-field pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
              />

              <div className="relative z-10 w-full max-w-[400px] rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-[0_26px_60px_-20px_rgba(0,0,0,0.6)]">
                <div className="absolute -top-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-medium text-[var(--foreground)] shadow-lg">
                  <Sparkles className="h-3 w-3 text-[var(--accent)]" />
                  <span>15+ services ready</span>
                </div>

                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                  Document Intake
                </p>

                <div className="mt-3 space-y-2">
                  {STEP_1_DOCS.map((doc) => (
                    <div
                      key={doc.name}
                      className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--muted)]/65 px-3 py-2 text-xs"
                    >
                      <span className="flex items-center gap-2.5 font-medium text-[var(--foreground)]">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] font-mono text-[9.5px] text-[var(--accent)]">
                          {doc.initials}
                        </span>
                        <span>{doc.name}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--muted-foreground)]">
                        <FileText className="h-3 w-3 opacity-60" />
                        {doc.tag}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--muted)]/40 px-3 py-2">
                  <span className="truncate font-mono text-[11px] text-[var(--muted-foreground)]">
                    netguru.desk/checklist/mp-online
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[11px] font-medium text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)]"
                  >
                    <Copy className="h-3 w-3" />
                    <span>{copied ? "Copied" : "Copy link"}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setVerifiedDocs((prev) => !prev)}
                  className="mt-3 flex h-9 w-full items-center justify-center rounded-xl bg-[var(--primary)] text-xs font-medium text-[var(--primary-foreground)] transition-transform active:scale-[0.99]"
                >
                  {verifiedDocs ? "3 documents ready ✓" : "Verify 3 documents"}
                </button>
              </div>
            </div>
          </div>
        </StickyOverlapCard>

        {/* STEP 02 */}
        <StickyOverlapCard
          index={1}
          progress={scrollYProgress}
          range={[0.4, 0.92]}
          targetScale={0.955}
          topClass="lg:top-27"
          zClass="z-20"
        >
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--muted)] font-mono text-xs font-medium text-[var(--muted-foreground)]">
                02
              </span>
              <h3 className="mt-8 text-[clamp(1.65rem,2.7vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--foreground)]">
                Format specs &amp; pin your portal
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
                Every photograph, signature crop, and PDF scan is resized cleanly to official KB
                and DPI specifications before portal entry.
              </p>
            </div>

            <ul className="mt-8 space-y-3 text-sm text-[var(--muted-foreground)]">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>Exact 20–50 KB photo &amp; 10–20 KB signature formatting</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>200 DPI legible category &amp; marksheet PDFs</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>Pin priority portals for multi-round counseling</span>
              </li>
            </ul>
          </div>

          <div className="p-4 sm:p-6 lg:col-span-7">
            <div className="relative flex h-full min-h-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--field-base)] p-5 sm:p-8">
              <div
                aria-hidden="true"
                className="arc-grid-field pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
              />

              <div className="relative z-10 w-full max-w-[400px] rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-[0_26px_60px_-20px_rgba(0,0,0,0.6)]">
                <div className="absolute -top-4 right-4 flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-medium text-[var(--foreground)] shadow-lg">
                  <span>Spec checklist</span>
                  <div className="h-1.5 w-14 overflow-hidden rounded-full bg-[var(--muted)]">
                    <div className="h-full w-[78%] rounded-full bg-[var(--accent)]" />
                  </div>
                  <span className="font-mono text-[11px] text-[var(--accent)]">14/18</span>
                </div>

                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                  Portal Queue
                </p>

                <div className="mt-3 space-y-2">
                  {INITIAL_PINS.map((item) => {
                    const isPinned = Boolean(pins[item.id]);
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--muted)]/60 px-3 py-2.5 text-xs"
                      >
                        <span className="flex items-center gap-2 font-medium text-[var(--foreground)]">
                          <Hash
                            className={cn(
                              "h-3.5 w-3.5",
                              isPinned ? "text-[var(--accent)]" : "text-[var(--muted-foreground)]"
                            )}
                          />
                          <span>{item.label}</span>
                        </span>
                        <button
                          type="button"
                          aria-pressed={isPinned}
                          onClick={() => togglePin(item.id)}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors duration-200",
                            isPinned
                              ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]"
                              : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                          )}
                        >
                          <Pin className="h-2.5 w-2.5" />
                          <span>{isPinned ? "Pinned" : "Pin"}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </StickyOverlapCard>

        {/* STEP 03 */}
        <StickyOverlapCard
          index={2}
          progress={scrollYProgress}
          range={[0.85, 1]}
          targetScale={1}
          topClass="lg:top-32"
          zClass="z-30"
        >
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--muted)] font-mono text-xs font-medium text-[var(--muted-foreground)]">
                03
              </span>
              <h3 className="mt-8 text-[clamp(1.65rem,2.7vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--foreground)]">
                Review, submit &amp; keep your receipt
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
                Preview every field on screen before final lock and leave with clean PDF and print
                confirmations for admit cards or counseling.
              </p>
            </div>

            <ul className="mt-8 space-y-3 text-sm text-[var(--muted-foreground)]">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>Candidate sign-off on preview before fee payment</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>Stamped acknowledgement &amp; application tracking ID</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>Ready for admit card &amp; seat allotment printouts</span>
              </li>
            </ul>
          </div>

          <div className="p-4 sm:p-6 lg:col-span-7">
            <div className="relative flex h-full min-h-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--field-base)] p-5 sm:p-8">
              <div
                aria-hidden="true"
                className="arc-grid-field pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
              />

              <div className="relative z-10 w-full max-w-[400px] rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-[0_26px_60px_-20px_rgba(0,0,0,0.6)]">
                <div className="absolute -top-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-medium text-[var(--foreground)] shadow-lg">
                  <Bell className="h-3 w-3 text-[var(--muted-foreground)]" />
                  <span>Admit card tracker saved</span>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/12 px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)]">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Verified Submit</span>
                </span>

                <h4 className="mt-3 text-base font-medium tracking-tight text-[var(--foreground)]">
                  Form verified and ready for final lock
                </h4>

                <div className="mt-1.5 flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--muted)] font-mono text-[9px] font-semibold text-[var(--foreground)]">
                    NG
                  </span>
                  <span>NetGuru Spec Desk · Official Portal Lock</span>
                </div>

                <div className="mt-4 space-y-2">
                  {STEP_3_CHECKS.map((item, idx) => {
                    const checked = Boolean(checks[item.id]);
                    const highlighted = idx === STEP_3_CHECKS.length - 1;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleCheck(item.id)}
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition-colors duration-200",
                          highlighted && checked
                            ? "border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)]"
                            : checked
                              ? "border-transparent bg-[var(--muted)]/45 text-[var(--foreground)]"
                              : "border-transparent bg-transparent text-[var(--muted-foreground)] hover:bg-[var(--muted)]/40"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors duration-200",
                            checked
                              ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                              : "border-[var(--border)] bg-transparent"
                          )}
                        >
                          {checked ? <Check className="h-3 w-3 stroke-[2.5]" /> : null}
                        </span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3.5 font-mono text-[11px] text-[var(--muted-foreground)]">
                  Verified in #mp-online · Tracking slip issued
                </p>
              </div>
            </div>
          </div>
        </StickyOverlapCard>
      </ol>
    </section>
  );
}
