import { legalContent } from "@/config/legal";
import { pageKeywords } from "@/config/seo";
import { createMetadata } from "@/lib/seo";
import { PageSeo } from "@/components/seo/PageSeo";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${legalContent.privacy.title}.`,
  path: "/privacy",
  keywords: [...pageKeywords.privacy],
});

export default function PrivacyPage() {
  return (
    <>
      <PageSeo path="/privacy" title={legalContent.privacy.title} />
      <PageHero badge="Legal" title={legalContent.privacy.title} />
      <section className="section-padding bg-white">
        <Container>
          <div className="mx-auto max-w-3xl space-y-10">
            {legalContent.privacy.sections.map((section, i) => (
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
