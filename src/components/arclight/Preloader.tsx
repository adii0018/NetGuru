import { useCallback, useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { REPLAY_PRELOADER_EVENT } from "@/lib/command";
import { cn } from "@/lib/utils";

const LETTERS = ["N", "E", "T", "G", "U", "R", "U"] as const;
const DURATION_MS = 2350;

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<"playing" | "exiting" | "done">("playing");
  const [runKey, setRunKey] = useState(0);
  const [percent, setPercent] = useState(0);

  const filamentLeftRef = useRef<HTMLDivElement>(null);
  const filamentRightRef = useRef<HTMLDivElement>(null);

  const startCycle = useCallback(() => {
    setPhase("playing");
    setPercent(prefersReduced ? 100 : 0);
    setRunKey((k) => k + 1);
  }, [prefersReduced]);

  useEffect(() => {
    const onReplay = () => startCycle();
    window.addEventListener(REPLAY_PRELOADER_EVENT, onReplay);
    return () => window.removeEventListener(REPLAY_PRELOADER_EVENT, onReplay);
  }, [startCycle]);

  useEffect(() => {
    if (phase === "done") {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    if (phase !== "playing") {
      return;
    }

    let rafId = 0;
    let exitTimer = 0;
    let doneTimer = 0;

    if (prefersReduced) {
      if (filamentLeftRef.current) filamentLeftRef.current.style.transform = "scaleX(1)";
      if (filamentRightRef.current) filamentRightRef.current.style.transform = "scaleX(1)";
      exitTimer = window.setTimeout(() => {
        setPhase("exiting");
        doneTimer = window.setTimeout(() => setPhase("done"), 300);
      }, 250);
      return () => {
        clearTimeout(exitTimer);
        clearTimeout(doneTimer);
      };
    }

    const startTime = performance.now();

    function easeOutStudio(t: number) {
      return 1 - Math.pow(1 - t, 3.4);
    }

    function tick(now: number) {
      const elapsed = now - startTime;
      const linear = Math.min(elapsed / DURATION_MS, 1);
      const eased = easeOutStudio(linear);

      if (filamentLeftRef.current) {
        filamentLeftRef.current.style.transform = `scaleX(${eased.toFixed(4)})`;
      }
      if (filamentRightRef.current) {
        filamentRightRef.current.style.transform = `scaleX(${eased.toFixed(4)})`;
      }
      setPercent(Math.round(eased * 100));

      if (linear < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setPhase("exiting");
          doneTimer = window.setTimeout(() => setPhase("done"), 1100);
        }, 180);
      }
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = "";
    };
  }, [phase, runKey, prefersReduced]);

  if (phase === "done") {
    return null;
  }

  return (
    <div key={runKey} className="pointer-events-none">
      {/* Double-Layer Viscous Curtain Underlayer */}
      <div
        aria-hidden="true"
        className={cn(
          "ng-preloader-curtain-under",
          phase === "exiting" && "is-exiting"
        )}
      />

      {/* Primary Preloader Stage */}
      <div
        role="status"
        aria-live="polite"
        aria-label="Loading NetGuru"
        className={cn(
          "ng-preloader-stage",
          phase === "playing" && "is-playing",
          phase === "exiting" && "is-playing is-exiting"
        )}
      >
        {/* Theme-Synced Volumetric Ambient Lights */}
        <div className="ng-preloader-bloom" aria-hidden="true" />
        <div className="ng-preloader-bloom-warm" aria-hidden="true" />

        {/* Subtle Architectural Grid Accent */}
        <div
          aria-hidden="true"
          className="arc-grid-field pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_50%,black,transparent)]"
        />

        {/* Center Logo + Wordmark + Filament Lockup */}
        <div
          className="relative z-10 flex w-full max-w-[540px] flex-col items-center justify-center px-6 py-8"
          style={{ perspective: "1100px" }}
        >
          <div className="ng-preloader-rig relative flex h-[clamp(144px,22vw,198px)] w-[clamp(144px,22vw,198px)] items-center justify-center">
            <svg
              className="block h-full w-full overflow-visible"
              viewBox="0 0 320 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="NetGuru Monogram"
            >
              <defs>
                <linearGradient id="ngPreStem" x1="56" y1="88" x2="108" y2="246" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="color-mix(in srgb, var(--foreground) 58%, var(--glow-mid))" />
                  <stop offset="52%" stopColor="color-mix(in srgb, var(--foreground) 38%, var(--glow-deep))" />
                  <stop offset="100%" stopColor="color-mix(in srgb, var(--foreground) 22%, var(--background))" />
                </linearGradient>

                <linearGradient id="ngPreFold" x1="94" y1="118" x2="94" y2="244" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="var(--background)" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="var(--background)" stopOpacity="0.92" />
                </linearGradient>

                <linearGradient id="ngPreDiag" x1="92" y1="100" x2="190" y2="244" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="color-mix(in srgb, var(--foreground) 50%, var(--glow-mid))" />
                  <stop offset="100%" stopColor="color-mix(in srgb, var(--foreground) 20%, var(--background))" />
                </linearGradient>

                <linearGradient id="ngPreBody" x1="145" y1="110" x2="255" y2="250" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="color-mix(in srgb, var(--foreground) 64%, var(--glow-mid))" />
                  <stop offset="45%" stopColor="color-mix(in srgb, var(--foreground) 42%, var(--glow-deep))" />
                  <stop offset="100%" stopColor="color-mix(in srgb, var(--foreground) 22%, var(--background))" />
                </linearGradient>

                <linearGradient id="ngPreHighlight" x1="168" y1="116" x2="232" y2="178" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="var(--glow-warm)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="var(--glow-mid)" stopOpacity="0" />
                </linearGradient>

                <linearGradient id="ngPreAccentCrown" x1="148" y1="102" x2="234" y2="54" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="var(--glow-deep)" />
                  <stop offset="50%" stopColor="var(--accent)" />
                  <stop offset="100%" stopColor="var(--glow-warm)" />
                </linearGradient>

                <linearGradient id="ngPreAccentShade" x1="165" y1="95" x2="232" y2="95" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="var(--glow-deep)" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                </linearGradient>

                <linearGradient id="ngPreAccentRibbon" x1="94" y1="138" x2="188" y2="234" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="var(--glow-deep)" />
                  <stop offset="50%" stopColor="var(--accent)" />
                  <stop offset="100%" stopColor="var(--glow-warm)" />
                </linearGradient>

                <linearGradient id="ngPreSheen" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>

                <mask id="ngMaskN">
                  <rect className="ng-mask-n-rect" x="48" y="80" width="160" height="175" fill="#fff" />
                </mask>

                <mask id="ngMaskG">
                  <rect className="ng-mask-g-rect" x="128" y="86" width="140" height="170" fill="#fff" />
                </mask>

                <clipPath id="ngClipSheen">
                  <path d="M58 102 C58 95.4 63.4 90 70 90 H94 C100.6 90 105.8 93.4 109.2 98.8 L164 185 C172 197 180 210 190 220 V244 H161 C154 244 148.5 240.5 144.8 234.5 L100 162 V232 C100 238.6 94.6 244 88 244 H70 C63.4 244 58 238.6 58 232 V102 Z" />
                  <path d="M188 106 C154 110 132 138 134 176 C136 218 168 246 208 244 C244 242 266 216 264 186 C262 162 244 148 222 150 C200 152 186 168 188 186 C190 202 204 210 216 206 C224 203 227 195 224 188 C221 182 214 179 208 182 C202 185 200 193 206 196 C203 196 198 192 198 185 C198 173 209 164 222 165 C238 167 248 180 247 196 C246 218 226 232 202 230 C172 228 152 202 152 172 C152 140 174 118 206 119 C232 120 251 134 256 156 C260 144 258 128 246 118 C232 106 212 103 188 106 Z" />
                  <path d="M148 96 C156 80 176 72 198 69 C214 67 226 59 233 49 C235 61 232 76 223 86 C234 92 245 103 252 118 C236 104 216 97 196 96 C181 95 162 94 148 96 Z" />
                </clipPath>
              </defs>

              <g mask="url(#ngMaskN)">
                <path
                  d="M92 98 C98 92 106 94 111 101 L188 226 L186 244 L158 244 C151 244 145 240 141 234 L88 148 L92 98 Z"
                  fill="url(#ngPreDiag)"
                />
                <path
                  d="M58 102 C58 95.4 63.4 90 70 90 H90 C96.6 90 102 95.4 102 102 V232 C102 238.6 96.6 244 90 244 H70 C63.4 244 58 238.6 58 232 V102 Z"
                  fill="url(#ngPreStem)"
                />
                <path
                  d="M88 128 L102 146 V232 C102 238.6 96.6 244 90 244 H86 L88 128 Z"
                  fill="url(#ngPreFold)"
                />
              </g>

              <g mask="url(#ngMaskG)">
                <path
                  d="M196 105 C158 106 132 135 133 176 C134 218 164 247 204 245 C242 243 267 216 264 182 C262 158 242 143 218 146 C194 149 178 166 180 187 C182 205 198 216 214 211 C206 208 200 198 203 188 C206 177 218 172 229 177 C242 183 245 199 236 213 C226 227 206 232 186 226 C160 218 147 194 149 167 C151 138 174 117 206 118 C233 119 253 135 256 158 C262 143 259 125 245 114 C232 104 215 104 196 105 Z"
                  fill="url(#ngPreBody)"
                />
                <path
                  d="M150 148 C158 124 180 111 208 112 C226 113 240 120 248 131 C236 121 220 117 204 118 C178 119 158 133 150 148 Z"
                  fill="url(#ngPreHighlight)"
                />
              </g>

              <path
                className="ng-eye-path"
                d="M202 145 C208 144 215 147 218 152 C212 154 205 152 202 145 Z"
                fill="var(--accent)"
              />

              <path
                className="ng-ribbon-path"
                d="M99 138 C114 166 135 196 168 214 C175 218 182 221 190 223 C172 224 152 217 134 204 C117 191 106 172 99 150 V138 Z"
                fill="url(#ngPreAccentRibbon)"
              />

              <g className="ng-crown-path">
                <path
                  d="M148 97 C157 79 178 72 201 69 C216 67 227 59 234 49 C237 62 233 77 223 87 C235 93 246 105 253 121 C237 105 216 97 194 95 C177 94 160 94 148 97 Z"
                  fill="url(#ngPreAccentCrown)"
                />
                <path
                  d="M150 96 C168 91 189 90 208 94 C216 96 221 91 223 87 C232 77 235 64 234 52 C233 66 226 78 212 85 C195 92 172 92 150 96 Z"
                  fill="url(#ngPreAccentShade)"
                />
              </g>

              <g clipPath="url(#ngClipSheen)">
                <rect
                  className="ng-sheen-bar"
                  x="0"
                  y="30"
                  width="78"
                  height="260"
                  fill="url(#ngPreSheen)"
                />
              </g>
            </svg>
          </div>

          {/* Wordmark: NETGURU */}
          <div className="mt-5 flex w-full items-center justify-center">
            <div
              aria-label="NETGURU"
              className="inline-flex select-none items-center justify-center pl-[0.38em] font-sans text-[clamp(1.45rem,3.4vw,2.2rem)] font-bold uppercase leading-[1.12] tracking-[0.38em] text-[var(--foreground)]"
            >
              {LETTERS.map((char, idx) => (
                <span key={`${char}-${idx}`} className="inline-block overflow-hidden py-[0.08em]">
                  <span
                    className="ng-char"
                    style={{ animationDelay: `${0.72 + idx * 0.055}s` }}
                  >
                    {char}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Center-Out Energy Filament Loader */}
          <div className="mt-7 flex w-full max-w-[440px] flex-col items-center gap-3.5 px-2">
            <div className="relative flex h-7 w-full items-center justify-center" aria-hidden="true">
              {/* Precision Ruler Ticks */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-between">
                {Array.from({ length: 25 }).map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "block w-px rounded-full",
                      i % 5 === 0
                        ? "h-2.5 bg-[var(--foreground)]/25"
                        : "h-1.5 bg-[var(--foreground)]/12"
                    )}
                  />
                ))}
              </div>

              {/* Dual-Wing Track */}
              <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[var(--border)]">
                <div
                  ref={filamentLeftRef}
                  className="absolute inset-y-0 left-0 w-1/2 origin-right scale-x-0"
                  style={{
                    background:
                      "linear-gradient(270deg, var(--glow-warm) 0%, var(--accent) 28%, var(--glow-deep) 74%, transparent 100%)",
                  }}
                />
                <div
                  ref={filamentRightRef}
                  className="absolute inset-y-0 right-0 w-1/2 origin-left scale-x-0"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--glow-warm) 0%, var(--accent) 28%, var(--glow-deep) 74%, transparent 100%)",
                  }}
                />
                <div
                  className="ng-filament-shimmer pointer-events-none absolute inset-0 opacity-0"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.75) 50%, transparent 100%)",
                  }}
                />
              </div>

              {/* Center Diamond Pulse Node */}
              <div
                className="ng-filament-node absolute top-1/2 left-1/2 z-10 h-2.5 w-2.5 border border-[var(--background)]"
                style={{
                  background:
                    "linear-gradient(135deg, var(--glow-core) 0%, var(--accent) 60%, var(--glow-deep) 100%)",
                  boxShadow: "0 0 14px var(--accent)",
                }}
              />
            </div>

            <div className="flex w-full items-center justify-center font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
              <span className="font-medium tabular-nums text-[var(--foreground)]">
                {percent}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
