import { siteConfig } from "./site";

/** All public routes for sitemap generation */
export const publicRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/offers", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/services/umrah-facilitation", priority: 1, changeFrequency: "weekly" as const },
  { path: "/services/ticketing-support", priority: 0.95, changeFrequency: "weekly" as const },
  { path: "/services/travel-tourism", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/services/visa-consultancy", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/services/education-consultancy", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/services/import-export", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/disclaimer", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/llms.txt", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/llms-full.txt", priority: 0.5, changeFrequency: "monthly" as const },
] as const;

export const seoDefaults = {
  title:
    "Mirhadi Global Services Pakistan | Nationwide Umrah, Visa, Ticketing & Travel — Burewala HQ",
  description: `${siteConfig.legalName} — Pakistan-wide Umrah facilitation, visa consultancy, Middle East ticketing, travel, and education services. Serving Lahore, Karachi, Islamabad, and all provinces via WhatsApp. Headquartered in Burewala, Punjab.`,
  ogImage: "/mainLogo.png",
  ogImageAlt: `${siteConfig.brandName} — Nationwide Travel, Visa & Umrah Consultancy Pakistan`,
  locale: "en_PK",
  twitterCard: "summary_large_image" as const,
} as const;

/** Per-city + nationwide-from-city keyword patterns */
const pakistanCityKeywords = siteConfig.serviceCoverage.pakistanCities.flatMap((city) => [
  `Umrah agent ${city}`,
  `Umrah packages ${city}`,
  `travel agency ${city}`,
  `visa consultancy ${city}`,
  `ticketing agent ${city}`,
  `Umrah booking ${city} Pakistan`,
]);

const provinceKeywords = siteConfig.serviceCoverage.pakistanRegions.flatMap((region) => [
  `Umrah agent ${region}`,
  `travel consultancy ${region}`,
  `visa services ${region} Pakistan`,
  `ticketing ${region} Pakistan`,
]);

/** Global keyword pool — merged with page-specific keywords in createMetadata */
export const globalKeywords = [
  // Brand
  "Mirhadi Global Services",
  "Mirhadi Global",
  "MGS Pakistan",
  "Mirhadi Global Services Pakistan",

  // Burewala — primary local base
  "Mirhadi Global Services Burewala",
  "travel agency Burewala",
  "Umrah agent Burewala",
  "visa consultancy Burewala",
  "ticketing agent Burewala",
  "Umrah packages Burewala",
  "travel consultancy Vehari",
  "consultancy Canal Road Burewala",
  "best Umrah agent Burewala Punjab",

  // Nationwide Pakistan — primary reach
  "Mirhadi Global Services all Pakistan",
  "nationwide Umrah agent Pakistan",
  "nationwide travel consultancy Pakistan",
  "Pakistan wide visa services",
  "travel agency Pakistan",
  "Umrah facilitation Pakistan",
  "Umrah agent Pakistan WhatsApp",
  "visa consultancy Pakistan",
  "ticketing agent Pakistan",
  "education consultancy Pakistan",
  "study abroad consultancy Pakistan",
  "import export consultancy Pakistan",
  "global travel services Pakistan",
  "online travel consultancy Pakistan",
  "WhatsApp Umrah booking Pakistan",
  "Umrah packages all Pakistan",
  "visa help all provinces Pakistan",
  "Middle East tickets all Pakistan",
  "travel agent Punjab Sindh KPK",
  "nationwide documentation consultancy",
  ...provinceKeywords,
  ...pakistanCityKeywords,

  // Umrah (priority #1)
  "Umrah packages Pakistan",
  "Umrah travel coordination",
  "Umrah documentation support",
  "Umrah group packages",
  "Umrah family packages",
  "Umrah consultancy Pakistan",
  "best Umrah agent Pakistan",
  "Umrah facilitation services",
  "cheap Umrah packages Pakistan",
  "premium Umrah packages",

  // Ticketing (priority #2)
  "Middle East airline ticketing Pakistan",
  "Emirates ticket booking Pakistan",
  "Qatar Airways ticketing Pakistan",
  "Saudia airline tickets Pakistan",
  "Etihad Airways booking Pakistan",
  "Gulf Air tickets Pakistan",
  "Flydubai tickets Pakistan",
  "international flight booking Pakistan",
  "airline ticketing support Pakistan",

  // Visa
  "visa documentation support Pakistan",
  "visa file preparation Pakistan",
  "Saudi visa consultancy Pakistan",
  "UAE visa support Pakistan",
  "UK visa documentation Pakistan",
  "Schengen visa consultancy Pakistan",
  "visit visa facilitation Pakistan",
  "work visa documentation Pakistan",
  "student visa consultancy Pakistan",

  // Travel & tourism
  "travel and tourism Pakistan",
  "international travel consultancy",
  "tourism packages Pakistan",
  "family visit coordination",
  "leisure travel advisory",
  "Saudi Arabia travel from Pakistan",
  "UAE travel packages Pakistan",
  "UK Europe travel consultancy Pakistan",
  "Canada visit visa Pakistan",
  "Australia travel consultancy Pakistan",

  // Education
  "study abroad consultancy Pakistan",
  "university admission guidance Pakistan",
  "overseas education support Pakistan",
  "student visa file preparation",

  // Business & import/export
  "import export support Pakistan",
  "global business consultancy Pakistan",
  "trade documentation support Pakistan",
  "business facilitation services Pakistan",

  // International / Middle East
  "Middle East travel agent Pakistan",
  "Gulf countries travel consultancy",
  "Saudi Umrah travel Pakistan",
  "Dubai visit visa Pakistan",
  "international consultancy services",

  // General
  "travel facilitation Pakistan",
  "professional consultancy Pakistan",
  "WhatsApp travel inquiry Pakistan",
  "licensed private company Pakistan",
  "global mobility consultancy",
] as const;

export const pageKeywords = {
  home: [
    "nationwide Umrah travel visa Pakistan",
    "Mirhadi Global all Pakistan WhatsApp",
    "Pakistan wide ticketing consultancy",
    "Umrah agent Lahore Karachi Islamabad",
    "travel services every province Pakistan",
  ],
  about: [
    "about Mirhadi Global",
    "mission values compliance",
    "founder Toseef Ahmad",
    "Pakistan travel consultancy company",
  ],
  contact: [
    "contact Mirhadi Global",
    "WhatsApp travel inquiry Pakistan",
    "nationwide travel consultancy contact",
    "international Umrah inquiry",
  ],
  offers: [
    "Umrah offers packages Pakistan",
    "travel consultancy offers",
    "visa facilitation deals Pakistan",
  ],
  services: [
    "all travel services Pakistan",
    "Umrah visa ticketing education nationwide",
    "international consultancy services",
  ],
  umrah: [
    "Umrah facilitation all Pakistan",
    "Umrah packages nationwide Pakistan",
    "Umrah agent Punjab Sindh KPK",
    "group Umrah coordination Pakistan",
    "Umrah WhatsApp booking Lahore Karachi",
    "best Umrah agent Pakistan online",
  ],
  ticketing: [
    "Middle East ticketing Pakistan",
    "Emirates Qatar Saudia tickets Pakistan",
    "international flight booking consultancy",
    "Gulf airline tickets Pakistan",
  ],
  travel: [
    "tourism visits Pakistan",
    "Saudi UAE UK Europe travel Pakistan",
    "family visit tourism international",
    "global tourism consultancy",
  ],
  visa: [
    "visa file preparation Pakistan",
    "embassy documentation support",
    "visit visa consultancy Pakistan",
    "Saudi UAE UK Schengen visa Pakistan",
  ],
  education: [
    "study abroad Pakistan",
    "education file preparation Pakistan",
    "university consultancy international",
    "student visa Pakistan",
  ],
  importExport: [
    "import export documentation Pakistan",
    "trade facilitation international",
    "customs documentation support Pakistan",
  ],
  terms: ["terms of service Mirhadi Global"],
  privacy: ["privacy policy Mirhadi Global"],
  disclaimer: ["legal disclaimer consultancy services"],
} as const;
