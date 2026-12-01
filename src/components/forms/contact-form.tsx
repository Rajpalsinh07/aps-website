"use client";

import { zodResolver } from "@hookform/resolvers/zod";

import { useId } from "react";
import { useForm } from "react-hook-form";
import { FormField, NativeSelect, fieldAria } from "@/components/forms/form-field";
import { FormNote } from "@/components/forms/form-note";
import { useWhatsAppHandoff } from "@/components/forms/use-whatsapp-handoff";
import { WhatsAppHandoff } from "@/components/forms/whatsapp-handoff";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { type ContactFormValues, contactFormSchema, divisionOptions } from "@/lib/schemas/forms";
import { useI18n } from "@/i18n/client";
import { errorText } from "@/i18n/errors";
import { buildContactMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

/** General contact enquiry → WhatsApp. */
export function ContactForm() {
  const uid = useId();
  const { t } = useI18n();
  const f = t.form;
  const id = (name: string) => `${uid}-${name}`;
  const { handoff, send, reset } = useWhatsAppHandoff(id("handoff-heading"));

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", company: "", phone: "", product: "", message: "" },
    mode: "onTouched",
  });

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

  const err = (k: keyof ContactFormValues) => errorText(t, errors[k]?.message);

  return (
    <form
      noValidate
      onSubmit={handleSubmit((v) => send(buildContactMessage(v)))}
      className="grid gap-4"
      aria-describedby={id("note")}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id={id("name")} label={f.name} required error={err("name")}>
          <Input
            autoComplete="name"
            maxLength={80}
            {...register("name")}
            {...fieldAria(id("name"), err("name"))}
          />
        </FormField>
        <FormField id={id("company")} label={f.company} error={err("company")}>
          <Input
            autoComplete="organization"
            maxLength={100}
            {...register("company")}
            {...fieldAria(id("company"), err("company"))}
          />
        </FormField>
        <FormField id={id("phone")} label={f.phone} error={err("phone")} hint={f.phoneOptionalHint}>
          <Input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            maxLength={20}
            {...register("phone")}
            {...fieldAria(id("phone"), err("phone"), f.phoneOptionalHint)}
          />
        </FormField>
        <FormField id={id("division")} label={f.division} required error={err("division")}>
          <NativeSelect
            defaultValue=""
            {...register("division")}
            {...fieldAria(id("division"), err("division"))}
          >
            <option value="" disabled>
              {f.chooseDivision}
            </option>
            {divisionOptions.map((d) => (
              <option key={d} value={d}>
                {f.divisions[d]}
              </option>
            ))}
          </NativeSelect>
        </FormField>
      </div>
      <FormField id={id("product")} label={f.product} error={err("product")}>
        <Input
          placeholder={f.contactProductPlaceholder}
          maxLength={100}
          {...register("product")}
          {...fieldAria(id("product"), err("product"))}
        />
      </FormField>
      <FormField id={id("message")} label={f.message} required error={err("message")}>
        <Textarea
          rows={5}
          placeholder={f.contactMessagePlaceholder}
          maxLength={800}
          {...register("message")}
          {...fieldAria(id("message"), err("message"))}
        />
      </FormField>
      <FormNote id={id("note")} />
      <Button
        type="submit"
        variant="whatsapp"
        size="lg"
        disabled={isSubmitting}
        className="h-auto min-h-12 py-2.5 whitespace-normal sm:justify-self-start"
      >
        <WhatsAppIcon aria-hidden="true" />
        {f.continueOnWhatsApp}
      </Button>
    </form>
  );
}
