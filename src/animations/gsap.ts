"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

export function registerGsapPlugins(): void {
  if (typeof window === "undefined" || isRegistered) {
    return;
  }
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  isRegistered = true;
}

export const NETGURU_MOTION = {
  ease: "power3.out",
  easeInOut: "power2.inOut",
  durationFast: 0.45,
  durationBase: 0.72,
  durationSlow: 0.95,
  stagger: 0.08,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger, useGSAP };
