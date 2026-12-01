import { DivisionPage, divisionMetadata, divisionStaticParams } from "@/views/division-page";
import { toLocale } from "../../locale";

export const dynamicParams = false;
export const generateStaticParams = divisionStaticParams;

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[division]">) {
  const { lang, division } = await params;
  return divisionMetadata(division, toLocale(lang));
}

export default async function Page({ params }: PageProps<"/[lang]/products/[division]">) {
  const { lang, division } = await params;
  return <DivisionPage id={division} locale={toLocale(lang)} />;
}
