// Required by `output: "export"`: written once at build time.
export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { asset } from "@/lib/asset";

/** /manifest.webmanifest – name, colours and icons for "Add to Home Screen". */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.titleSuffix,
    short_name: "APS",
    description: siteConfig.description,
    start_url: asset("/"),
    scope: asset("/"),
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#08254a",
    icons: [
      { src: asset("/icons/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: asset("/icons/icon-512.png"), sizes: "512x512", type: "image/png" },
      {
        src: asset("/icons/icon-maskable-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
