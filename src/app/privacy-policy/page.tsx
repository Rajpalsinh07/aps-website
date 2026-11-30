import Link from "next/link";
import { LegalPage } from "@/components/shared/legal-page";
import { contactConfig, fullAddress } from "@/config/contact";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How the APS website handles your information: no form data is stored, and enquiries are sent through your own WhatsApp.",
  path: "/privacy-policy/",
});

/* DRAFT – pending review by APS / legal counsel (see src/config/legal.ts). */
export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How this website handles your information."
      href="/privacy-policy/"
    >
      <p>
        This Privacy Policy explains how APS (APS Enterprises and APS Industries, Ahmedabad,
        Gujarat, India), referred to as &ldquo;APS&rdquo;, &ldquo;we&rdquo; or &ldquo;us&rdquo;,
        handles information when you use this website. We aim to collect as little personal
        information as possible and to handle it in line with India&rsquo;s Digital Personal Data
        Protection Act, 2023.
      </p>

      <h2>1. Information this website does not collect</h2>
      <ul>
        <li>This website has no user accounts and no login.</li>
        <li>
          The enquiry forms (Request a Quote, Become a Dealer and Contact) do <strong>not</strong>{" "}
          send your details to any server operated by APS and do not store them on this website.
        </li>
        <li>
          We do not use advertising or tracking cookies, and we do not sell personal information.
        </li>
      </ul>

      <h2>2. How enquiries work</h2>
      <p>
        When you submit an enquiry form, your browser opens WhatsApp (or WhatsApp Web) with a
        message containing the details you typed. Nothing is sent until you press{" "}
        <strong>Send</strong> in WhatsApp. If you send it, the message is delivered to APS through
        WhatsApp, a service operated by WhatsApp LLC / Meta Platforms, and is subject to{" "}
        <a
          href="https://www.whatsapp.com/legal/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp&rsquo;s Privacy Policy
        </a>
        .
      </p>
      <p>
        You may also contact us by phone. Calls and messages are handled by our team using normal
        business phones.
      </p>

      <h2>3. Information we receive from you</h2>
      <p>If you contact us, we may receive the details you choose to share, such as:</p>
      <ul>
        <li>your name, company name, phone number, email, city and state;</li>
        <li>the products, quantities and requirements in your enquiry; and</li>
        <li>any other information you include in your message.</li>
      </ul>

      <h2>4. How we use your information</h2>
      <p>We use this information only to:</p>
      <ul>
        <li>reply to your enquiry and share product details or quotations;</li>
        <li>discuss dealer, distributor or business partnerships you asked about; and</li>
        <li>keep a record of our business communication with you.</li>
      </ul>
      <p>We do not use your information for unrelated marketing without your consent.</p>

      <h2>5. Sharing</h2>
      <p>
        We do not sell or rent your personal information. We share it only where needed to respond
        to you (for example, with our own staff) or where required by law.
      </p>

      <h2>6. Retention</h2>
      <p>
        We keep enquiry conversations only for as long as needed for the purposes above and for our
        business and legal records. You can ask us to delete your messages at any time.
      </p>

      <h2>7. Your rights</h2>
      <p>
        You may ask us to access, correct or erase personal information you have shared with us, or
        withdraw consent for its use, by contacting us using the details below.
      </p>

      <h2>8. Website hosting and external links</h2>
      <p>
        This website is a static site. Our hosting provider may keep standard technical server logs
        (such as IP address, browser type and time of visit) for security and reliability. Links to
        WhatsApp and Google Maps take you to third-party services with their own privacy policies.
      </p>

      <h2>9. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The &ldquo;Last updated&rdquo; date at the top
        shows when it last changed.
      </p>

      <h2>10. Contact</h2>
      <p>
        For privacy questions or requests, contact APS at {fullAddress}, or call{" "}
        <a href={`tel:${contactConfig.phone.e164}`}>{contactConfig.phone.display}</a>. You can also
        use our <Link href="/contact/">contact page</Link>.
      </p>
    </LegalPage>
  );
}
