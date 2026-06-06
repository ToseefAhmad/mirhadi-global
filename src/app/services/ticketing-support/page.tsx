import { createServiceMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";
import { requireService } from "@/lib/services-page";
import { PageSeo } from "@/components/seo/PageSeo";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceDetailContent } from "@/components/sections/ServiceDetailContent";
import { TicketingPromoSection } from "@/components/sections/TicketingPromoSection";

const slug = "ticketing-support";
const service = requireService(slug);

export const metadata = createServiceMetadata(service);

export default function TicketingSupportPage() {
  return (
    <>
      <PageSeo
        path={`/services/${slug}`}
        title={service.title}
        description={service.shortDescription}
        schemas={[serviceSchema(service)]}
      />
      <PageHero badge="2nd Priority Service" title={service.title} description={service.shortDescription} />
      <TicketingPromoSection />
      <ServiceDetailContent service={service} />
    </>
  );
}
