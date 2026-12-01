"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle } from "lucide-react";
import { useEffect, useId } from "react";
import { useForm } from "react-hook-form";
import { FormField, NativeSelect, fieldAria } from "@/components/forms/form-field";
import { useWhatsAppHandoff } from "@/components/forms/use-whatsapp-handoff";
import { WhatsAppHandoff } from "@/components/forms/whatsapp-handoff";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { type QuoteFormValues, quantityUnits, quoteFormSchema } from "@/lib/schemas/forms";
import { buildQuoteMessage } from "@/lib/whatsapp";

export interface QuoteProductOption {
  id: string;
  name: string;
  divisionName: string;
}

export const GENERAL_ENQUIRY = "General enquiry";

/**
 * Request-a-Quote form. Validates on the client, then opens WhatsApp with a
 * structured, URL-encoded message. No data leaves the browser except through
 * the visitor's own WhatsApp.
 */
export function QuoteForm({
  products,
  defaultProductId,
}: {
  products: QuoteProductOption[];
  defaultProductId?: string;
}) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const selected = products.find((p) => p.id === defaultProductId);
  const defaultProduct = selected?.name ?? GENERAL_ENQUIRY;
  // Tapes and film are ordered in rolls; electrical accessories in pieces.
  const defaultUnit = selected?.divisionName === "APS Industries" ? "Pieces" : "Rolls";
  const { handoff, send, reset } = useWhatsAppHandoff(id("handoff-heading"));

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      product: defaultProduct,
      quantity: "",
      quantityUnit: defaultUnit,
      message: "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    setValue("product", defaultProduct);
  }, [defaultProduct, setValue]);

  const onSubmit = (values: QuoteFormValues) => send(buildQuoteMessage(values));

  if (handoff) {
    return (
      <WhatsAppHandoff
        message={handoff.message}
        url={handoff.url}
        headingId={id("handoff-heading")}
        onEdit={reset}
      />
    );
  }

  const enterprises = products.filter((p) => p.divisionName === "APS Enterprises");
  const industries = products.filter((p) => p.divisionName === "APS Industries");

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-4"
      aria-describedby={id("note")}
    >
      <FormField id={id("product")} label="Product" required error={errors.product?.message}>
        <NativeSelect
          {...register("product")}
          {...fieldAria(id("product"), errors.product?.message)}
        >
          <option value={GENERAL_ENQUIRY}>General enquiry / multiple products</option>
          <optgroup label="APS Enterprises – Adhesive Tapes & Packaging">
            {enterprises.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="APS Industries – Electrical Products">
            {industries.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </optgroup>
        </NativeSelect>
      </FormField>

      <div className="grid grid-cols-[1fr_auto] gap-3">
        <FormField id={id("quantity")} label="Required quantity" error={errors.quantity?.message}>
          <Input
            inputMode="numeric"
            placeholder="e.g. 100"
            autoComplete="off"
            maxLength={20}
            {...register("quantity")}
            {...fieldAria(id("quantity"), errors.quantity?.message)}
          />
        </FormField>
        <FormField id={id("unit")} label="Unit" required className="w-32">
          <NativeSelect {...register("quantityUnit")} id={id("unit")}>
            {quantityUnits.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </NativeSelect>
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id={id("name")} label="Your name" required error={errors.name?.message}>
          <Input
            autoComplete="name"
            maxLength={80}
            {...register("name")}
            {...fieldAria(id("name"), errors.name?.message)}
          />
        </FormField>
        <FormField id={id("company")} label="Company name" error={errors.company?.message}>
          <Input
            autoComplete="organization"
            maxLength={100}
            {...register("company")}
            {...fieldAria(id("company"), errors.company?.message)}
          />
        </FormField>
      </div>

      <FormField
        id={id("phone")}
        label="Phone number"
        error={errors.phone?.message}
        hint="Only if you want a call on a number other than your WhatsApp"
      >
        <Input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="98765 43210"
          maxLength={20}
          {...register("phone")}
          {...fieldAria(id("phone"), errors.phone?.message, "Only if you want a call on a number other than your WhatsApp")}
        />
      </FormField>

      <FormField id={id("message")} label="Message" error={errors.message?.message}>
        <Textarea
          rows={3}
          placeholder="Colours, sizes or any other details"
          maxLength={600}
          {...register("message")}
          {...fieldAria(id("message"), errors.message?.message)}
        />
      </FormField>

      <p
        id={id("note")}
        className="rounded-lg bg-surface p-3 text-xs leading-relaxed text-slate-text"
      >
        This opens WhatsApp with your enquiry pre-filled. You complete the enquiry by pressing
        <strong className="text-charcoal"> Send</strong> in WhatsApp. This website does not store
        your details.
      </p>

      <Button type="submit" variant="whatsapp" size="lg" disabled={isSubmitting}>
        <MessageCircle aria-hidden="true" />
        Continue on WhatsApp
      </Button>
    </form>
  );
}
