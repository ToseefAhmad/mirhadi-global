"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MessageCircle,
  ArrowRight,
  Landmark,
  Star,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { umrahPromo, umrahWhatsAppMessage } from "@/config/umrah";
import { buildUmrahWhatsAppLink } from "@/lib/whatsapp";
import { Container } from "@/components/shared/Container";
import { GradientButton } from "@/components/shared/GradientButton";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { FloatingParticles } from "@/components/backgrounds/FloatingParticles";
import { FlightPathBackground } from "@/components/backgrounds/FlightPathBackground";
import { ShimmerBorder } from "@/components/motion/ShimmerBorder";

export function UmrahPromoSection() {
  const whatsappUrl = buildUmrahWhatsAppLink(umrahWhatsAppMessage);

  return (
    <section className="relative overflow-hidden py-10 sm:py-14 md:py-16">
      <div className="absolute inset-0 bg-gradient-to-br from-deep-navy via-[#041a38] to-navy" aria-hidden />
      <FlightPathBackground variant="cta" className="opacity-50" />
      <FloatingParticles />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(201,166,70,0.15),transparent_50%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_30%,rgba(0,166,166,0.12),transparent_45%)]"
        aria-hidden
      />

      <Container className="relative z-10">
        <Reveal>
          <ShimmerBorder variant="umrah" className="overflow-hidden">
            <div className="relative overflow-hidden rounded-2xl border border-gold/20 bg-gradient-to-br from-navy/90 via-deep-navy/95 to-royal-navy/90 p-6 backdrop-blur-xl sm:p-8 md:p-10 lg:p-12">
              <motion.div
                className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-gold/90 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-deep-navy shadow-lg sm:right-4 sm:top-4 sm:text-xs"
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {umrahPromo.badge}
              </motion.div>

              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-aqua">
                    <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                    {umrahPromo.ribbon}
                  </span>

                  <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
                    {umrahPromo.headline}
                  </h2>
                  <p className="mt-2 text-lg font-medium text-gold/90">{umrahPromo.title}</p>
                  <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                    {umrahPromo.description}
                  </p>

                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {umrahPromo.highlights.map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + i * 0.08 }}
                        className="flex items-start gap-2 text-sm text-white/75"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <MagneticButton className="w-full sm:w-auto">
                      <GradientButton
                        href={whatsappUrl}
                        variant="gold"
                        size="lg"
                        external
                        className="w-full sm:w-auto"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {umrahPromo.ctaPrimary}
                      </GradientButton>
                    </MagneticButton>
                    <MagneticButton className="w-full sm:w-auto">
                      <GradientButton
                        href={umrahPromo.serviceHref}
                        variant="glass"
                        size="lg"
                        className="w-full sm:w-auto"
                      >
                        {umrahPromo.ctaSecondary}
                        <ArrowRight className="h-4 w-4" />
                      </GradientButton>
                    </MagneticButton>
                    <Link
                      href={umrahPromo.offersHref}
                      className="inline-flex items-center justify-center gap-1 px-2 py-2 text-sm font-medium text-aqua transition-colors hover:text-white sm:justify-start"
                    >
                      View Umrah offers
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="relative flex items-center justify-center">
                  <motion.div
                    className="absolute h-48 w-48 rounded-full border border-gold/20 sm:h-64 sm:w-64"
                    animate={{ rotate: 360, scale: [1, 1.05, 1] }}
                    transition={{
                      rotate: { duration: 30, repeat: Infinity, ease: "linear" },
                      scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                    }}
                    aria-hidden
                  />
                  <motion.div
                    className="absolute h-36 w-36 rounded-full border border-teal/25 sm:h-48 sm:w-48"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    aria-hidden
                  />
                  <motion.div
                    className="relative flex h-36 w-36 flex-col items-center justify-center rounded-3xl border border-white/15 bg-gradient-to-br from-gold/20 via-teal/15 to-navy/60 shadow-2xl backdrop-blur-md sm:h-44 sm:w-44 md:h-52 md:w-52"
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Landmark className="h-14 w-14 text-gold drop-shadow-[0_0_20px_rgba(201,166,70,0.5)] sm:h-16 sm:w-16" />
                    <span className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-aqua">
                      Umrah
                    </span>
                    <span className="mt-0.5 text-[0.6rem] text-white/50">Facilitation</span>
                  </motion.div>

                  {[0, 1, 2, 3].map((i) => (
                    <motion.span
                      key={i}
                      className="absolute h-2 w-2 rounded-full bg-gold/80"
                      style={{
                        top: `${20 + i * 18}%`,
                        left: i % 2 === 0 ? "8%" : "88%",
                      }}
                      animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.4,
                      }}
                      aria-hidden
                    />
                  ))}
                </div>
              </div>

              <p className="mt-6 border-t border-white/10 pt-4 text-[0.65rem] leading-relaxed text-white/40 sm:text-xs">
                {umrahPromo.disclaimer}
              </p>
            </div>
          </ShimmerBorder>
        </Reveal>
      </Container>
    </section>
  );
}
