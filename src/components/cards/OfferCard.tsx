"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { Offer } from "@/config/offers";
import { buildOfferWhatsAppMessage, buildWhatsAppLink } from "@/lib/whatsapp";
import { GradientButton } from "@/components/shared/GradientButton";
import { cn } from "@/lib/utils";

type OfferCardProps = {
  offer: Offer;
  variant?: "default" | "umrah" | "featured";
  className?: string;
};

export function OfferCard({ offer, variant = "default", className }: OfferCardProps) {
  const isUmrah = offer.category === "umrah" || variant === "umrah";
  const isFeatured = variant === "featured" || offer.featured;
  const whatsappUrl = buildWhatsAppLink(buildOfferWhatsAppMessage(offer.title));

  return (
    <motion.article
      whileHover={{ y: -6, scale: isFeatured ? 1.01 : 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 26 }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-500",
        isUmrah
          ? "border-gold/35 bg-gradient-to-br from-deep-navy via-navy to-royal-navy shadow-xl shadow-gold/10 hover:border-gold/55 hover:shadow-gold/20"
          : "glass-card hover:border-teal/35",
        isFeatured && isUmrah && "ring-1 ring-gold/25",
        className
      )}
    >
      {isUmrah && (
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gold/15 blur-3xl"
          aria-hidden
        />
      )}
      <div
        className={cn(
          "absolute left-0 right-0 top-0 h-1",
          isUmrah ? "bg-gradient-to-r from-teal via-gold to-aqua" : "bg-gradient-to-r from-transparent via-teal to-transparent"
        )}
        aria-hidden
      />

      <div className="relative flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {offer.badge && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider",
                isUmrah ? "bg-gold/20 text-gold ring-1 ring-gold/30" : "bg-teal/10 text-teal ring-1 ring-teal/20"
              )}
            >
              {isUmrah && <Sparkles className="h-3 w-3" />}
              {offer.badge}
            </span>
          )}
          {isUmrah && (
            <span className="rounded-full bg-teal/20 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider text-aqua">
              Umrah
            </span>
          )}
        </div>

        <h3
          className={cn(
            "text-lg font-bold sm:text-xl",
            isUmrah ? "text-white" : "text-navy"
          )}
        >
          {offer.title}
        </h3>
        <p
          className={cn(
            "mt-1 text-sm font-medium",
            isUmrah ? "text-aqua/90" : "text-teal"
          )}
        >
          {offer.tagline}
        </p>
        <p
          className={cn(
            "mt-3 flex-1 text-sm leading-relaxed",
            isUmrah ? "text-white/65" : "text-muted-foreground"
          )}
        >
          {offer.description}
        </p>

        <ul className="mt-4 space-y-1.5">
          {offer.highlights.slice(0, 3).map((h) => (
            <li
              key={h}
              className={cn(
                "flex items-start gap-2 text-xs sm:text-sm",
                isUmrah ? "text-white/55" : "text-muted-foreground"
              )}
            >
              <span className={cn("mt-1.5 h-1 w-1 shrink-0 rounded-full", isUmrah ? "bg-gold" : "bg-teal")} />
              {h}
            </li>
          ))}
        </ul>

        <p
          className={cn(
            "mt-4 text-sm font-semibold",
            isUmrah ? "text-gold" : "text-navy"
          )}
        >
          {offer.priceLabel}
        </p>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <GradientButton
            href={whatsappUrl}
            variant={isUmrah ? "gold" : "secondary"}
            size="sm"
            external
            className="w-full sm:w-auto"
          >
            {offer.ctaLabel}
          </GradientButton>
          {offer.serviceHref && (
            <Link
              href={offer.serviceHref}
              className={cn(
                "inline-flex items-center justify-center gap-1 text-sm font-medium transition-colors",
                isUmrah ? "text-aqua hover:text-white" : "text-teal hover:text-navy"
              )}
            >
              Service details
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>

      <span className="card-shine" aria-hidden />
    </motion.article>
  );
}
