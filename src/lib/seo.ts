import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const defaultTitle =
  "Mirhadi Global Services | Travel, Visa, Umrah, Education & Business Consultancy";

const defaultDescription =
  "Mirhadi Global Services provides professional travel facilitation, visa documentation support, Umrah facilitation, education consultancy, ticketing support, and global business support services from Burewala, Pakistan.";

const keywords = [
  "Mirhadi Global Services",
  "visa consultancy Pakistan",
  "travel consultancy Burewala",
  "Umrah facilitation",
  "education consultancy Pakistan",
  "ticketing support",
  "import export support",
  "documentation consultancy",
];

export function createMetadata({
  title,
  description,
  path = "",
}: {
  title?: string;
  description?: string;
  path?: string;
}): Metadata {
  const pageTitle = title ? `${title} | ${siteConfig.brandName}` : defaultTitle;
  const pageDescription = description ?? defaultDescription;
  const url = `${siteConfig.url}${path}`;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords,
    authors: [{ name: siteConfig.founderName }],
    creator: siteConfig.brandName,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title: pageTitle,
      description: pageDescription,
      siteName: siteConfig.brandName,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: siteConfig.assets.favicon,
      shortcut: siteConfig.assets.favicon,
      apple: siteConfig.assets.favicon,
    },
  };
}
