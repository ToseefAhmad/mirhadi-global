"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { useMotionConfig } from "@/lib/animations";
import { cn } from "@/lib/utils";

type MotionContainerProps = HTMLMotionProps<"div"> & {
  delay?: number;
};

export function MotionContainer({
  children,
  className,
  delay = 0,
  ...props
}: MotionContainerProps) {
  const { transition, viewport } = useMotionConfig();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ ...transition, delay }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
