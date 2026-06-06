"use client";

import { motion } from "framer-motion";
import type { Airline } from "@/config/airlines";
import { AirlineLogo } from "@/components/brands/AirlineLogo";
import { MapPin, Plane } from "lucide-react";
import { cn } from "@/lib/utils";

type AirlineCardProps = {
  airline: Airline;
  className?: string;
};

export function AirlineCard({ airline, className }: AirlineCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={cn(
        "group glass-card relative overflow-hidden p-4 sm:p-5",
        className
      )}
    >
      <div
        className="absolute right-0 top-0 h-16 w-16 opacity-10"
        style={{ background: `radial-gradient(circle at top right, ${airline.brandColor}, transparent)` }}
        aria-hidden
      />
      <div
        className="absolute left-0 top-0 h-1 w-full opacity-80"
        style={{ background: `linear-gradient(90deg, ${airline.brandColor}, ${airline.accentColor})` }}
        aria-hidden
      />

      <AirlineLogo airline={airline} size="md" />

      <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
        <MapPin className="h-3.5 w-3.5 shrink-0 text-teal" />
        <span className="truncate">{airline.hub}</span>
      </div>

      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
        {airline.description}
      </p>

      <div className="mt-3 flex flex-wrap gap-1">
        {airline.focusRoutes.slice(0, 2).map((route) => (
          <span
            key={route}
            className="inline-flex items-center gap-1 rounded-md bg-ice px-2 py-0.5 text-[0.6rem] font-medium text-navy/80"
          >
            <Plane className="h-2.5 w-2.5 text-teal" />
            {route}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
