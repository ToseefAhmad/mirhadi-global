"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { defaultWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={defaultWhatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 focus-ring safe-bottom sm:bottom-7 sm:right-6 md:h-14 md:w-14"
      aria-label={`Contact ${siteConfig.brandName} on WhatsApp`}
      initial={false}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.span
        className="absolute inset-0 rounded-full bg-[#25D366]"
        animate={{ scale: [1, 1.25, 1], opacity: [0.45, 0, 0.45] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <MessageCircle className="relative h-6 w-6 md:h-7 md:w-7" />
    </motion.a>
  );
}
