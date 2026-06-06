import { notFound } from "next/navigation";
import { getServiceBySlug, type Service } from "@/config/services";

export function requireService(slug: string): Service {
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  return service;
}
