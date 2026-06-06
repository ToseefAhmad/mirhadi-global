import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function DisclaimerStrip({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border/80 bg-ice px-4 py-3 text-xs leading-relaxed break-words text-muted-foreground",
        className
      )}
      role="note"
    >
      {siteConfig.disclaimer}
    </div>
  );
}
