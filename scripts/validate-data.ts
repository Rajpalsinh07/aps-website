/**
 * Validates all static business data before a build (`npm run validate`,
 * run automatically by `prebuild`). Fails on schema errors, duplicate
 * ids/slugs, broken cross-references, missing images or missing PDFs.
 * Warns (without failing) about placeholder images.
 */
import { existsSync } from "node:fs";
import path from "node:path";
import type { z } from "zod";
import { applications, industries } from "@/data/applications";
import { catalogues } from "@/data/catalogues";
import { categories } from "@/data/categories";
import { divisions } from "@/data/divisions";
import manifest from "@/data/generated/image-manifest.json";
import { enterprisesProducts } from "@/data/products/enterprises";
import { industriesProducts } from "@/data/products/industries";
import {
  applicationSchema,
  catalogueSchema,
  categorySchema,
  divisionSchema,
  industrySchema,
  productSchema,
} from "@/lib/schemas/data";
import type { ImageAsset } from "@/types";

const ROOT = path.resolve(import.meta.dirname, "..");
const errors: string[] = [];
const warnings: string[] = [];
const products = [...enterprisesProducts, ...industriesProducts];
const images = manifest as Record<string, unknown>;

function check<T>(label: string, schema: z.ZodType<T>, items: { id: string }[]) {
  for (const item of items) {
    const result = schema.safeParse(item);
    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.push(`${label} "${item.id}" → ${issue.path.join(".") || "(root)"}: ${issue.message}`);
      }
    }
  }
}

function unique(label: string, values: string[]) {
  const seen = new Set<string>();
  for (const v of values) {
    if (seen.has(v)) errors.push(`Duplicate ${label}: "${v}"`);
    seen.add(v);
  }
}

function checkImage(owner: string, img: ImageAsset, publishedOwner = true) {
  if (img.status === "placeholder") {
    if (publishedOwner) warnings.push(`${owner}: placeholder image ("${img.alt}")`);
    return;
  }
  if (!images[img.src]) {
    errors.push(`${owner}: image "${img.src}" not in manifest. Add it under assets/images and run \`npm run images\`.`);
  }
}

// 1. Schemas
check("Division", divisionSchema, divisions);
check("Category", categorySchema, categories);
check("Product", productSchema, products);
check("Application", applicationSchema, applications);
check("Industry", industrySchema, industries);
check("Catalogue", catalogueSchema, catalogues);

// 2. Uniqueness
unique("product id", products.map((p) => p.id));
unique("product slug within division", products.map((p) => `${p.division}/${p.slug}`));
unique("category id", categories.map((c) => c.id));
unique("application id", applications.map((a) => a.id));
unique("industry id", industries.map((i) => i.id));
unique("catalogue id", catalogues.map((c) => c.id));
unique("SEO title", [...products.map((p) => p.seo.title), ...divisions.map((d) => d.seo.title)]);
unique("SEO description", [...products.map((p) => p.seo.description), ...divisions.map((d) => d.seo.description)]);

// 3. Cross-references
const productIds = new Set(products.map((p) => p.id));
const publishedIds = new Set(products.filter((p) => p.status === "published").map((p) => p.id));
const appIds = new Set(applications.map((a) => a.id));
const catalogueIds = new Set(catalogues.map((c) => c.id));

for (const p of products) {
  const cat = categories.find((c) => c.id === p.category);
  if (!cat) errors.push(`Product "${p.id}": unknown category "${p.category}"`);
  else if (cat.divisionId !== p.division) errors.push(`Product "${p.id}": category "${p.category}" belongs to ${cat.divisionId}`);
  for (const a of p.applications) if (!appIds.has(a)) errors.push(`Product "${p.id}": unknown application "${a}"`);
  for (const r of p.relatedProductIds) {
    if (!productIds.has(r)) errors.push(`Product "${p.id}": unknown related product "${r}"`);
    else if (r === p.id) errors.push(`Product "${p.id}": relates to itself`);
    else if (p.status === "published" && !publishedIds.has(r)) warnings.push(`Product "${p.id}": related product "${r}" is a draft (skipped)`);
  }
  const isPublished = p.status === "published";
  checkImage(`Product "${p.id}" featuredImage`, p.featuredImage, isPublished);
  p.gallery.forEach((g, i) => checkImage(`Product "${p.id}" gallery[${i}]`, g, isPublished));
}

for (const d of divisions) {
  if (!catalogueIds.has(d.catalogueId)) errors.push(`Division "${d.id}": unknown catalogue "${d.catalogueId}"`);
  checkImage(`Division "${d.id}" logo`, d.logo);
  checkImage(`Division "${d.id}" heroImage`, d.heroImage);
}

for (const i of industries) {
  for (const a of i.applicationIds) if (!appIds.has(a)) errors.push(`Industry "${i.id}": unknown application "${a}"`);
  checkImage(`Industry "${i.id}"`, i.image);
}
for (const a of applications) checkImage(`Application "${a.id}"`, a.image);

for (const c of catalogues) {
  checkImage(`Catalogue "${c.id}" cover`, c.cover);
  if (!existsSync(path.join(ROOT, "public", c.file))) errors.push(`Catalogue "${c.id}": missing file public${c.file}`);
}

// 4. Every division must have at least one published product
for (const d of divisions) {
  if (!products.some((p) => p.division === d.id && p.status === "published")) {
    errors.push(`Division "${d.id}" has no published products`);
  }
}

// Report
const placeholderCount = warnings.filter((w) => w.includes("placeholder")).length;
const otherWarnings = warnings.filter((w) => !w.includes("placeholder"));
otherWarnings.forEach((w) => console.warn(`⚠ ${w}`));
if (placeholderCount) console.warn(`⚠ ${placeholderCount} placeholder image(s) still to replace before launch.`);

if (errors.length) {
  console.error(`\n✖ Data validation failed with ${errors.length} error(s):`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}
console.log(
  `✔ Data valid: ${divisions.length} divisions, ${categories.length} categories, ${products.length} products (${publishedIds.size} published), ${applications.length} applications, ${catalogues.length} catalogues.`,
);
