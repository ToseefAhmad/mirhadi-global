import { CheckCircle, MessageCircle } from "lucide-react";
import type { Service } from "@/config/services";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/motion/Reveal";
import { LegalNoteCard } from "@/components/cards/LegalNoteCard";
import { GradientButton } from "@/components/shared/GradientButton";
import { Stagger } from "@/components/motion/Stagger";

type ServiceDetailContentProps = {
  service: Service;
};

export function ServiceDetailContent({ service }: ServiceDetailContentProps) {
  const whatsappUrl = buildWhatsAppLink(
    `Assalam o Alaikum, I would like information about ${service.title} services at Mirhadi Global Services.`
  );

  return (
    <>
      <section className="section-padding bg-white">
        <Container>
          <Reveal>
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal/10 text-teal">
                <ServiceIcon name={service.icon} className="h-7 w-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-navy">Overview</h2>
                <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">
                  {service.longDescription}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-padding bg-ice">
        <Container>
          <h2 className="text-2xl font-bold text-navy mb-8">What We Help With</h2>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {service.features.map((feature) => (
              <div key={feature} className="flex items-start gap-3 rounded-xl border border-border bg-white p-4">
                <CheckCircle className="h-5 w-5 shrink-0 text-teal mt-0.5" />
                <span className="text-sm text-charcoal">{feature}</span>
              </div>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="section-padding bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <h2 className="text-2xl font-bold text-navy mb-6">Our Process</h2>
              <ol className="space-y-4">
                {service.process.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-sm text-muted-foreground pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-2xl font-bold text-navy mb-6">General Document Checklist</h2>
              <ul className="space-y-3">
                {service.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                    {doc}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                Requirements vary by case, destination, and authority. We will provide a tailored
                checklist during consultation.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-ice">
        <Container>
          <LegalNoteCard title="Important Disclaimer">
            <p>{service.disclaimer}</p>
          </LegalNoteCard>
          <div className="mt-10 text-center">
            <GradientButton href={whatsappUrl} variant="secondary" external>
              <MessageCircle className="h-4 w-4" />
              {service.ctaLabel}
            </GradientButton>
          </div>
        </Container>
      </section>
    </>
  );
}
