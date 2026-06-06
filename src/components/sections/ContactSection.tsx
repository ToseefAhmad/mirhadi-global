import { Globe, Mail, MapPin, Phone, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { defaultWhatsAppUrl } from "@/lib/whatsapp";

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden section-padding bg-white">
      <Container className="relative z-10">
        <SectionHeader
          badge="Contact"
          title="Get in Touch"
          description="Reach out for consultation on any of our services. We respond promptly during business hours."
        />
        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          <Reveal className="space-y-4 sm:space-y-5 lg:col-span-2">
            {[
              { icon: Phone, label: "Phone / WhatsApp", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
              { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
              {
                icon: Globe,
                label: "Website",
                value: siteConfig.social.websiteDisplay,
                href: siteConfig.social.website,
              },
              { icon: MapPin, label: "Office", value: siteConfig.address },
              { icon: Clock, label: "Hours", value: siteConfig.businessHours },
            ].map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="flex min-w-0 gap-4 rounded-xl border border-border p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="mt-1 block break-words text-sm font-medium text-navy hover:text-teal"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 break-words text-sm text-navy">{value}</p>
                  )}
                </div>
              </div>
            ))}
            <a
              href={defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Chat on WhatsApp
            </a>
            <div className="pt-2">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Follow Us
              </p>
              <SocialLinks variant="inline" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="glass-card rounded-2xl p-5 sm:p-6 md:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
