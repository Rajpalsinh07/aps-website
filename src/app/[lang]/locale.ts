import { notFound } from "next/navigation";
import { isTranslatedLocale, type TranslatedLocale } from "@/i18n/config";

/** Narrows the [lang] route param (only "gu" and "hi" are built). */
export function toLocale(lang: string): TranslatedLocale {
  if (!isTranslatedLocale(lang)) notFound();
  return lang;
}
