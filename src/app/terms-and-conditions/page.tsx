import Link from "next/link";
import { LegalPage } from "@/components/shared/legal-page";
import { contactConfig, fullAddress } from "@/config/contact";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Terms and Conditions",
  description:
    "Terms for using the APS website, product information, images, catalogues and enquiries.",
  path: "/terms-and-conditions/",
});

/* DRAFT – pending review by APS / legal counsel (see src/config/legal.ts). */
export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      description="The terms for using this website."
      href="/terms-and-conditions/"
    >
      <p>
        These terms apply to your use of this website, operated by APS (APS Enterprises and APS
        Industries, Ahmedabad, Gujarat, India). By using the website you agree to them.
      </p>

      <h2>1. Product information</h2>
      <ul>
        <li>
          Product descriptions, applications and specifications are provided for general
          information. Availability, sizes, colours and specifications may change and should be
          confirmed with our team before ordering.
        </li>
        <li>
          This website does not show prices and does not sell products online. Quotations are shared
          on request and are subject to confirmation by APS.
        </li>
      </ul>

      <h2>2. Images</h2>
      <p>
        Some product and application images on this website are illustrative. Actual products,
        packaging, colours and printing may differ from the images shown.
      </p>

      <h2>3. Enquiries</h2>
      <p>
        Enquiry forms on this website open WhatsApp with your message pre-filled. An enquiry is made
        only when you send that message. Submitting an enquiry does not create an order or a
        contract; any sale is subject to the terms agreed with APS at the time of order.
      </p>

      <h2>4. Catalogues and content</h2>
      <p>
        The text, logos, images and catalogues on this website belong to APS or are used with
        permission. You may view, download and share the catalogues for evaluating APS products. Do
        not copy, modify or use APS logos or content for any other purpose without written
        permission.
      </p>

      <h2>5. Trademarks</h2>
      <p>
        &ldquo;APS&rdquo;, the APS Self Adhesive Tape mark and the division logos are trademarks or
        brand names of APS. Other names mentioned belong to their respective owners.
      </p>

      <h2>6. External links</h2>
      <p>
        Links to third-party services such as WhatsApp and Google Maps are provided for convenience.
        APS is not responsible for their content or practices.
      </p>

      <h2>7. Limitation of liability</h2>
      <p>
        We try to keep the information on this website accurate and up to date but do not guarantee
        it is complete or error-free. To the extent permitted by law, APS is not liable for any loss
        arising from the use of this website or reliance on its content.
      </p>

      <h2>8. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Courts at Ahmedabad, Gujarat have
        jurisdiction over any dispute relating to this website.
      </p>

      <h2>9. Changes</h2>
      <p>
        We may update these terms at any time. The date at the top shows when they last changed.
      </p>

      <h2>10. Contact</h2>
      <p>
        Questions about these terms: APS, {fullAddress}. Phone{" "}
        <a href={`tel:${contactConfig.phone.e164}`}>{contactConfig.phone.display}</a>, or use our{" "}
        <Link href="/contact/">contact page</Link>. See also our{" "}
        <Link href="/privacy-policy/">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
