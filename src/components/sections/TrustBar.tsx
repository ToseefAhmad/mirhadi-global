import { Shield, Eye, FileCheck, Scale } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Stagger } from "@/components/motion/Stagger";

const trustItems = [
  { icon: Shield, label: "Professional Support" },
  { icon: Eye, label: "Clear Guidance" },
  { icon: FileCheck, label: "Transparent Process" },
  { icon: Scale, label: "Lawful Services" },
];

export function TrustBar() {
  return (
    <section className="relative border-y border-border/80 bg-white/90 py-6 backdrop-blur-sm sm:py-8">
      <Container>
        <Stagger className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4 md:gap-8">
          {trustItems.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2.5 text-center sm:flex-row sm:gap-3 sm:text-left"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal/15 bg-gradient-to-br from-teal/5 to-aqua/10 text-teal shadow-sm">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold leading-snug text-navy sm:text-sm">
                {label}
              </span>
            </div>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
