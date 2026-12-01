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
import {
  businessTypes,
  type DealerFormValues,
  dealerFormSchema,
  divisionOptions,
} from "@/lib/schemas/forms";
import { useI18n } from "@/i18n/client";
import { errorText } from "@/i18n/errors";
import { buildDealerMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

/** Dealer / distributor enquiry → WhatsApp. */
export function DealerForm() {
  const uid = useId();
  const { t } = useI18n();
  const f = t.form;
  const id = (name: string) => `${uid}-${name}`;
  const { handoff, send, reset } = useWhatsAppHandoff(id("handoff-heading"));

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DealerFormValues>({
    resolver: zodResolver(dealerFormSchema),
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      email: "",
      city: "",
      state: "Gujarat",
      message: "",
    },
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

  const err = (k: keyof DealerFormValues) => errorText(t, errors[k]?.message);

  return (
    <form
      noValidate
      onSubmit={handleSubmit((v) => send(buildDealerMessage(v)))}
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
        <FormField id={id("company")} label={f.companyShop} required error={err("company")}>
          <Input
            autoComplete="organization"
            maxLength={100}
            {...register("company")}
            {...fieldAria(id("company"), err("company"))}
          />
        </FormField>
        <FormField
          id={id("phone")}
          label={f.phone}
          required
          error={err("phone")}
          hint={f.phoneHint}
        >
          <Input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            maxLength={20}
            {...register("phone")}
            {...fieldAria(id("phone"), err("phone"), f.phoneHint)}
          />
        </FormField>
        <FormField id={id("email")} label={f.email} error={err("email")}>
          <Input
            type="email"
            autoComplete="email"
            maxLength={120}
            {...register("email")}
            {...fieldAria(id("email"), err("email"))}
          />
        </FormField>
        <FormField id={id("city")} label={f.city} required error={err("city")}>
          <Input
            autoComplete="address-level2"
            maxLength={60}
            {...register("city")}
            {...fieldAria(id("city"), err("city"))}
          />
        </FormField>
        <FormField id={id("state")} label={f.state} required error={err("state")}>
          <Input
            autoComplete="address-level1"
            maxLength={60}
            {...register("state")}
            {...fieldAria(id("state"), err("state"))}
          />
        </FormField>
        <FormField
          id={id("division")}
          label={f.interestedDivision}
          required
          error={err("division")}
        >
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
        <FormField
          id={id("businessType")}
          label={f.businessType}
          required
          error={err("businessType")}
        >
          <NativeSelect
            defaultValue=""
            {...register("businessType")}
            {...fieldAria(id("businessType"), err("businessType"))}
          >
            <option value="" disabled>
              {f.chooseBusinessType}
            </option>
            {businessTypes.map((b) => (
              <option key={b} value={b}>
                {f.businessTypes[b]}
              </option>
            ))}
          </NativeSelect>
        </FormField>
      </div>
      <FormField id={id("message")} label={f.message} error={err("message")}>
        <Textarea
          rows={4}
          placeholder={f.dealerMessagePlaceholder}
          maxLength={600}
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
        {f.sendDealerEnquiry}
      </Button>
    </form>
  );
}
