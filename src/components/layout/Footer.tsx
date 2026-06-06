import Link from "next/link";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { footerNav } from "@/config/navigation";
import { Container } from "@/components/shared/Container";
import { DisclaimerStrip } from "@/components/shared/DisclaimerStrip";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-deep-navy text-white/80">
      <Container className="section-padding">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <BrandLogo variant="footer" linkToHome={false} />
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {siteConfig.legalName}
            </p>
            <p className="mt-2 text-xs text-white/40">{siteConfig.legalStatus}</p>
            <div className="mt-5">
              <SocialLinks variant="footer" />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-aqua">
              Services
            </h3>
            <ul className="mt-4 space-y-2">
              {footerNav.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-aqua"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-aqua">
              Company
            </h3>
            <ul className="mt-4 space-y-2">
              {footerNav.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-aqua"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {footerNav.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-aqua"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-aqua">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="flex items-start gap-2 text-sm text-white/70 hover:text-aqua"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="min-w-0 break-words">{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-2 text-sm text-white/70 hover:text-aqua"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="min-w-0 break-all">{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <span className="min-w-0 break-words">{siteConfig.shortAddress}</span>
              </li>
              <li>
                <a
                  href={siteConfig.social.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-sm text-white/70 hover:text-aqua"
                >
                  <Globe className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="min-w-0 break-all">{siteConfig.social.websiteDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <DisclaimerStrip className="mt-12 bg-white/5 text-white/50 border-white/10" />

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p suppressHydrationWarning>
            © {year} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>{siteConfig.domain}</p>
        </div>
      </Container>
    </footer>
  );
}
