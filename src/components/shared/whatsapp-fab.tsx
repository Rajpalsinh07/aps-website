"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { buildContextMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Floating WhatsApp button on every public page. On product detail pages it
 * pre-fills a message about that product; elsewhere a general enquiry.
 */
export function WhatsAppFab({ productNames }: { productNames: Record<string, string> }) {
  const pathname = usePathname();
  const href = useMemo(() => {
    const match = pathname?.match(/\/products\/[^/]+\/([^/]+)\/?$/);
    const name = match ? productNames[match[1]] : undefined;
    return buildWhatsAppUrl(buildContextMessage(name));
  }, [pathname, productNames]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with APS on WhatsApp (opens in a new tab)"
      data-whatsapp-fab
      className="group fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-overlay transition-transform duration-200 ease-(--ease-brand) hover:scale-105 focus-visible:scale-105 sm:right-6 sm:bottom-6 print:hidden"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-whatsapp opacity-40 motion-safe:animate-[ping_2.4s_ease-out_3]"
      />
      <MessageCircle className="relative size-7" aria-hidden="true" />
    </a>
  );
}
