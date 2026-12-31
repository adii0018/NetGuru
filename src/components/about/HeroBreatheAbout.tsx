import "./HeroBreatheAbout.css";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router-dom";

interface HeroCardData {
  id: string;
  tier: "outer" | "inner" | "center";
  side: "left" | "center" | "right";
  src: string;
  alt: string;
  caption: string;
  bgFallback: string;
  restY: number;
  scrollY: number;
  scrollX: string;
  scrollScale: number;
  scrollOpacity: number;
  enterX: number;
  enterDelay: number;
}

const BREATHE_CARDS: HeroCardData[] = [
  {
    id: "breathe-1",
    tier: "outer",
    side: "left",
    src: "/images/about/breathe-1.jpg",
    alt: "Organized NetGuru application checklists and ivory folders on sage linen",
    caption: "Checklist-First Filing",
    bgFallback: "#C9D3C4",
    restY: 56,
    scrollY: 82,
    scrollX: "-22%",
    scrollScale: 0.96,
    scrollOpacity: 0.74,
    enterX: 160,
    enterDelay: 0.36,
  },
  {
    id: "breathe-2",
    tier: "inner",
    side: "left",
    src: "/images/about/breathe-2.jpg",
    alt: "Indian university student preparing an admission form calmly at a sunlit desk",
    caption: "Student Admission Clarity",
    bgFallback: "#B4C2BA",
    restY: 28,
    scrollY: 42,
    scrollX: "-11%",
    scrollScale: 0.96,
    scrollOpacity: 0.78,
    enterX: 80,
    enterDelay: 0.24,
  },
  {
    id: "breathe-3",
    tier: "center",
    side: "center",
    src: "/images/about/breathe-3.jpg",
    alt: "NetGuru clean digital service desk with laptop, confirmation pages, and stoneware cup",
    caption: "Bhawarkua Service Desk",
    bgFallback: "#D9D0C1",
    restY: 0,
    scrollY: 0,
    scrollX: "0%",
    scrollScale: 1.14,
    scrollOpacity: 1,
    enterX: 0,
    enterDelay: 0.14,
  },
  {
    id: "breathe-4",
    tier: "inner",
    side: "right",
    src: "/images/about/breathe-4.jpg",
    alt: "Minimalist document scanner and crisp stacked printed forms on sage stone",
    caption: "200 DPI Document Prep",
    bgFallback: "#A9B9AE",
    restY: 28,
    scrollY: 42,
    scrollX: "11%",
    scrollScale: 0.96,
    scrollOpacity: 0.78,
    enterX: -80,
    enterDelay: 0.24,
  },
  {
    id: "breathe-5",
    tier: "outer",
    side: "right",
    src: "/images/about/breathe-5.jpg",
    alt: "Advisor handing an organized folder of verified application receipts across a bright counter",
    caption: "Verified Receipt Handoff",
    bgFallback: "#D2D8CB",
    restY: 56,
    scrollY: 82,
    scrollX: "22%",
    scrollScale: 0.96,
    scrollOpacity: 0.74,
    enterX: -160,
    enterDelay: 0.36,
  },
];

const LINE_1_WORDS = ["Room", "to", "apply,"];
const LINE_2_WORDS = ["room", "to", "succeed."];
const EASE_BREATHE = [0.16, 1, 0.3, 1] as const;

function BreatheArchCard({
  card,
  scrollYProgress,
  reducedMotion,
}: {
  card: HeroCardData;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  reducedMotion: boolean;
}) {
  const y = useTransform(scrollYProgress, [0, 1], [card.restY, card.scrollY]);
  const x = useTransform(scrollYProgress, [0, 1], ["0%", card.scrollX]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, card.scrollScale]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, card.scrollOpacity]);

  const slotClass =
    card.tier === "center"
      ? "hg-breathe-slot hg-breathe-slot-center"
      : card.tier === "inner"
        ? "hg-breathe-slot hg-breathe-slot-inner"
        : "hg-breathe-slot hg-breathe-slot-outer";

  return (
    <motion.div
      className={slotClass}
      initial={reducedMotion ? false : { opacity: 0, x: card.enterX, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: card.enterDelay, ease: EASE_BREATHE }}
    >
      <motion.div
        className="hg-breathe-card"
        style={
          reducedMotion
            ? { backgroundColor: card.bgFallback, transform: `translateY(${card.restY}px)` }
            : { backgroundColor: card.bgFallback, y, x, scale, opacity }
        }
      >
        <img
          src={card.src}
          alt={card.alt}
          loading={card.tier === "center" ? "eager" : "lazy"}
          className="hg-breathe-img"
        />
        <span className="hg-breathe-cap">{card.caption}</span>
      </motion.div>
    </motion.div>
  );
}

export function HeroBreatheAbout() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  return (
    <section ref={heroRef} className="hg-breathe-hero" aria-label="About NetGuru Hero">
      <div className="hg-breathe-wrap">
        <h1 className="hg-breathe-title">
          <span className="hg-breathe-line-1">
            {LINE_1_WORDS.map((word, idx) => (
              <motion.span
                key={`l1-${word}-${idx}`}
                className="inline-block origin-bottom-left"
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.72,
                  delay: idx * 0.06,
                  ease: EASE_BREATHE,
                }}
              >
                {word}
                {idx < LINE_1_WORDS.length - 1 ? "\u00A0" : ""}
              </motion.span>
            ))}
          </span>
          <span className="hg-breathe-line-2">
            {LINE_2_WORDS.map((word, idx) => (
              <motion.span
                key={`l2-${word}-${idx}`}
                className="inline-block origin-bottom-left"
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.72,
                  delay: (LINE_1_WORDS.length + idx) * 0.06,
                  ease: EASE_BREATHE,
                }}
              >
                {word}
                {idx < LINE_2_WORDS.length - 1 ? "\u00A0" : ""}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          className="hg-breathe-subtitle"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: EASE_BREATHE }}
        >
          Calm, specification-first online form filling, 200 DPI scanning, and verified
          portal guidance—from our Bhawarkua, Indore service desk.
        </motion.p>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.34, ease: EASE_BREATHE }}
        >
          <Link to="/contact" className="hg-breathe-btn">
            <span>Visit or Contact Desk</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="hg-breathe-arrow"
            >
              <path
                d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </motion.div>

        <div className="hg-breathe-row">
          {BREATHE_CARDS.map((card) => (
            <BreatheArchCard
              key={card.id}
              card={card}
              scrollYProgress={scrollYProgress}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
