"use client";

import { useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Shared submit behaviour for enquiry forms: open WhatsApp from the submit
 * click (a user gesture, so pop-up blockers allow it), then show the hand-off
 * panel and move focus to its heading.
 *
 * A double click can resolve two submissions before React re-renders; the ref
 * guard makes sure only one WhatsApp tab opens.
 */
export function useWhatsAppHandoff(headingId: string) {
  const [handoff, setHandoff] = useState<{ message: string; url: string } | null>(null);
  const sending = useRef(false);

  useEffect(() => {
    if (handoff) document.getElementById(headingId)?.focus();
  }, [handoff, headingId]);

  const send = (message: string) => {
    if (sending.current) return;
    sending.current = true;
    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setHandoff({ message, url });
  };

  const reset = () => {
    sending.current = false;
    setHandoff(null);
  };

  return { handoff, send, reset };
}
