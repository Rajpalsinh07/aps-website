/**
 * Zod schemas for static business data. Used by `scripts/validate-data.ts`
 * (runs before every build) so broken content fails the build instead of
 * shipping a broken page.
 */
import { z } from "zod";

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "must be kebab-case");
const divisionId = z.enum(["aps-enterprises", "aps-industries"]);
const text = z.string().trim().min(1);

export const imageAssetSchema = z
  .object({
    src: z.string(),
    alt: z.string(),
    status: z.enum(["approved", "illustrative", "placeholder"]),
    width: z.number().int().positive().optional(),
    height: z.number().int().positive().optional(),
  })
  .superRefine((img, ctx) => {
    if (img.status !== "placeholder" && !img.src) {
      ctx.addIssue({ code: "custom", message: "src is required unless status is placeholder" });
    }
    if (img.src && !img.src.startsWith("/images/")) {
      ctx.addIssue({ code: "custom", message: "src must start with /images/" });
    }
    if (img.src && /\.(png|jpe?g|webp|avif)$/i.test(img.src)) {
      ctx.addIssue({ code: "custom", message: "src is a key without file extension" });
    }
    if (img.alt.trim().length < 4) {
      ctx.addIssue({ code: "custom", message: "alt text is required (min 4 chars)" });
    }
  });

export const seoSchema = z.object({
  title: z.string().min(10).max(70),
  description: z.string().min(70).max(160),
  ogImage: z.string().optional(),
});

export const productSchema = z.object({
  id: slug,
  slug,
  name: text,
  division: divisionId,
  category: slug,
  status: z.enum(["draft", "published"]),
  sortOrder: z.number().int(),
  shortDescription: text,
  description: z.array(text).min(1),
  featuredImage: imageAssetSchema,
  gallery: z.array(imageAssetSchema),
  features: z.array(text).min(1),
  benefits: z.array(text),
  specifications: z.array(
    z.object({ label: text, value: text, source: z.enum(["catalogue", "client-confirmed"]) }),
  ),
  colours: z.array(z.object({ name: text, swatch: z.string().optional(), image: imageAssetSchema.optional() })),
  sizes: z.array(text),
  applications: z.array(slug),
  relatedProductIds: z.array(slug),
  keywords: z.array(z.string()),
  featured: z.boolean(),
  seo: seoSchema,
});

export const divisionSchema = z.object({
  id: divisionId,
  slug: divisionId,
  name: text,
  shortName: text,
  tagline: text,
  shortDescription: text,
  description: z.array(text).min(1),
  logo: imageAssetSchema,
  heroImage: imageAssetSchema,
  accent: z.enum(["red", "navy"]),
  catalogueId: slug,
  sortOrder: z.number().int(),
  seo: seoSchema,
});

export const categorySchema = z.object({
  id: slug,
  divisionId,
  name: text,
  icon: text,
  sortOrder: z.number().int(),
});

export const applicationSchema = z.object({
  id: slug,
  slug,
  name: text,
  shortDescription: text,
  image: imageAssetSchema,
  icon: text,
  sortOrder: z.number().int(),
});

export const industrySchema = z.object({
  id: slug,
  name: text,
  shortDescription: text,
  image: imageAssetSchema,
  icon: text,
  applicationIds: z.array(slug).min(1),
  sortOrder: z.number().int(),
});

export const catalogueSchema = z.object({
  id: slug,
  divisionId,
  title: text,
  description: text,
  cover: imageAssetSchema,
  file: z.string().regex(/^\/catalogues\/[a-z0-9-]+\.pdf$/),
  fileSizeLabel: z.string(),
  pages: z.number().int().positive(),
});
