import { GlobeLock, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

const DASHBOARD_SIGNALS = [
  { label: "State e-Governance", value: "MP Online & MPESB", tone: "bg-[#CBF5EF] text-[#0F4953]" },
  { label: "Central Recruitment", value: "SSC · UPSC · RRB", tone: "bg-[#F98E6E] text-[#0F4953]" },
  { label: "Admissions & Aid", value: "e-Pravesh · NSP · MPTAAS", tone: "bg-[#FFCFD2] text-[#0F4953]" },
];

export function DarkContrastHero() {
  return (
    <section className="relative overflow-hidden bg-[#0F4953] py-16 text-[#F9FCFB] sm:py-22">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#CBF5EF]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#F98E6E]/18 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1284px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CBF5EF]/25 bg-[#F9FCFB]/10 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CBF5EF]">
              <GlobeLock className="h-3.5 w-3.5 text-[#F98E6E]" />
              Official Portal Directory
            </span>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mt-5 font-display text-[clamp(36px,4.4vw,58px)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F9FCFB]"
            >
              Verified <span className="font-serif italic text-[#CBF5EF]">.gov.in</span> &amp;
              Recruitment Portals
            </motion.h1>

            <p className="mt-5 max-w-2xl text-[17px] leading-[1.7] text-[#CBF5EF]/85">
              Direct, authentic links to Madhya Pradesh and Central Government recruitment,
              scholarship, railway, banking, and university admission portals—with zero unverified
              mirror links.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-5">
            {DASHBOARD_SIGNALS.map((sig, idx) => (
              <motion.div
                key={sig.label}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                className="flex items-center justify-between rounded-2xl border border-[#CBF5EF]/18 bg-[#F9FCFB]/8 px-5 py-3.5 backdrop-blur-xs"
              >
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#CBF5EF]/75">
                    {sig.label}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-[#F9FCFB]">
                    {sig.value}
                  </p>
                </div>
                <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[10px] font-bold ${sig.tone}`}>
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
