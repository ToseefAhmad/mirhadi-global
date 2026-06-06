import { siteConfig } from "@/config/site";
import { seoDefaults } from "@/config/seo";
import { aiFaqs } from "@/config/ai-seo";
import { services } from "@/config/services";
import type { Service } from "@/config/services";

const baseUrl = siteConfig.url;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "TravelAgency"],
    "@id": `${baseUrl}/#organization`,
    name: siteConfig.brandName,
    legalName: siteConfig.legalName,
    url: baseUrl,
    logo: `${baseUrl}${siteConfig.assets.mainLogo}`,
    image: `${baseUrl}${seoDefaults.ogImage}`,
    description: `${seoDefaults.description} ${siteConfig.serviceCoverage.localSummary}`,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.shortAddress,
      addressLocality: "Burewala",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.1617,
      longitude: 72.655,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "18:00",
      },
    ],
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      ...siteConfig.serviceCoverage.countries
        .filter((c) => c !== "Pakistan")
        .map((country) => ({ "@type": "Country" as const, name: country })),
      ...siteConfig.serviceCoverage.pakistanCities.map((city) => ({
        "@type": "City" as const,
        name: city,
        containedInPlace: { "@type": "Country" as const, name: "Pakistan" },
      })),
    ],
    sameAs: [
      siteConfig.social.website,
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.tiktok,
    ],
    founder: {
      "@type": "Person",
      name: siteConfig.founderName,
      jobTitle: siteConfig.designation,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      email: siteConfig.email,
      contactType: "customer service",
      availableLanguage: ["English", "Urdu"],
      areaServed: siteConfig.serviceCoverage.countries,
    },
    knowsAbout: siteConfig.industries,
    slogan: siteConfig.tagline,
    priceRange: "$$",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${siteConfig.brandName} Services`,
      itemListElement: services
        .filter((s) => s.hasDetailPage)
        .map((s, i) => ({
          "@type": "Offer",
          position: i + 1,
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.shortDescription,
            url: `${baseUrl}/services/${s.slug}`,
          },
        })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    name: siteConfig.brandName,
    url: baseUrl,
    description: seoDefaults.description,
    publisher: { "@id": `${baseUrl}/#organization` },
    inLanguage: "en-PK",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${baseUrl}/services?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function webPageSchema({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description?: string;
}) {
  const url = `${baseUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description: description ?? seoDefaults.description,
    isPartOf: { "@id": `${baseUrl}/#website` },
    about: { "@id": `${baseUrl}/#organization` },
    inLanguage: "en-PK",
  };
}

const breadcrumbLabels: Record<string, string> = {
  "": "Home",
  about: "About",
  contact: "Contact",
  offers: "Offers",
  services: "Services",
  terms: "Terms",
  privacy: "Privacy",
  disclaimer: "Disclaimer",
};

export function breadcrumbSchema(path: string) {
  const segments = path.split("/").filter(Boolean);
  const items: {
    "@type": "ListItem";
    position: number;
    name: string;
    item: string;
  }[] = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: baseUrl,
    },
  ];

  let currentPath = "";
  segments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    const name =
      breadcrumbLabels[segment] ??
      segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    items.push({
      "@type": "ListItem",
      position: index + 2,
      name,
      item: `${baseUrl}${currentPath}`,
    });
  });

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

export function serviceSchema(service: Service) {
  const url = `${baseUrl}/services/${service.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    description: service.longDescription,
    url,
    provider: { "@id": `${baseUrl}/#organization` },
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
    serviceType: service.title,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      url,
      seller: { "@id": `${baseUrl}/#organization` },
    },
  };
}

export function homeFaqSchema() {
  return faqSchema([...aiFaqs]);
}

export function servicesItemListSchema() {
  const listed = services.filter((s) => s.hasDetailPage);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.brandName} Service Portfolio`,
    description:
      "Professional travel, visa, Umrah, and consultancy services across Pakistan and internationally.",
    numberOfItems: listed.length,
    itemListElement: listed.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.title,
      url: `${baseUrl}/services/${s.slug}`,
      description: s.shortDescription,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
