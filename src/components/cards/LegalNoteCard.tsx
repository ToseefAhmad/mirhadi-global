import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type LegalNoteCardProps = {
  title?: string;
  children: React.ReactNode;
  className?: string;
};

export function LegalNoteCard({ title = "Important Notice", children, className }: LegalNoteCardProps) {
  return (
    <div
      className={cn(
        "flex gap-4 rounded-xl border border-gold/30 bg-sand/30 p-5 md:p-6",
        className
      )}
      role="note"
    >
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
      <div>
        <h4 className="font-semibold text-navy">{title}</h4>
        <div className="mt-2 text-sm leading-relaxed text-charcoal/80">{children}</div>
      </div>
    </div>
  );
}
