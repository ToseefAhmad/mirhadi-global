import type { Airline } from "@/config/airlines";
import { cn } from "@/lib/utils";

type AirlineLogoProps = {
  airline: Airline;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeMap = {
  sm: { box: "h-10 w-10 text-xs", name: "text-xs", code: "text-[0.6rem]" },
  md: { box: "h-12 w-12 text-sm", name: "text-sm", code: "text-[0.65rem]" },
  lg: { box: "h-14 w-14 text-base", name: "text-base", code: "text-xs" },
};

/** Stylized airline brand mark — colors from centralized config */
export function AirlineLogo({ airline, size = "md", className }: AirlineLogoProps) {
  const s = sizeMap[size];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-xl font-bold shadow-md",
          s.box
        )}
        style={{
          backgroundColor: airline.brandColor,
          color: airline.textColor,
          boxShadow: `0 4px 14px ${airline.brandColor}40`,
        }}
        aria-hidden
      >
        {airline.code}
      </div>
      <div className="min-w-0">
        <p className={cn("truncate font-semibold text-navy", s.name)}>{airline.name}</p>
        <p className={cn("font-mono text-muted-foreground", s.code)}>{airline.code}</p>
      </div>
    </div>
  );
}
