import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type GradientButtonProps = {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "glass" | "gold";
  size?: "default" | "sm" | "lg";
  className?: string;
  external?: boolean;
};

export function GradientButton({
  href,
  onClick,
  children,
  variant = "primary",
  size = "default",
  className,
  external,
}: GradientButtonProps) {
  const variantMap = {
    primary: "default" as const,
    secondary: "secondary" as const,
    outline: "outline" as const,
    glass: "glass" as const,
    gold: "gold" as const,
  };

  const classNames = cn(
    variant === "primary" &&
      "bg-gradient-to-r from-navy to-royal-navy hover:from-royal-navy hover:to-navy",
    variant === "secondary" && "bg-gradient-to-r from-teal to-aqua hover:opacity-90",
    variant === "gold" && "bg-gradient-to-r from-gold to-[#d4b85a] hover:opacity-95 text-deep-navy",
    className
  );

  if (href) {
    return (
      <Button asChild variant={variantMap[variant]} size={size} className={classNames}>
        <Link
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {children}
        </Link>
      </Button>
    );
  }

  return (
    <Button variant={variantMap[variant]} size={size} onClick={onClick} className={classNames}>
      {children}
    </Button>
  );
}
