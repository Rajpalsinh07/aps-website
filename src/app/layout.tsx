import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Noto_Sans_Devanagari, Noto_Sans_Gujarati } from "next/font/google";
import { QuoteProvider } from "@/components/forms/quote-provider";
import { SkipLink } from "@/components/layout/skip-link";
import { HtmlLang } from "@/components/shared/html-lang";
import { JsonLd } from "@/components/shared/json-ld";
import { RevealObserver } from "@/components/shared/reveal-observer";
import { WhatsAppFab } from "@/components/shared/whatsapp-fab";
import { siteConfig } from "@/config/site";
import { asset } from "@/lib/asset";
import { getDivisions } from "@/lib/data/catalog";
import { getAllProducts } from "@/lib/data/products";
import { imageUrl } from "@/lib/images";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/jsonld";
import "./globals.css";

// Self-hosted at build time by next/font: no requests to Google at runtime.
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Gujarati and Hindi script. Each @font-face is limited to its script's
// unicode-range, so English pages never download these files.
const notoGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  variable: "--font-gujarati",
  display: "swap",
  preload: false,
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.titleSuffix,
    // Short suffix: Google shows ~60 characters and page titles already lead with the product or topic.
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { telephone: false, email: false, address: false },
  ...(siteConfig.googleSiteVerification && {
    verification: { google: siteConfig.googleSiteVerification },
  }),
  ...(siteConfig.noIndex && { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = {
  themeColor: "#08254a",
  width: "device-width",
  initialScale: 1,
};

/**
 * GitHub Pages cannot send custom response headers, so the Content Security
 * Policy ships as a <meta> tag. `frame-ancestors` is ignored in <meta>, so it is
 * left out. Next.js hydration data and JSON-LD are inline scripts and a static
 * site cannot use nonces, hence 'unsafe-inline'. Keep in sync with tests/serve.json.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  // React needs eval() in development only (debug call stacks); never in the build.
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

/**
 * Before paint: adds `js` to <html> (CSS reveals only apply with JS), sets
 * <html lang> on /gu/ and /hi/ pages (one root layout serves all languages),
 * and adds `smooth-scroll` after load.
 */
const jsFlag = `(function(d){d.classList.add("js");var m=location.pathname.match(/\\/(gu|hi)(\\/|$)/);if(m)d.lang=m[1]+"-IN";addEventListener("load",function(){setTimeout(function(){d.classList.add("smooth-scroll")},0)})})(document.documentElement)`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [products, divisions] = await Promise.all([getAllProducts(), getDivisions()]);
  const divisionName = (id: string) => divisions.find((d) => d.id === id)?.name ?? "";

  const quoteProducts = products.map((p) => ({
    id: p.id,
    name: p.name,
    divisionName: divisionName(p.division),
    // Small WebP thumbnail for the product picker in the quote form.
    thumb: (() => {
      const url = imageUrl(p.featuredImage.src, 160);
      return url ? asset(url) : null;
    })(),
  }));
  const productNames = Object.fromEntries(products.map((p) => [p.slug, p.name]));

  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable} ${notoGujarati.variable} ${notoDevanagari.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta httpEquiv="Content-Security-Policy" content={contentSecurityPolicy} />
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <QuoteProvider products={quoteProducts}>
          {/* Header and footer come from the (en) and [lang] layouts, in their language. */}
          {children}
          <WhatsAppFab productNames={productNames} />
        </QuoteProvider>
        <HtmlLang />
        <RevealObserver />
        <JsonLd data={[organizationJsonLd(divisions), websiteJsonLd()]} />
      </body>
    </html>
  );
}
