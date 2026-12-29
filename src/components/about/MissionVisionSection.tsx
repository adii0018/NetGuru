import {
  motion,
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react";

export interface StoryCardItem {
  id: string;
  title: string;
  text: string;
  image: {
    src: string;
    alt: string;
  };
  imageSide?: "auto" | "left" | "right";
}

const STORY_CARDS: StoryCardItem[] = [
  {
    id: "why-netguru",
    title: "Why NetGuru",
    text: "Every year, lakhs of students navigate complex government portals, strict photo-size rules, and tight exam deadlines. A single typo or rejected scan can cost an entire attempt. NetGuru exists to make every online filing calm, accurate, and error-free.",
    image: {
      src: "/images/hero-desk.jpg",
      alt: "NetGuru Online Services desk in Bhawarkua, Indore",
    },
    imageSide: "auto",
  },
  {
    id: "our-mission",
    title: "Our Mission",
    text: "To deliver specification-first form filling, verified official portal guidance, crisp 200 DPI scanning, and transparent counter support—so students and families complete MP Online, recruitment, and admission processes right the first time.",
    image: {
      src: "/images/workspace-study.jpg",
      alt: "Guided student application review and document verification",
    },
    imageSide: "left",
  },
  {
    id: "our-vision",
    title: "Our Vision",
    text: "To be Indore's most trusted neighborhood digital service partner—bridging citizen e-governance, entrance examinations, college admissions, and scholarship access with clarity, speed, and zero guesswork.",
    image: {
      src: "/images/cta-banner.jpg",
      alt: "NetGuru digital service centre assistance",
    },
    imageSide: "auto",
  },
];

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smoothstep = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function stops(v: number, ins: number[], outs: number[]) {
  if (v <= ins[0]) return outs[0];
  for (let i = 1; i < ins.length; i++) {
    if (v <= ins[i]) {
      const span = ins[i] - ins[i - 1] || 1;
      const t = (v - ins[i - 1]) / span;
      return outs[i - 1] + (outs[i] - outs[i - 1]) * smoothstep(t);
    }
  }
  return outs[outs.length - 1];
}

function buildPlateaus(count: number) {
  const hold = 0.6;
  const total = Math.max(1, count * hold + (count - 1));
  const ins = [0];
  const outs = [0];
  let cursor = hold;
  ins.push(cursor / total);
  outs.push(0);
  for (let i = 1; i < count; i++) {
    cursor += 1;
    ins.push(cursor / total);
    outs.push(i);
    cursor += hold;
    ins.push(cursor / total);
    outs.push(i);
  }
  return { ins, outs };
}

const slideOpacity = (d: number) =>
  d < 0 ? smoothstep(clamp((d + 0.65) / 0.5)) : 1 - smoothstep(clamp((d - 0.1) / 0.5));

const slideOffset = (d: number) => (d < 0 ? 28 * clamp((-d - 0.1) / 0.7) : 0);

function hasOverflowAncestor(el: HTMLElement | null): boolean {
  if (!el || typeof window === "undefined") return false;
  const isScrollable = (v: string) =>
    v === "hidden" || v === "auto" || v === "scroll" || v === "overlay";
  let parent = el.parentElement;
  while (parent && parent !== document.documentElement) {
    if (parent !== document.body) {
      const style = getComputedStyle(parent);
      if (isScrollable(style.overflowX) || isScrollable(style.overflowY)) {
        return true;
      }
    }
    parent = parent.parentElement;
  }
  return false;
}

interface CardContentProps {
  card: StoryCardItem;
  index: number;
  eyebrow: string;
  imageTop: boolean;
  imgShare: number;
  mobShare: number;
  stacked: boolean;
  inset: number;
  radius: number;
  pad: { t: number; r: number; b: number; l: number };
  hSize: number;
  bSize: number;
  hLH: number;
  bLH: number;
  titleBodyGap: number;
  imgTransform?: MotionValue<string>;
}

function CardContent({
  card,
  index,
  eyebrow,
  imageTop,
  imgShare,
  mobShare,
  stacked,
  inset,
  radius,
  pad,
  hSize,
  bSize,
  hLH,
  bLH,
  titleBodyGap,
  imgTransform,
}: CardContentProps) {
  const side =
    card.imageSide && card.imageSide !== "auto"
      ? card.imageSide
      : index % 2 === 0
        ? "right"
        : "left";

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: stacked ? "auto" : "100%",
        flexDirection: imageTop ? "column" : side === "right" ? "row-reverse" : "row",
      }}
    >
      <div
        style={{
          position: "relative",
          flex: imageTop ? `0 0 ${stacked ? "240px" : `${mobShare * 100}%`}` : `0 0 ${imgShare}%`,
          minHeight: stacked && !imageTop ? 360 : undefined,
          margin: imageTop ? `${inset}px ${inset}px 0` : inset,
          borderRadius: Math.max(0, radius - inset),
          overflow: "hidden",
          border: "1px solid var(--kbsc-border)",
          background: "var(--kbsc-bg)",
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            inset: imgTransform ? -32 : 0,
            transform: imgTransform,
            willChange: imgTransform ? "transform" : undefined,
          }}
        >
          <img
            src={card.image.src}
            alt={card.image.alt}
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              objectFit: "cover",
              objectPosition: "50% 50%",
            }}
          />
        </motion.div>
      </div>

      <div
        data-col="true"
        style={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          overflow: stacked ? "visible" : "auto",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
          padding: `${pad.t}px ${pad.r}px ${pad.b}px ${pad.l}px`,
        }}
      >
        {eyebrow ? (
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
            <span
              style={{
                color: "var(--kbsc-eyebrow)",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              {eyebrow}
            </span>
            <span
              aria-hidden="true"
              style={{
                flex: 1,
                height: 1,
                background: "var(--kbsc-line)",
                opacity: 0.16,
              }}
            />
          </div>
        ) : null}

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            paddingTop: eyebrow ? 24 : 0,
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                color: "var(--kbsc-heading)",
                lineHeight: hLH,
                fontWeight: 500,
                letterSpacing: "-0.04em",
                fontSize: hSize,
              }}
            >
              {card.title}
            </h2>
            <p
              style={{
                margin: `${titleBodyGap}px 0 0`,
                lineHeight: bLH,
                fontWeight: 400,
                color: "var(--kbsc-body)",
                maxWidth: "46ch",
                fontSize: bSize,
              }}
            >
              {card.text}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface AnimatedStoryCardProps {
  card: StoryCardItem;
  index: number;
  total: number;
  p: MotionValue<number>;
  enter: MotionValue<number>;
  active: boolean;
  reduced: boolean;
  cardW: number;
  cardH: number;
  imageTop: boolean;
  imgShare: number;
  mobShare: number;
  inset: number;
  radius: number;
  pad: { t: number; r: number; b: number; l: number };
  hSize: number;
  bSize: number;
  hLH: number;
  bLH: number;
  titleBodyGap: number;
  eyebrow: string;
  vertical: boolean;
}

function AnimatedStoryCard({
  card,
  index,
  total,
  p,
  enter,
  active,
  reduced,
  cardW,
  cardH,
  imageTop,
  imgShare,
  mobShare,
  inset,
  radius,
  pad,
  hSize,
  bSize,
  hLH,
  bLH,
  titleBodyGap,
  eyebrow,
  vertical,
}: AnimatedStoryCardProps) {
  const opacity = useTransform([p, enter], ([v, ent]: number[]) => slideOpacity(v - index) * ent);
  const transform = useTransform([p, enter], ([v, ent]: number[]) => {
    const d = v - index;
    const scale = 0.97 + 0.03 * (1 - Math.min(1, Math.abs(d)));
    const y = reduced ? 0 : (vertical ? 0 : slideOffset(d)) + (1 - ent) * 28;
    return `translate3d(0px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
  });
  const filter = useTransform([p, enter], ([v, ent]: number[]) => {
    if (reduced) return "none";
    const amount = (1 - slideOpacity(v - index)) * 3 + (1 - ent) * 4;
    return amount < 0.2 ? "none" : `blur(${amount.toFixed(1)}px)`;
  });
  const imgTransform = useTransform(p, (v) => {
    const shift = reduced ? 0 : clamp(-(v - index) * 28, -28, 28);
    return vertical
      ? `translate3d(0, ${shift.toFixed(2)}px, 0)`
      : `translate3d(${shift.toFixed(2)}px, 0, 0)`;
  });

  return (
    <motion.article
      aria-hidden={!active}
      aria-label={`${index + 1} of ${total}`}
      style={{
        flex: vertical ? "0 0 auto" : `0 0 ${cardW}px`,
        width: cardW,
        height: cardH,
        opacity,
        transform,
        filter,
        willChange: "transform, opacity",
        pointerEvents: active ? "auto" : "none",
        background: "var(--kbsc-card)",
        border: "1px solid var(--kbsc-border)",
        borderRadius: radius,
        overflow: "hidden",
      }}
    >
      <CardContent
        card={card}
        index={index}
        eyebrow={eyebrow}
        imageTop={imageTop}
        imgShare={imgShare}
        mobShare={mobShare}
        stacked={false}
        inset={inset}
        radius={radius}
        pad={pad}
        hSize={hSize}
        bSize={bSize}
        hLH={hLH}
        bLH={bLH}
        titleBodyGap={titleBodyGap}
        imgTransform={imgTransform}
      />
    </motion.article>
  );
}

/**
 * Exact React + motion/react replica of https://excited-badge-047946.framer.app/
 * (Framer Story Cards .kbsc / .kb-stage) adapted with NetGuru Story, Mission & Vision.
 */
export function MissionVisionSection({
  id = "about-featured",
  eyebrow = "Story",
  style,
}: {
  id?: string;
  eyebrow?: string;
  style?: CSSProperties;
}) {
  const reduced = Boolean(useReducedMotion());
  const rootRef = useRef<HTMLElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [containerW, setContainerW] = useState(1440);
  const [clientW, setClientW] = useState<number | null>(null);
  const [stageH, setStageH] = useState(900);
  const [hasClipParent, setHasClipParent] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => setClientW(document.documentElement.clientWidth || window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entry]) => setContainerW(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entry]) => setStageH(Math.round(entry.contentRect.height)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const t = window.setTimeout(() => {
      setHasClipParent(hasOverflowAncestor(stageRef.current || outerRef.current));
    }, 300);
    return () => window.clearTimeout(t);
  }, []);

  const width = clientW ? Math.min(containerW, clientW) : containerW;
  const stacked = hasClipParent || reduced;

  const isDesktop = width >= 960;
  const isMobile = width < 600;
  const isCompact = !stacked && stageH < 640;

  const maxWidth = 1280;
  const minHeight = 460;
  const maxHeight = 720;
  const gap = 24;
  const radius = 20;
  const inset = isMobile ? 12 : 16;

  const horizPad = isMobile ? 20 : 120;
  const vertPadBase = isMobile ? 60 : 120;
  const cardW = Math.max(240, Math.round(Math.min(width - horizPad * 2, maxWidth)));

  const widthRatio = clamp((width - 390) / 890);
  const headingSize = Math.round(lerp(36, 80, widthRatio));
  const bodySize = Math.round(lerp(16, 20, widthRatio));

  let vertPad = isCompact ? Math.min(vertPadBase, 28) : vertPadBase;
  let availH = stageH - vertPad * 2;
  if (availH < minHeight) {
    vertPad = Math.max(56, vertPad - (minHeight - availH) / 2);
    availH = stageH - vertPad * 2;
  }
  const cardH = Math.round(clamp(availH, 300, maxHeight));

  const padScale = (isDesktop || isMobile ? 1 : 0.75) * (isCompact ? 0.7 : 1);
  const baseTextPad = isMobile ? 24 : 44;
  const pad = {
    t: Math.round(baseTextPad * padScale),
    r: Math.round(baseTextPad * padScale),
    b: Math.round(baseTextPad * padScale),
    l: Math.round(baseTextPad * padScale),
  };

  const imageTop = !isDesktop && !(isCompact && width >= 600);
  const imgShare = isDesktop ? 46 : 40;
  const mobShare = isCompact ? 0.3 : isMobile ? 0.36 : 0.42;
  const hSize = isCompact ? Math.min(headingSize, Math.round(cardH * 0.15)) : headingSize;
  const hLH = isMobile ? 1.2 : 1;
  const bLH = isMobile ? 1.5 : 1.55;
  const titleBodyGap = isMobile ? 18 : 28;

  const plateaus = useMemo(() => buildPlateaus(STORY_CARDS.length), []);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const raw = useTransform(scrollYProgress, (v) => stops(v, plateaus.ins, plateaus.outs));
  const spring = useSpring(raw, { stiffness: 110, damping: 30, mass: 0.5 });
  const p = reduced ? raw : spring;

  useMotionValueEvent(p, "change", (v) => setActiveIdx(Math.round(v)));

  const stepH = useMotionValue(cardH + gap);
  useEffect(() => {
    stepH.set(cardH + gap);
  }, [cardH, stepH]);

  const stepW = useMotionValue(cardW + gap);
  useEffect(() => {
    stepW.set(cardW + gap);
  }, [cardW, stepW]);

  const vertical = !isMobile;
  const trackTransformV = useTransform([p, stepH], ([v, sh]: number[]) =>
    `translate3d(0, ${(-v * sh).toFixed(2)}px, 0)`
  );
  const trackTransformH = useTransform([p, stepW], ([v, sw]: number[]) =>
    `translate3d(${(-v * sw).toFixed(2)}px, 0, 0)`
  );

  const { scrollYProgress: enterRaw } = useScroll({
    target: outerRef,
    offset: ["start 90%", "start 35%"],
  });
  const staticOne = useMotionValue(1);
  const enter = stacked ? staticOne : enterRaw;

  const scrollPerCard = isMobile ? 80 : 100;
  const totalHeightVh = 100 + scrollPerCard * (STORY_CARDS.length - 1);

  return (
    <section
      id={id}
      ref={rootRef}
      role="region"
      aria-label="Highlights"
      className="kbsc relative w-full overflow-x-clip bg-[#f7f7f7] text-[#393737] [--kbsc-bg:#f7f7f7] [--kbsc-body:#6c6b6b] [--kbsc-border:rgba(18,20,17,0.12)] [--kbsc-card:#ffffff] [--kbsc-eyebrow:#393737] [--kbsc-heading:#121411] [--kbsc-line:#393737] dark:bg-[#111111] dark:text-[#F6F5F2] dark:[--kbsc-bg:#111111] dark:[--kbsc-body:#A4A29C] dark:[--kbsc-border:rgba(245,244,239,0.14)] dark:[--kbsc-card:#171719] dark:[--kbsc-eyebrow:#F6F5F2] dark:[--kbsc-heading:#F6F5F2] dark:[--kbsc-line:#F6F5F2]"
      style={{
        boxSizing: "border-box",
        ...style,
      }}
    >
      <style>{`
        .kbsc * { box-sizing: border-box; }
        .kbsc .kb-stage { height: 100vh; height: 100svh; }
        .kbsc [data-col]::-webkit-scrollbar { display: none; }
      `}</style>

      <div
        ref={outerRef}
        style={{
          position: "relative",
          height: stacked ? "auto" : `${totalHeightVh}vh`,
        }}
      >
        {stacked ? (
          <div style={{ position: "relative", padding: `${vertPad}px ${horizPad}px` }}>
            <div
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: isMobile ? 20 : 32,
              }}
            >
              {STORY_CARDS.map((card, i) => (
                <motion.article
                  key={card.id}
                  aria-label={`${i + 1} of ${STORY_CARDS.length}`}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  style={{
                    width: "100%",
                    maxWidth: cardW + 1,
                    background: "var(--kbsc-card)",
                    border: "1px solid var(--kbsc-border)",
                    borderRadius: radius,
                    overflow: "hidden",
                  }}
                >
                  <CardContent
                    card={card}
                    index={i}
                    eyebrow={eyebrow}
                    imageTop={imageTop}
                    imgShare={imgShare}
                    mobShare={mobShare}
                    stacked
                    inset={inset}
                    radius={radius}
                    pad={pad}
                    hSize={hSize}
                    bSize={bodySize}
                    hLH={hLH}
                    bLH={bLH}
                    titleBodyGap={titleBodyGap}
                  />
                </motion.article>
              ))}
            </div>
          </div>
        ) : (
          <div
            ref={stageRef}
            className="kb-stage"
            style={{
              position: "sticky",
              top: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "stretch",
              gap: isMobile ? 12 : 24,
              overflowX: "clip",
              overflowY: vertical ? "clip" : "visible",
            }}
          >
            {vertical ? (
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  width: cardW,
                  height: cardH,
                  margin: "0 auto",
                }}
              >
                <motion.div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: cardW,
                    display: "flex",
                    flexDirection: "column",
                    gap,
                    transform: trackTransformV,
                    willChange: "transform",
                  }}
                >
                  {STORY_CARDS.map((card, i) => (
                    <AnimatedStoryCard
                      key={card.id}
                      card={card}
                      index={i}
                      total={STORY_CARDS.length}
                      p={p}
                      enter={i === 0 ? enter : staticOne}
                      active={Math.abs(activeIdx - i) < 1}
                      reduced={reduced}
                      cardW={cardW}
                      cardH={cardH}
                      imageTop={imageTop}
                      imgShare={imgShare}
                      mobShare={mobShare}
                      inset={inset}
                      radius={radius}
                      pad={pad}
                      hSize={hSize}
                      bSize={bodySize}
                      hLH={hLH}
                      bLH={bLH}
                      titleBodyGap={titleBodyGap}
                      eyebrow={eyebrow}
                      vertical
                    />
                  ))}
                </motion.div>
              </div>
            ) : (
              <motion.div
                style={{
                  position: "relative",
                  zIndex: 1,
                  display: "flex",
                  gap,
                  transform: trackTransformH,
                  paddingLeft: Math.round((width - cardW) / 2),
                  width: "max-content",
                  willChange: "transform",
                }}
              >
                {STORY_CARDS.map((card, i) => (
                  <AnimatedStoryCard
                    key={card.id}
                    card={card}
                    index={i}
                    total={STORY_CARDS.length}
                    p={p}
                    enter={i === 0 ? enter : staticOne}
                    active={Math.abs(activeIdx - i) < 1}
                    reduced={reduced}
                    cardW={cardW}
                    cardH={cardH}
                    imageTop={imageTop}
                    imgShare={imgShare}
                    mobShare={mobShare}
                    inset={inset}
                    radius={radius}
                    pad={pad}
                    hSize={hSize}
                    bSize={bodySize}
                    hLH={hLH}
                    bLH={bLH}
                    titleBodyGap={titleBodyGap}
                    eyebrow={eyebrow}
                    vertical={false}
                  />
                ))}
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
