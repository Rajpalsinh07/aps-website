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
import { type ContactFormValues, contactFormSchema, divisionOptions } from "@/lib/schemas/forms";
import { buildContactMessage } from "@/lib/whatsapp";

/** General contact enquiry → WhatsApp. */
export function ContactForm() {
  const uid = useId();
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

  const err = (k: keyof ContactFormValues) => errors[k]?.message;

  return (
    <form
      noValidate
      onSubmit={handleSubmit((v) => send(buildContactMessage(v)))}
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
        <FormField id={id("company")} label="Company name" error={err("company")}>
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
          error={err("phone")}
          hint="Only if you want a call on a number other than your WhatsApp"
        >
          <Input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            maxLength={20}
            {...register("phone")}
            {...fieldAria(id("phone"), err("phone"), "Only if you want a call on a number other than your WhatsApp")}
          />
        </FormField>
        <FormField id={id("division")} label="Division" required error={err("division")}>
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
      </div>
      <FormField id={id("product")} label="Product" error={err("product")}>
        <Input
          placeholder="e.g. BOPP Packing Tape"
          maxLength={100}
          {...register("product")}
          {...fieldAria(id("product"), err("product"))}
        />
      </FormField>
      <FormField id={id("message")} label="Message" required error={err("message")}>
        <Textarea
          rows={5}
          placeholder="How can we help?"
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
        <MessageCircle aria-hidden="true" />
        Continue on WhatsApp
      </Button>
    </form>
  );
}
