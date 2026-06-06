"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowRight, Plane } from "lucide-react";
import { siteConfig } from "@/config/site";
import { sectionCopy } from "@/config/sections";
import { heroFloatingServices } from "@/config/services";
import { defaultWhatsAppUrl } from "@/lib/whatsapp";
import { useMotionConfig } from "@/lib/animations";
import { animationConfig } from "@/config/animations";
import { Container } from "@/components/shared/Container";
import { Badge } from "@/components/shared/Badge";
import { GradientButton } from "@/components/shared/GradientButton";
import { GlobalGridBackground } from "@/components/backgrounds/GlobalGridBackground";
import { FlightPathBackground } from "@/components/backgrounds/FlightPathBackground";
import { WorldMapParallax } from "@/components/backgrounds/WorldMapParallax";
import { AnimatedGradientMesh } from "@/components/backgrounds/AnimatedGradientMesh";
import { NoiseOverlay } from "@/components/backgrounds/NoiseOverlay";
import { FloatingParticles } from "@/components/backgrounds/FloatingParticles";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { cn } from "@/lib/utils";
import { umrahPromo, umrahWhatsAppMessage } from "@/config/umrah";
import { buildUmrahWhatsAppLink } from "@/lib/whatsapp";
import Link from "next/link";
import { Star } from "lucide-react";

function StaggeredHeading({ text }: { text: string }) {
  const words = text.split(" ");
  const { transition, prefersReducedMotion, hydrated } = useMotionConfig();

  return (
    <h1 className="w-full min-w-0 break-words text-[1.45rem] font-bold leading-[1.25] tracking-tight text-white sm:text-3xl md:text-4xl xl:text-[2.35rem] xl:leading-[1.15] 2xl:text-[2.85rem] 2xl:leading-[1.12]">
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="mr-[0.22em] inline"
          initial={
            !hydrated || prefersReducedMotion ? false : { opacity: 0, y: 28 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            ...transition,
            delay: 0.25 + i * animationConfig.stagger.words,
            ease: animationConfig.ease.out,
          }}
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}

function MobileServiceChips() {
  const { hydrated } = useMotionConfig();

  return (
    <div className="mt-8 flex max-w-full flex-wrap gap-2 xl:hidden">
      {heroFloatingServices.map((label, i) => (
        <motion.span
          key={label}
          initial={false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: hydrated ? 0.9 + i * 0.06 : 0 }}
          className="glass-panel px-3 py-1.5 text-xs font-medium text-white/90"
        >
          <span className="mr-1.5 text-aqua">●</span>
          {label}
        </motion.span>
      ))}
    </div>
  );
}

export function HeroSection() {
  const { transition, hydrated } = useMotionConfig();

  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-hero-luxury">
      <GlobalGridBackground />
      <WorldMapParallax opacity={1} parallaxStrength={1.2} />
      <FlightPathBackground variant="hero" />
      <AnimatedGradientMesh />
      <FloatingParticles />
      <NoiseOverlay />

      <div
        className="absolute left-1/2 top-[28%] h-[min(500px,60vw)] w-[min(500px,80vw)] -translate-x-1/2 rounded-full bg-teal/12 blur-[100px] md:blur-[120px]"
        aria-hidden
      />
      <div
        className="absolute right-0 top-1/4 h-64 w-64 rounded-full bg-gold/8 blur-[80px] md:h-80 md:w-80"
        aria-hidden
      />

      <Container className="relative z-10 flex min-h-[100dvh] flex-col justify-center pt-20 pb-24 sm:pt-24 md:pt-28 md:pb-28">
        <div className="grid w-full min-w-0 items-center gap-10 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:gap-12 2xl:gap-16">
          <div className="relative z-20 w-full min-w-0 max-w-2xl xl:max-w-none xl:pr-4 2xl:pr-8">
            <motion.div
              className="flex max-w-full flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center"
              initial={hydrated ? { opacity: 0, y: 20 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={transition}
            >
              <Badge variant="glass">{sectionCopy.hero.badge}</Badge>
              <Link
                href="/services/umrah-facilitation"
                className="inline-flex max-w-full items-center gap-1.5 self-start rounded-full bg-gold/20 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-gold ring-1 ring-gold/40 transition-all hover:bg-gold/30 sm:text-xs"
              >
                <Star className="h-3 w-3 fill-gold" />
                {umrahPromo.badge}
              </Link>
            </motion.div>

            <div className="mt-5 w-full min-w-0 sm:mt-6">
              <StaggeredHeading text={siteConfig.tagline} />
            </div>

            <motion.p
              className="mt-5 w-full min-w-0 max-w-xl break-words text-sm leading-relaxed text-white/70 sm:mt-6 sm:text-base md:text-lg"
              initial={hydrated ? { opacity: 0, y: 16 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: hydrated ? 0.55 : 0 }}
            >
              {siteConfig.description}
            </motion.p>

            <motion.div
              className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4"
              initial={hydrated ? { opacity: 0, scale: 0.96 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...transition, delay: hydrated ? 0.7 : 0 }}
            >
              <MagneticButton className="w-full sm:w-auto">
                <GradientButton
                  href={buildUmrahWhatsAppLink(umrahWhatsAppMessage)}
                  variant="gold"
                  external
                  className="w-full sm:w-auto"
                  size="lg"
                >
                  <MessageCircle className="h-4 w-4" />
                  Umrah on WhatsApp
                </GradientButton>
              </MagneticButton>
              <MagneticButton className="w-full sm:w-auto">
                <GradientButton
                  href={defaultWhatsAppUrl}
                  variant="secondary"
                  external
                  className="w-full sm:w-auto"
                  size="lg"
                >
                  <MessageCircle className="h-4 w-4" />
                  General Inquiry
                </GradientButton>
              </MagneticButton>
              <MagneticButton className="w-full sm:w-auto">
                <GradientButton href="/services" variant="glass" className="w-full sm:w-auto" size="lg">
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </GradientButton>
              </MagneticButton>
            </motion.div>

            <MobileServiceChips />
          </div>

          <div className="relative hidden min-h-[400px] overflow-hidden xl:block xl:min-h-[460px]">
            {heroFloatingServices.map((label, i) => {
              const positions = [
                "right-[6%] top-[6%]",
                "right-[4%] top-[30%]",
                "left-[58%] top-[58%]",
                "right-[8%] bottom-[16%]",
                "left-[50%] top-[24%]",
              ];
              return (
                <motion.div
                  key={label}
                  className={cn(
                    `absolute ${positions[i]} glass-panel z-10 px-4 py-3 text-sm font-medium text-white shadow-xl ring-1`,
                    label === "Umrah" && "ring-gold/40 bg-gold/10 font-semibold text-gold",
                    label === "Ticketing" && "ring-teal/40 bg-teal/10 font-semibold text-aqua",
                    label === "Tourism" && "ring-aqua/30 bg-white/10 text-aqua",
                    label === "Consultancy" && "ring-white/20 bg-white/5",
                    !["Umrah", "Ticketing", "Tourism", "Consultancy"].includes(label) && "ring-white/10"
                  )}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: [0, -10, 0] }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.75 + i * 0.1 },
                    y: {
                      duration: 4.5 + i * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.75 + i * 0.1,
                    },
                  }}
                >
                  <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-aqua shadow-[0_0_8px_#28D4D4]" />
                  {label}
                </motion.div>
              );
            })}
            <motion.div
              className="absolute left-[30%] top-[40%] z-20 -translate-x-1/2 -translate-y-1/2"
              animate={{ rotate: [0, 4, 0], scale: [1, 1.03, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-teal/25 via-navy/40 to-deep-navy/60 shadow-2xl backdrop-blur-xl xl:h-28 xl:w-28">
                <Plane className="h-10 w-10 text-aqua drop-shadow-[0_0_12px_rgba(40,212,212,0.5)] xl:h-11 xl:w-11" />
              </div>
            </motion.div>
          </div>
        </div>
      </Container>

      <motion.div
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:block md:bottom-8"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      >
        <div className="h-10 w-6 rounded-full border-2 border-white/25 p-1.5 backdrop-blur-sm">
          <motion.div
            className="mx-auto h-2 w-1 rounded-full bg-teal"
            animate={{ y: [0, 6, 0], opacity: [1, 0.4, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
