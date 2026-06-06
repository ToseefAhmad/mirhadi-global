import { getPrioritizedServices, getFeaturedService, getPriorityTierServices } from "@/config/services";
import { sectionCopy } from "@/config/sections";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { Stagger } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";
import { GradientButton } from "@/components/shared/GradientButton";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import { ArrowRight, Star, Ticket, Palmtree } from "lucide-react";
import Link from "next/link";

export function ServicesShowcase() {
  const copy = sectionCopy.services;
  const prioritized = getPrioritizedServices();
  const featured = getFeaturedService();
  const ticketing = getPriorityTierServices(2);
  const tourism = getPriorityTierServices(3);
  const rest = prioritized.filter(
    (s) => !featured || (s.slug !== featured.slug && s.priority > 3 && s.priority < 40)
  );

  return (
    <section className="relative overflow-hidden section-padding bg-ice">
      <SectionBackdrop variant="light" showMap showRoutes />
      <Container className="relative z-10">
        <SectionHeader badge={copy.badge} title={copy.title} description={copy.description} />

        <div className="mb-8 grid gap-4 lg:grid-cols-3">
          {featured && (
            <Reveal className="lg:col-span-3">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-gold/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold ring-1 ring-gold/25">
                <Star className="h-3.5 w-3.5 fill-gold" />
                1st Priority
              </div>
              <ServiceCard service={featured} variant="light" featured />
            </Reveal>
          )}
          {ticketing && (
            <Reveal delay={0.05}>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-teal/10 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-teal">
                <Ticket className="h-3 w-3" />
                2nd Priority
              </div>
              <ServiceCard service={ticketing} variant="light" />
              <Link href="/services/ticketing-support" className="mt-2 inline-block text-xs font-medium text-teal hover:underline">
                View airlines →
              </Link>
            </Reveal>
          )}
          {tourism && (
            <Reveal delay={0.1}>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-aqua/10 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-teal">
                <Palmtree className="h-3 w-3" />
                3rd Priority
              </div>
              <ServiceCard service={tourism} variant="light" />
            </Reveal>
          )}
          <Reveal delay={0.15}>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-navy/5 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-navy">
              4th Priority
            </div>
            <div className="glass-card flex h-full min-h-[220px] flex-col justify-center p-5 sm:p-6">
              <p className="font-semibold text-navy">Documentation & Consultancy</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Visa, education, business, import/export, and file preparation support.
              </p>
              <Link href="/services" className="mt-4 text-sm font-medium text-teal hover:underline">
                Explore consultancy →
              </Link>
            </div>
          </Reveal>
        </div>

        <Stagger
          className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
          staggerDelay={0.09}
        >
          {rest.map((service) => (
            <ServiceCard key={service.slug} service={service} variant="light" />
          ))}
        </Stagger>

        <div className="relative z-10 mt-10 text-center sm:mt-12">
          <GradientButton href="/services" variant="outline" size="lg">
            View All Services
            <ArrowRight className="h-4 w-4" />
          </GradientButton>
        </div>
      </Container>
    </section>
  );
}
