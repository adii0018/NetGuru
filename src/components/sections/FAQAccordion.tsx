import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { SHOP_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    q: "Where is Netguru Online Services located in Indore?",
    a: `We are located at ${SHOP_DETAILS.address}. You can walk in during shop hours or call ${SHOP_DETAILS.phoneDisplay} before visiting.`,
  },
  {
    q: "What are your shop opening hours?",
    a: `${SHOP_DETAILS.hours.monSat}. On ${SHOP_DETAILS.hours.sunday}. Call ${SHOP_DETAILS.phoneDisplay} for urgent exam deadlines.`,
  },
  {
    q: "What are the main services available at the shop?",
    a: "We provide Online Form Filling & Apply Service (MP Online, govt exams, college admissions, scholarships), Xerox / Photocopy & document printing, and Domestic Money Transfer.",
  },
  {
    q: "Do charges and required documents stay the same for every form?",
    a: SHOP_DETAILS.disclaimer,
  },
  {
    q: "How can I send an enquiry or confirm my documents?",
    a: `Submit the enquiry form above, call ${SHOP_DETAILS.phoneDisplay}, or message us on WhatsApp so we can confirm the exact document checklist before you visit.`,
  },
];

export function FAQAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="border-b border-[var(--border)] bg-[var(--background)] py-20 sm:py-24">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <div className="text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)] dark:text-[var(--accent)]">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="mt-2 font-display text-[clamp(30px,4vw,44px)] font-bold tracking-[-0.03em] text-[var(--foreground)]">
            Clear Answers Before You Visit
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={cn(
                  "rounded-[22px] border transition-colors",
                  isOpen
                    ? "border-[var(--accent)]/45 bg-[var(--card)] shadow-sm"
                    : "border-[var(--border)] bg-[var(--card)]/75 hover:bg-[var(--card)]"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs font-bold text-[var(--accent-ink)] dark:text-[var(--accent)]">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-base font-bold text-[var(--foreground)]">
                      {item.q}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-ink)] transition-transform duration-200 dark:bg-[var(--accent)]/15 dark:text-[var(--accent)]",
                      isOpen && "rotate-45 bg-[var(--accent)] text-[var(--accent-foreground)] dark:bg-[var(--accent)] dark:text-[var(--accent-foreground)]"
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-[var(--border)] px-6 pt-3.5 pb-5 pl-14 text-sm leading-relaxed text-[var(--muted-foreground)]">
                        {item.a}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
