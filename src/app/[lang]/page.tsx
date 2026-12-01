import { HomePage, homeMetadata } from "@/views/home-page";
import { toLocale } from "./locale";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  return homeMetadata(toLocale((await params).lang));
}

export default async function Page({ params }: PageProps<"/[lang]">) {
  return <HomePage locale={toLocale((await params).lang)} />;
}
