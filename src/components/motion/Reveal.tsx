"use client";

import { motion, type Variants } from "framer-motion";
import { useMotionConfig } from "@/lib/animations";
import { animationConfig } from "@/config/animations";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  as?: "div" | "section" | "article";
  blur?: boolean;
  scale?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  as = "div",
  blur = true,
  scale = true,
}: RevealProps) {
  const { transition, viewport, prefersReducedMotion, hydrated } = useMotionConfig();
  const Component = motion[as];

  const getOffset = () => {
    if (direction === "down") return { x: 0, y: -32 };
    if (direction === "left") return { x: 32, y: 0 };
    if (direction === "right") return { x: -32, y: 0 };
    if (direction === "none") return { x: 0, y: 0 };
    return { x: 0, y: 32 };
  };

  const offset = getOffset();

  const variants: Variants = {
    hidden: {
      opacity: 0,
      ...offset,
      ...(scale && !prefersReducedMotion && { scale: 0.97 }),
      ...(blur && !prefersReducedMotion && { filter: "blur(6px)" }),
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
    },
  };

  return (
    <Component
      initial={!hydrated || prefersReducedMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={viewport}
      variants={variants}
      transition={{
        ...transition,
        delay,
        duration: prefersReducedMotion
          ? 0.01
          : animationConfig.duration.slow,
        ease: animationConfig.ease.out,
      }}
      className={cn(className)}
    >
      {children}
    </Component>
  );
}
