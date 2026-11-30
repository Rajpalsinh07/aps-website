"use client";

import { Check, Copy, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { contactConfig } from "@/config/contact";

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
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid gap-4" data-testid="whatsapp-handoff">
      <div className="rounded-lg border border-whatsapp/30 bg-[#effaf3] p-4">
        <h3 id={headingId} className="flex items-center gap-2 text-base font-bold text-navy" tabIndex={-1}>
          <MessageCircle className="size-5 text-whatsapp" aria-hidden="true" />
          Your WhatsApp message is ready
        </h3>
        <p className="mt-1.5 text-sm text-charcoal">
          WhatsApp should have opened in a new tab or app. <strong>Press Send in WhatsApp</strong> to
          complete your enquiry. We have not received it yet.
        </p>
      </div>

      <div>
        <p className="mb-1.5 text-xs font-semibold tracking-wide text-slate-text uppercase">Message preview</p>
        <pre className="max-h-52 overflow-auto rounded-lg border bg-surface p-3 font-sans text-sm whitespace-pre-wrap text-charcoal">
          {message}
        </pre>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Button asChild variant="whatsapp" className="sm:col-span-2">
          <a href={url} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" />
            Open WhatsApp
          </a>
        </Button>
        <Button type="button" variant="outline" onClick={copy}>
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {copied ? "Copied" : "Copy message"}
        </Button>
        <Button asChild variant="outline">
          <a href={`tel:${contactConfig.phone.e164}`}>
            <Phone aria-hidden="true" />
            Call {contactConfig.phone.display}
          </a>
        </Button>
      </div>
      <p className="sr-only" aria-live="polite">
        {copied ? "Message copied to clipboard" : ""}
      </p>
      <button type="button" onClick={onEdit} className="justify-self-start text-sm font-medium text-navy underline underline-offset-4 hover:text-brand-red-700">
        Edit details
      </button>
    </div>
  );
}
