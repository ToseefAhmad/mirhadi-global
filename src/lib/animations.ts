"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { animationConfig } from "@/config/animations";

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}

export function useMotionConfig() {
  const hydrated = useHydrated();
  const prefersReducedMotion = useReducedMotion();
  const effectiveReducedMotion = hydrated && !!prefersReducedMotion;

  return {
    hydrated,
    prefersReducedMotion: effectiveReducedMotion,
    transition: effectiveReducedMotion
      ? animationConfig.reducedMotion.transition
      : {
          duration: animationConfig.duration.normal,
          ease: animationConfig.ease.out,
        },
    stagger: effectiveReducedMotion ? 0 : animationConfig.stagger.children,
    viewport: animationConfig.viewport,
  };
}
