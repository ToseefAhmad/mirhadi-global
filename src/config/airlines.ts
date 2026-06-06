export type Airline = {
  id: string;
  name: string;
  code: string;
  country: string;
  hub: string;
  region: "middle-east" | "south-asia" | "gulf";
  focusRoutes: string[];
  description: string;
  brandColor: string;
  accentColor: string;
  textColor: string;
};

/** Middle East & regional carriers — ticketing coordination focus */
export const middleEastAirlines: Airline[] = [
  {
    id: "emirates",
    name: "Emirates",
    code: "EK",
    country: "United Arab Emirates",
    hub: "Dubai (DXB)",
    region: "middle-east",
    focusRoutes: ["Dubai ↔ Pakistan", "Dubai ↔ Saudi Arabia", "Dubai ↔ Europe"],
    description: "Full-service carrier with extensive Gulf and international connectivity via Dubai hub.",
    brandColor: "#C8102E",
    accentColor: "#FFD700",
    textColor: "#FFFFFF",
  },
  {
    id: "qatar",
    name: "Qatar Airways",
    code: "QR",
    country: "Qatar",
    hub: "Doha (DOH)",
    region: "middle-east",
    focusRoutes: ["Doha ↔ Pakistan", "Doha ↔ Saudi Arabia", "Doha ↔ UK & Europe"],
    description: "Award-winning carrier with strong Middle East, South Asia, and global route network.",
    brandColor: "#5C0632",
    accentColor: "#8B1538",
    textColor: "#FFFFFF",
  },
  {
    id: "saudia",
    name: "Saudia",
    code: "SV",
    country: "Saudi Arabia",
    hub: "Jeddah & Riyadh",
    region: "middle-east",
    focusRoutes: ["Jeddah ↔ Pakistan", "Riyadh ↔ Pakistan", "Domestic Saudi routes"],
    description: "National carrier of Saudi Arabia — key for Umrah, Hajj, and KSA business travel.",
    brandColor: "#006937",
    accentColor: "#00A651",
    textColor: "#FFFFFF",
  },
  {
    id: "etihad",
    name: "Etihad Airways",
    code: "EY",
    country: "United Arab Emirates",
    hub: "Abu Dhabi (AUH)",
    region: "gulf",
    focusRoutes: ["Abu Dhabi ↔ Pakistan", "Abu Dhabi ↔ Saudi Arabia", "Abu Dhabi ↔ Asia"],
    description: "Abu Dhabi-based full-service airline serving Gulf, South Asia, and long-haul routes.",
    brandColor: "#BD8B13",
    accentColor: "#2E4F4F",
    textColor: "#FFFFFF",
  },
  {
    id: "flydubai",
    name: "flydubai",
    code: "FZ",
    country: "United Arab Emirates",
    hub: "Dubai (DXB)",
    region: "gulf",
    focusRoutes: ["Dubai ↔ Pakistan cities", "Dubai ↔ GCC", "Regional short-haul"],
    description: "Low-cost carrier with frequent Pakistan and GCC connections from Dubai.",
    brandColor: "#004A8F",
    accentColor: "#F7941D",
    textColor: "#FFFFFF",
  },
  {
    id: "airarabia",
    name: "Air Arabia",
    code: "G9",
    country: "United Arab Emirates",
    hub: "Sharjah (SHJ)",
    region: "gulf",
    focusRoutes: ["Sharjah ↔ Pakistan", "GCC regional", "Leisure destinations"],
    description: "Middle East low-cost pioneer with economical regional and South Asia routes.",
    brandColor: "#E4002B",
    accentColor: "#FFFFFF",
    textColor: "#FFFFFF",
  },
  {
    id: "pia",
    name: "Pakistan International Airlines",
    code: "PK",
    country: "Pakistan",
    hub: "Lahore, Karachi, Islamabad",
    region: "south-asia",
    focusRoutes: ["Pakistan ↔ Saudi Arabia", "Pakistan ↔ UAE", "Pakistan ↔ UK"],
    description: "National carrier connecting Pakistan to Middle East, UK, and key international destinations.",
    brandColor: "#006747",
    accentColor: "#FFC72C",
    textColor: "#FFFFFF",
  },
  {
    id: "flynas",
    name: "Flynas",
    code: "XY",
    country: "Saudi Arabia",
    hub: "Riyadh & Jeddah",
    region: "middle-east",
    focusRoutes: ["Saudi ↔ Pakistan", "GCC regional", "Domestic Saudi"],
    description: "Saudi low-cost carrier with growing regional and Pakistan route options.",
    brandColor: "#00A651",
    accentColor: "#7BC143",
    textColor: "#FFFFFF",
  },
  {
    id: "oman-air",
    name: "Oman Air",
    code: "WY",
    country: "Oman",
    hub: "Muscat (MCT)",
    region: "middle-east",
    focusRoutes: ["Muscat ↔ Pakistan", "Muscat ↔ Saudi Arabia", "Muscat ↔ India"],
    description: "Oman's national carrier serving Gulf, South Asia, and select European routes.",
    brandColor: "#004C97",
    accentColor: "#C4A052",
    textColor: "#FFFFFF",
  },
  {
    id: "gulf-air",
    name: "Gulf Air",
    code: "GF",
    country: "Bahrain",
    hub: "Bahrain (BAH)",
    region: "gulf",
    focusRoutes: ["Bahrain ↔ Pakistan", "GCC connections", "Regional Middle East"],
    description: "Bahrain's flag carrier with established Gulf and South Asia connectivity.",
    brandColor: "#9B8B5A",
    accentColor: "#1A1A1A",
    textColor: "#FFFFFF",
  },
];

export const ticketingPromo = {
  badge: "2nd Priority Service",
  title: "Middle East Flight Ticketing",
  headline: "Search, Compare & Book Regional Carriers",
  description:
    "We coordinate ticketing support for Middle East and South Asia routes — helping you compare fares across major airlines for Pakistan, Saudi Arabia, UAE, and GCC travel.",
  focusLabel: "Middle East & GCC Routes",
  disclaimer:
    "We are an independent ticketing support provider — not affiliated with any airline. Fares and seat availability are subject to airline systems and policies.",
  ctaPrimary: "Search Flights on WhatsApp",
  ctaSecondary: "Ticketing Support",
  serviceHref: "/services/ticketing-support",
} as const;

export const ticketingWhatsAppMessage =
  "Assalam o Alaikum, I need Middle East flight ticketing support from Mirhadi Global Services. Please share available options.";
