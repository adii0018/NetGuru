import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

import { useDevicePerformance } from "@/hooks/useDevicePerformance";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const { prefersReducedMotion, isCoarsePointer, isLowEnd } =
    useDevicePerformance();

  // Keep native scroll inertia on touchscreens and low-tier hardware for 60fps responsiveness
  if (prefersReducedMotion || isCoarsePointer || isLowEnd) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
  }

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          autoRaf: true,
          lerp: 0.09,
          smoothWheel: true,
        }}
      >
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
