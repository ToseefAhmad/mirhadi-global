"use client";

import { motion } from "framer-motion";
import { useMotionConfig } from "@/lib/animations";
import { cn } from "@/lib/utils";

type ShimmerBorderProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "gold" | "teal" | "umrah";
};

export function ShimmerBorder({ children, className, variant = "teal" }: ShimmerBorderProps) {
  const { prefersReducedMotion } = useMotionConfig();

  const gradient =
    variant === "gold"
      ? "from-transparent via-gold/80 to-transparent"
      : variant === "umrah"
        ? "from-teal/40 via-gold/70 to-aqua/60"
        : "from-transparent via-teal/70 to-transparent";

  return (
    <div className={cn("relative rounded-2xl p-[1px]", className)}>
      {!prefersReducedMotion && (
        <motion.div
          className={cn(
            "absolute inset-0 rounded-2xl bg-gradient-to-r opacity-80",
            gradient
          )}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          style={{ backgroundSize: "200% 200%" }}
        />
      )}
      <div className="relative rounded-2xl bg-inherit">{children}</div>
    </div>
  );
}
