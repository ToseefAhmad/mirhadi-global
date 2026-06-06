"use client";

import { motion } from "framer-motion";
import { MessageCircle, MapPin, ArrowRight, Palmtree } from "lucide-react";
import { tourismPromo, visitDestinations, tourismWhatsAppMessage } from "@/config/tourism";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Container } from "@/components/shared/Container";
import { GradientButton } from "@/components/shared/GradientButton";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { FlightPathBackground } from "@/components/backgrounds/FlightPathBackground";

export function TourismVisitsSection() {
  const whatsappUrl = buildWhatsAppLink(tourismWhatsAppMessage);

  return (
    <section className="relative overflow-hidden section-padding bg-white">
      <FlightPathBackground variant="subtle" className="opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(0,166,166,0.06),transparent_50%)]" aria-hidden />

      <Container className="relative z-10">
        <Reveal>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-aqua/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal ring-1 ring-teal/20">
            <Palmtree className="h-3.5 w-3.5" />
            {tourismPromo.badge}
          </span>
          <h2 className="mt-4 text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
            {tourismPromo.headline}
          </h2>
          <p className="mt-2 text-lg font-medium text-teal">{tourismPromo.title}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {tourismPromo.description}
          </p>
        </Reveal>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.08}>
          {visitDestinations.map((dest) => (
            <motion.div
              key={dest.id}
              whileHover={{ y: -6 }}
              className="glass-card group overflow-hidden p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-3xl" role="img" aria-label={dest.country}>
                  {dest.flag}
                </span>
                <span className="rounded-full bg-navy/5 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wider text-navy/70">
                  {dest.visitType.replace("-", " ")}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-navy group-hover:text-teal transition-colors">
                {dest.name}
              </h3>
              <p className="text-xs font-medium text-teal">{dest.region}</p>
              <ul className="mt-3 space-y-1.5">
                {dest.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-teal" />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </Stagger>

        <Reveal delay={0.1} className="mt-10 text-center">
          <div className="flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <MagneticButton className="w-full sm:w-auto">
              <GradientButton
                href={whatsappUrl}
                variant="secondary"
                external
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                {tourismPromo.ctaPrimary}
              </GradientButton>
            </MagneticButton>
            <GradientButton
              href={tourismPromo.serviceHref}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              {tourismPromo.ctaSecondary}
              <ArrowRight className="h-4 w-4" />
            </GradientButton>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">{tourismPromo.disclaimer}</p>
        </Reveal>
      </Container>
    </section>
  );
}
