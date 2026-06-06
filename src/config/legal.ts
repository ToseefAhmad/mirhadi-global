import { siteConfig } from "./site";

export const legalContent = {
  disclaimer: {
    title: "Disclaimer",
    intro: `${siteConfig.legalName} is a private company and is not affiliated with any embassy, consulate, immigration authority, airline, university, Hajj/Umrah authority, or government department.`,
    body: [
      "All official decisions, including visa, admission, travel permission, ticket availability, immigration clearance, or official approvals, are made solely by the relevant authorities or third parties.",
      "The company provides consultancy, documentation support, facilitation, and coordination services only.",
      "Regulated services will be performed only after required approval, permission, registration, NOC, or licence where applicable.",
    ],
    clientResponsibility:
      "The client is responsible for providing true, complete, genuine, and accurate documents. The company will not be responsible for any false, forged, incomplete, misleading, or illegal document provided by the client.",
  },
  terms: {
    title: "Terms of Service",
    sections: [
      {
        heading: "1. Services",
        content: `${siteConfig.brandName} provides consultancy, documentation support, facilitation, and coordination services related to travel, visas, education, Umrah, ticketing, import/export, and business support. Services are advisory in nature unless otherwise agreed in writing.`,
      },
      {
        heading: "2. No Guarantees",
        content:
          "We do not guarantee visa approval, admission, ticket availability, immigration clearance, or any official outcome. All decisions rest with relevant authorities and third parties.",
      },
      {
        heading: "3. Client Obligations",
        content:
          "Clients must provide accurate, complete, and lawful documentation. Misrepresentation may result in termination of services without refund where applicable.",
      },
      {
        heading: "4. Fees & Payments",
        content:
          "Service fees, third-party charges, and government fees (where applicable) will be communicated transparently before engagement. Payment terms will be agreed per service.",
      },
      {
        heading: "5. Limitation of Liability",
        content: `${siteConfig.legalName} shall not be liable for delays, rejections, or actions by third parties, authorities, or force majeure events beyond reasonable control.`,
      },
      {
        heading: "6. Governing Law",
        content:
          "These terms are governed by the laws of Pakistan. Disputes shall be subject to competent courts in Pakistan.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      {
        heading: "Information We Collect",
        content:
          "We may collect personal information including name, contact details, passport information, educational records, and other documents necessary to provide requested services.",
      },
      {
        heading: "How We Use Information",
        content:
          "Information is used solely to provide consultancy, documentation support, and coordination services you request. We do not sell personal data to third parties.",
      },
      {
        heading: "Data Security",
        content:
          "We implement reasonable administrative and technical measures to protect your information. No method of transmission over the internet is 100% secure.",
      },
      {
        heading: "Third Parties",
        content:
          "We may share information with embassies, universities, airlines, or service providers only as required to deliver services you authorize.",
      },
      {
        heading: "Your Rights",
        content:
          "You may request access, correction, or deletion of your personal data by contacting us at the email address listed on our website.",
      },
      {
        heading: "Contact",
        content: `For privacy inquiries, contact ${siteConfig.email}.`,
      },
    ],
  },
} as const;
