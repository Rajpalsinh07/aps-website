import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { QuoteProvider } from "@/components/forms/quote-provider";
import { BrandLogos } from "@/components/layout/brand-logos";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { TopBar } from "@/components/layout/top-bar";
import { JsonLd } from "@/components/shared/json-ld";
import { RevealObserver } from "@/components/shared/reveal-observer";
import { WhatsAppFab } from "@/components/shared/whatsapp-fab";
import { siteConfig } from "@/config/site";
import { getDivisions } from "@/lib/data/catalog";
import { getNavigationData } from "@/lib/data/navigation";
import { getAllProducts } from "@/lib/data/products";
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

/** Adds `js` to <html> before paint (CSS reveals only apply with JS) and `smooth-scroll` after load. */
const jsFlag = `(function(d){d.classList.add("js");addEventListener("load",function(){setTimeout(function(){d.classList.add("smooth-scroll")},0)})})(document.documentElement)`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [products, divisions, nav] = await Promise.all([
    getAllProducts(),
    getDivisions(),
    getNavigationData(),
  ]);
  const divisionName = (id: string) => divisions.find((d) => d.id === id)?.name ?? "";

  const quoteProducts = products.map((p) => ({
    id: p.id,
    name: p.name,
    divisionName: divisionName(p.division),
  }));
  const productNames = Object.fromEntries(products.map((p) => [p.slug, p.name]));

  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta httpEquiv="Content-Security-Policy" content={contentSecurityPolicy} />
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <QuoteProvider products={quoteProducts}>
          <TopBar />
          <SiteHeader nav={nav} brand={<BrandLogos divisions={divisions} />} />
          {children}
          <SiteFooter />
          <WhatsAppFab productNames={productNames} />
        </QuoteProvider>
        <RevealObserver />
        <JsonLd data={[organizationJsonLd(divisions), websiteJsonLd()]} />
      </body>
    </html>
  );
}
