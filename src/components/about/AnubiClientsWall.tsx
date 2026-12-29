import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface PortalLogoItem {
  id: string;
  name: string;
  accent: string;
}

const PORTAL_LOGOS: PortalLogoItem[] = [
  { id: "mponline", name: "MPOnline", accent: "#2461FF" },
  { id: "mpesb", name: "MPESB", accent: "#FF6B00" },
  { id: "ssc-otr", name: "SSC · OTR", accent: "#0EA5E9" },
  { id: "upsc", name: "UPSC", accent: "#8060F5" },
  { id: "nta-jee", name: "NTA · JEE", accent: "#10B981" },
  { id: "neet-ug", name: "NEET · UG", accent: "#F1601F" },
  { id: "cuet", name: "CUET", accent: "#E14B76" },
  { id: "e-pravesh", name: "e-Pravesh", accent: "#2461FF" },
  { id: "nsp-aid", name: "NSP · Aid", accent: "#00BB7F" },
  { id: "mptaas", name: "MPTAAS", accent: "#D99A6C" },
];

export interface AnubiClientsWallProps {
  desktopCount?: number;
  mobileCount?: number;
  breakpoint?: number;
  intervalSec?: number;
  staggerMs?: number;
  inDuration?: number;
  outDuration?: number;
  blurPx?: number;
  slideDistance?: number;
  direction?: "up" | "down";
}

/**
 * Exact React + motion/react replica of https://logoblur.framer.website/
 * (Logo Blur Carousel) displaying NetGuru's 10 verified conducting bodies.
 */
export function AnubiClientsWall({
  desktopCount = 5,
  mobileCount = 3,
  breakpoint = 530,
  intervalSec = 2,
  staggerMs = 180,
  inDuration = 0.5,
  outDuration = 0.4,
  blurPx = 8,
  slideDistance = 60,
  direction = "up",
}: AnubiClientsWallProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement>(null);

  const [containerWidth, setContainerWidth] = useState(1200);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = containerRef.current;
    let observer: IntersectionObserver | undefined;
    if (el && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => setIsInView(entry.isIntersecting),
        { rootMargin: "100px" }
      );
      observer.observe(el);
    }
    const onVisChange = () => setIsTabVisible(document.visibilityState !== "hidden");
    onVisChange();
    document.addEventListener("visibilitychange", onVisChange);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, []);

  const total = PORTAL_LOGOS.length;
  const visibleCount = Math.max(
    1,
    Math.min(containerWidth < breakpoint ? mobileCount : desktopCount, total)
  );

  const [slotIndices, setSlotIndices] = useState<number[]>(() =>
    Array.from({ length: desktopCount }, (_, i) => i % total)
  );

  const timersRef = useRef<number[]>([]);
  const shouldRotate = !prefersReduced && total > visibleCount && isInView && isTabVisible && !isHovered;

  useEffect(() => {
    if (!shouldRotate) return;

    const clearPending = () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };

    const intervalId = window.setInterval(() => {
      clearPending();
      for (let slot = 0; slot < visibleCount; slot++) {
        const timeoutId = window.setTimeout(() => {
          setSlotIndices((prev) => {
            const next = prev.slice();
            next[slot] = ((next[slot] ?? slot) + visibleCount) % total;
            return next;
          });
        }, slot * staggerMs);
        timersRef.current.push(timeoutId);
      }
    }, Math.max(0.5, intervalSec) * 1000);

    return () => {
      window.clearInterval(intervalId);
      clearPending();
    };
  }, [shouldRotate, visibleCount, total, intervalSec, staggerMs]);

  const dirSign = direction === "down" ? -1 : 1;
  const enterY = `${dirSign * slideDistance}%`;
  const exitY = `${-dirSign * slideDistance}%`;
  const inTransition = prefersReduced
    ? { duration: 0 }
    : { duration: inDuration, ease: "easeInOut" as const };
  const outTransition = prefersReduced
    ? { duration: 0 }
    : { duration: outDuration, ease: "easeInOut" as const };

  return (
    <section
      id="about-portals"
      aria-label="Verified Conducting Bodies"
      className="w-full"
    >
      <div
        ref={containerRef}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        className="mx-auto flex w-full max-w-[1020px] items-center justify-between gap-4 px-5 py-8 sm:gap-8 sm:px-8 sm:py-10"
      >
        {Array.from({ length: visibleCount }, (_, slotIdx) => {
          const item = PORTAL_LOGOS[(slotIndices[slotIdx] ?? slotIdx) % total];

          return (
            <motion.div
              key={slotIdx}
              initial={false}
              animate={{ filter: "grayscale(100%)", opacity: 0.62 }}
              whileHover={{ filter: "grayscale(0%)", opacity: 1 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="relative flex h-9 min-w-0 flex-1 items-center justify-center overflow-visible"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={item.id}
                  initial={
                    prefersReduced
                      ? false
                      : { y: enterY, opacity: 0, filter: `blur(${blurPx}px)` }
                  }
                  animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          y: exitY,
                          opacity: 0,
                          filter: `blur(${blurPx}px)`,
                          transition: outTransition,
                        }
                  }
                  transition={inTransition}
                  className="flex items-center justify-center gap-2 whitespace-nowrap select-none will-change-[transform,opacity,filter]"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: item.accent }}
                  />
                  <span className="font-display text-base font-semibold tracking-[-0.03em] text-[#393737] dark:text-[#F6F5F2] sm:text-xl">
                    {item.name}
                  </span>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
