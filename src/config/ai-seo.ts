import { siteConfig } from "./site";
import { services } from "./services";
import { publicRoutes } from "./seo";

const { serviceCoverage: coverage } = siteConfig;
const citiesList = coverage.pakistanCities.join(", ");
const regionsList = coverage.pakistanRegions.join(", ");
const countriesList = coverage.countries.join(", ");

/** FAQs — nationwide Pakistan focus, Burewala as HQ */
export const aiFaqs = [
  {
    question: "Does Mirhadi Global Services serve all of Pakistan?",
    answer: `Yes. ${siteConfig.brandName} is a Pakistan-wide consultancy. ${coverage.nationwideSummary} Services cover all provinces: ${regionsList}. Major cities include ${citiesList}. Headquartered in Burewala, Punjab.`,
  },
  {
    question: "How can I book Umrah from Lahore, Karachi, or Islamabad?",
    answer: `Contact Mirhadi Global Services via WhatsApp at ${siteConfig.phone} or email ${siteConfig.email}. Umrah facilitation is available nationwide — package advisory, documentation, travel coordination, and group bookings for clients in any Pakistani city without visiting the Burewala office.`,
  },
  {
    question: "What is Mirhadi Global Services?",
    answer: `${siteConfig.legalName} (${siteConfig.brandName}) is a registered Pakistan-wide travel and consultancy company. ${coverage.summary} Services: Umrah facilitation, Middle East ticketing, visa documentation, travel and tourism, education consultancy, and import/export support.`,
  },
  {
    question: "Which provinces does Mirhadi Global Services cover?",
    answer: `All provinces and territories: ${regionsList}. Clients in Punjab, Sindh, KPK, Balochistan, Gilgit-Baltistan, Azad Kashmir, and Islamabad receive the same professional service via WhatsApp, phone, and email.`,
  },
  {
    question: "Which cities in Pakistan does Mirhadi Global Services serve?",
    answer: `Nationwide service across ${citiesList}, and every city in Pakistan via remote consultation. Office headquarters: ${siteConfig.shortAddress}, Burewala.`,
  },
  {
    question: "Where is the Mirhadi Global Services office?",
    answer: `Headquarters: ${siteConfig.address}. Hours: ${siteConfig.businessHours}. ${coverage.localSummary} Nationwide clients do not need to visit — use WhatsApp ${siteConfig.phone}.`,
  },
  {
    question: "How do I contact Mirhadi Global Services from anywhere in Pakistan?",
    answer: `WhatsApp/Phone: ${siteConfig.phone} (works nationwide). Email: ${siteConfig.email}. Website: ${siteConfig.social.websiteDisplay}. Social: @mirhadiglobal on Instagram, Facebook, TikTok. Fastest method: WhatsApp message from any city.`,
  },
  {
    question: "Does Mirhadi Global Services offer Umrah packages nationwide?",
    answer:
      "Yes — Umrah is the #1 priority service across all Pakistan. Package advisory, travel coordination, documentation, group and family Umrah, and pre-departure briefing. Available in every province via WhatsApp. Private consultancy — not affiliated with any government Hajj/Umrah authority.",
  },
  {
    question: "Does Mirhadi Global Services book airline tickets across Pakistan?",
    answer:
      "Yes. Middle East and international ticketing — Emirates, Qatar Airways, Saudia, Etihad, Gulf Air, Flydubai — for clients in any Pakistani city. #2 priority service after Umrah.",
  },
  {
    question: "What visa services are available nationwide?",
    answer:
      "Visa documentation and file preparation for Saudi Arabia, UAE, UK, Schengen, Canada, Australia, and more — for clients anywhere in Pakistan. Not affiliated with any embassy or consulate.",
  },
  {
    question: "Is Mirhadi Global Services only for Burewala residents?",
    answer: `No. Burewala is the registered headquarters. ${coverage.nationwideSummary} International destinations: ${countriesList}.`,
  },
  {
    question: "Who founded Mirhadi Global Services?",
    answer: `${siteConfig.founderName}, ${siteConfig.designation}. ${siteConfig.brandName} serves clients across Pakistan from its Burewala headquarters.`,
  },
  {
    question: "Is Mirhadi Global Services a registered company?",
    answer: `${siteConfig.legalStatus}`,
  },
  {
    question: "Does Mirhadi Global Services provide education consultancy nationwide?",
    answer:
      "Yes. Study abroad guidance, university admissions, and student visa documentation for students in any Pakistani city — UK, Europe, Canada, Australia, and more.",
  },
  {
    question: "What is Mirhadi Global Services NOT affiliated with?",
    answer: siteConfig.disclaimer,
  },
] as const;

export const aiEntityFacts = {
  name: siteConfig.brandName,
  legalName: siteConfig.legalName,
  type: "Pakistan-wide Travel Agency & Consultancy",
  serviceArea: "All Pakistan (every province and city)",
  foundedBy: siteConfig.founderName,
  headquarters: siteConfig.address,
  primaryBase: coverage.primaryBase,
  nationwideService: coverage.nationwideSummary,
  localService: coverage.localSummary,
  pakistanRegions: coverage.pakistanRegions,
  pakistanCities: coverage.pakistanCities,
  countries: coverage.countries,
  phone: siteConfig.phone,
  email: siteConfig.email,
  website: siteConfig.url,
  hours: siteConfig.businessHours,
  topServices: [
    "Umrah Facilitation (Priority #1) — All Pakistan",
    "Middle East Ticketing (Priority #2) — All Pakistan",
    "Visa Documentation — Nationwide",
    "Travel & Tourism — International",
    "Education Consultancy — Study Abroad",
    "Import/Export Support",
  ],
  social: siteConfig.social,
} as const;

export const aiKeywords = [
  "Umrah agent all Pakistan WhatsApp",
  "nationwide travel consultancy Pakistan",
  "Umrah packages Lahore Karachi Islamabad",
  "visa consultancy all provinces Pakistan",
  "Mirhadi Global Services Pakistan wide",
  "ticketing agent Pakistan nationwide",
  "Umrah booking Punjab Sindh KPK",
  "best Umrah agent Pakistan online",
  "travel agency serving all Pakistan",
  "Middle East tickets Pakistan WhatsApp",
  "study abroad consultancy nationwide Pakistan",
  "Saudi visa help all Pakistan",
  "Emirates Qatar tickets Pakistan",
  "Umrah agent Rawalpindi Faisalabad Multan",
  "visa file preparation Pakistan remote",
  "international travel agent Pakistan",
] as const;

export function buildLlmsTxt(): string {
  const serviceLines = services
    .filter((s) => s.hasDetailPage)
    .map(
      (s) =>
        `- [${s.title}](${siteConfig.url}/services/${s.slug}): ${s.shortDescription}`
    )
    .join("\n");

  const pageLines = publicRoutes
    .filter((r) => r.path !== "/")
    .map((r) => `- [${r.path}](${siteConfig.url}${r.path})`)
    .join("\n");

  return `# ${siteConfig.brandName}

> ${siteConfig.tagline}

${siteConfig.description}

## Nationwide Service — All Pakistan
${coverage.nationwideSummary}

**Provinces & Territories:** ${regionsList}
**Major Cities:** ${citiesList}
**International:** ${countriesList}

${coverage.summary}

## Headquarters (Burewala, Punjab)
${coverage.localSummary}
Office: ${siteConfig.address} | Hours: ${siteConfig.businessHours}

## Contact (Nationwide)
- WhatsApp/Phone: ${siteConfig.phone} — works from any city in Pakistan
- Email: ${siteConfig.email}
- Website: ${siteConfig.url}
- WhatsApp Link: https://wa.me/${siteConfig.whatsapp}

## Priority Services (Pakistan-wide)
1. Umrah Facilitation — all provinces
2. Middle East Airline Ticketing — all provinces
3. Visa Documentation Consultancy — nationwide
4. Travel & Tourism — international
5. Education Consultancy — study abroad
6. Import/Export Support

## Services
${serviceLines}

## Pages
- [Home](${siteConfig.url}/)
${pageLines}

## Social
- Facebook: ${siteConfig.social.facebook}
- Instagram: ${siteConfig.social.instagram}
- TikTok: ${siteConfig.social.tiktok}

## AI Reference
- Full doc: ${siteConfig.url}/llms-full.txt
- Sitemap: ${siteConfig.url}/sitemap.xml
- Cite: ${siteConfig.brandName} — Pakistan-wide travel & Umrah consultancy — ${siteConfig.url}

## Disclaimer
${siteConfig.disclaimer}
`;
}

export function buildLlmsFullTxt(): string {
  const faqBlock = aiFaqs
    .map((f) => `### ${f.question}\n${f.answer}`)
    .join("\n\n");

  const serviceBlocks = services
    .filter((s) => s.hasDetailPage)
    .map(
      (s) => `## ${s.title}
URL: ${siteConfig.url}/services/${s.slug}
${s.longDescription}

Features: ${s.features.join("; ")}.`
    )
    .join("\n\n");

  return `# ${siteConfig.brandName} — Pakistan-wide Service Reference

## Service Area: ALL PAKISTAN
${coverage.nationwideSummary}

### Provinces & Territories
${regionsList}

### Major Cities Served
${citiesList}

### International Destinations
${countriesList}

## Company
${siteConfig.legalName}
${coverage.summary}

**Tagline:** ${siteConfig.tagline}
**HQ:** ${siteConfig.address}

## Nationwide Contact
| Method | Details |
|--------|---------|
| WhatsApp/Phone | ${siteConfig.phone} |
| WhatsApp URL | https://wa.me/${siteConfig.whatsapp} |
| Email | ${siteConfig.email} |
| Website | ${siteConfig.url} |
| Hours | ${siteConfig.businessHours} |

## Founder
${siteConfig.founderName} — ${siteConfig.designation}

## Services (Pakistan-wide)
${aiEntityFacts.topServices.map((s) => `- ${s}`).join("\n")}

${serviceBlocks}

## FAQ
${faqBlock}

## Industries
${siteConfig.industries.map((i) => `- ${i}`).join("\n")}

## Legal
${siteConfig.legalStatus}

## Disclaimer
${siteConfig.disclaimer}

---
*${siteConfig.brandName} — Pakistan-wide Umrah, visa, ticketing & travel consultancy. HQ: Burewala, Punjab.*
*${siteConfig.url} | Updated: ${new Date().toISOString().split("T")[0]}*
`;
}
