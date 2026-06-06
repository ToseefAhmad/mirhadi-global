"use client";

import { MessageCircle, Phone, ArrowRight, Globe2, FileCheck, Shield } from "lucide-react";
import { siteConfig } from "@/config/site";
import { sectionCopy } from "@/config/sections";
import { defaultWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/shared/Container";
import { GradientButton } from "@/components/shared/GradientButton";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/shared/Badge";
import { FlightPathBackground } from "@/components/backgrounds/FlightPathBackground";
import { WorldMapParallax } from "@/components/backgrounds/WorldMapParallax";
import { AnimatedGradientMesh } from "@/components/backgrounds/AnimatedGradientMesh";
import { NoiseOverlay } from "@/components/backgrounds/NoiseOverlay";

const highlights = [
  { icon: Globe2, text: "Global mobility advisory" },
  { icon: FileCheck, text: "Documentation precision" },
  { icon: Shield, text: "Lawful, transparent process" },
];

export function CTASection() {
  const { cta } = sectionCopy;
  const telHref = `tel:${siteConfig.phone.replace(/\s/g, "")}`;

  return (
    <section className="relative overflow-hidden section-padding bg-hero-luxury">
      <WorldMapParallax opacity={0.7} parallaxStrength={0.6} />
      <FlightPathBackground variant="cta" className="opacity-70" />
      <AnimatedGradientMesh />
      <NoiseOverlay />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,166,70,0.08),transparent_55%)]"
        aria-hidden
      />

      <Container className="relative z-10">
        <Reveal>
          <div className="glass-card-dark mx-auto max-w-4xl border-white/20 p-6 sm:p-10 md:p-12">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden />

            <div className="relative text-center">
              <Badge variant="glass" className="mb-5">
                {cta.badge}
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
                {cta.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                {cta.description}
              </p>
            </div>

            <ul className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
              {highlights.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center justify-center gap-2 text-xs text-white/60 sm:text-sm"
                >
                  <Icon className="h-4 w-4 shrink-0 text-aqua" aria-hidden />
                  {text}
                </li>
              ))}
            </ul>

            <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
              <MagneticButton className="w-full sm:w-auto">
                <GradientButton
                  href={defaultWhatsAppUrl}
                  variant="secondary"
                  external
                  className="w-full sm:w-auto"
                  size="lg"
                >
                  <MessageCircle className="h-4 w-4" />
                  {cta.primaryLabel}
                </GradientButton>
              </MagneticButton>
              <MagneticButton className="w-full sm:w-auto">
                <GradientButton
                  href={telHref}
                  variant="glass"
                  className="w-full sm:w-auto"
                  size="lg"
                >
                  <Phone className="h-4 w-4" />
                  {siteConfig.phone}
                </GradientButton>
              </MagneticButton>
              <MagneticButton className="w-full sm:w-auto">
                <GradientButton
                  href={cta.tertiaryHref}
                  variant="outline"
                  className="w-full border-white/25 text-white hover:bg-white/10 sm:w-auto"
                  size="lg"
                >
                  {cta.tertiaryLabel}
                  <ArrowRight className="h-4 w-4" />
                </GradientButton>
              </MagneticButton>
            </div>

            <p className="relative mt-6 text-center text-[0.65rem] leading-relaxed text-white/40 sm:text-xs">
              {siteConfig.disclaimer}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
