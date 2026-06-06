import type { ServiceIconName } from "./services";

export type ConsultancyArea = {
  id: string;
  title: string;
  slug: string;
  icon: ServiceIconName;
  shortDescription: string;
  href: string;
  highlights: string[];
};

export const consultancyPromo = {
  badge: "4th Priority — Consultancy",
  title: "Documentation & Global Consultancy",
  headline: "Visa, Education, Business & Trade Advisory",
  description:
    "Professional consultancy and documentation support across visa applications, study abroad planning, business advisory, import/export coordination, and file preparation.",
  ctaPrimary: "Consult Our Team",
  ctaSecondary: "All Services",
  servicesHref: "/services",
  disclaimer:
    "Consultancy and documentation support only. Approvals and decisions rest with embassies, universities, and relevant authorities.",
} as const;

/** Consultancy areas mapped from existing services */
export const consultancyAreas: ConsultancyArea[] = [
  {
    id: "visa",
    title: "Visa Consultancy",
    slug: "visa-consultancy",
    icon: "file-check",
    shortDescription:
      "Tourist, business, student, and family visa documentation support with clear application guidance.",
    href: "/services/visa-consultancy",
    highlights: ["Document checklists", "Application guidance", "Embassy coordination"],
  },
  {
    id: "education",
    title: "Education Consultancy",
    slug: "education-consultancy",
    icon: "graduation-cap",
    shortDescription:
      "Study abroad advisory — university shortlisting, applications, and student visa documentation.",
    href: "/services/education-consultancy",
    highlights: ["University shortlisting", "SOP guidance", "Admission file prep"],
  },
  {
    id: "documentation",
    title: "Documentation Support",
    slug: "documentation-support",
    icon: "file-text",
    shortDescription:
      "Attestation, translation coordination, and organized file preparation for official submissions.",
    href: "/contact?service=Documentation%20Support",
    highlights: ["File organization", "Attestation guidance", "Cover letters"],
  },
  {
    id: "import-export",
    title: "Import / Export Support",
    slug: "import-export",
    icon: "ship",
    shortDescription:
      "Trade documentation, customs advisory, and international business coordination support.",
    href: "/services/import-export",
    highlights: ["Trade documents", "Customs advisory", "Shipping coordination"],
  },
  {
    id: "business",
    title: "Business Consultancy",
    slug: "business-consultancy",
    icon: "briefcase",
    shortDescription:
      "Global business advisory, company documentation, and cross-border venture support.",
    href: "/contact?service=Business%20Consultancy",
    highlights: ["Market entry", "Business plans", "Corporate documentation"],
  },
];

export const consultancyWhatsAppMessage =
  "Assalam o Alaikum, I need consultancy and documentation support from Mirhadi Global Services.";
