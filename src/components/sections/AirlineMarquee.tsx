"use client";

import { middleEastAirlines } from "@/config/airlines";
import { AirlineLogo } from "@/components/brands/AirlineLogo";
import { useMotionConfig } from "@/lib/animations";

export function AirlineMarquee() {
  const { prefersReducedMotion } = useMotionConfig();
  const items = [...middleEastAirlines, ...middleEastAirlines];

  if (prefersReducedMotion) {
    return (
      <div className="flex flex-wrap justify-center gap-6 px-4">
        {middleEastAirlines.slice(0, 6).map((a) => (
          <AirlineLogo key={a.id} airline={a} size="sm" />
        ))}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden py-2" aria-hidden>
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-ice to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-ice to-transparent" />
      <div className="flex animate-marquee gap-10 whitespace-nowrap">
        {items.map((airline, i) => (
          <div key={`${airline.id}-${i}`} className="inline-flex shrink-0 px-2">
            <AirlineLogo airline={airline} size="sm" />
          </div>
        ))}
      </div>
    </div>
  );
}
