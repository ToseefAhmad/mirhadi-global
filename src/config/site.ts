export const siteConfig = {
  brandName: "Mirhadi Global Services",
  legalName: "Mirhadi Global Services (SMC-Private) Limited",
  founderName: "Toseef Ahmad",
  designation: "Founder & CEO",
  phone: "+92 313 6239452",
  whatsapp: "923136239452",
  email: "mirhadiglobal@gmail.com",
  domain: "www.mirhadiglobal.com",
  url: "https://www.mirhadiglobal.com",
  assets: {
    mainLogo: "/favicon.png",
    footerLogo: "/footerlogo.png",
    favicon: "/favicon.png",
    brandMark: "/MGS.png",
  },
  address:
    "Office No. 61, Business Center, Canal Road, Burewala, District Vehari, Punjab, Pakistan",
  shortAddress: "Office No. 61, Business Center, Canal Road, Burewala",
  businessHours: "Monday – Saturday: 10:00 AM – 6:00 PM (PKT)",
  tagline: "Your Trusted Global Partner for Travel, Visa, Education & Business Services",
  description:
    "Professional guidance for travel facilitation, visa documentation, Umrah arrangements, education consultancy, ticketing support, and global business services — delivered with clarity, care, and compliance.",
  disclaimer:
    "Mirhadi Global Services provides private consultancy and facilitation services. We are not affiliated with any embassy, consulate, government authority, airline, university, or Hajj/Umrah authority.",
  legalStatus:
    "Mirhadi Global Services (SMC-Private) Limited is a registered private company providing consultancy, documentation support, and coordination services.",
  social: {
    website: "https://www.mirhadiglobal.com",
    websiteDisplay: "www.mirhadiglobal.com",
    facebook: "https://www.facebook.com/share/1C5ZyTFHYr/",
    instagram: "https://www.instagram.com/mirhadiglobal",
    tiktok: "https://www.tiktok.com/@mirhadiglobal",
  },
  industries: [
    "Travel & tourism",
    "Visa documentation consultancy",
    "Umrah facilitation",
    "Ticketing support",
    "Education consultancy",
    "Documentation support",
    "Import/export support",
    "Global business support services",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
