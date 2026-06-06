"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { useMotionConfig } from "@/lib/animations";
import { cn } from "@/lib/utils";

type FlightPathBackgroundProps = {
  className?: string;
  variant?: "hero" | "subtle" | "cta";
};

const routeSets = {
  hero: [
    "M 60 480 C 180 380, 320 300, 480 240 S 780 140, 1050 70",
    "M 120 520 C 280 420, 420 350, 580 280 S 860 180, 1100 120",
    "M 40 400 C 200 320, 380 260, 520 220 S 720 160, 900 100",
  ],
  subtle: [
    "M 100 450 Q 350 350 550 250 T 950 100",
    "M 200 500 Q 400 400 600 300",
  ],
  cta: [
    "M 80 400 C 250 320, 450 260, 650 200 S 950 120, 1120 80",
    "M 150 480 C 350 400, 550 320, 750 240",
  ],
};

export function FlightPathBackground({
  className,
  variant = "hero",
}: FlightPathBackgroundProps) {
  const uid = useId().replace(/:/g, "");
  const { prefersReducedMotion, hydrated } = useMotionConfig();
  const canAnimate = hydrated && !prefersReducedMotion;
  const routes = routeSets[variant];

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id={`fp-main-${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00A6A6" stopOpacity="0.15" />
            <stop offset="45%" stopColor="#28D4D4" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#C9A646" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id={`fp-alt-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#28D4D4" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#00A6A6" stopOpacity="0.35" />
          </linearGradient>
          <symbol id={`plane-${uid}`} viewBox="0 0 24 24">
            <path
              d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
              fill="currentColor"
            />
          </symbol>
        </defs>

        {routes.map((d, i) =>
          canAnimate ? (
            <motion.path
              key={d}
              d={d}
              stroke={i === 0 ? `url(#fp-main-${uid})` : `url(#fp-alt-${uid})`}
              strokeWidth={i === 0 ? 1.8 : 1}
              strokeDasharray={i === 0 ? "10 8" : "6 12"}
              fill="none"
              initial={false}
              animate={{
                pathLength: 1,
                opacity: [0.3, 0.7, 0.3],
                strokeDashoffset: [0, i === 0 ? -36 : -24],
              }}
              transition={{
                pathLength: { duration: 2.5, delay: i * 0.35, ease: "easeInOut" },
                opacity: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 },
                strokeDashoffset: {
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
            />
          ) : (
            <path
              key={d}
              d={d}
              stroke={i === 0 ? `url(#fp-main-${uid})` : `url(#fp-alt-${uid})`}
              strokeWidth={i === 0 ? 1.8 : 1}
              strokeDasharray={i === 0 ? "10 8" : "6 12"}
              fill="none"
              opacity="0.45"
            />
          )
        )}

        {canAnimate && (
          <motion.g
            fill="#28D4D4"
            initial={false}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          >
            <motion.g
              style={{
                offsetPath: `path('${routes[0]}')`,
                offsetRotate: "auto 45deg",
              }}
              initial={false}
              animate={{ offsetDistance: "100%" }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <use href={`#plane-${uid}`} width="16" height="16" x="-8" y="-8" />
            </motion.g>
          </motion.g>
        )}
      </svg>
    </div>
  );
}
