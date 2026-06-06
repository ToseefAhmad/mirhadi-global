import { Quote } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Stagger } from "@/components/motion/Stagger";

const testimonials = [
  {
    quote:
      "Clear guidance throughout my visa documentation process. They explained every step without making false promises.",
    author: "Client — Visa Support",
  },
  {
    quote:
      "Professional Umrah coordination with transparent communication about requirements and timelines.",
    author: "Client — Umrah Facilitation",
  },
  {
    quote:
      "Helpful education consultancy for my son's study abroad application. Honest about university decisions.",
    author: "Client — Education Consultancy",
  },
];

export function Testimonials() {
  return (
    <section className="section-padding bg-ice">
      <Container>
        <SectionHeader
          badge="Client Feedback"
          title="What Clients Appreciate"
          description="Representative feedback highlighting our approach to professional service."
        />
        <Stagger className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="rounded-2xl border border-border bg-white p-6 shadow-sm"
            >
              <Quote className="h-8 w-8 text-teal/30" />
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="mt-4 text-xs font-medium text-navy">{t.author}</p>
            </div>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
