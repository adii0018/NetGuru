import { motion } from "motion/react";

import SplitText from "@/components/SplitText";
import { Button } from "@/components/ui/Button";

export function EditorialHero() {
  return (
    <section className="relative overflow-hidden border-b border-[#0F4953]/12 bg-[#F9FCFB] py-16 sm:py-22">
      <div className="mx-auto max-w-[1284px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFCFD2] px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F4953]">
              Our Story &amp; Standards
            </span>

            <h1 className="mt-5 font-display text-[clamp(36px,4.5vw,60px)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F4953]">
              <SplitText
                tag="span"
                text="Built for precision in a world of"
                splitType="words"
                effect="rise"
                trigger="load"
                textAlign="left"
                from={{ opacity: 0.3, y: 14 }}
                to={{ opacity: 1, y: 0 }}
                delay={18}
                duration={0.45}
                className="block"
              />
              <span className="font-serif italic text-[#0F4953] underline decoration-[#F98E6E] decoration-4 underline-offset-8">
                rushed online forms.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-[17.5px] leading-[1.75] text-[#0F4953]/80">
              Students and job aspirants often lose opportunities over blurry scans, wrong pixel
              dimensions, or unverified mirror links. NetGuru exists to replace guesswork with a
              calm, specification-checked digital service workflow.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button href="/services" variant="coral" size="md">
                Browse 7 Verticals
              </Button>
              <Button href="/contact" variant="outline" size="md">
                Talk to Our Desk
              </Button>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <motion.div
              initial={{ clipPath: "inset(8% 8% 8% 8% round 28px)", opacity: 0.7 }}
              animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[28px] border border-[#0F4953]/12 bg-[#CBF5EF] p-3 shadow-lg"
            >
              <img
                src="/images/hero-desk.jpg"
                alt="NetGuru advisor assisting a student with application accuracy"
                className="h-[340px] w-full rounded-[20px] object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.45 }}
              className="mt-4 rounded-2xl border border-[#0F4953]/12 bg-[#0F4953] p-5 text-[#F9FCFB] sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-[270px]"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F98E6E]">
                OUR PROMISE
              </p>
              <p className="mt-1.5 font-display text-sm font-semibold leading-relaxed">
                Every form checked field-by-field before final lock, with zero Aadhaar web
                retention.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
