export type ServiceIconName =
  | "plane"
  | "file-check"
  | "landmark"
  | "ticket"
  | "graduation-cap"
  | "file-text"
  | "ship"
  | "briefcase";

export type Service = {
  title: string;
  slug: string;
  icon: ServiceIconName;
  priority: number;
  featured?: boolean;
  shortDescription: string;
  longDescription: string;
  features: string[];
  disclaimer: string;
  ctaLabel: string;
  visualKeyword: string;
  hasDetailPage: boolean;
  documents: string[];
  process: string[];
};

export const services: Service[] = [
  {
    title: "Umrah Facilitation",
    slug: "umrah-facilitation",
    icon: "landmark",
    priority: 1,
    featured: true,
    shortDescription:
      "Coordination support for Umrah travel arrangements, documentation, and pilgrimage planning guidance.",
    longDescription:
      "We assist clients with Umrah facilitation including travel coordination, documentation guidance, and package advisory. We are a private consultancy — not affiliated with any Hajj or Umrah authority.",
    features: [
      "Umrah package advisory",
      "Travel and accommodation coordination",
      "Documentation and vaccination guidance",
      "Group Umrah coordination support",
      "Pre-departure orientation briefing",
      "Return travel coordination",
    ],
    disclaimer:
      "We are not affiliated with the Ministry of Hajj and Umrah or any official pilgrimage authority. Permits and approvals are subject to official regulations.",
    ctaLabel: "Plan Umrah Journey",
    visualKeyword: "holy-destination",
    hasDetailPage: true,
    documents: [
      "Valid passport",
      "CNIC / national ID",
      "Vaccination certificates (as required)",
      "Mahram documentation (where applicable)",
      "Travel insurance",
      "Package agreement documents",
    ],
    process: [
      "Consultation on Umrah requirements",
      "Package and travel planning",
      "Documentation preparation",
      "Booking coordination",
      "Pre-departure briefing and follow-up",
    ],
  },
  {
    title: "Travel & Tourism",
    slug: "travel-tourism",
    icon: "plane",
    priority: 3,
    featured: false,
    shortDescription:
      "Tourism trips, family visits, and leisure travel coordination to Saudi Arabia, UAE, UK, Europe, and beyond.",
    longDescription:
      "We provide structured travel facilitation and tourism advisory support — helping clients plan journeys with clarity on documentation, bookings coordination, and destination guidance. Our approach emphasizes lawful travel preparation and transparent communication.",
    features: [
      "Domestic and international travel guidance",
      "Itinerary and destination advisory",
      "Tour package coordination support",
      "Travel documentation checklist guidance",
      "Group and family travel coordination",
      "Pre-departure briefing support",
    ],
    disclaimer:
      "Travel permissions and entry requirements are determined by relevant authorities. We provide facilitation and guidance only.",
    ctaLabel: "Discuss Travel Plans",
    visualKeyword: "flight-routes",
    hasDetailPage: true,
    documents: [
      "Valid passport (6+ months validity recommended)",
      "CNIC / national ID",
      "Previous travel history (if applicable)",
      "Visa documents (if required for destination)",
      "Travel insurance (where applicable)",
    ],
    process: [
      "Initial consultation on travel goals",
      "Destination and documentation review",
      "Itinerary and booking coordination",
      "Pre-travel checklist briefing",
      "Follow-up support before departure",
    ],
  },
  {
    title: "Visa Consultancy",
    slug: "visa-consultancy",
    icon: "file-check",
    priority: 41,
    shortDescription:
      "Documentation support and application guidance for tourist, business, student, and family visa categories.",
    longDescription:
      "Our visa consultancy focuses on accurate documentation preparation, application form guidance, and submission coordination. We help clients understand requirements clearly — without making promises about approval outcomes.",
    features: [
      "Visa category assessment guidance",
      "Document checklist preparation",
      "Application form assistance",
      "Embassy appointment coordination support",
      "Cover letter and SOP guidance",
      "Post-submission follow-up support",
    ],
    disclaimer:
      "Visa decisions are made solely by embassies and immigration authorities. We do not guarantee approval.",
    ctaLabel: "Get Visa Guidance",
    visualKeyword: "passport-stamp",
    hasDetailPage: true,
    documents: [
      "Valid passport",
      "CNIC / national ID",
      "Bank statements / financial proof",
      "Employment or business documents",
      "Invitation letters (if applicable)",
      "Travel itinerary and accommodation proof",
    ],
    process: [
      "Consultation on visa type and purpose",
      "Document checklist review",
      "File preparation and verification",
      "Application submission guidance",
      "Status follow-up coordination",
    ],
  },
  {
    title: "Ticketing Support",
    slug: "ticketing-support",
    icon: "ticket",
    priority: 2,
    featured: false,
    shortDescription:
      "Middle East & GCC flight ticketing — Emirates, Qatar Airways, Saudia, flydubai, PIA, and regional carriers.",
    longDescription:
      "We provide ticketing support focused on Middle East and South Asia routes — helping clients search, compare, and coordinate bookings across major Gulf and regional airlines including Emirates, Qatar Airways, Saudia, Etihad, flydubai, Air Arabia, PIA, and more.",
    features: [
      "Middle East & GCC route ticketing",
      "Pakistan ↔ UAE & Saudi flights",
      "Emirates, Qatar, Saudia & regional carriers",
      "Fare comparison advisory",
      "Group & Umrah route bookings",
      "Date change and reissue support",
    ],
    disclaimer:
      "Ticket availability and fares are subject to airline policies. We do not control airline pricing or seat availability.",
    ctaLabel: "Request Ticketing Support",
    visualKeyword: "airline-ticket",
    hasDetailPage: true,
    documents: [
      "Passenger full name as per passport",
      "Passport copy",
      "Travel dates and preferred routes",
      "Preferred airline (if any)",
      "Contact details",
    ],
    process: [
      "Route and date consultation",
      "Fare options presentation",
      "Booking coordination",
      "Ticket issuance confirmation",
      "Post-booking support",
    ],
  },
  {
    title: "Education Consultancy",
    slug: "education-consultancy",
    icon: "graduation-cap",
    priority: 42,
    shortDescription:
      "Guidance for study abroad applications, university selection, and admission documentation support.",
    longDescription:
      "We support students and families with education consultancy — including university shortlisting, application documentation, and admission process guidance for institutions abroad.",
    features: [
      "University and course shortlisting",
      "Application documentation support",
      "Statement of purpose guidance",
      "Scholarship information advisory",
      "Student visa documentation support",
      "Pre-departure student briefing",
    ],
    disclaimer:
      "Admission decisions are made solely by universities and institutions. We do not guarantee admission or scholarships.",
    ctaLabel: "Explore Study Options",
    visualKeyword: "global-education",
    hasDetailPage: true,
    documents: [
      "Academic transcripts and certificates",
      "Passport and CNIC",
      "English proficiency test results (if required)",
      "Statement of purpose / personal statement",
      "Recommendation letters",
      "Financial proof documents",
    ],
    process: [
      "Career and study goal consultation",
      "University shortlisting",
      "Application file preparation",
      "Submission coordination",
      "Visa and pre-departure support",
    ],
  },
  {
    title: "Documentation Support",
    slug: "documentation-support",
    icon: "file-text",
    priority: 43,
    shortDescription:
      "Professional assistance with document preparation, attestation guidance, and file organization.",
    longDescription:
      "We help clients organize, prepare, and review documentation for various purposes including travel, business, education, and legal submissions — ensuring clarity and completeness.",
    features: [
      "Document checklist preparation",
      "Translation coordination support",
      "Attestation process guidance",
      "File organization and review",
      "Cover letter drafting support",
      "Notarization guidance",
    ],
    disclaimer:
      "Clients must provide genuine and accurate documents. We are not responsible for forged or misleading submissions.",
    ctaLabel: "Get Documentation Help",
    visualKeyword: "document-stack",
    hasDetailPage: false,
    documents: [
      "Original documents requiring processing",
      "CNIC / passport copies",
      "Purpose-specific requirements list",
    ],
    process: [
      "Requirement assessment",
      "Checklist preparation",
      "Document review and organization",
      "Submission guidance",
      "Follow-up coordination",
    ],
  },
  {
    title: "Import / Export Support",
    slug: "import-export",
    icon: "ship",
    priority: 44,
    shortDescription:
      "Business documentation and coordination support for import/export and trade facilitation.",
    longDescription:
      "We provide import/export documentation support and business coordination guidance for clients engaging in international trade — including customs documentation advisory and regulatory checklist guidance.",
    features: [
      "Trade documentation guidance",
      "Customs process advisory",
      "Shipping coordination support",
      "Commercial invoice preparation guidance",
      "Regulatory compliance checklist",
      "Business registration advisory",
    ],
    disclaimer:
      "Import/export approvals and customs clearance are subject to government regulations. We provide coordination and documentation support only.",
    ctaLabel: "Discuss Trade Support",
    visualKeyword: "global-trade",
    hasDetailPage: true,
    documents: [
      "Business registration documents",
      "NTN / tax registration",
      "Commercial invoices and packing lists",
      "Product specifications",
      "Import/export licences (where applicable)",
    ],
    process: [
      "Business requirement consultation",
      "Documentation checklist review",
      "File preparation support",
      "Submission and coordination guidance",
      "Follow-up with relevant parties",
    ],
  },
  {
    title: "Business Consultancy",
    slug: "business-consultancy",
    icon: "briefcase",
    priority: 45,
    shortDescription:
      "Global business support, company documentation, and international venture advisory.",
    longDescription:
      "We assist entrepreneurs and businesses with global business support services — including documentation, international coordination, and advisory for cross-border ventures.",
    features: [
      "Business plan advisory",
      "International market entry guidance",
      "Company documentation support",
      "Partnership coordination",
      "Regulatory compliance checklist",
      "Corporate travel and visa support",
    ],
    disclaimer:
      "Business registrations and approvals are subject to relevant authorities. We provide advisory and coordination services only.",
    ctaLabel: "Consult Business Needs",
    visualKeyword: "corporate-global",
    hasDetailPage: false,
    documents: [
      "Business registration documents",
      "Director/partner identification",
      "Business plan or proposal",
      "Financial statements (if applicable)",
    ],
    process: [
      "Business needs assessment",
      "Documentation planning",
      "Coordination with third parties",
      "Implementation support",
      "Ongoing advisory",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export const heroFloatingServices = [
  "Umrah",
  "Ticketing",
  "Tourism",
  "Consultancy",
  "Visa",
] as const;

export function getConsultancyServices(): Service[] {
  return services.filter((s) => s.priority >= 40);
}

export function getPriorityTierServices(tier: 1 | 2 | 3): Service | undefined {
  return services.find((s) => s.priority === tier);
}

export function getPrioritizedServices(): Service[] {
  return [...services].sort((a, b) => a.priority - b.priority);
}

export function getFeaturedService(): Service | undefined {
  return services.find((s) => s.featured) ?? getPrioritizedServices()[0];
}
