/**
 * Internal link and asset checker for the static export.
 *
 *   npm run build && npm run check:links
 *
 * Reads every HTML page in `out/` and checks that each internal reference
 * resolves to a file in `out/`: <a href>, <link href>, <script src>, <img src>,
 * <source srcset>, <img srcset>, og:image / twitter:image, and #anchors on the
 * target page. Absolute URLs on the site's own origin (canonicals, OG images)
 * are checked too. Exits with code 1 when anything is broken.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");
const BASE = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com").replace(/\/$/, "");

if (!existsSync(OUT)) {
  console.error("out/ not found. Run `npm run build` first.");
  process.exit(1);
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return name === "_next" ? [] : htmlFiles(full);
    return name.endsWith(".html") ? [full] : [];
  });
}

/** URL path of a page file, e.g. out/about/index.html → /about/ */
function pageUrl(file: string): string {
  const rel = "/" + path.relative(OUT, file).split(path.sep).join("/");
  return BASE + rel.replace(/index\.html$/, "");
}

/** Resolve a URL path to a file in out/, or null. */
function resolveFile(urlPath: string): string | null {
  let p = decodeURIComponent(urlPath);
  if (BASE) {
    if (!p.startsWith(BASE + "/") && p !== BASE) return null;
    p = p.slice(BASE.length) || "/";
  }
  const candidates = p.endsWith("/") ? [p + "index.html"] : [p, p + ".html", p + "/index.html"];
  for (const c of candidates) {
    const f = path.join(OUT, c);
    if (existsSync(f) && statSync(f).isFile()) return f;
  }
  return null;
}

const idCache = new Map<string, Set<string>>();
function idsIn(file: string): Set<string> {
  let ids = idCache.get(file);
  if (!ids) {
    ids = new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]!));
    idCache.set(file, ids);
  }
  return ids;
}

const attrPattern =
  /<(a|link|script|img|source|meta)\b[^>]*?\s(href|src|srcset|srcSet|content)="([^"]*)"/g;

const broken: string[] = [];
let checked = 0;
const pages = htmlFiles(OUT);

for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const here = pageUrl(file);

  for (const m of html.matchAll(attrPattern)) {
    const [, tag, attr, raw] = m;
    if (tag === "meta") {
      // Only image meta tags carry URLs we care about.
      if (!/property="og:image"|name="twitter:image"/.test(m[0])) continue;
    }
    const values =
      attr!.toLowerCase() === "srcset" ? raw!.split(",").map((s) => s.trim().split(/\s+/)[0]!) : [raw!];

    for (const value of values) {
      if (!value || /^(mailto:|tel:|data:|javascript:)/.test(value)) continue;
      let url: URL;
      try {
        url = new URL(value.replace(/&amp;/g, "&"), ORIGIN + here);
      } catch {
        broken.push(`${here}: unparseable ${attr}="${value}"`);
        continue;
      }
      if (url.origin !== ORIGIN) continue; // external (WhatsApp, Google Maps, …)
      checked++;

      const target = url.pathname === here && url.hash ? file : resolveFile(url.pathname);
      if (!target) {
        broken.push(`${here}: <${tag} ${attr}> → ${url.pathname} (missing)`);
        continue;
      }
      if (url.hash.length > 1 && target.endsWith(".html")) {
        const id = decodeURIComponent(url.hash.slice(1));
        if (!idsIn(target).has(id)) broken.push(`${here}: link to ${url.pathname}${url.hash} (no such id)`);
      }
    }
  }
}

if (broken.length) {
  console.error(`✗ ${broken.length} broken internal reference(s):`);
  for (const b of [...new Set(broken)]) console.error("  " + b);
  process.exit(1);
}
console.log(`✓ ${checked} internal links and assets checked across ${pages.length} pages: none broken.`);
