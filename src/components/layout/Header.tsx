"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { mainNav, serviceNav } from "@/config/navigation";
import { buildUmrahWhatsAppLink } from "@/lib/whatsapp";
import { umrahWhatsAppMessage } from "@/config/umrah";
import { defaultWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./MobileNav";

function navLinkClass(highlight?: boolean, href?: string) {
  const isTicketing = href?.includes("ticketing");

  return cn(
    "group relative px-3 py-2 text-sm font-medium transition-all duration-200 xl:px-4",
    highlight && isTicketing
      ? "rounded-full bg-teal/25 text-aqua shadow-[0_2px_14px_rgba(0,166,166,0.35)] ring-1 ring-teal/40 backdrop-blur-sm hover:bg-teal/35 hover:shadow-[0_4px_20px_rgba(0,166,166,0.45)]"
      : highlight
        ? "rounded-full bg-gold/25 text-gold shadow-[0_2px_14px_rgba(212,175,55,0.35)] ring-1 ring-gold/40 backdrop-blur-sm hover:bg-gold/35 hover:shadow-[0_4px_20px_rgba(212,175,55,0.45)]"
        : "text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] hover:text-aqua"
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const umrahWhatsApp = buildUmrahWhatsAppLink(umrahWhatsAppMessage);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full border-b transition-all duration-300 backdrop-blur-xl",
        scrolled
          ? "border-white/15 bg-deep-navy/92 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "border-white/10 bg-deep-navy/80 shadow-[0_4px_24px_rgba(0,0,0,0.35)]"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-3 md:h-20">
          <div className="shrink-0 rounded-lg bg-white/95 p-1 shadow-[0_4px_20px_rgba(0,0,0,0.4)] ring-1 ring-white/30 backdrop-blur-sm sm:rounded-xl sm:p-1.5">
            <BrandLogo variant="main" priority />
          </div>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {mainNav.map((item) =>
              item.label === "Services" ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link href={item.href} className={navLinkClass()}>
                    {item.label}
                    <ChevronDown className="ml-0.5 inline h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 scale-x-0 bg-teal transition-transform group-hover:scale-x-100 xl:left-4 xl:right-4" />
                  </Link>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full pt-2">
                      <div className="min-w-[260px] rounded-xl border border-white/10 bg-deep-navy/98 p-2 shadow-xl backdrop-blur-md">
                        {serviceNav.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            className={cn(
                              "block rounded-lg px-4 py-2.5 text-sm transition-colors",
                              "highlight" in s && s.highlight
                                ? "bg-gold/10 font-semibold text-gold hover:bg-gold/20"
                                : "text-white/80 hover:bg-white/5 hover:text-aqua"
                            )}
                          >
                            {s.label}
                          </Link>
                        ))}
                        <Link
                          href="/offers"
                          className="mt-1 block rounded-lg border-t border-white/10 px-4 py-2.5 text-sm font-medium text-teal hover:text-aqua"
                        >
                          View Offers →
                        </Link>
                        <Link
                          href="/services"
                          className="block rounded-lg px-4 py-2.5 text-sm text-white/70 hover:text-aqua"
                        >
                          All Services
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={navLinkClass("highlight" in item && item.highlight, item.href)}
                >
                  {item.label}
                  {!("highlight" in item && item.highlight) && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 scale-x-0 bg-teal transition-transform group-hover:scale-x-100 xl:left-4 xl:right-4" />
                  )}
                </Link>
              )
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Button asChild variant="gold" size="sm" className="hidden lg:inline-flex text-xs">
              <a href={umrahWhatsApp} target="_blank" rel="noopener noreferrer">
                Umrah
              </a>
            </Button>
            <Button asChild variant="secondary" size="sm" className="hidden lg:inline-flex text-xs">
              <Link href="/services/ticketing-support">Ticketing</Link>
            </Button>
            <Button asChild variant="secondary" size="sm" className="hidden lg:inline-flex">
              <a href={defaultWhatsAppUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </Button>
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  );
}
