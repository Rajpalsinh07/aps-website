import { DivisionPage, divisionMetadata, divisionStaticParams } from "@/views/division-page";

export const dynamicParams = false;
export const generateStaticParams = divisionStaticParams;

export async function generateMetadata({ params }: PageProps<"/products/[division]">) {
  return divisionMetadata((await params).division, "en");
}

export default async function Page({ params }: PageProps<"/products/[division]">) {
  return <DivisionPage id={(await params).division} locale="en" />;
}
