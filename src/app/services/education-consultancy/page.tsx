import { createMetadata } from "@/lib/seo";
import { requireService } from "@/lib/services-page";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceDetailContent } from "@/components/sections/ServiceDetailContent";

const slug = "education-consultancy";
const service = requireService(slug);

export const metadata = createMetadata({
  title: service.title,
  description: service.shortDescription,
  path: `/services/${slug}`,
});

export default function EducationConsultancyPage() {
  return (
    <>
      <PageHero badge="Service" title={service.title} description={service.shortDescription} />
      <ServiceDetailContent service={service} />
    </>
  );
}
