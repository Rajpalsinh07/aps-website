"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Shared submit behaviour for enquiry forms: open WhatsApp from the submit
 * click (a user gesture, so pop-up blockers allow it), then show the hand-off
 * panel and move focus to its heading.
 */
export function useWhatsAppHandoff(headingId: string) {
  const [handoff, setHandoff] = useState<{ message: string; url: string } | null>(null);

  useEffect(() => {
    if (handoff) document.getElementById(headingId)?.focus();
  }, [handoff, headingId]);

  const send = (message: string) => {
    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setHandoff({ message, url });
  };

  return { handoff, send, reset: () => setHandoff(null) };
}
