import { fmt } from "@/i18n/config";
import type { UiDict } from "@/i18n/ui";

/** Turns a schema error key ("nameRequired", "tooLong:600") into text in the page's language. */
export function errorText(t: UiDict, code: string | undefined): string | undefined {
  if (!code) return undefined;
  const [key, arg] = code.split(":");
  const msg = (t.errors as Record<string, string>)[key ?? ""];
  if (!msg) return code;
  return arg ? fmt(msg, { max: arg }) : msg;
}
