import { Target, Eye, Heart, Scale } from "lucide-react";
import { siteConfig } from "@/config/site";
import { pageKeywords } from "@/config/seo";
import { createMetadata } from "@/lib/seo";
import { PageSeo } from "@/components/seo/PageSeo";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { LegalNoteCard } from "@/components/cards/LegalNoteCard";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = createMetadata({
  title: "About Us",
  description: `Learn about ${siteConfig.brandName} — our mission, values, and professional approach to global travel, visa, and business consultancy.`,
  path: "/about",
  keywords: [...pageKeywords.about],
});

const values = [
  { icon: Heart, title: "Integrity", description: "Honest guidance without false promises or misleading claims." },
  { icon: Scale, title: "Compliance", description: "Lawful documentation support aligned with regulatory requirements." },
  { icon: Target, title: "Precision", description: "Careful file preparation and structured process management." },
  { icon: Eye, title: "Transparency", description: "Clear communication on fees, timelines, and service scope." },
];

export default function AboutPage() {
  return (
    <>
      <PageSeo
        path="/about"
        title={`About ${siteConfig.brandName}`}
        description={`Learn about ${siteConfig.brandName} — mission, values, and professional global consultancy.`}
      />
      <PageHero
        badge="About Us"
        title={`About ${siteConfig.brandName}`}
        description="A professional consultancy dedicated to global mobility, documentation support, and trustworthy service coordination."
      />

      <section className="section-padding bg-white">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h2 className="text-2xl font-bold text-navy">Introduction</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {siteConfig.legalName} is a private consultancy serving clients across Pakistan
                and internationally, with its registered office in Burewala, Pakistan,
                providing professional support for travel facilitation, visa documentation, Umrah
                arrangements, education consultancy, ticketing, import/export documentation, and
                global business services.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                We serve clients who value clarity, lawful processes, and professional coordination
                — whether planning international travel, preparing visa applications, pursuing
                education abroad, or expanding business globally.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-ice">
        <Container>
          <div className="grid gap-12 md:grid-cols-2">
            <Reveal>
              <h2 className="text-2xl font-bold text-navy">Our Mission</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                To guide clients with honesty, clarity, and professional care through every stage
                of their global mobility and documentation journey — ensuring they understand
                requirements, processes, and realistic outcomes.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-2xl font-bold text-navy">Our Vision</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                To be recognized as a trusted premium consultancy in Pakistan for international
                travel, visa, education, and business support — known for ethical service delivery
                and professional excellence.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-white">
        <Container>
          <SectionHeader badge="Values" title="What We Stand For" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <Reveal key={v.title}>
                <FeatureCard {...v} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-ice">
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-white p-8 md:p-12 shadow-sm">
            <p className="font-accent text-sm text-teal uppercase tracking-widest">
              Founder&apos;s Message
            </p>
            <h2 className="mt-2 text-2xl font-bold text-navy">{siteConfig.founderName}</h2>
            <p className="text-sm text-muted-foreground">{siteConfig.designation}</p>
            <blockquote className="mt-6 border-l-2 border-teal pl-6 text-lg leading-relaxed text-charcoal italic">
              &ldquo;At {siteConfig.brandName}, our goal is to guide clients with honesty, clarity,
              and professional care. We focus on lawful documentation support, transparent
              communication, and reliable service coordination.&rdquo;
            </blockquote>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-white">
        <Container>
          <LegalNoteCard title="Legal-Aware Service Approach">
            <p>{siteConfig.disclaimer}</p>
            <p className="mt-3">{siteConfig.legalStatus}</p>
          </LegalNoteCard>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
