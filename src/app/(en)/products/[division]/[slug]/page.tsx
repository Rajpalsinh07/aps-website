import { ProductPage, productMetadata, productStaticParams } from "@/views/product-page";

export const dynamicParams = false;
export const generateStaticParams = productStaticParams;

export async function generateMetadata({ params }: PageProps<"/products/[division]/[slug]">) {
  const { division, slug } = await params;
  return productMetadata(division, slug, "en");
}

export default async function Page({ params }: PageProps<"/products/[division]/[slug]">) {
  const { division, slug } = await params;
  return <ProductPage divisionId={division} slug={slug} locale="en" />;
}
