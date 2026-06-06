import { Globe2, FileSearch, Handshake, Clock } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { Stagger } from "@/components/motion/Stagger";

const features = [
  {
    icon: Globe2,
    title: "Global Perspective",
    description:
      "International travel, visa, education, and business support with a professional, worldwide outlook.",
  },
  {
    icon: FileSearch,
    title: "Documentation Precision",
    description:
      "Structured checklists and careful file review to help you prepare complete, accurate applications.",
  },
  {
    icon: Handshake,
    title: "Transparent Communication",
    description:
      "Clear guidance on processes, fees, and timelines — no misleading promises or hidden terms.",
  },
  {
    icon: Clock,
    title: "Dedicated Follow-up",
    description:
      "Consistent coordination and status updates throughout your service journey with us.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <Container>
        <SectionHeader
          badge="Why Choose Us"
          title="Trusted Advisory, Not Empty Promises"
          description="We combine professional consultancy with lawful, transparent service delivery."
        />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
