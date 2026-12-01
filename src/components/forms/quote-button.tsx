"use client";

import { FileText } from "lucide-react";
import { useQuote } from "@/components/forms/quote-provider";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";

type ButtonProps = React.ComponentProps<typeof Button>;

/** Opens the site-wide quote modal, optionally pre-selecting a product. */
export function QuoteButton({
  productId,
  children,
  icon = true,
  ...props
}: Omit<ButtonProps, "onClick" | "asChild"> & { productId?: string; icon?: boolean }) {
  const { open } = useQuote();
  const { t } = useI18n();
  return (
    <Button type="button" aria-haspopup="dialog" onClick={() => open({ productId })} {...props}>
      {icon && <FileText aria-hidden="true" />}
      {children ?? t.quote.button}
    </Button>
  );
}
