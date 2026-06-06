"use client";

import { WorldMapParallax } from "@/components/backgrounds/WorldMapParallax";
import { FlightPathBackground } from "@/components/backgrounds/FlightPathBackground";
import { NoiseOverlay } from "@/components/backgrounds/NoiseOverlay";
import { cn } from "@/lib/utils";

type SectionBackdropProps = {
  variant?: "light" | "dark";
  showMap?: boolean;
  showRoutes?: boolean;
  className?: string;
};

export function SectionBackdrop({
  variant = "light",
  showMap = true,
  showRoutes = false,
  className,
}: SectionBackdropProps) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      {showMap && (
        <WorldMapParallax
          opacity={variant === "dark" ? 0.85 : 0.45}
          parallaxStrength={variant === "dark" ? 0.8 : 0.5}
        />
      )}
      {showRoutes && (
        <FlightPathBackground variant="subtle" className="opacity-50" />
      )}
      <NoiseOverlay className={variant === "dark" ? "opacity-[0.04]" : "opacity-[0.02]"} />
    </div>
  );
}
