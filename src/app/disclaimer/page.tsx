import { legalContent } from "@/config/legal";
import { pageKeywords } from "@/config/seo";
import { createMetadata } from "@/lib/seo";
import { PageSeo } from "@/components/seo/PageSeo";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/motion/Reveal";
import { LegalNoteCard } from "@/components/cards/LegalNoteCard";

export const metadata = createMetadata({
  title: "Disclaimer",
  description: legalContent.disclaimer.intro,
  path: "/disclaimer",
  keywords: [...pageKeywords.disclaimer],
});

export default function DisclaimerPage() {
  return (
    <>
      <PageSeo
        path="/disclaimer"
        title={legalContent.disclaimer.title}
        description={legalContent.disclaimer.intro}
      />
      <PageHero
        badge="Legal"
        title={legalContent.disclaimer.title}
        description={legalContent.disclaimer.intro}
      />
      <section className="section-padding bg-white">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8">
            <Reveal>
              <LegalNoteCard>
                <p className="font-medium text-navy mb-4">{legalContent.disclaimer.intro}</p>
                <ul className="list-disc space-y-3 pl-5">
                  {legalContent.disclaimer.body.map((item) => (
                    <li key={item.slice(0, 40)}>{item}</li>
                  ))}
                </ul>
              </LegalNoteCard>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-xl border border-border p-6">
                <h2 className="text-lg font-semibold text-navy">Client Responsibility</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {legalContent.disclaimer.clientResponsibility}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
