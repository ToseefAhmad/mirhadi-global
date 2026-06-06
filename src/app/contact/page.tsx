import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { ContactSection } from "@/components/sections/ContactSection";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = createMetadata({
  title: "Contact",
  description: `Contact ${siteConfig.brandName} for travel, visa, Umrah, education, and business consultancy. Phone, WhatsApp, email, and office in Burewala.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Contact"
        title="We Are Here to Help"
        description="Reach out via WhatsApp, phone, email, or visit our office in Burewala."
      />
      <section className="section-padding bg-ice">
        <Container>
          <Reveal>
            <div className="rounded-2xl border border-border bg-white overflow-hidden">
              <div className="flex items-center gap-3 border-b border-border bg-navy/5 px-6 py-4">
                <MapPin className="h-5 w-5 text-teal" />
                <div>
                  <p className="font-semibold text-navy">Office Location</p>
                  <p className="text-sm text-muted-foreground">{siteConfig.address}</p>
                </div>
              </div>
              <div className="flex h-64 items-center justify-center bg-gradient-to-br from-ice to-white text-sm text-muted-foreground">
                Map integration placeholder — embed Google Maps for Canal Road, Burewala
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
      <ContactSection />
    </>
  );
}
