import { createMetadata } from "@/lib/seo";
import { requireService } from "@/lib/services-page";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceDetailContent } from "@/components/sections/ServiceDetailContent";
import { TicketingPromoSection } from "@/components/sections/TicketingPromoSection";

const slug = "ticketing-support";
const service = requireService(slug);

export const metadata = createMetadata({
  title: service.title,
  description: service.shortDescription,
  path: `/services/${slug}`,
});

export default function TicketingSupportPage() {
  return (
    <>
      <PageHero badge="2nd Priority Service" title={service.title} description={service.shortDescription} />
      <TicketingPromoSection />
      <ServiceDetailContent service={service} />
    </>
  );
}
