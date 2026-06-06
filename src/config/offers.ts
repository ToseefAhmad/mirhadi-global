export type OfferCategory = "umrah" | "travel" | "visa" | "education" | "general";

export type Offer = {
  id: string;
  slug: string;
  category: OfferCategory;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  priceLabel: string;
  badge?: string;
  validUntil?: string;
  priority: number;
  featured: boolean;
  ctaLabel: string;
  serviceHref?: string;
};

export const offers: Offer[] = [
  {
    id: "umrah-economy",
    slug: "umrah-economy-package",
    category: "umrah",
    title: "Umrah Economy Package",
    tagline: "Affordable blessed journey coordination",
    description:
      "Structured Umrah facilitation with economy accommodation options, flight coordination support, and complete documentation guidance.",
    highlights: [
      "14–21 day itinerary options",
      "Makkah & Madinah stay coordination",
      "Visa & documentation checklist",
      "Group departure support",
    ],
    priceLabel: "Custom quote — economy tier",
    badge: "Most Popular",
    validUntil: "Subject to season availability",
    priority: 1,
    featured: true,
    ctaLabel: "Get Economy Quote",
    serviceHref: "/services/umrah-facilitation",
  },
  {
    id: "umrah-premium",
    slug: "umrah-premium-package",
    category: "umrah",
    title: "Umrah Premium Package",
    tagline: "Comfort-focused pilgrimage coordination",
    description:
      "Premium Umrah facilitation with preferred hotels near Haram, flexible dates, and dedicated coordination throughout your journey.",
    highlights: [
      "Premium hotel options",
      "Flexible travel dates",
      "Dedicated coordinator support",
      "Family & private group options",
    ],
    priceLabel: "Custom quote — premium tier",
    badge: "Priority",
    priority: 2,
    featured: true,
    ctaLabel: "Get Premium Quote",
    serviceHref: "/services/umrah-facilitation",
  },
  {
    id: "umrah-group",
    slug: "umrah-group-package",
    category: "umrah",
    title: "Group Umrah Coordination",
    tagline: "Families, mosques & organized groups",
    description:
      "End-to-end group Umrah coordination with transparent planning, documentation batches, and pre-departure briefing for all members.",
    highlights: [
      "10+ pilgrims group support",
      "Batch documentation review",
      "Group departure briefing",
      "Return coordination",
    ],
    priceLabel: "Group rates on consultation",
    badge: "Limited Slots",
    priority: 3,
    featured: true,
    ctaLabel: "Plan Group Umrah",
    serviceHref: "/services/umrah-facilitation",
  },
  {
    id: "visa-consultation",
    slug: "visa-consultation-offer",
    category: "visa",
    title: "Visa Documentation Bundle",
    tagline: "Complete file preparation support",
    description:
      "Professional visa documentation review, checklist preparation, and application guidance for tourist, visit, and business categories.",
    highlights: [
      "Document checklist",
      "File review session",
      "Application form guidance",
      "Submission coordination",
    ],
    priceLabel: "Consultation-based pricing",
    priority: 10,
    featured: false,
    ctaLabel: "Ask About Visa Support",
    serviceHref: "/services/visa-consultancy",
  },
  {
    id: "education-abroad",
    slug: "education-consultation-offer",
    category: "education",
    title: "Study Abroad Advisory Session",
    tagline: "University shortlisting & application support",
    description:
      "Education consultancy session covering university options, application documentation, and student visa file preparation guidance.",
    highlights: [
      "Course & country advisory",
      "Application documentation",
      "SOP guidance",
      "Visa file coordination",
    ],
    priceLabel: "Session-based consultation",
    priority: 11,
    featured: false,
    ctaLabel: "Explore Education Support",
    serviceHref: "/services/education-consultancy",
  },
  {
    id: "travel-package",
    slug: "travel-package-offer",
    category: "travel",
    title: "International Travel Planning",
    tagline: "Tourism & family travel coordination",
    description:
      "Travel facilitation for UAE, Saudi, UK, Europe and more — itinerary guidance, ticketing coordination, and documentation support.",
    highlights: [
      "Destination advisory",
      "Itinerary planning",
      "Ticketing coordination",
      "Pre-travel briefing",
    ],
    priceLabel: "Quote on request",
    priority: 12,
    featured: false,
    ctaLabel: "Plan Your Trip",
    serviceHref: "/services/travel-tourism",
  },
];

export function getSortedOffers(): Offer[] {
  return [...offers].sort((a, b) => a.priority - b.priority);
}

export function getUmrahOffers(): Offer[] {
  return getSortedOffers().filter((o) => o.category === "umrah");
}

export function getFeaturedOffers(): Offer[] {
  return getSortedOffers().filter((o) => o.featured);
}

export function getHomeOffers(): Offer[] {
  return getSortedOffers().filter((o) => o.featured).slice(0, 4);
}

export function getOfferBySlug(slug: string): Offer | undefined {
  return offers.find((o) => o.slug === slug);
}
