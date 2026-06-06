import { siteConfig } from "@/config/site";

export function buildWhatsAppLink(message?: string): string {
  const text = encodeURIComponent(
    message ?? `Assalam o Alaikum, I want information about ${siteConfig.brandName}.`
  );
  return `https://wa.me/${siteConfig.whatsapp}?text=${text}`;
}

export function buildContactWhatsAppMessage(data: {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}): string {
  return [
    `Assalam o Alaikum,`,
    `I would like to inquire about ${siteConfig.brandName}.`,
    ``,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Service: ${data.service}`,
    ``,
    `Message: ${data.message}`,
  ].join("\n");
}

export function buildOfferWhatsAppMessage(offerTitle: string): string {
  return `Assalam o Alaikum, I am interested in the "${offerTitle}" offer at ${siteConfig.brandName}. Please share details.`;
}

export function buildUmrahWhatsAppLink(message?: string): string {
  return buildWhatsAppLink(message);
}

export const defaultWhatsAppUrl = buildWhatsAppLink();
