"use client";

import { Check, ChevronDown, LayoutGrid } from "lucide-react";
import { Select } from "radix-ui";
import { cn } from "@/lib/utils";

export interface PickerProduct {
  id: string;
  name: string;
  divisionName: string;
  /** Small product thumbnail URL, or null. */
  thumb: string | null;
}

export interface PickerGroup {
  label: string;
  products: PickerProduct[];
}

/**
 * Product dropdown with thumbnails for the quote form. A native <select>
 * cannot show images, so this uses Radix Select: a real listbox with full
 * keyboard support (arrows, type-ahead, Enter, Escape), screen-reader
 * semantics, and the chosen product (with its image) shown in the button.
 * The value is the product name, as with the native select it replaces.
 */
export function ProductPicker({
  id,
  value,
  onChange,
  onBlur,
  general,
  groups,
  invalid,
  describedBy,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  /** The "general enquiry" choice: its value and label. */
  general: { value: string; label: string };
  groups: PickerGroup[];
  invalid?: boolean;
  describedBy?: string;
}) {
  return (
    <Select.Root
      value={value}
      onValueChange={onChange}
      onOpenChange={(open) => {
        if (!open) onBlur?.();
      }}
    >
      <Select.Trigger
        id={id}
        // Announced as "Product, APS Foam Tape" (label from <FormField>, then the choice).
        aria-labelledby={`${id}-label ${id}`}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className="flex min-h-12 w-full items-center gap-3 rounded-lg border border-input bg-white py-1.5 pr-3 pl-2 text-left text-base text-charcoal outline-none focus-visible:border-navy focus-visible:ring-3 focus-visible:ring-navy/15 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[state=open]:border-navy"
      >
        <span className="min-w-0 flex-1 truncate">
          <Select.Value />
        </span>
        <Select.Icon asChild>
          <ChevronDown className="size-4 shrink-0 text-slate-text" aria-hidden="true" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={6}
          collisionPadding={12}
          // Above the quote dialog (z-50).
          className="z-[60] max-h-[min(var(--radix-select-content-available-height),26rem)] w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border bg-white shadow-overlay data-[state=open]:animate-in data-[state=open]:fade-in-0"
        >
          <Select.Viewport className="p-1.5">
            <Option value={general.value} label={general.label} thumb={null} general />
            {groups.map((g) => (
              <Select.Group key={g.label}>
                <Select.Separator className="my-1.5 h-px bg-line" />
                <Select.Label className="px-2 pt-1.5 pb-1 text-xs font-bold tracking-wider text-slate-text uppercase">
                  {g.label}
                </Select.Label>
                {g.products.map((p) => (
                  <Option key={p.id} value={p.name} label={p.name} thumb={p.thumb} />
                ))}
              </Select.Group>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

function Option({
  value,
  label,
  thumb,
  general = false,
}: {
  value: string;
  label: string;
  thumb: string | null;
  general?: boolean;
}) {
  return (
    <Select.Item
      value={value}
      textValue={label}
      className="relative flex cursor-pointer items-center rounded-md py-1.5 pr-8 pl-1.5 text-[15px] text-charcoal outline-none select-none data-[highlighted]:bg-navy-50 data-[state=checked]:font-semibold data-[state=checked]:text-navy"
    >
      {/* ItemText is also what the closed button shows, so the image travels with it. */}
      <Select.ItemText>
        <span className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-white">
            {thumb ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={thumb}
                alt=""
                width={36}
                height={36}
                loading="lazy"
                className="size-full object-contain"
              />
            ) : (
              <LayoutGrid
                className={cn("size-4", general ? "text-brand-red" : "text-slate-text")}
                aria-hidden="true"
              />
            )}
          </span>
          <span className="truncate">{label}</span>
        </span>
      </Select.ItemText>
      <Select.ItemIndicator className="absolute right-2 inline-flex items-center">
        <Check className="size-4 text-navy" aria-hidden="true" />
      </Select.ItemIndicator>
    </Select.Item>
  );
}
