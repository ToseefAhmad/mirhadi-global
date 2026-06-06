"use client";

import { motion } from "framer-motion";
import { useMotionConfig } from "@/lib/animations";
import { cn } from "@/lib/utils";

type Particle = { x: number; y: number; size: number; delay: number; duration: number };

const particles: Particle[] = [
  { x: 8, y: 15, size: 4, delay: 0, duration: 6 },
  { x: 22, y: 45, size: 3, delay: 0.5, duration: 7 },
  { x: 45, y: 20, size: 5, delay: 1, duration: 8 },
  { x: 68, y: 55, size: 3, delay: 0.3, duration: 6.5 },
  { x: 82, y: 30, size: 4, delay: 1.2, duration: 7.5 },
  { x: 15, y: 70, size: 3, delay: 0.8, duration: 9 },
  { x: 55, y: 75, size: 5, delay: 0.2, duration: 8 },
  { x: 90, y: 65, size: 3, delay: 1.5, duration: 6 },
  { x: 35, y: 88, size: 4, delay: 0.6, duration: 7 },
  { x: 75, y: 12, size: 3, delay: 0.9, duration: 8.5 },
];

export function FloatingParticles({ className }: { className?: string }) {
  const { prefersReducedMotion, hydrated } = useMotionConfig();

  if (!hydrated || prefersReducedMotion) return null;

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-aqua/40 shadow-[0_0_12px_rgba(40,212,212,0.5)]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, i % 2 === 0 ? 8 : -8, 0],
            opacity: [0.2, 0.7, 0.2],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
