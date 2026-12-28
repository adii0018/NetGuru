import { Check, Menu, Moon, Palette, Sun, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  lazy,
  type MouseEvent as ReactMouseEvent,
  Suspense,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { Link, useLocation } from "react-router-dom";

import { cn } from "@/lib/utils";

const CommandPalette = lazy(() =>
  import("@/components/layout/CommandPalette").then((m) => ({ default: m.CommandPalette }))
);

type AccentKey = "ember" | "rose" | "sky" | "jade" | "graphite";
type ThemeMode = "dark" | "light";

const NAV_LINKS = [
  { label: "Services", to: "/services", index: "01" },
  { label: "About", to: "/about", index: "02" },
  { label: "Contact", to: "/contact", index: "03" },
];

const ACCENTS: Array<{
  key: AccentKey;
  label: string;
  desc: string;
  swatch: string;
}> = [
  { key: "ember", label: "Ember", desc: "Warm orange", swatch: "#f1601f" },
  { key: "rose", label: "Rose", desc: "Pink and coral", swatch: "#e14b76" },
  { key: "sky", label: "Sky", desc: "Clear blue", swatch: "#38bdf8" },
  { key: "jade", label: "Jade", desc: "Fresh green", swatch: "#10b981" },
  { key: "graphite", label: "Graphite", desc: "Monochrome", swatch: "#a1a1aa" },
];

function applyThemeToDom(nextTheme: ThemeMode) {
  const root = document.documentElement;
  if (nextTheme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  window.localStorage.setItem("netguru-theme", nextTheme);
  window.dispatchEvent(new Event("netguru:theme-changed"));
}

function applyAccentToDom(nextAccent: AccentKey) {
  document.documentElement.setAttribute("data-accent", nextAccent);
  window.localStorage.setItem("netguru-accent", nextAccent);
  window.dispatchEvent(new Event("netguru:theme-changed"));
}

export function NetGuruArcMark() {
  const uid = useId().replace(/:/g, "");
  const bodyGradId = `ng-body-${uid}`;
  const accentGradId = `ng-accent-${uid}`;

  return (
    <span className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center" aria-hidden="true">
      <svg viewBox="40 42 240 218" fill="none" className="h-7 w-7">
        <defs>
          <linearGradient id={bodyGradId} x1="56" y1="90" x2="256" y2="245" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.78" />
          </linearGradient>
          <linearGradient id={accentGradId} x1="99" y1="140" x2="235" y2="49" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--glow-deep)" />
            <stop offset="50%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--glow-warm)" />
          </linearGradient>
        </defs>

        <path
          d="M92 98 C98 92 106 94 111 101 L188 226 L186 244 L158 244 C151 244 145 240 141 234 L88 148 L92 98 Z"
          fill={`url(#${bodyGradId})`}
        />
        <path
          d="M58 102 C58 95.4 63.4 90 70 90 H90 C96.6 90 102 95.4 102 102 V232 C102 238.6 96.6 244 90 244 H70 C63.4 244 58 238.6 58 232 V102 Z"
          fill={`url(#${bodyGradId})`}
        />
        <path
          d="M196 105 C158 106 132 135 133 176 C134 218 164 247 204 245 C242 243 267 216 264 182 C262 158 242 143 218 146 C194 149 178 166 180 187 C182 205 198 216 214 211 C206 208 200 198 203 188 C206 177 218 172 229 177 C242 183 245 199 236 213 C226 227 206 232 186 226 C160 218 147 194 149 167 C151 138 174 117 206 118 C233 119 253 135 256 158 C262 143 259 125 245 114 C232 104 215 104 196 105 Z"
          fill={`url(#${bodyGradId})`}
        />
        <path
          d="M202 145 C208 144 215 147 218 152 C212 154 205 152 202 145 Z"
          fill="var(--accent)"
        />
        <path
          d="M99 138 C114 166 135 196 168 214 C175 218 182 221 190 223 C172 224 152 217 134 204 C117 191 106 172 99 150 V138 Z"
          fill={`url(#${accentGradId})`}
        />
        <path
          d="M148 97 C157 79 178 72 201 69 C216 67 227 59 234 49 C237 62 233 77 223 87 C235 93 246 105 253 121 C237 105 216 97 194 95 C177 94 160 94 148 97 Z"
          fill={`url(#${accentGradId})`}
        />
      </svg>
    </span>
  );
}

export function Navbar() {
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotion();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem("netguru-theme");
    return saved === "light" ? "light" : "dark";
  });

  const [accent, setAccent] = useState<AccentKey>(() => {
    if (typeof window === "undefined") return "ember";
    const saved = window.localStorage.getItem("netguru-accent") as AccentKey | null;
    return saved && ACCENTS.some((a) => a.key === saved) ? saved : "ember";
  });

  const [paletteOpen, setPaletteOpen] = useState(false);
  const paletteRef = useRef<HTMLDivElement>(null);
  const themeBtnRef = useRef<HTMLButtonElement>(null);
  const activeTransitionRef = useRef<ViewTransition | null>(null);

  const mobileOpen = openForPath === pathname;
  const currentAccent = ACCENTS.find((a) => a.key === accent) ?? ACCENTS[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  useEffect(() => {
    applyAccentToDom(accent);
  }, [accent]);

  useEffect(() => {
    if (!paletteOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target as Node)) {
        setPaletteOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [paletteOpen]);

  function runRippleTransition(
    originEl: HTMLElement | null,
    mutateStateAndDom: () => void
  ) {
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => ViewTransition;
    };

    if (prefersReduced || typeof docWithVT.startViewTransition !== "function") {
      mutateStateAndDom();
      return;
    }

    if (activeTransitionRef.current) {
      try {
        activeTransitionRef.current.skipTransition();
      } catch {
        // Ignore already-finished transition
      }
      activeTransitionRef.current = null;
    }

    const rect = originEl?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : 36;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = docWithVT.startViewTransition(() => {
      flushSync(() => {
        mutateStateAndDom();
      });
    });

    activeTransitionRef.current = transition;

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
            filter: ["brightness(1.08)", "brightness(1)"],
          },
          {
            duration: 960,
            easing: "cubic-bezier(0.32, 0.72, 0, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        // Safe no-op if transition skipped
      });

    transition.finished
      .finally(() => {
        if (activeTransitionRef.current === transition) {
          activeTransitionRef.current = null;
        }
      })
      .catch(() => {});
  }

  function handleThemeToggle(event: ReactMouseEvent<HTMLButtonElement>) {
    const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
    runRippleTransition(event.currentTarget, () => {
      applyThemeToDom(nextTheme);
      setTheme(nextTheme);
    });
  }

  function handleAccentSelect(
    nextAccent: AccentKey,
    event: ReactMouseEvent<HTMLButtonElement>
  ) {
    if (nextAccent === accent) {
      setPaletteOpen(false);
      return;
    }
    const triggerOrigin = event.currentTarget;
    runRippleTransition(triggerOrigin, () => {
      applyAccentToDom(nextAccent);
      setAccent(nextAccent);
      setPaletteOpen(false);
    });
  }

  return (
    <>
      <header className="animate-appear fixed inset-x-0 top-0 z-50 px-4 pt-4 [--appear-y:-14px]">
        <div className="mx-auto max-w-[600px]">
          <nav
            aria-label="Primary Navigation"
            data-scrolled={scrolled}
            className={cn(
              "flex h-[54px] items-center justify-between gap-3 rounded-full border border-white/10 bg-[var(--nav)]/92 px-3.5 text-[#f6f5f2] backdrop-blur-xl transition-shadow duration-300 sm:px-4",
              scrolled
                ? "shadow-[0_18px_44px_-14px_rgba(0,0,0,0.65)]"
                : "shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)]"
            )}
          >
            {/* Brand Logo */}
            <Link
              to="/"
              onClick={() => {
                if (pathname === "/") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="flex items-center gap-2 rounded-full py-1 pr-1 text-[15px] font-medium tracking-[-0.02em] text-[#f6f5f2] transition-opacity hover:opacity-85"
            >
              <NetGuruArcMark />
              <span>NetGuru</span>
            </Link>

            {/* Desktop Links: Services, About, Contact */}
            <div className="hidden items-center gap-1 sm:flex">
              {NAV_LINKS.map((item) => {
                const isActive = pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors",
                      isActive
                        ? "bg-white/12 text-white"
                        : "text-[#f6f5f2]/75 hover:text-[#f6f5f2]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Right Controls: Accent Switcher + Theme Toggle + Mobile Menu */}
            <div ref={paletteRef} className="relative flex items-center gap-1.5">
              {/* Accent Color Switcher */}
              <motion.button
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                onClick={() => setPaletteOpen((prev) => !prev)}
                aria-label={`Accent color: ${currentAccent.label}. Change accent color`}
                aria-expanded={paletteOpen}
                className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#f6f5f2] transition-colors hover:bg-white/12"
              >
                <Palette className="h-3.5 w-3.5" />
                <motion.span
                  key={accent}
                  initial={prefersReduced ? false : { scale: 0.4 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 24 }}
                  className="absolute right-0.5 bottom-0.5 h-2 w-2 rounded-full border border-[var(--nav)]"
                  style={{ backgroundColor: currentAccent.swatch }}
                />
              </motion.button>

              {/* Dark / Light Theme Toggle with Animated Icon */}
              <motion.button
                ref={themeBtnRef}
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                onClick={handleThemeToggle}
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-white/12 bg-white/5 text-[#f6f5f2] transition-colors hover:bg-white/12"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === "dark" ? (
                    <motion.span
                      key="sun"
                      initial={prefersReduced ? false : { opacity: 0, rotate: -120, scale: 0.45 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0, rotate: 120, scale: 0.45 }}
                      transition={{ duration: 0.42, ease: [0.32, 0.72, 0, 1] }}
                      className="inline-flex"
                    >
                      <Sun className="h-3.5 w-3.5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={prefersReduced ? false : { opacity: 0, rotate: 120, scale: 0.45 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0, rotate: -120, scale: 0.45 }}
                      transition={{ duration: 0.42, ease: [0.32, 0.72, 0, 1] }}
                      className="inline-flex"
                    >
                      <Moon className="h-3.5 w-3.5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-[#f6f5f2] transition-colors hover:bg-white/10 sm:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>

              {/* Accent Popover Dropdown (Opens downward from Navbar) */}
              <AnimatePresence>
                {paletteOpen ? (
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    role="dialog"
                    aria-label="Choose accent color"
                    className="absolute top-12 right-0 z-50 w-56 rounded-2xl border border-[var(--border)] bg-[var(--popover)] p-2 text-[var(--popover-foreground)] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)] backdrop-blur-xl"
                  >
                    <p className="px-2.5 pt-1 pb-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                      Accent color
                    </p>
                    <div className="space-y-1">
                      {ACCENTS.map((item) => {
                        const selected = item.key === accent;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={(e) => handleAccentSelect(item.key, e)}
                            className={cn(
                              "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition-colors",
                              selected
                                ? "bg-[var(--muted)] text-[var(--foreground)]"
                                : "hover:bg-[var(--muted)]/70"
                            )}
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className="h-3.5 w-3.5 rounded-full ring-1 ring-white/20 transition-transform duration-200"
                                style={{
                                  backgroundColor: item.swatch,
                                  transform: selected ? "scale(1.12)" : "scale(1)",
                                }}
                              />
                              <div>
                                <p className="text-xs font-medium leading-none">{item.label}</p>
                                <p className="mt-1 text-[10.5px] leading-none text-[var(--muted-foreground)]">
                                  {item.desc}
                                </p>
                              </div>
                            </div>
                            {selected ? (
                              <motion.span
                                initial={prefersReduced ? false : { scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 480, damping: 24 }}
                              >
                                <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                              </motion.span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </nav>

          {/* Mobile Dropdown Panel (Numbered 01–03) */}
          <AnimatePresence>
            {mobileOpen ? (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="mt-2.5 overflow-hidden rounded-3xl border border-white/10 bg-[var(--nav)]/96 p-4 text-[#f6f5f2] shadow-[0_24px_54px_-16px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:hidden"
              >
                <div className="divide-y divide-white/8">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpenForPath(null)}
                      className="flex w-full items-center justify-between py-3.5 text-left text-[15px] font-medium text-[#f6f5f2]"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#a4a29c]">{item.index}</span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      <Suspense fallback={null}>
        <CommandPalette />
      </Suspense>
    </>
  );
}
