import { ArrowUpRight, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { Reveal } from "@/components/arclight/Reveal";
import { SHOP_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    q: "Where is Netguru Online Services located in Indore?",
    a: `We are located at ${SHOP_DETAILS.address}. Call ${SHOP_DETAILS.phoneDisplay} before visiting if you want to confirm required documents.`,
  },
  {
    q: "What are your shop opening hours?",
    a: `${SHOP_DETAILS.hours.monSat}, and ${SHOP_DETAILS.hours.sunday}.`,
  },
  {
    q: "What core services do you provide?",
    a: "We provide Online Form Filling & Apply Service (MP Online, government recruitment, entrance exams, e-Pravesh admissions, scholarships), Xerox / Photocopy Service, and Domestic Money Transfer.",
  },
  {
    q: "What are the charges and required documents?",
    a: SHOP_DETAILS.disclaimer,
  },
  {
    q: "Do you resize photos, signatures, and PDFs to exact portal rules?",
    a: "Yes. Every portal (SSC, MPESB, UPSC, NTA, e-Pravesh) enforces strict KB, pixel dimension, and 200 DPI clarity rules. We resize and verify every file before uploading.",
  },
  {
    q: "Can I review all details before final form lock and payment?",
    a: "Always. Before final submission or fee payment, every filled field—name spelling, date of birth, category, exam city, or choice order—is reviewed on screen with you.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Sticky Heading */}
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <h2 className="text-balance text-[clamp(2rem,4vw,3.15rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--foreground)]">
              Questions, answered
            </h2>
            <p className="mt-4 max-w-[360px] text-base leading-[1.6] text-[var(--muted-foreground)]">
              Clear answers on documents, upload specs, official portals, and desk workflows.
            </p>
            <Link
              to="/contact"
              className="group mt-5 inline-flex items-center gap-1 text-sm font-medium text-[var(--foreground)] underline decoration-[var(--border)] underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
            >
              <span>Message the NetGuru desk</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>

        {/* Right Collapsible Cards */}
        <ul className="space-y-3 lg:col-span-7">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <li key={item.q}>
                <Reveal delay={idx * 0.04}>
                  <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] transition-colors">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left"
                    >
                      <span className="text-[15px] font-medium tracking-[-0.015em] text-[var(--foreground)]">
                        {item.q}
                      </span>
                      <span
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] transition-[rotate,background-color,color] duration-300",
                          isOpen
                            ? "rotate-45 bg-[var(--foreground)] text-[var(--background)]"
                            : "bg-[var(--muted)] text-[var(--foreground)]"
                        )}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          role="region"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-[var(--border)] px-5 py-4 text-sm leading-[1.65] text-[var(--muted-foreground)]">
                            {item.a}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
