import { siteConfig } from "@/config/site";
import { pageKeywords } from "@/config/seo";
import { createMetadata } from "@/lib/seo";
import { homeFaqSchema, servicesItemListSchema } from "@/lib/structured-data";
import { PageSeo } from "@/components/seo/PageSeo";
import { HeroSection } from "@/components/sections/HeroSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { UmrahPromoSection } from "@/components/sections/UmrahPromoSection";
import { TicketingPromoSection } from "@/components/sections/TicketingPromoSection";
import { TourismVisitsSection } from "@/components/sections/TourismVisitsSection";
import { ConsultancyPromoSection } from "@/components/sections/ConsultancyPromoSection";
import { OffersHomeSection } from "@/components/sections/OffersHomeSection";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { GlobalDestinations } from "@/components/sections/GlobalDestinations";
import { LegalTrustSection } from "@/components/sections/LegalTrustSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTASection } from "@/components/sections/CTASection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata = createMetadata({
  path: "/",
  keywords: [...pageKeywords.home],
});

export default function HomePage() {
  return (
    <>
      <PageSeo
        path="/"
        title={siteConfig.brandName}
        description={siteConfig.description}
        schemas={[homeFaqSchema(), servicesItemListSchema()]}
      />
      <HeroSection />
      <TrustBar />
      <UmrahPromoSection />
      <TicketingPromoSection />
      <TourismVisitsSection />
      <ConsultancyPromoSection />
      <OffersHomeSection />
      <ServicesShowcase />
      <WhyChooseUs />
      <ProcessTimeline />
      <GlobalDestinations />
      <LegalTrustSection />
      <FaqSection />
      <Testimonials />
      <CTASection />
      <ContactSection />
    </>
  );
}
