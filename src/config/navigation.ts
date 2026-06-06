import { siteConfig } from "./site";

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Umrah", href: "/services/umrah-facilitation", highlight: true },
  { label: "Ticketing", href: "/services/ticketing-support", highlight: true },
  { label: "Offers", href: "/offers" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "Disclaimer", href: "/disclaimer" },
] as const;

export const serviceNav = [
  { label: "★ Umrah Facilitation", href: "/services/umrah-facilitation", highlight: true },
  { label: "✈ Middle East Ticketing", href: "/services/ticketing-support", highlight: true },
  { label: "Tourism & Visits", href: "/services/travel-tourism" },
  { label: "Visa Consultancy", href: "/services/visa-consultancy" },
  { label: "Education Consultancy", href: "/services/education-consultancy" },
  { label: "Import / Export Support", href: "/services/import-export" },
] as const;

export const footerNav = {
  services: [
    { label: "Umrah Facilitation", href: "/services/umrah-facilitation" },
    { label: "Ticketing Support", href: "/services/ticketing-support" },
    { label: "Travel & Tourism", href: "/services/travel-tourism" },
    { label: "Visa Consultancy", href: "/services/visa-consultancy" },
    { label: "Education Consultancy", href: "/services/education-consultancy" },
    { label: "Import / Export", href: "/services/import-export" },
    { label: "All Services", href: "/services" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Offers", href: "/offers" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy" },
    { label: "Disclaimer", href: "/disclaimer" },
  ],
} as const;

export const whatsappDefaultMessage = `Assalam o Alaikum, I want information about ${siteConfig.brandName}.`;
