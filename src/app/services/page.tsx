import { getPrioritizedServices } from "@/config/services";
import { sectionCopy } from "@/config/sections";
import { pageKeywords } from "@/config/seo";
import { createMetadata } from "@/lib/seo";
import { PageSeo } from "@/components/seo/PageSeo";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { Stagger } from "@/components/motion/Stagger";
import { DisclaimerStrip } from "@/components/shared/DisclaimerStrip";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";

export const metadata = createMetadata({
  title: "Services",
  description: sectionCopy.services.description,
  path: "/services",
  keywords: [...pageKeywords.services],
});

export default function ServicesPage() {
  return (
    <>
      <PageSeo
        path="/services"
        title="Professional Global Services"
        description={sectionCopy.services.description}
      />
      <PageHero
        badge="Services"
        title="Professional Global Services"
        description={sectionCopy.services.description}
      />
      <section className="relative overflow-hidden section-padding bg-ice">
        <SectionBackdrop variant="light" showMap showRoutes />
        <Container className="relative z-10">
          <Stagger
            className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
            staggerDelay={0.08}
          >
            {getPrioritizedServices().map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </Stagger>
          <DisclaimerStrip className="relative z-10 mt-10 sm:mt-12" />
        </Container>
      </section>
    </>
  );
}
