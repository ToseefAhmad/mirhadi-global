import { getSortedOffers, getUmrahOffers } from "@/config/offers";
import { sectionCopy } from "@/config/sections";
import { siteConfig } from "@/config/site";
import { pageKeywords } from "@/config/seo";
import { createMetadata } from "@/lib/seo";
import { PageSeo } from "@/components/seo/PageSeo";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { OfferCard } from "@/components/cards/OfferCard";
import { Stagger } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";
import { DisclaimerStrip } from "@/components/shared/DisclaimerStrip";
import { CTASection } from "@/components/sections/CTASection";
import { FloatingParticles } from "@/components/backgrounds/FloatingParticles";

export const metadata = createMetadata({
  title: "Offers & Packages",
  description: `View current Umrah packages and consultancy offers from ${siteConfig.brandName}. Transparent facilitation — inquire for custom quotes.`,
  path: "/offers",
  keywords: [...pageKeywords.offers],
});

export default function OffersPage() {
  const umrahOffers = getUmrahOffers();
  const otherOffers = getSortedOffers().filter((o) => o.category !== "umrah");
  const copy = sectionCopy.offersPage;

  return (
    <>
      <PageSeo path="/offers" title={copy.title} description={copy.description} />
      <PageHero badge={copy.badge} title={copy.title} description={copy.description} />

      <section className="relative overflow-hidden section-padding bg-ice">
        <FloatingParticles className="opacity-40" />
        <Container className="relative z-10">
          <Reveal>
            <SectionHeader
              badge="Umrah Packages"
              title="Priority Umrah Offers"
              description="Our most requested facilitation packages — economy, premium, and group coordination."
              align="left"
            />
          </Reveal>
          <Stagger className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3" staggerDelay={0.1}>
            {umrahOffers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} variant="umrah" />
            ))}
          </Stagger>
        </Container>
      </section>

      {otherOffers.length > 0 && (
        <section className="section-padding bg-white">
          <Container>
            <SectionHeader
              badge="More Offers"
              title="Travel, Visa & Education"
              description="Additional consultation and coordination offers."
              align="left"
            />
            <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.08}>
              {otherOffers.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </Stagger>
          </Container>
        </section>
      )}

      <section className="section-padding bg-ice">
        <Container>
          <DisclaimerStrip />
          <p className="mt-4 text-center text-xs text-muted-foreground">
            All offers are subject to availability and official regulations. Prices are indicative;
            final quotes provided after consultation.
          </p>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
