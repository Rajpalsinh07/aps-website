"use client";

import { FileText } from "lucide-react";
import { useQuote } from "@/components/forms/quote-provider";
import { Button } from "@/components/ui/button";

type ButtonProps = React.ComponentProps<typeof Button>;

/** Opens the site-wide quote modal, optionally pre-selecting a product. */
export function QuoteButton({
  productId,
  children = "Request a Quote",
  icon = true,
  ...props
}: Omit<ButtonProps, "onClick" | "asChild"> & { productId?: string; icon?: boolean }) {
  const { open } = useQuote();
  return (
    <Button type="button" aria-haspopup="dialog" onClick={() => open({ productId })} {...props}>
      {icon && <FileText aria-hidden="true" />}
      {children}
    </Button>
  );
}
