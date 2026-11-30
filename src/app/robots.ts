// Required by `output: "export"`: written once at build time.
export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/asset";

/** /robots.txt – preview builds (NEXT_PUBLIC_NO_INDEX=true) block everything. */
export default function robots(): MetadataRoute.Robots {
  if (siteConfig.noIndex) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: [`${siteConfig.basePath}/kitchen-sink/`] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
