import { createServiceMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";
import { requireService } from "@/lib/services-page";
import { PageSeo } from "@/components/seo/PageSeo";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceDetailContent } from "@/components/sections/ServiceDetailContent";

const slug = "education-consultancy";
const service = requireService(slug);

export const metadata = createServiceMetadata(service);

export default function EducationConsultancyPage() {
  return (
    <>
      <PageSeo
        path={`/services/${slug}`}
        title={service.title}
        description={service.shortDescription}
        schemas={[serviceSchema(service)]}
      />
      <PageHero badge="Service" title={service.title} description={service.shortDescription} />
      <ServiceDetailContent service={service} />
    </>
  );
}
