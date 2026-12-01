import { ProductPage, productMetadata, productStaticParams } from "@/views/product-page";
import { toLocale } from "../../../locale";

export const dynamicParams = false;
export const generateStaticParams = productStaticParams;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/products/[division]/[slug]">) {
  const { lang, division, slug } = await params;
  return productMetadata(division, slug, toLocale(lang));
}

export default async function Page({ params }: PageProps<"/[lang]/products/[division]/[slug]">) {
  const { lang, division, slug } = await params;
  return <ProductPage divisionId={division} slug={slug} locale={toLocale(lang)} />;
}
