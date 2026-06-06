import { legalContent } from "@/config/legal";
import { pageKeywords } from "@/config/seo";
import { createMetadata } from "@/lib/seo";
import { PageSeo } from "@/components/seo/PageSeo";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = createMetadata({
  title: "Terms of Service",
  description: `Terms of service for ${legalContent.terms.title}.`,
  path: "/terms",
  keywords: [...pageKeywords.terms],
});

export default function TermsPage() {
  return (
    <>
      <PageSeo path="/terms" title={legalContent.terms.title} />
      <PageHero badge="Legal" title={legalContent.terms.title} />
      <section className="section-padding bg-white">
        <Container>
          <div className="mx-auto max-w-3xl space-y-10">
            {legalContent.terms.sections.map((section, i) => (
              <Reveal key={section.heading} delay={i * 0.05}>
                <h2 className="text-lg font-semibold text-navy">{section.heading}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {section.content}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
