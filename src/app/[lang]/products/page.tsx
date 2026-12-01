import { ProductsPage, productsMetadata } from "@/views/products-page";
import { toLocale } from "../locale";

export async function generateMetadata({ params }: PageProps<"/[lang]/products">) {
  return productsMetadata(toLocale((await params).lang));
}

export default async function Page({ params }: PageProps<"/[lang]/products">) {
  return <ProductsPage locale={toLocale((await params).lang)} />;
}
