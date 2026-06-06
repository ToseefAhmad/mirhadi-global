"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Tag } from "lucide-react";
import { sectionCopy } from "@/config/sections";
import { getHomeOffers } from "@/config/offers";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { OfferCard } from "@/components/cards/OfferCard";
import { Stagger } from "@/components/motion/Stagger";
import { GradientButton } from "@/components/shared/GradientButton";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import { FloatingParticles } from "@/components/backgrounds/FloatingParticles";

export function OffersHomeSection() {
  const copy = sectionCopy.offers;
  const homeOffers = getHomeOffers();

  return (
    <section className="relative overflow-hidden section-padding bg-white">
      <SectionBackdrop variant="light" showMap showRoutes />
      <FloatingParticles className="opacity-60" />

      <Container className="relative z-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            badge={copy.badge}
            title={copy.title}
            description={copy.description}
            align="left"
            className="mb-0"
          />
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="shrink-0"
          >
            <Link
              href="/offers"
              className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-teal/5 px-4 py-2 text-sm font-semibold text-teal transition-colors hover:bg-teal/10"
            >
              <Tag className="h-4 w-4" />
              {copy.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        <Stagger
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.1}
        >
          {homeOffers.map((offer) => (
            <OfferCard
              key={offer.id}
              offer={offer}
              variant={offer.category === "umrah" ? "umrah" : "default"}
            />
          ))}
        </Stagger>

        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <GradientButton href="/offers" variant="secondary" size="lg">
            {copy.viewAll}
            <ArrowRight className="h-4 w-4" />
          </GradientButton>
        </motion.div>
      </Container>
    </section>
  );
}
