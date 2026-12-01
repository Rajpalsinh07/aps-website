"use client";

import { Check, Copy, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { contactConfig } from "@/config/contact";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

/**
 * Shown after a form is validated. The website does NOT send or store the
 * enquiry: it prepares a WhatsApp message and tells the visitor clearly that
 * they must press Send in WhatsApp. Copy and Call are fallbacks for devices
 * without WhatsApp.
 */
export function WhatsAppHandoff({
  message,
  url,
  onEdit,
  headingId,
}: {
  message: string;
  url: string;
  onEdit: () => void;
  headingId?: string;
}) {
  const { t: ui } = useI18n();
  const t = ui.handoff;
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  const previewRef = useRef<HTMLPreElement>(null);
  const copied = copyState === "copied";
  // The panel replaces the form under the pointer. Ignore taps for a moment so
  // the second half of a double-tap on "Continue" cannot hit "Open WhatsApp"
  // and open a second chat.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setArmed(true), 600);
    return () => window.clearTimeout(t);
  }, []);

  /** Clipboard API needs a secure context; fall back to execCommand, then to manual selection. */
  async function copy() {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(message);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = message;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }
    if (ok) {
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2500);
    } else {
      // Select the preview so the visitor can copy it themselves.
      const pre = previewRef.current;
      if (pre) {
        const range = document.createRange();
        range.selectNodeContents(pre);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      setCopyState("manual");
    }
  }

  return (
    <div className="grid gap-4" data-testid="whatsapp-handoff">
      <div className="rounded-lg border border-whatsapp/30 bg-[#effaf3] p-4">
        <h3
          id={headingId}
          className="flex items-center gap-2 text-base font-bold text-navy"
          tabIndex={-1}
        >
          <WhatsAppIcon className="size-5 text-whatsapp" aria-hidden="true" />
          {t.ready}
        </h3>
        <p className="mt-1.5 text-sm text-charcoal">
          {t.openedIntro} <strong>{t.pressSend}</strong> {t.notReceived}
        </p>
      </div>

      <div>
        <p className="mb-1.5 text-xs font-semibold tracking-wide text-slate-text uppercase">
          {t.preview}
        </p>
        <pre
          ref={previewRef}
          className="max-h-52 overflow-auto rounded-lg border bg-surface p-3 font-sans text-sm whitespace-pre-wrap text-charcoal"
        >
          {message}
        </pre>
      </div>

      <div className={cn("grid gap-2 sm:grid-cols-2", !armed && "pointer-events-none")}>
        <Button asChild variant="whatsapp" className="sm:col-span-2">
          <a href={url} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon aria-hidden="true" />
            {t.openWhatsApp}
          </a>
        </Button>
        <Button type="button" variant="outline" onClick={copy}>
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {copied ? t.copied : t.copy}
        </Button>
        <Button asChild variant="outline">
          <a href={`tel:${contactConfig.phone.e164}`}>
            <Phone aria-hidden="true" />
            {t.callPrefix}
            {contactConfig.phone.display}
          </a>
        </Button>
      </div>
      {copyState === "manual" && <p className="text-sm text-charcoal">{t.manualCopy}</p>}
      <p className="sr-only" aria-live="polite">
        {copied ? t.copiedAnnouncement : ""}
      </p>
      <button
        type="button"
        onClick={onEdit}
        className="justify-self-start text-sm font-medium text-navy underline underline-offset-4 hover:text-brand-red-700"
      >
        {t.edit}
      </button>
    </div>
  );
}
