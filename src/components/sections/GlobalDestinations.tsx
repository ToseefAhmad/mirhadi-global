import { MapPin } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Stagger } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";
import { WorldMapParallax } from "@/components/backgrounds/WorldMapParallax";
import { FlightPathBackground } from "@/components/backgrounds/FlightPathBackground";
import { NoiseOverlay } from "@/components/backgrounds/NoiseOverlay";

const destinations = [
  { name: "Saudi Arabia", region: "Middle East", note: "Umrah & business travel" },
  { name: "United Arab Emirates", region: "Middle East", note: "Tourism & employment" },
  { name: "United Kingdom", region: "Europe", note: "Study & visit visas" },
  { name: "Europe", region: "Schengen", note: "Tourism & business" },
  { name: "Canada", region: "North America", note: "Study & immigration" },
  { name: "Australia", region: "Oceania", note: "Study & skilled pathways" },
];

export function GlobalDestinations() {
  return (
    <section className="relative overflow-hidden section-padding bg-deep-navy text-white">
      <WorldMapParallax opacity={0.9} parallaxStrength={1} />
      <FlightPathBackground variant="subtle" className="opacity-35" />
      <NoiseOverlay className="opacity-[0.04]" />
      <div className="absolute inset-0 bg-teal-glow opacity-25" aria-hidden />

      <Container className="relative z-10">
        <SectionHeader
          badge="Global Reach"
          title="Destinations We Support"
          description="Examples of regions and countries our clients commonly inquire about. Availability depends on current regulations and individual eligibility."
          dark
        />
        <Stagger
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.1}
        >
          {destinations.map((d) => (
            <Reveal key={d.name}>
              <div className="glass-card-dark group p-5 transition-all duration-500 hover:border-aqua/30 hover:shadow-[0_16px_40px_-12px_rgba(0,166,166,0.3)] sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-teal/15 text-aqua transition-colors group-hover:bg-teal/25">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{d.name}</h3>
                    <p className="text-xs font-medium uppercase tracking-wider text-aqua/80">
                      {d.region}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/60">{d.note}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </Stagger>
        <p className="relative z-10 mt-8 text-center text-[0.65rem] text-white/40 sm:text-xs">
          Destination examples only — not an exhaustive list. Contact us for specific country
          guidance.
        </p>
      </Container>
    </section>
  );
}
