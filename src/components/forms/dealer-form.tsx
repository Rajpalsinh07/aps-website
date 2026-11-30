"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle } from "lucide-react";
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
import { buildDealerMessage } from "@/lib/whatsapp";

/** Dealer / distributor enquiry → WhatsApp. */
export function DealerForm() {
  const uid = useId();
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

  const err = (k: keyof DealerFormValues) => errors[k]?.message;

  return (
    <form
      noValidate
      onSubmit={handleSubmit((v) => send(buildDealerMessage(v)))}
      className="grid gap-4"
      aria-describedby={id("note")}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id={id("name")} label="Your name" required error={err("name")}>
          <Input
            autoComplete="name"
            maxLength={80}
            {...register("name")}
            {...fieldAria(id("name"), err("name"))}
          />
        </FormField>
        <FormField id={id("company")} label="Company / shop name" required error={err("company")}>
          <Input
            autoComplete="organization"
            maxLength={100}
            {...register("company")}
            {...fieldAria(id("company"), err("company"))}
          />
        </FormField>
        <FormField
          id={id("phone")}
          label="Phone number"
          required
          error={err("phone")}
          hint="10-digit mobile or landline number"
        >
          <Input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            maxLength={20}
            {...register("phone")}
            {...fieldAria(id("phone"), err("phone"), "10-digit mobile or landline number")}
          />
        </FormField>
        <FormField id={id("email")} label="Email" error={err("email")}>
          <Input
            type="email"
            autoComplete="email"
            maxLength={120}
            {...register("email")}
            {...fieldAria(id("email"), err("email"))}
          />
        </FormField>
        <FormField id={id("city")} label="City" required error={err("city")}>
          <Input
            autoComplete="address-level2"
            maxLength={60}
            {...register("city")}
            {...fieldAria(id("city"), err("city"))}
          />
        </FormField>
        <FormField id={id("state")} label="State" required error={err("state")}>
          <Input
            autoComplete="address-level1"
            maxLength={60}
            {...register("state")}
            {...fieldAria(id("state"), err("state"))}
          />
        </FormField>
        <FormField id={id("division")} label="Interested division" required error={err("division")}>
          <NativeSelect
            defaultValue=""
            {...register("division")}
            {...fieldAria(id("division"), err("division"))}
          >
            <option value="" disabled>
              Choose a division
            </option>
            {divisionOptions.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </NativeSelect>
        </FormField>
        <FormField
          id={id("businessType")}
          label="Business type"
          required
          error={err("businessType")}
        >
          <NativeSelect
            defaultValue=""
            {...register("businessType")}
            {...fieldAria(id("businessType"), err("businessType"))}
          >
            <option value="" disabled>
              Choose a business type
            </option>
            {businessTypes.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </NativeSelect>
        </FormField>
      </div>
      <FormField id={id("message")} label="Message" error={err("message")}>
        <Textarea
          rows={4}
          placeholder="Products you are interested in, your area or current business"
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
        <MessageCircle aria-hidden="true" />
        Send dealer enquiry on WhatsApp
      </Button>
    </form>
  );
}
