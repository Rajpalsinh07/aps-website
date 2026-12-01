"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle } from "lucide-react";
import { useEffect, useId } from "react";
import { useForm } from "react-hook-form";
import { FormField, NativeSelect, fieldAria } from "@/components/forms/form-field";
import { FormNote } from "@/components/forms/form-note";
import { useWhatsAppHandoff } from "@/components/forms/use-whatsapp-handoff";
import { WhatsAppHandoff } from "@/components/forms/whatsapp-handoff";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { type QuoteFormValues, quantityUnits, quoteFormSchema } from "@/lib/schemas/forms";
import { useI18n } from "@/i18n/client";
import { errorText } from "@/i18n/errors";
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
  const { t } = useI18n();
  const f = t.form;
  const e = (code?: string) => errorText(t, code);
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
      <FormField id={id("product")} label={f.product} required error={e(errors.product?.message)}>
        <NativeSelect
          {...register("product")}
          {...fieldAria(id("product"), e(errors.product?.message))}
        >
          <option value={GENERAL_ENQUIRY}>{f.generalEnquiry}</option>
          <optgroup label={f.enterprisesGroup}>
            {enterprises.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </optgroup>
          <optgroup label={f.industriesGroup}>
            {industries.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </optgroup>
        </NativeSelect>
      </FormField>

      <div className="grid grid-cols-[1fr_auto] gap-3">
        <FormField id={id("quantity")} label={f.quantity} error={e(errors.quantity?.message)}>
          <Input
            inputMode="numeric"
            placeholder={f.quantityPlaceholder}
            autoComplete="off"
            maxLength={20}
            {...register("quantity")}
            {...fieldAria(id("quantity"), e(errors.quantity?.message))}
          />
        </FormField>
        <FormField id={id("unit")} label={f.unit} required className="w-32">
          <NativeSelect {...register("quantityUnit")} id={id("unit")}>
            {quantityUnits.map((u) => (
              <option key={u} value={u}>
                {f.units[u]}
              </option>
            ))}
          </NativeSelect>
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id={id("name")} label={f.name} required error={e(errors.name?.message)}>
          <Input
            autoComplete="name"
            maxLength={80}
            {...register("name")}
            {...fieldAria(id("name"), e(errors.name?.message))}
          />
        </FormField>
        <FormField id={id("company")} label={f.company} error={e(errors.company?.message)}>
          <Input
            autoComplete="organization"
            maxLength={100}
            {...register("company")}
            {...fieldAria(id("company"), e(errors.company?.message))}
          />
        </FormField>
      </div>

      <FormField
        id={id("phone")}
        label={f.phone}
        error={e(errors.phone?.message)}
        hint={f.phoneOptionalHint}
      >
        <Input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="98765 43210"
          maxLength={20}
          {...register("phone")}
          {...fieldAria(id("phone"), e(errors.phone?.message), f.phoneOptionalHint)}
        />
      </FormField>

      <FormField id={id("message")} label={f.message} error={e(errors.message?.message)}>
        <Textarea
          rows={3}
          placeholder={f.quoteMessagePlaceholder}
          maxLength={600}
          {...register("message")}
          {...fieldAria(id("message"), e(errors.message?.message))}
        />
      </FormField>

      <FormNote id={id("note")} />

      <Button type="submit" variant="whatsapp" size="lg" disabled={isSubmitting}>
        <MessageCircle aria-hidden="true" />
        {f.continueOnWhatsApp}
      </Button>
    </form>
  );
}
