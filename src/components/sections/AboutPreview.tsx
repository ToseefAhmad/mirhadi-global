import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { GradientButton } from "@/components/shared/GradientButton";
import { ArrowRight } from "lucide-react";

export function AboutPreview() {
  return (
    <section className="section-padding bg-white">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <SectionHeader
            badge="About Us"
            title="Guiding You With Honesty & Professional Care"
            description="We focus on lawful documentation support, transparent communication, and reliable service coordination for clients seeking global mobility solutions."
            align="left"
          />
          <Reveal direction="right">
            <div className="rounded-2xl border border-border bg-gradient-to-br from-ice to-white p-8 shadow-sm">
              <p className="text-sm font-medium uppercase tracking-wider text-teal">
                Message from {siteConfig.designation}
              </p>
              <p className="mt-4 text-lg font-semibold text-navy">{siteConfig.founderName}</p>
              <blockquote className="mt-4 border-l-2 border-teal pl-4 text-base leading-relaxed text-muted-foreground italic">
                &ldquo;At {siteConfig.brandName}, our goal is to guide clients with honesty, clarity,
                and professional care. We focus on lawful documentation support, transparent
                communication, and reliable service coordination.&rdquo;
              </blockquote>
              <GradientButton href="/about" variant="outline" className="mt-6">
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </GradientButton>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
