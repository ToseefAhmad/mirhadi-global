"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, ArrowRight, Briefcase, ArrowUpRight } from "lucide-react";
import { consultancyPromo, consultancyAreas, consultancyWhatsAppMessage } from "@/config/consultancy";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Container } from "@/components/shared/Container";
import { GradientButton } from "@/components/shared/GradientButton";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";

export function ConsultancyPromoSection() {
  const whatsappUrl = buildWhatsAppLink(consultancyWhatsAppMessage);

  return (
    <section className="relative overflow-hidden section-padding bg-deep-navy text-white">
      <SectionBackdrop variant="dark" showMap showRoutes />
      <div className="absolute inset-0 bg-teal-glow opacity-20" aria-hidden />

      <Container className="relative z-10">
        <Reveal>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-aqua">
            <Briefcase className="h-3.5 w-3.5" />
            {consultancyPromo.badge}
          </span>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl md:text-4xl">
            {consultancyPromo.headline}
          </h2>
          <p className="mt-2 text-lg font-medium text-aqua">{consultancyPromo.title}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            {consultancyPromo.description}
          </p>
        </Reveal>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.08}>
          {consultancyAreas.map((area) => (
            <motion.div key={area.id} whileHover={{ y: -5 }} className="h-full">
              <Link
                href={area.href}
                className="glass-card-dark group flex h-full flex-col p-5 transition-all duration-500 hover:border-aqua/35 hover:shadow-[0_16px_40px_-12px_rgba(0,166,166,0.35)] sm:p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-teal/15 text-aqua transition-transform group-hover:scale-110">
                  <ServiceIcon name={area.icon} className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-aqua transition-colors">
                  {area.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">
                  {area.shortDescription}
                </p>
                <ul className="mt-4 space-y-1">
                  {area.highlights.map((h) => (
                    <li key={h} className="text-xs text-white/50">
                      • {h}
                    </li>
                  ))}
                </ul>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-aqua">
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </Stagger>

        <Reveal delay={0.12} className="mt-10 text-center">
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
                {consultancyPromo.ctaPrimary}
              </GradientButton>
            </MagneticButton>
            <GradientButton
              href={consultancyPromo.servicesHref}
              variant="glass"
              size="lg"
              className="w-full sm:w-auto"
            >
              {consultancyPromo.ctaSecondary}
              <ArrowRight className="h-4 w-4" />
            </GradientButton>
          </div>
          <p className="mt-4 text-xs text-white/40">{consultancyPromo.disclaimer}</p>
        </Reveal>
      </Container>
    </section>
  );
}
