"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import type { QuoteProductOption } from "@/components/forms/quote-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// The form (react-hook-form + zod) only loads when the modal first opens.
const QuoteForm = dynamic(() => import("@/components/forms/quote-form").then((m) => m.QuoteForm), {
  ssr: false,
  loading: () => <div className="h-96 animate-pulse rounded-lg bg-surface" aria-hidden="true" />,
});

interface QuoteContextValue {
  open: (options?: { productId?: string }) => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

/**
 * Single, site-wide Request a Quote modal. Mounted once in the root layout;
 * any component can open it with `useQuote().open({ productId })`.
 */
export function QuoteProvider({
  products,
  children,
}: {
  products: QuoteProductOption[];
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [productId, setProductId] = useState<string | undefined>();
  // Changing the key remounts the form so each opening starts fresh.
  const [formKey, setFormKey] = useState(0);
  // The modal has no Radix <DialogTrigger>, so remember what opened it and
  // return focus there on close (WCAG 2.4.3 focus order).
  const returnFocusTo = useRef<HTMLElement | null>(null);

  const open = useCallback((options?: { productId?: string }) => {
    returnFocusTo.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setProductId(options?.productId);
    setFormKey((k) => k + 1);
    setIsOpen(true);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent
          className="sm:max-w-xl"
          onCloseAutoFocus={(event) => {
            if (returnFocusTo.current?.isConnected) {
              event.preventDefault();
              returnFocusTo.current.focus();
            }
          }}
        >
          <DialogHeader className="pr-10">
            <DialogTitle className="font-heading text-xl font-extrabold text-navy">
              Request a Quote
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-text">
              Tell us what you need. We&apos;ll prepare a WhatsApp message for you to send to our
              team.
            </DialogDescription>
          </DialogHeader>
          {isOpen && <QuoteForm key={formKey} products={products} defaultProductId={productId} />}
        </DialogContent>
      </Dialog>
    </QuoteContext.Provider>
  );
}

export function useQuote(): QuoteContextValue {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside <QuoteProvider>");
  return ctx;
}
