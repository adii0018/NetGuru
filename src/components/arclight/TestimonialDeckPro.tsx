import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { Reveal } from "@/components/arclight/Reveal";
import { cn } from "@/lib/utils";

interface DeckTestimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  bg: string;
  rotate: number;
  zIndex: number;
}

const DECK_CARDS: DeckTestimonial[] = [
  {
    id: "rohan",
    quote:
      "“My SSC OTR photo and signature were resized to exact KB rules and submitted cleanly on the first try.”",
    name: "Rohan Patidar",
    role: "SSC CGL Aspirant · Indore",
    avatar: "/images/hero/face-2.jpg",
    bg: "#F3F3F3",
    rotate: -5,
    zIndex: 1,
  },
  {
    id: "ananya",
    quote:
      "“From JEE Main registration to MP e-Pravesh choice locking, every scan and slip was checked calmly.”",
    name: "Ananya Deshmukh",
    role: "B.Tech Applicant · Bhopal",
    avatar: "/images/hero/face-1.jpg",
    bg: "#E67E5E",
    rotate: 3,
    zIndex: 2,
  },
  {
    id: "meera",
    quote:
      "“Got my MP Domicile and Income certificates aligned with Samagra in a single desk visit without rework.”",
    name: "Meera Chouhan",
    role: "MP Online Applicant · Bhopal",
    avatar: "/images/hero/face-3.jpg",
    bg: "#99D1B7",
    rotate: -2,
    zIndex: 3,
  },
  {
    id: "kabir",
    quote:
      "“During NEET UG and CUET forms, they ensured my 200 DPI category PDF matched NTA rules cleanly.”",
    name: "Kabir Shrivastava",
    role: "NEET & CUET Candidate",
    avatar: "/images/hero/face-4.jpg",
    bg: "#B4B6DB",
    rotate: 4,
    zIndex: 4,
  },
  {
    id: "pooja",
    quote:
      "“College preference lists for e-Pravesh counseling were organized clearly with printed round slips.”",
    name: "Pooja Raghuwanshi",
    role: "UG Counseling · Vidisha",
    avatar: "/images/hero/card-1.jpg",
    bg: "#F4B183",
    rotate: -3,
    zIndex: 5,
  },
  {
    id: "harsh",
    quote:
      "“NSP scholarship renewal and NPCI Aadhaar seeding check were resolved smoothly in one afternoon.”",
    name: "Harshvardhan Joshi",
    role: "MPTAAS & NSP Scholar",
    avatar: "/images/hero/card-5.jpg",
    bg: "#F0D36D",
    rotate: 6,
    zIndex: 6,
  },
];

export function TestimonialDeckPro() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <Reveal delay={0.08} className="mt-16">
      <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center justify-center">
        <div
          role="list"
          aria-label="Applicant Testimonials Deck"
          className="no-scrollbar flex w-full snap-x snap-mandatory items-center justify-start gap-4 overflow-x-auto overflow-y-visible px-4 py-12 lg:justify-center lg:gap-0 lg:overflow-visible lg:px-0 lg:py-10"
        >
          {DECK_CARDS.map((card, idx) => {
            const isActive = activeId === card.id;

            return (
              <motion.article
                key={card.id}
                role="listitem"
                tabIndex={0}
                onMouseEnter={() => setActiveId(card.id)}
                onMouseLeave={() => setActiveId((prev) => (prev === card.id ? null : prev))}
                onFocus={() => setActiveId(card.id)}
                onBlur={() => setActiveId((prev) => (prev === card.id ? null : prev))}
                onClick={() => setActiveId((prev) => (prev === card.id ? null : card.id))}
                initial={false}
                animate={
                  prefersReduced
                    ? { rotate: card.rotate, y: 0, scale: 1 }
                    : isActive
                      ? { y: -26, scale: 1.09, rotate: 0 }
                      : { y: 0, scale: 1, rotate: card.rotate }
                }
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 24,
                  mass: 0.9,
                }}
                style={{
                  backgroundColor: card.bg,
                  zIndex: isActive ? 100 : card.zIndex,
                }}
                className={cn(
                  "flex h-[320px] w-[256px] shrink-0 cursor-pointer snap-center flex-col justify-between rounded-[28px] p-[29px] text-left select-none outline-none will-change-transform focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                  idx > 0 && "lg:-ml-[100px]"
                )}
              >
                <p className="text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-[#000000]">
                  {card.quote}
                </p>

                <div className="mt-4 flex items-center gap-2.5">
                  <img
                    src={card.avatar}
                    alt={card.name}
                    loading="lazy"
                    className="h-[44px] w-[44px] shrink-0 rounded-full object-cover object-top"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#000000]">
                      {card.name}
                    </p>
                    <p className="mt-1 truncate text-[12px] font-medium leading-[1.2] tracking-[-0.01em] text-[#2b2b2b]">
                      {card.role}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}
