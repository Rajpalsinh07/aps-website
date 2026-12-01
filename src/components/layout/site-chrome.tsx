import { BrandLogos } from "@/components/layout/brand-logos";
import { SiteHeader } from "@/components/layout/site-header";
import { TopBar } from "@/components/layout/top-bar";
import type { Locale } from "@/i18n/config";
import { getDivisions } from "@/lib/data/catalog";
import { getNavigationData } from "@/lib/data/navigation";

/**
 * Top bar + sticky header for one language. Rendered by the (en) and [lang]
 * layouts (not the root layout) so each page only carries its own menu data.
 */
export async function SiteChrome({ locale }: { locale: Locale }) {
  const [divisions, nav] = await Promise.all([getDivisions(), getNavigationData(locale)]);
  return (
    <>
      <TopBar />
      <SiteHeader nav={nav} brand={<BrandLogos divisions={divisions} />} />
    </>
  );
}
