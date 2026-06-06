"use client";

import { motion } from "framer-motion";
import { useMotionConfig } from "@/lib/animations";
import { animationConfig } from "@/config/animations";
import { cn } from "@/lib/utils";

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
};

const childVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};

export function Stagger({ children, className, staggerDelay }: StaggerProps) {
  const { stagger, viewport, prefersReducedMotion } = useMotionConfig();

  const itemTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : {
        duration: animationConfig.duration.normal,
        ease: animationConfig.ease.out,
      };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReducedMotion ? 0 : (staggerDelay ?? stagger),
          },
        },
      }}
      className={cn(className)}
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div
              key={i}
              variants={prefersReducedMotion ? { hidden: {}, visible: {} } : childVariants}
              transition={itemTransition}
            >
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  );
}
