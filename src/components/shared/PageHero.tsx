"use client";

import { motion } from "framer-motion";
import { Container } from "./Container";
import { Badge } from "./Badge";
import { GlobalGridBackground } from "@/components/backgrounds/GlobalGridBackground";
import { FlightPathBackground } from "@/components/backgrounds/FlightPathBackground";
import { WorldMapParallax } from "@/components/backgrounds/WorldMapParallax";
import { NoiseOverlay } from "@/components/backgrounds/NoiseOverlay";
import { useMotionConfig } from "@/lib/animations";
import { animationConfig } from "@/config/animations";

type PageHeroProps = {
  badge?: string;
  title: string;
  description?: string;
};

export function PageHero({ badge, title, description }: PageHeroProps) {
  const { transition, prefersReducedMotion, hydrated } = useMotionConfig();

  return (
    <section className="relative overflow-hidden bg-hero-luxury pt-24 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24">
      <GlobalGridBackground />
      <WorldMapParallax opacity={0.85} parallaxStrength={0.7} />
      <FlightPathBackground variant="subtle" className="opacity-55" />
      <NoiseOverlay />
      <div className="absolute inset-0 bg-teal-glow opacity-35" aria-hidden />
      <div
        className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-ice to-transparent md:h-32"
        aria-hidden
      />

      <Container className="relative z-10">
        {badge && (
          <motion.div
            initial={hydrated ? { opacity: 0, y: 16, filter: "blur(4px)" } : false}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ ...transition, ease: animationConfig.ease.out }}
          >
            <Badge variant="glass">{badge}</Badge>
          </motion.div>
        )}
        <motion.h1
          className="mt-4 max-w-3xl text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl"
          initial={
            !hydrated || prefersReducedMotion
              ? false
              : { opacity: 0, y: 24, filter: "blur(6px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ ...transition, delay: 0.08, ease: animationConfig.ease.out }}
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base md:text-lg"
            initial={!hydrated || prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: 0.16, ease: animationConfig.ease.out }}
          >
            {description}
          </motion.p>
        )}
      </Container>
    </section>
  );
}
