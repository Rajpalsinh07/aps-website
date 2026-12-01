import { ContactPage, contactMetadata } from "@/views/contact-page";
import { toLocale } from "../locale";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  return contactMetadata(toLocale((await params).lang));
}

export default async function Page({ params }: PageProps<"/[lang]/contact">) {
  return <ContactPage locale={toLocale((await params).lang)} />;
}
