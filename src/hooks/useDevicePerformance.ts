import { useEffect, useState } from "react";

export interface DevicePerformanceProfile {
  prefersReducedMotion: boolean;
  isCoarsePointer: boolean;
  saveData: boolean;
  isLowEnd: boolean;
  isUltraLowEnd: boolean;
}

function sampleDeviceProfile(): DevicePerformanceProfile {
  if (typeof window === "undefined") {
    return {
      prefersReducedMotion: false,
      isCoarsePointer: false,
      saveData: false,
      isLowEnd: false,
      isUltraLowEnd: false,
    };
  }

  const prefersReducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const isCoarsePointer =
    window.matchMedia?.("(pointer: coarse)").matches ?? false;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };

  const cores = typeof nav.hardwareConcurrency === "number" ? nav.hardwareConcurrency : 8;
  const memoryGb = typeof nav.deviceMemory === "number" ? nav.deviceMemory : 8;
  const saveData = Boolean(nav.connection?.saveData);
  const slowNet =
    nav.connection?.effectiveType === "slow-2g" ||
    nav.connection?.effectiveType === "2g";

  const isLowEnd =
    prefersReducedMotion || saveData || slowNet || cores <= 4 || memoryGb <= 3;
  const isUltraLowEnd =
    prefersReducedMotion || saveData || slowNet || cores <= 2 || memoryGb <= 1.5;

  return {
    prefersReducedMotion,
    isCoarsePointer,
    saveData,
    isLowEnd,
    isUltraLowEnd,
  };
}

export function useDevicePerformance(): DevicePerformanceProfile {
  const [profile, setProfile] = useState<DevicePerformanceProfile>(() =>
    sampleDeviceProfile()
  );

  useEffect(() => {
    const mqReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const mqPointer = window.matchMedia?.("(pointer: coarse)");

    const update = () => setProfile(sampleDeviceProfile());

    mqReduced?.addEventListener("change", update);
    mqPointer?.addEventListener("change", update);
    return () => {
      mqReduced?.removeEventListener("change", update);
      mqPointer?.removeEventListener("change", update);
    };
  }, []);

  return profile;
}
