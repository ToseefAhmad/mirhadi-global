import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "glass" | "gold";
  className?: string;
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center rounded-full px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-wider sm:px-4 sm:text-xs",
        variant === "default" && "bg-teal/10 text-teal ring-1 ring-teal/20",
        variant === "glass" && "glass-panel text-aqua text-[0.65rem]",
        variant === "gold" && "bg-gold/10 text-gold ring-1 ring-gold/30",
        className
      )}
    >
      {children}
    </span>
  );
}
