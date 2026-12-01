import { DealerPage, dealerMetadata } from "@/views/dealer-page";
import { toLocale } from "../locale";

export async function generateMetadata({ params }: PageProps<"/[lang]/become-a-dealer">) {
  return dealerMetadata(toLocale((await params).lang));
}

export default async function Page({ params }: PageProps<"/[lang]/become-a-dealer">) {
  return <DealerPage locale={toLocale((await params).lang)} />;
}
