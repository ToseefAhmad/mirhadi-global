export type VisitDestination = {
  id: string;
  name: string;
  country: string;
  region: string;
  visitType: "tourism" | "family-visit" | "business" | "religious";
  highlights: string[];
  flag: string;
};

export const tourismPromo = {
  badge: "3rd Priority Service",
  title: "Tourism & Visit Coordination",
  headline: "Leisure Travel, Family Visits & Destination Tours",
  description:
    "Plan tourism trips and family visits to Saudi Arabia, UAE, UK, Europe, and beyond — with itinerary guidance, documentation support, and transparent travel coordination.",
  ctaPrimary: "Plan a Visit",
  ctaSecondary: "Tourism Services",
  serviceHref: "/services/travel-tourism",
  disclaimer:
    "Entry permissions and visit approvals are determined by relevant authorities. We provide facilitation and coordination only.",
} as const;

export const visitDestinations: VisitDestination[] = [
  {
    id: "saudi",
    name: "Saudi Arabia",
    country: "Kingdom of Saudi Arabia",
    region: "Middle East",
    visitType: "religious",
    highlights: ["Umrah visits", "Family visits", "Business travel"],
    flag: "🇸🇦",
  },
  {
    id: "uae",
    name: "United Arab Emirates",
    country: "UAE",
    region: "Gulf",
    visitType: "tourism",
    highlights: ["Dubai & Abu Dhabi tours", "Shopping & leisure", "Family visits"],
    flag: "🇦🇪",
  },
  {
    id: "uk",
    name: "United Kingdom",
    country: "United Kingdom",
    region: "Europe",
    visitType: "family-visit",
    highlights: ["Family visit visas", "Tourism itineraries", "Student visits"],
    flag: "🇬🇧",
  },
  {
    id: "turkey",
    name: "Turkey",
    country: "Türkiye",
    region: "Europe / Asia",
    visitType: "tourism",
    highlights: ["Holiday packages", "Cultural tours", "Group travel"],
    flag: "🇹🇷",
  },
  {
    id: "malaysia",
    name: "Malaysia",
    country: "Malaysia",
    region: "Southeast Asia",
    visitType: "tourism",
    highlights: ["Leisure tourism", "Family holidays", "Transit visits"],
    flag: "🇲🇾",
  },
  {
    id: "europe",
    name: "Europe (Schengen)",
    country: "Schengen Area",
    region: "Europe",
    visitType: "tourism",
    highlights: ["Tourist visas", "Multi-country tours", "Business visits"],
    flag: "🇪🇺",
  },
];

export const tourismWhatsAppMessage =
  "Assalam o Alaikum, I would like tourism and visit coordination support from Mirhadi Global Services.";
