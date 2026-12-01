"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { localeFromPathname, localeInfo } from "@/i18n/config";

/**
 * Keeps <html lang> in step with the URL. The inline script in the root
 * layout sets it on a full page load; this covers client-side navigation
 * (e.g. the language switcher), which does not re-run that script.
 */
export function HtmlLang() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = localeInfo[localeFromPathname(pathname)].htmlLang;
  }, [pathname]);
  return null;
}
