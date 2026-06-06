import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
};

export function FeatureCard({ icon: Icon, title, description, className }: FeatureCardProps) {
  return (
    <div
      className={cn(
        "glass-card group p-5 transition-all duration-500 hover:border-teal/30 hover:shadow-[0_16px_40px_-12px_rgba(6,30,66,0.12)] sm:p-6",
        className
      )}
    >
      <div className="relative mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-teal/15 bg-gradient-to-br from-teal/10 to-aqua/5 text-teal transition-transform duration-500 group-hover:scale-105">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="relative font-semibold text-navy">{title}</h3>
      <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
