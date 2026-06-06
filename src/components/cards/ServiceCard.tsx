"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import type { Service } from "@/config/services";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
  className?: string;
  variant?: "light" | "dark";
  featured?: boolean;
};

export function ServiceCard({
  service,
  className,
  variant = "light",
  featured = false,
}: ServiceCardProps) {
  const href = service.hasDetailPage
    ? `/services/${service.slug}`
    : `/contact?service=${encodeURIComponent(service.title)}`;

  const isDark = variant === "dark";
  const isUmrahFeatured = featured && service.slug === "umrah-facilitation";

  return (
    <motion.div
      whileHover={{ y: isUmrahFeatured ? -4 : -8 }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      className={cn("group h-full", className)}
    >
      <Link
        href={href}
        className={cn(
          "relative flex h-full flex-col focus-ring transition-all duration-500",
          isUmrahFeatured
            ? "min-h-[240px] rounded-2xl border-2 border-gold/35 bg-gradient-to-br from-navy via-deep-navy to-royal-navy p-6 shadow-xl shadow-gold/10 hover:border-gold/50 hover:shadow-gold/20 sm:p-8 lg:min-h-0 lg:flex-row lg:items-center lg:gap-8"
            : cn(
                "min-h-[220px] p-5 sm:p-6",
                isDark ? "glass-card-dark" : "glass-card",
                isDark
                  ? "hover:border-aqua/40 hover:shadow-[0_20px_50px_-12px_rgba(0,166,166,0.35)]"
                  : "hover:border-teal/35 hover:shadow-[0_20px_50px_-12px_rgba(6,30,66,0.15)]"
              )
        )}
      >
        {isUmrahFeatured && (
          <>
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-3xl" aria-hidden />
            <span className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-teal via-gold to-aqua" aria-hidden />
          </>
        )}

        {!isUmrahFeatured && (
          <span
            className={cn(
              "absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-teal to-transparent opacity-60",
              isDark && "via-aqua"
            )}
            aria-hidden
          />
        )}
        <span className="card-shine" aria-hidden />

        {isUmrahFeatured && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-gold/90 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-deep-navy sm:text-xs">
            <Star className="h-3 w-3 fill-deep-navy" />
            Priority
          </span>
        )}

        <div
          className={cn(
            "relative flex shrink-0 items-center justify-center rounded-xl border transition-all duration-500 group-hover:scale-110",
            isUmrahFeatured
              ? "mb-4 h-14 w-14 border-gold/30 bg-gold/15 text-gold lg:mb-0 lg:h-16 lg:w-16"
              : cn(
                  "mb-4 h-12 w-12",
                  isDark
                    ? "border-white/15 bg-white/10 text-aqua group-hover:border-aqua/40"
                    : "border-teal/15 bg-gradient-to-br from-navy/5 to-teal/10 text-teal"
                )
          )}
        >
          <ServiceIcon
            name={service.icon}
            className={cn(
              "transition-transform duration-500 group-hover:rotate-6",
              isUmrahFeatured ? "h-7 w-7 lg:h-8 lg:w-8" : "h-6 w-6"
            )}
          />
        </div>

        <div className={cn(isUmrahFeatured && "lg:flex-1")}>
          <h3
            className={cn(
              "relative font-semibold transition-colors",
              isUmrahFeatured
                ? "text-xl text-white group-hover:text-gold sm:text-2xl"
                : cn("text-base sm:text-lg", isDark ? "text-white" : "text-navy group-hover:text-teal")
            )}
          >
            {service.title}
          </h3>
          <p
            className={cn(
              "relative mt-2 text-sm leading-relaxed",
              isUmrahFeatured
                ? "text-white/70 line-clamp-3 lg:line-clamp-2"
                : cn("flex-1 line-clamp-4", isDark ? "text-white/65" : "text-muted-foreground")
            )}
          >
            {service.shortDescription}
          </p>

          <span
            className={cn(
              "relative mt-5 inline-flex items-center gap-1 text-sm font-medium",
              isUmrahFeatured ? "text-gold" : isDark ? "text-aqua" : "text-teal"
            )}
          >
            Explore Umrah facilitation
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <div
          className={cn(
            "pointer-events-none absolute rounded-full blur-2xl transition-opacity duration-500 opacity-0 group-hover:opacity-100",
            isUmrahFeatured
              ? "-bottom-10 -right-10 h-32 w-32 bg-gold/15"
              : "-bottom-8 -right-8 h-24 w-24 bg-teal/10"
          )}
          aria-hidden
        />
      </Link>
    </motion.div>
  );
}
