import { CheckCircle2, ClipboardList, FileCheck2, ShieldCheck } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const STEPS = [
  {
    step: "01",
    title: "Select Workflow & Eligibility",
    desc: "Confirm official portal notifications, age/category criteria, and exact document checklists.",
    Icon: ClipboardList,
    pill: "bg-[#CBF5EF] text-[#0F4953]",
  },
  {
    step: "02",
    title: "Format Photos & PDFs",
    desc: "Resize passport photographs, signatures, and certificates to strict portal KB & DPI limits.",
    Icon: FileCheck2,
    pill: "bg-[#FFCFD2] text-[#0F4953]",
  },
  {
    step: "03",
    title: "Line-by-Line Audit",
    desc: "Verify spellings, roll numbers, category codes, and college choices before locking.",
    Icon: ShieldCheck,
    pill: "bg-[#F98E6E] text-[#0F4953]",
  },
  {
    step: "04",
    title: "Archive Receipt & Links",
    desc: "Receive clean confirmation PDFs and official portal tracking links for admit cards.",
    Icon: CheckCircle2,
    pill: "bg-[#CBF5EF] text-[#0F4953]",
  },
];

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 45%"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#0F4953] py-20 text-[#F9FCFB] sm:py-24">
      <div className="mx-auto max-w-[1284px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F98E6E]">
            HOW NETGURU WORKS
          </p>
          <h2 className="mt-3 font-display text-[clamp(30px,4vw,46px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#F9FCFB]">
            Four Calm Steps to{" "}
            <span className="font-serif italic text-[#CBF5EF]">Zero-Error</span> Submission
          </h2>
        </div>

        {/* Scroll-Animated Connecting SVG Line (Desktop) */}
        <div className="relative mt-16">
          <svg
            viewBox="0 0 1000 40"
            fill="none"
            className="pointer-events-none absolute top-9 right-12 left-12 hidden h-10 w-[calc(100%-6rem)] lg:block"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 20 C 180 2, 320 38, 500 20 C 680 2, 820 38, 1000 20"
              stroke="#CBF5EF"
              strokeOpacity="0.2"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <motion.path
              d="M0 20 C 180 2, 320 38, 500 20 C 680 2, 820 38, 1000 20"
              stroke="#F98E6E"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          </svg>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ step, title, desc, Icon, pill }) => (
              <motion.article
                key={step}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="relative z-10 flex flex-col rounded-[26px] border border-[#CBF5EF]/15 bg-[#0F4953] p-6 shadow-sm transition-colors hover:border-[#F98E6E]/65"
              >
                <div className="flex items-center justify-between">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${pill}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-[#F98E6E]">STEP {step}</span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-[#F9FCFB]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBF5EF]/80">{desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
