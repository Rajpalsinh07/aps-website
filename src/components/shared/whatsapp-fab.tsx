"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";
import { buildContextMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

/**
 * Floating WhatsApp button on every public page. On product detail pages it
 * pre-fills a message about that product; elsewhere a general enquiry.
 *
 * On small screens it slides away while the visitor scrolls down (so it never
 * sits on top of card buttons) and returns as soon as they scroll up or stop
 * near the top. It stays in the tab order the whole time.
 */
export function WhatsAppFab({ productNames }: { productNames: Record<string, string> }) {
  const pathname = usePathname();
  const { t } = useI18n();
  const [hidden, setHidden] = useState(false);

  const href = useMemo(() => {
    const match = pathname?.match(/\/products\/[^/]+\/([^/]+)\/?$/);
    const name = match ? productNames[match[1]] : undefined;
    return buildWhatsAppUrl(buildContextMessage(name));
  }, [pathname, productNames]);

  useEffect(() => {
    const small = window.matchMedia("(max-width: 767px)");
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (!small.matches || y < 200) setHidden(false);
        else if (delta > 8) setHidden(true);
        else if (delta < -8) setHidden(false);
        lastY = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.fabLabel}
      data-whatsapp-fab
      className={cn(
        "group fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-overlay transition-[transform,opacity] duration-200 ease-(--ease-brand) hover:scale-105 focus-visible:scale-105 sm:right-6 sm:bottom-6 print:hidden",
        // Keyboard focus always brings it back into view.
        hidden &&
          "pointer-events-none translate-y-24 opacity-0 focus-visible:pointer-events-auto focus-visible:translate-y-0 focus-visible:opacity-100",
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-whatsapp opacity-40 motion-safe:animate-[ping_2.4s_ease-out_3]"
      />
      <WhatsAppIcon className="relative size-7" aria-hidden="true" />
    </a>
  );
}
