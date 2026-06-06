"use client";

import { useRef, useId } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionConfig } from "@/lib/animations";
import { cn } from "@/lib/utils";

type WorldMapParallaxProps = {
  className?: string;
  /** 0–1 opacity multiplier */
  opacity?: number;
  parallaxStrength?: number;
};

/** Hub coordinates in 1200×600 viewBox space */
const hubs = [
  { id: "pk", cx: 720, cy: 280, label: "PK" },
  { id: "sa", cx: 640, cy: 320, label: "SA" },
  { id: "ae", cx: 680, cy: 300, label: "AE" },
  { id: "uk", cx: 520, cy: 180, label: "UK" },
  { id: "eu", cx: 560, cy: 200, label: "EU" },
  { id: "ca", cx: 280, cy: 160, label: "CA" },
  { id: "au", cx: 920, cy: 420, label: "AU" },
] as const;

const routes: { from: number; to: number; d: string }[] = [
  { from: 0, to: 1, d: "M 720 280 Q 680 300 640 320" },
  { from: 0, to: 2, d: "M 720 280 Q 700 290 680 300" },
  { from: 0, to: 3, d: "M 720 280 Q 600 220 520 180" },
  { from: 3, to: 4, d: "M 520 180 Q 540 190 560 200" },
  { from: 0, to: 5, d: "M 720 280 Q 480 200 280 160" },
  { from: 0, to: 6, d: "M 720 280 Q 820 350 920 420" },
];

export function WorldMapParallax({
  className,
  opacity = 1,
  parallaxStrength = 1,
}: WorldMapParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const { prefersReducedMotion, hydrated } = useMotionConfig();
  const canAnimate = hydrated && !prefersReducedMotion;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const layerY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : 80 * parallaxStrength]
  );
  const layerY2 = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : -50 * parallaxStrength]
  );
  const mapOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.35, 0.55, 0.35]);

  return (
    <div
      ref={ref}
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
      style={{ opacity }}
    >
      <motion.div className="absolute inset-0" style={{ y: canAnimate ? layerY : 0 }}>
        <svg
          className="h-full w-full"
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <pattern
              id={`grid-${uid}`}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="0.75" fill="#28D4D4" fillOpacity="0.15" />
            </pattern>
            <radialGradient id={`glow-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00A6A6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#00A6A6" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`route-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00A6A6" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#28D4D4" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#C9A646" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          <rect width="1200" height="600" fill={`url(#grid-${uid})`} />

          {/* Abstract continents */}
          <g stroke="#28D4D4" strokeOpacity="0.12" strokeWidth="0.8" fill="#00A6A6" fillOpacity="0.04">
            <path d="M 180 140 Q 220 120 280 130 Q 340 150 320 200 Q 300 250 240 260 Q 180 250 160 200 Z" />
            <path d="M 480 100 Q 540 90 600 110 Q 640 140 620 190 Q 580 230 520 220 Q 470 200 480 150 Z" />
            <path d="M 700 200 Q 780 180 860 210 Q 920 250 900 310 Q 850 360 780 340 Q 720 320 700 260 Z" />
            <path d="M 880 320 Q 960 300 1020 340 Q 1060 400 1000 450 Q 920 480 880 420 Z" />
            <path d="M 260 320 Q 320 300 380 340 Q 400 400 340 430 Q 280 440 250 380 Z" />
          </g>

          {routes.map((route, i) =>
            canAnimate ? (
              <motion.path
                key={`${route.from}-${route.to}`}
                d={route.d}
                stroke={`url(#route-${uid})`}
                strokeWidth="1.2"
                strokeDasharray="6 10"
                fill="none"
                initial={false}
                animate={{
                  pathLength: 1,
                  opacity: [0.35, 0.65, 0.35],
                  strokeDashoffset: [0, -32],
                }}
                transition={{
                  pathLength: { duration: 2, delay: i * 0.2 },
                  opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  strokeDashoffset: {
                    duration: 3 + i * 0.4,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }}
              />
            ) : (
              <path
                key={`${route.from}-${route.to}`}
                d={route.d}
                stroke={`url(#route-${uid})`}
                strokeWidth="1.2"
                strokeDasharray="6 10"
                fill="none"
                opacity="0.5"
              />
            )
          )}

          {hubs.map((hub, i) => (
            <g key={hub.id}>
              <circle cx={hub.cx} cy={hub.cy} r="28" fill={`url(#glow-${uid})`} />
              {canAnimate ? (
                <motion.circle
                  cx={hub.cx}
                  cy={hub.cy}
                  r={4}
                  fill="#28D4D4"
                  initial={false}
                  animate={{ fillOpacity: [0.8, 1, 0.8] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: "easeInOut",
                  }}
                />
              ) : (
                <circle cx={hub.cx} cy={hub.cy} r="4" fill="#28D4D4" fillOpacity="0.8" />
              )}
              <circle
                cx={hub.cx}
                cy={hub.cy}
                r="10"
                stroke="#28D4D4"
                strokeOpacity="0.35"
                strokeWidth="1"
                fill="none"
              />
            </g>
          ))}
        </svg>
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,166,166,0.12),transparent_50%)]"
        style={{ y: canAnimate ? layerY2 : 0, opacity: canAnimate ? mapOpacity : 0.45 }}
      />
    </div>
  );
}
