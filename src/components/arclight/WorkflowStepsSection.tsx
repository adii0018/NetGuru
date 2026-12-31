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
import { type ReactNode, useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/arclight/Reveal";
import { cn } from "@/lib/utils";

const STEP_1_DOCS = [
  { id: "id", name: "Aadhaar & Samagra", tag: "Identity", initials: "ID" },
  { id: "ed", name: "10th / 12th Marksheet", tag: "Academic", initials: "ED" },
  { id: "kb", name: "Photo & Signature", tag: "20–50 KB", initials: "KB" },
] as const;

const INITIAL_PINS = [
  { id: "mp-online", label: "mp-online-certificates", pinned: true },
  { id: "govt-otr", label: "ssc-mpesb-otr-forms", pinned: true },
  { id: "nta-exams", label: "nta-jee-neet-cuet", pinned: false },
  { id: "e-pravesh", label: "mp-epravesh-counseling", pinned: false },
] as const;

const STEP_3_CHECKS = [
  { id: "kb", label: "Photo & signature KB verified", defaultChecked: true },
  { id: "review", label: "Candidate reviewed all form fields", defaultChecked: true },
  { id: "receipt", label: "Download & print stamped receipt", defaultChecked: true },
] as const;

interface StickyOverlapCardProps {
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  topClass: string;
  zClass: string;
  children: ReactNode;
}

function StickyOverlapCard({
  index,
  progress,
  range,
  targetScale,
  topClass,
  zClass,
  children,
}: StickyOverlapCardProps) {
  const prefersReduced = useReducedMotion();
  const scale = useTransform(
    progress,
    range,
    prefersReduced ? [1, 1] : [1, targetScale]
  );

  // Subtle dark scrim only on cards that tuck behind newer ones (keeps card surface 100% opaque).
  const overlayOpacity = useTransform(
    progress,
    range,
    prefersReduced || index === 2 ? [0, 0] : [0, 0.08]
  );

  return (
    <li className={cn("lg:sticky", topClass, zClass)}>
      <motion.article
        style={{ scale }}
        className="relative grid min-h-[420px] min-w-0 origin-top overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--card)] shadow-[0_20px_50px_-20px_rgba(18,22,32,0.12),0_4px_14px_-4px_rgba(18,22,32,0.06)] will-change-transform dark:shadow-[0_28px_72px_-26px_rgba(0,0,0,0.65)] lg:grid-cols-12"
      >
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-black"
        />
        {children}
      </motion.article>
    </li>
  );
}

export function WorkflowStepsSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 18%", "end 88%"],
  });

  const [copied, setCopied] = useState(false);
  const [verifiedDocs, setVerifiedDocs] = useState<Record<string, boolean>>({
    id: false,
    ed: false,
    kb: false,
  });
  const [pins, setPins] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(INITIAL_PINS.map((p) => [p.id, p.pinned]))
  );
  const [checks, setChecks] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(STEP_3_CHECKS.map((c) => [c.id, c.defaultChecked]))
  );

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const verifiedCount = STEP_1_DOCS.filter((d) => verifiedDocs[d.id]).length;
  const allDocsVerified = verifiedCount === STEP_1_DOCS.length;

  const pinnedCount = INITIAL_PINS.filter((p) => pins[p.id]).length;
  const pinPercent = Math.round((pinnedCount / INITIAL_PINS.length) * 100);

  const checkedCount = STEP_3_CHECKS.filter((c) => checks[c.id]).length;
  const allChecked = checkedCount === STEP_3_CHECKS.length;

  function handleCopy() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("https://netguru.desk/checklist/mp-online").catch(() => {});
    }
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
  }

  function toggleAllDocs() {
    const next = !allDocsVerified;
    setVerifiedDocs({ id: next, ed: next, kb: next });
  }

  function toggleSingleDoc(id: string) {
    setVerifiedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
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

      <ol ref={listRef} className="mt-10 space-y-6 pb-2 lg:space-y-12 lg:pb-8">
        {/* STEP 01 */}
        <StickyOverlapCard
          index={0}
          progress={scrollYProgress}
          range={[0.06, 0.52]}
          targetScale={0.94}
          topClass="lg:top-20"
          zClass="z-10"
        >
          <div className="flex min-w-0 flex-col justify-between p-5 sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--muted)] font-mono text-xs font-medium text-[var(--muted-foreground)]">
                01
              </span>
              <h3 className="mt-7 text-[clamp(1.6rem,2.7vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--foreground)]">
                Prepare your documents
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
                Bring your originals or digital scans and verify eligibility rules for the exact
                official notification before opening any portal.
              </p>
            </div>

            <ul className="mt-7 space-y-3 text-sm text-[var(--muted-foreground)]">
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

          <div className="min-w-0 p-3 sm:p-6 lg:col-span-7">
            <div className="relative flex h-full min-h-[340px] min-w-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--field-base)] p-3 sm:p-8">
              <div
                aria-hidden="true"
                className="arc-grid-field pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
              />

              <div className="relative z-10 w-full min-w-0 max-w-[410px] rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3.5 shadow-[0_16px_40px_-16px_rgba(18,22,32,0.14)] sm:p-5 dark:shadow-[0_26px_60px_-20px_rgba(0,0,0,0.65)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                    Document Intake
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--muted)]/70 px-3 py-1 text-[11px] font-medium text-[var(--foreground)]">
                    <Sparkles className="h-3 w-3 text-[var(--accent)]" />
                    <span>
                      {allDocsVerified ? "3/3 verified" : "15+ services ready"}
                    </span>
                  </span>
                </div>

                <div className="mt-3.5 space-y-2">
                  {STEP_1_DOCS.map((doc) => {
                    const isDone = Boolean(verifiedDocs[doc.id]);
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => toggleSingleDoc(doc.id)}
                        className={cn(
                          "flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border px-2.5 py-2.5 text-left text-xs transition-colors duration-200 sm:px-3",
                          isDone
                            ? "border-[var(--accent)]/40 bg-[var(--accent)]/8"
                            : "border-[var(--border)] bg-[var(--muted)]/60 hover:border-[var(--foreground)]/20"
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-2 font-medium text-[var(--foreground)] sm:gap-2.5">
                          <span
                            className={cn(
                              "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[9.5px] transition-colors",
                              isDone
                                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                                : "border-[var(--border)] bg-[var(--card)] text-[var(--accent)]"
                            )}
                          >
                            {isDone ? <Check className="h-3 w-3 stroke-[2.5]" /> : doc.initials}
                          </span>
                          <span className="truncate">{doc.name}</span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-[var(--muted-foreground)]">
                          <FileText className="h-3 w-3 opacity-60" />
                          {doc.tag}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex min-w-0 items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--muted)]/40 px-2.5 py-2 sm:px-3">
                  <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-[var(--muted-foreground)]">
                    netguru.desk/checklist/mp-online
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-[11px] font-medium text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] sm:px-2.5"
                  >
                    <Copy className="h-3 w-3" />
                    <span>{copied ? "Copied" : "Copy link"}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={toggleAllDocs}
                  className={cn(
                    "mt-3 flex min-h-9 w-full items-center justify-center rounded-xl px-3 py-2 text-center text-xs leading-snug font-medium transition-all active:scale-[0.99]",
                    allDocsVerified
                      ? "border border-[var(--accent)]/40 bg-[var(--accent)]/15 text-[var(--foreground)]"
                      : "bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90"
                  )}
                >
                  {allDocsVerified
                    ? "All 3 documents ready ✓"
                    : `Verify ${STEP_1_DOCS.length - verifiedCount} remaining document${STEP_1_DOCS.length - verifiedCount === 1 ? "" : "s"}`}
                </button>
              </div>
            </div>
          </div>
        </StickyOverlapCard>

        {/* STEP 02 */}
        <StickyOverlapCard
          index={1}
          progress={scrollYProgress}
          range={[0.42, 0.9]}
          targetScale={0.97}
          topClass="lg:top-24"
          zClass="z-20"
        >
          <div className="flex min-w-0 flex-col justify-between p-5 sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--muted)] font-mono text-xs font-medium text-[var(--muted-foreground)]">
                02
              </span>
              <h3 className="mt-7 text-[clamp(1.6rem,2.7vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--foreground)]">
                Format specs &amp; pin your portal
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
                Every photograph, signature crop, and PDF scan is resized cleanly to official KB
                and DPI specifications before portal entry.
              </p>
            </div>

            <ul className="mt-7 space-y-3 text-sm text-[var(--muted-foreground)]">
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

          <div className="min-w-0 p-3 sm:p-6 lg:col-span-7">
            <div className="relative flex h-full min-h-[340px] min-w-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--field-base)] p-3 sm:p-8">
              <div
                aria-hidden="true"
                className="arc-grid-field pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
              />

              <div className="relative z-10 w-full min-w-0 max-w-[410px] rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3.5 shadow-[0_16px_40px_-16px_rgba(18,22,32,0.14)] sm:p-5 dark:shadow-[0_26px_60px_-20px_rgba(0,0,0,0.65)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                    Portal Queue
                  </p>
                  <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--muted)]/70 px-3 py-1 text-[11px] font-medium text-[var(--foreground)]">
                    <span>Pinned</span>
                    <div className="h-1.5 w-12 overflow-hidden rounded-full bg-[var(--border)]">
                      <div
                        style={{ width: `${pinPercent}%` }}
                        className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-300"
                      />
                    </div>
                    <span className="font-mono text-[11px] text-[var(--accent-ink)] dark:text-[var(--accent)]">
                      {pinnedCount}/{INITIAL_PINS.length}
                    </span>
                  </div>
                </div>

                <div className="mt-3.5 space-y-2">
                  {INITIAL_PINS.map((item) => {
                    const isPinned = Boolean(pins[item.id]);
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--muted)]/60 px-3 py-2.5 text-xs"
                      >
                        <span className="flex min-w-0 items-center gap-2 font-medium text-[var(--foreground)]">
                          <Hash
                            className={cn(
                              "h-3.5 w-3.5 shrink-0",
                              isPinned ? "text-[var(--accent)]" : "text-[var(--muted-foreground)]"
                            )}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <button
                          type="button"
                          aria-pressed={isPinned}
                          onClick={() => togglePin(item.id)}
                          className={cn(
                            "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors duration-200",
                            isPinned
                              ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent-ink)] dark:text-[var(--accent)]"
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
          topClass="lg:top-28"
          zClass="z-30"
        >
          <div className="flex min-w-0 flex-col justify-between p-5 sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--muted)] font-mono text-xs font-medium text-[var(--muted-foreground)]">
                03
              </span>
              <h3 className="mt-7 text-[clamp(1.6rem,2.7vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--foreground)]">
                Review, submit &amp; keep your receipt
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
                Preview every field on screen before final lock and leave with clean PDF and print
                confirmations for admit cards or counseling.
              </p>
            </div>

            <ul className="mt-7 space-y-3 text-sm text-[var(--muted-foreground)]">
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

          <div className="min-w-0 p-3 sm:p-6 lg:col-span-7">
            <div className="relative flex h-full min-h-[340px] min-w-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--field-base)] p-3 sm:p-8">
              <div
                aria-hidden="true"
                className="arc-grid-field pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
              />

              <div className="relative z-10 w-full min-w-0 max-w-[410px] rounded-2xl border border-[var(--border)] bg-[var(--card)] p-3.5 shadow-[0_16px_40px_-16px_rgba(18,22,32,0.14)] sm:p-5 dark:shadow-[0_26px_60px_-20px_rgba(0,0,0,0.65)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/12 px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-ink)] dark:text-[var(--accent)]">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>{allChecked ? "Verified Submit" : `${checkedCount}/3 Checked`}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--muted)]/70 px-3 py-1 text-[11px] font-medium text-[var(--foreground)]">
                    <Bell className="h-3 w-3 text-[var(--muted-foreground)]" />
                    <span>Admit card tracker</span>
                  </span>
                </div>

                <h4 className="mt-3.5 text-base font-medium tracking-tight text-[var(--foreground)]">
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
                              ? "border-transparent bg-[var(--muted)]/50 text-[var(--foreground)]"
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
                  {allChecked
                    ? "Verified in #mp-online · Tracking slip issued"
                    : "Tap remaining checks before final portal lock"}
                </p>
              </div>
            </div>
          </div>
        </StickyOverlapCard>
      </ol>
    </section>
  );
}
