import { cn } from "@/lib/utils";

type StatCardProps = {
  label: string;
  value: string;
  className?: string;
};

export function StatCard({ label, value, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-center backdrop-blur-sm",
        className
      )}
    >
      <p className="text-2xl font-bold text-white md:text-3xl">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-wider text-white/60">{label}</p>
    </div>
  );
}
