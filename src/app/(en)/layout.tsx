import { SiteChrome } from "@/components/layout/site-chrome";
import { SiteFooter } from "@/components/layout/site-footer";

/** English pages (the existing URLs). */
export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteChrome locale="en" />
      {children}
      <SiteFooter locale="en" />
    </>
  );
}
