import { DealerPage, dealerMetadata } from "@/views/dealer-page";

export const metadata = dealerMetadata("en");

export default function Page() {
  return <DealerPage locale="en" />;
}
