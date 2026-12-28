import { GraduationCap } from "lucide-react";
import { motion } from "motion/react";

const EXAM_TAGS = ["JEE Main", "NEET UG", "CUET", "UPSC CSE", "SSC CGL", "MPESB", "IBPS"];

export function AnimatedTypographyHero() {
  return (
    <section className="relative overflow-hidden border-b border-[#0F4953]/12 bg-[#FFCFD2]/45 py-16 sm:py-22">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full bg-[#CBF5EF] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-[1284px] px-5 sm:px-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#0F4953] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CBF5EF]">
          <GraduationCap className="h-3.5 w-3.5 text-[#F98E6E]" />
          <span>Entrance &amp; Competitive Streams</span>
        </div>

        <h1 className="mt-6 font-display text-[clamp(36px,5vw,64px)] font-bold leading-[1.06] tracking-[-0.035em] text-[#0F4953]">
          Prepare Documents Cleanly for{" "}
          <span className="font-serif italic underline decoration-[#F98E6E] decoration-4 underline-offset-8">
            National &amp; State Exams
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-[17px] leading-[1.7] text-[#0F4953]/80">
          Structured overview across Engineering, Medical, Government Recruitment, Banking, and
          University Entrance streams—always linked straight to official conducting bodies.
        </p>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {EXAM_TAGS.map((tag, idx) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.35 }}
              className="rounded-full border border-[#0F4953]/18 bg-[#F9FCFB] px-4 py-1.5 font-mono text-xs font-bold text-[#0F4953] shadow-2xs"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
