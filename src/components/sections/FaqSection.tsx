import { aiFaqs } from "@/config/ai-seo";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="section-padding bg-white"
      aria-labelledby="faq-heading"
    >
      <Container>
        <SectionHeader
          badge="FAQ"
          title="Frequently Asked Questions"
          description="Clear answers about our services, location, and how to get in touch — structured for easy reference."
        />
        <div className="mx-auto max-w-3xl divide-y divide-border">
          {aiFaqs.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 0.04}>
              <details className="group py-5">
                <summary
                  id={i === 0 ? "faq-heading" : undefined}
                  className="cursor-pointer list-none text-base font-semibold text-navy marker:content-none sm:text-lg [&::-webkit-details-marker]:hidden"
                >
                  <span className="flex items-start justify-between gap-4">
                    {faq.question}
                    <span
                      className="mt-1 shrink-0 text-teal transition-transform group-open:rotate-45"
                      aria-hidden
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {faq.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
