import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * APS button. Based on shadcn/ui, adjusted for the brand:
 * - 44px default height (WCAG 2.2 target size, touch friendly)
 * - red primary, navy secondary, WhatsApp green, and an on-dark variant
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent font-heading text-sm font-bold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-(--ease-brand) select-none active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-brand-red text-white shadow-card hover:bg-brand-red-700",
        secondary: "bg-navy text-white shadow-card hover:bg-navy-800",
        outline:
          "border-navy/25 bg-white text-navy hover:border-navy hover:bg-navy-50",
        ghost: "text-navy hover:bg-navy-50",
        whatsapp: "bg-whatsapp text-white shadow-card hover:bg-[#0d6e3a]",
        onDark: "bg-white text-navy hover:bg-navy-50",
        outlineOnDark: "border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10",
        link: "h-auto px-0 text-navy underline-offset-4 hover:text-brand-red-700 hover:underline",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-3.5 text-[13px]",
        lg: "h-12 px-6 text-base",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
