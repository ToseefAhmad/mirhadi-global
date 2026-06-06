"use client";

import { MessageCircle, Ticket, Search, Plane } from "lucide-react";
import { middleEastAirlines, ticketingPromo, ticketingWhatsAppMessage } from "@/config/airlines";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Container } from "@/components/shared/Container";
import { GradientButton } from "@/components/shared/GradientButton";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { AirlineCard } from "@/components/cards/AirlineCard";
import { AirlineMarquee } from "@/components/sections/AirlineMarquee";
import { Stagger } from "@/components/motion/Stagger";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import { FloatingParticles } from "@/components/backgrounds/FloatingParticles";

export function TicketingPromoSection() {
  const whatsappUrl = buildWhatsAppLink(ticketingWhatsAppMessage);

  return (
    <section className="relative overflow-hidden section-padding bg-ice">
      <SectionBackdrop variant="light" showMap showRoutes />
      <FloatingParticles className="opacity-50" />

      <Container className="relative z-10">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal ring-1 ring-teal/25">
              <Ticket className="h-3.5 w-3.5" />
              {ticketingPromo.badge}
            </span>
            <span className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-navy">
              {ticketingPromo.focusLabel}
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
            {ticketingPromo.headline}
          </h2>
          <p className="mt-2 text-lg font-medium text-teal">{ticketingPromo.title}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {ticketingPromo.description}
          </p>
        </Reveal>

        <div className="relative z-10 mt-8">
          <AirlineMarquee />
        </div>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" staggerDelay={0.06}>
          {middleEastAirlines.map((airline) => (
            <AirlineCard key={airline.id} airline={airline} />
          ))}
        </Stagger>

        <Reveal delay={0.15} className="mt-10">
          <div className="glass-card flex flex-col items-start gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal to-aqua text-white shadow-lg shadow-teal/25">
                <Search className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-navy">Search Middle East Flights</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Share your route, dates, and preferred airline — we coordinate fare options across
                  carriers listed above.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Pakistan ↔ UAE", "Pakistan ↔ Saudi", "GCC Regional", "Umrah Routes"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full bg-teal/10 px-2.5 py-1 text-xs font-medium text-teal"
                      >
                        <Plane className="h-3 w-3" />
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:shrink-0">
              <MagneticButton className="w-full sm:w-auto">
                <GradientButton href={whatsappUrl} variant="secondary" external size="lg" className="w-full sm:w-auto">
                  <MessageCircle className="h-4 w-4" />
                  {ticketingPromo.ctaPrimary}
                </GradientButton>
              </MagneticButton>
              <GradientButton href={ticketingPromo.serviceHref} variant="outline" size="sm" className="w-full sm:w-auto">
                {ticketingPromo.ctaSecondary}
              </GradientButton>
            </div>
          </div>
          <p className="mt-4 text-center text-[0.65rem] text-muted-foreground sm:text-xs">
            {ticketingPromo.disclaimer}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
