/**
 * Build-time image pipeline (static-export friendly).
 *
 *   assets/images/**\/*.{png,jpg,jpeg,webp}
 *     → public/images/**\/<name>-<width>.avif
 *     → public/images/**\/<name>-<width>.webp
 *     → src/data/generated/image-manifest.json  (intrinsic size + widths)
 *     → public/images/og/**  (1200×630 JPEG social images)
 *
 * Incremental: an image is skipped when all of its outputs are newer than the
 * source. Run with `--force` to rebuild everything.
 */
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_DIR = path.join(ROOT, "assets/images");
const OUT_DIR = path.join(ROOT, "public/images");
const MANIFEST = path.join(ROOT, "src/data/generated/image-manifest.json");
const FORCE = process.argv.includes("--force");

/** Responsive widths; only widths smaller than the source are generated. */
const WIDTHS = [320, 480, 640, 768, 960, 1200, 1600, 2000];
const OG = { width: 1200, height: 630 };

export interface ManifestEntry {
  width: number;
  height: number;
  widths: number[];
}

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => {
      const full = path.join(dir, e.name);
      return e.isDirectory() ? walk(full) : Promise.resolve([full]);
    }),
  );
  return files.flat().filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
}

async function mtime(file: string): Promise<number> {
  try {
    return (await stat(file)).mtimeMs;
  } catch {
    return 0;
  }
}

function widthsFor(sourceWidth: number): number[] {
  const list = WIDTHS.filter((w) => w < sourceWidth);
  list.push(Math.min(sourceWidth, 2400));
  return [...new Set(list)].sort((a, b) => a - b);
}

async function processImage(file: string): Promise<[string, ManifestEntry, boolean]> {
  const rel = path.relative(SRC_DIR, file).replace(/\\/g, "/");
  const key = "/images/" + rel.replace(/\.[^.]+$/, "");
  const meta = await sharp(file).metadata();
  if (!meta.width || !meta.height) throw new Error(`Cannot read size of ${rel}`);

  const widths = widthsFor(meta.width);
  const height = Math.round((meta.height / meta.width) * widths.at(-1)!);
  const outBase = path.join(OUT_DIR, rel.replace(/\.[^.]+$/, ""));
  await mkdir(path.dirname(outBase), { recursive: true });

  const srcTime = await mtime(file);
  const outputs = widths.flatMap((w) => [`${outBase}-${w}.avif`, `${outBase}-${w}.webp`]);
  const fresh = !FORCE && (await Promise.all(outputs.map(mtime))).every((t) => t > srcTime);

  if (!fresh) {
    for (const w of widths) {
      const pipeline = sharp(file).resize({ width: w, withoutEnlargement: true });
      await pipeline.clone().avif({ quality: 60, effort: 2 }).toFile(`${outBase}-${w}.avif`);
      await pipeline.clone().webp({ quality: 80 }).toFile(`${outBase}-${w}.webp`);
    }
  }

  // Social images for products and divisions (the banner only feeds the site default below).
  if (/^(products\/[^/]+\/main|divisions\/(?!aps-divisions-banner))/.test(rel)) {
    const ogRel = rel.startsWith("products/")
      ? `og/products/${rel.split("/")[1]}.jpg`
      : `og/${path.basename(rel).replace(/\.[^.]+$/, "")}.jpg`;
    const ogFile = path.join(OUT_DIR, ogRel);
    if (FORCE || (await mtime(ogFile)) <= srcTime) {
      await mkdir(path.dirname(ogFile), { recursive: true });
      await sharp(file)
        .resize({ ...OG, fit: rel.startsWith("products/") ? "contain" : "cover", background: "#ffffff" })
        .flatten({ background: "#ffffff" })
        .jpeg({ quality: 82, mozjpeg: true })
        .toFile(ogFile);
    }
  }

  return [key, { width: widths.at(-1)!, height, widths }, !fresh];
}

async function main() {
  const files = await walk(SRC_DIR);
  const manifest: Record<string, ManifestEntry> = {};
  let built = 0;

  for (const file of files.sort()) {
    const [key, entry, didBuild] = await processImage(file);
    manifest[key] = entry;
    if (didBuild) built++;
  }

  // Site-wide default OG image from the divisions banner.
  const banner = path.join(SRC_DIR, "divisions/aps-divisions-banner.png");
  const defaultOg = path.join(OUT_DIR, "og/aps-default.jpg");
  if (FORCE || (await mtime(defaultOg)) <= (await mtime(banner))) {
    await mkdir(path.dirname(defaultOg), { recursive: true });
    await sharp(banner).resize({ ...OG, fit: "cover" }).jpeg({ quality: 82, mozjpeg: true }).toFile(defaultOg);
  }

  await mkdir(path.dirname(MANIFEST), { recursive: true });
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`images: ${files.length} sources, ${built} rebuilt, manifest → ${path.relative(ROOT, MANIFEST)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
