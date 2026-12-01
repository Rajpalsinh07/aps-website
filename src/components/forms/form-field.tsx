"use client";

import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";

/**
 * Accessible field wrapper: label, optional hint, error message linked via
 * aria-describedby, and a visible "required"/"optional" marker.
 */
export function FormField({
  id,
  label,
  error,
  hint,
  required,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const { t } = useI18n();
  return (
    // content-start: in a two-column row the shorter field must not stretch its
    // label and input apart to match a neighbour that has a hint underneath.
    <div className={cn("grid content-start gap-1.5", className)}>
      <label
        id={`${id}-label`}
        htmlFor={id}
        // self-end: in a subgrid row, a one-line label sits just above its input.
        className="self-end text-sm font-semibold text-charcoal"
      >
        {label}
        {required ? (
          <span className="ml-0.5 text-brand-red-700" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-slate-text">{t.form.optional}</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-slate-text">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-brand-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

/** aria props for an input inside <FormField>. */
export function fieldAria(id: string, error?: string, hint?: string) {
  const describedBy = [error ? `${id}-error` : null, hint && !error ? `${id}-hint` : null]
    .filter(Boolean)
    .join(" ");
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
  } as const;
}

/** Native select styled to match inputs (best a11y + mobile pickers). */
export function NativeSelect({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        className={cn(
          "h-11 w-full appearance-none rounded-lg border border-input bg-white py-2 pr-10 pl-3 text-base text-charcoal outline-none focus-visible:border-navy focus-visible:ring-3 focus-visible:ring-navy/15 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-text"
      >
        <path
          fill="currentColor"
          d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z"
        />
      </svg>
    </div>
  );
}
