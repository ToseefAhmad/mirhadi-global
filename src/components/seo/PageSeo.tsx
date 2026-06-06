import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/structured-data";

type PageSeoProps = {
  path: string;
  title: string;
  description?: string;
  schemas?: Record<string, unknown>[];
};

export function PageSeo({ path, title, description, schemas = [] }: PageSeoProps) {
  const breadcrumb = path === "/" ? null : breadcrumbSchema(path);

  return (
    <JsonLd
      data={[
        webPageSchema({ path, title, description }),
        ...(breadcrumb ? [breadcrumb] : []),
        ...schemas,
      ]}
    />
  );
}
