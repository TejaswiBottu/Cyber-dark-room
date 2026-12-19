import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CyberDarkRoom collects, uses and protects information submitted through website enquiry forms.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        title="Privacy Policy"
        lead="How CyberDarkRoom handles information submitted through this website."
      />
      <section className="section">
        <div className="container">
          <div className="prose">
            <div className="tbc-note"><Icon name="info" /> Final privacy contact details and retention periods are being confirmed and will be published before launch.</div>
            <h2>1. What we collect</h2>
            <p>This website collects information only when you submit an enquiry form. We ask for the minimum needed to respond:</p>
            <ul>
              <li><strong>Business enquiries:</strong> full name, company/organization (optional), business email, phone number (optional), service required, project description, preferred contact method, and your privacy consent.</li>
              <li><strong>Student enquiries:</strong> student name, email, phone number (optional), course of interest, current education/experience (optional), training mode preference, optional message, and your privacy consent.</li>
            </ul>
            <p>Browsing data: this website sets no cookies and performs no tracking by default. If analytics are enabled later, this policy will be updated first.</p>
            <h2>2. Why we collect it</h2>
            <p>Enquiry information is used to respond to your request, route it to the correct team (services or Academy), and follow up on scope, batches or questions. We store only the information needed to respond, and enquiry records are never exposed publicly.</p>
            <h2>3. Consent</h2>
            <p>Each form includes an explicit privacy notice acknowledgement. You choose whether to submit information; forms cannot be sent without consent, and you can contact us to correct or remove your enquiry.</p>
            <h2>4. Sharing and processing</h2>
            <p>Enquiry information is accessible only to authorized CyberDarkRoom staff for the purpose of responding. Where service providers process information on our behalf (for example email delivery or form handling), they are bound to process it only for that purpose. We do not sell personal information.</p>
            <h2>5. Retention</h2>
            <p>Enquiry records are retained only as long as needed to respond and manage follow-up. Exact retention periods are being confirmed and will be published here.</p>
            <h2>6. Security</h2>
            <p>We validate and sanitize form input, restrict administrative access, log important administrative actions without recording passwords, tokens or unnecessary personal data, and keep the site served over HTTPS.</p>
            <h2>7. Your rights and contact</h2>
            <p>You may ask what information we hold about you, request corrections, or request deletion of your enquiry. Data-protection questions and privacy requests are handled by our privacy contact.</p>
            <div className="tbc-note">
              <Icon name="mail" /> Privacy contact email: <a href={`mailto:${CONTACT.bizEmail}`} style={{ color: "inherit", fontWeight: 700 }}>{CONTACT.bizEmail}</a>. Mark your message &ldquo;Privacy request&rdquo;, or use the <Link href="/contact">enquiry form</Link>.
            </div>
            <h2>8. Applicable law</h2>
            <p>This policy is operated in line with applicable Indian data-protection requirements and other laws relevant to our customers. The final governing terms will be confirmed before launch.</p>
            <h2>9. Changes</h2>
            <p>Material changes to this policy will be reflected on this page with an updated description of what changed.</p>
          </div>
        </div>
      </section>
    </>
  );
}
