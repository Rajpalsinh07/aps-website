import { ProductsPage, productsMetadata } from "@/views/products-page";

export const metadata = productsMetadata("en");

export default function Page() {
  return <ProductsPage locale="en" />;
}
