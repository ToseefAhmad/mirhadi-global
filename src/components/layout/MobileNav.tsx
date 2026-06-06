"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle, Star } from "lucide-react";
import { mainNav, serviceNav } from "@/config/navigation";
import { buildUmrahWhatsAppLink, defaultWhatsAppUrl } from "@/lib/whatsapp";
import { umrahWhatsAppMessage } from "@/config/umrah";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const umrahWhatsApp = buildUmrahWhatsAppLink(umrahWhatsAppMessage);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white backdrop-blur-sm focus-ring"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-deep-navy/60 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[min(100%,320px)] flex-col bg-deep-navy/98 shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-out safe-bottom",
          open ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <span className="text-sm font-semibold text-white/90">Menu</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-white/80 hover:bg-white/10 focus-ring"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "mb-1 block rounded-xl px-4 py-3.5 text-base font-medium transition-colors active:bg-white/10",
                "highlight" in item && item.highlight
                  ? "bg-gold/15 text-gold ring-1 ring-gold/25"
                  : "text-white/90 hover:bg-white/5 hover:text-aqua"
              )}
            >
              {"highlight" in item && item.highlight && (
                <Star className="mr-2 inline h-4 w-4 fill-gold" />
              )}
              {item.label}
            </Link>
          ))}
          <div className="my-4 border-t border-white/10" />
          <p className="px-4 pb-2 text-[0.65rem] font-semibold uppercase tracking-widest text-white/45">
            Services
          </p>
          {serviceNav.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              onClick={() => setOpen(false)}
              className={cn(
                "block rounded-lg px-4 py-2.5 text-sm transition-colors",
                "highlight" in s && s.highlight
                  ? "font-semibold text-gold"
                  : "text-white/70 hover:bg-white/5 hover:text-aqua"
              )}
            >
              {s.label}
            </Link>
          ))}
        </nav>

        <div className="space-y-2 border-t border-white/10 p-4">
          <Button asChild variant="gold" className="h-11 w-full">
            <a href={umrahWhatsApp} target="_blank" rel="noopener noreferrer">
              <Star className="h-4 w-4" />
              Umrah Inquiry
            </a>
          </Button>
          <Button asChild variant="secondary" className="h-11 w-full">
            <Link href="/services/ticketing-support" onClick={() => setOpen(false)}>
              Middle East Ticketing
            </Link>
          </Button>
          <Button asChild variant="secondary" className="h-12 w-full text-base">
            <a href={defaultWhatsAppUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
