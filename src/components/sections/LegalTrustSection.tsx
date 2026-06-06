import { legalContent } from "@/config/legal";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { LegalNoteCard } from "@/components/cards/LegalNoteCard";
import { Reveal } from "@/components/motion/Reveal";
import Link from "next/link";

export function LegalTrustSection() {
  return (
    <section className="section-padding bg-white">
      <Container>
        <SectionHeader
          badge="Legal Awareness"
          title="Transparent, Lawful Service Delivery"
          description="We believe trust is built through honesty about what we can and cannot do."
          align="left"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <LegalNoteCard title="No Guarantees">
              <p>{legalContent.disclaimer.intro}</p>
              <ul className="mt-3 list-disc space-y-2 pl-4">
                {legalContent.disclaimer.body.map((item) => (
                  <li key={item.slice(0, 30)}>{item}</li>
                ))}
              </ul>
            </LegalNoteCard>
          </Reveal>
          <Reveal delay={0.1}>
            <LegalNoteCard title="Client Responsibility">
              <p>{legalContent.disclaimer.clientResponsibility}</p>
              <Link
                href="/disclaimer"
                className="mt-4 inline-block text-sm font-medium text-teal hover:underline"
              >
                Read full disclaimer →
              </Link>
            </LegalNoteCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
