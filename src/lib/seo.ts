import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { aiKeywords } from "@/config/ai-seo";
import { globalKeywords, pageKeywords, seoDefaults } from "@/config/seo";
import type { Service } from "@/config/services";

type CreateMetadataOptions = {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
  ogImageAlt?: string;
  noIndex?: boolean;
};

function uniqueKeywords(...groups: (string | readonly string[])[]): string[] {
  const merged = groups.flatMap((g) => (typeof g === "string" ? [g] : [...g]));
  return [...new Set(merged)];
}

export function createMetadata({
  title,
  description,
  path = "",
  keywords = [],
  ogImage = seoDefaults.ogImage,
  ogImageAlt = seoDefaults.ogImageAlt,
  noIndex = false,
}: CreateMetadataOptions = {}): Metadata {
  const pageTitle = title ? `${title} | ${siteConfig.brandName}` : seoDefaults.title;
  const pageDescription = description ?? seoDefaults.description;
  const url = `${siteConfig.url}${path}`;
  const allKeywords = uniqueKeywords(globalKeywords, aiKeywords, keywords);

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: allKeywords,
    authors: [{ name: siteConfig.founderName, url: siteConfig.url }],
    creator: siteConfig.brandName,
    publisher: siteConfig.legalName,
    category: "Travel & Consultancy",
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
      ...(path === "" || path === "/"
        ? {
            types: {
              "text/plain": `${siteConfig.url}/llms.txt`,
            },
          }
        : {}),
    },
    openGraph: {
      type: "website",
      locale: seoDefaults.locale,
      url,
      title: pageTitle,
      description: pageDescription,
      siteName: siteConfig.brandName,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: seoDefaults.twitterCard,
      title: pageTitle,
      description: pageDescription,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    icons: {
      icon: siteConfig.assets.favicon,
      shortcut: siteConfig.assets.favicon,
      apple: siteConfig.assets.favicon,
    },
    other: {
      "geo.region": "PK-PB",
      "geo.placename": "Burewala, Punjab, Pakistan",
      "service-area": "All Pakistan (nationwide) · HQ: Burewala, Punjab",
      "service-coverage": siteConfig.serviceCoverage.summary,
      "geo.position": "30.1617;72.6550",
      ICBM: "30.1617, 72.6550",
      "ai-content": "human-authored factual business information",
      "llms-txt": `${siteConfig.url}/llms.txt`,
      "llms-full": `${siteConfig.url}/llms-full.txt`,
    },
  };
}

const serviceKeywordMap: Record<string, readonly string[]> = {
  "umrah-facilitation": pageKeywords.umrah,
  "ticketing-support": pageKeywords.ticketing,
  "travel-tourism": pageKeywords.travel,
  "visa-consultancy": pageKeywords.visa,
  "education-consultancy": pageKeywords.education,
  "import-export": pageKeywords.importExport,
};

export function createServiceMetadata(service: Service): Metadata {
  return createMetadata({
    title: `${service.title} Pakistan`,
    description: `${service.shortDescription} Available across all Pakistan via WhatsApp — ${service.title.toLowerCase()} for Lahore, Karachi, Islamabad, and every province. HQ: Burewala, Punjab.`,
    path: `/services/${service.slug}`,
    keywords: [
      service.title,
      service.visualKeyword,
      ...(serviceKeywordMap[service.slug] ?? []),
    ],
  });
}
