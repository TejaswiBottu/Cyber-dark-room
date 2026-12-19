import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Terms",
  description: "Website and service terms for CyberDarkRoom, including responsible testing commitments and engagement boundaries.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
        title="Website & Service Terms"
        lead="The terms that govern this website and CyberDarkRoom engagements."
      />
      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>1. Use of this website</h2>
            <p>This website provides information about CyberDarkRoom services and Academy courses, and enquiry forms. You agree to use it lawfully and not to attempt to disrupt, probe or gain unauthorized access to it.</p>
            <h2>2. Services and engagements</h2>
            <p>Security services are delivered under an agreed engagement model — advisory, project-based, retainer-based or continuously managed — confirmed during scoping. Every security engagement requires written authorization and a defined scope before testing begins.</p>
            <h2>3. Honest boundaries</h2>
            <p>We do not claim guaranteed prevention of incidents, 24/7 monitoring, or forensic capabilities unless they are confirmed deliverables of your engagement. Service boundaries are stated accurately on each service page.</p>
            <h2>4. Training</h2>
            <p>Academy courses are structured programs delivered with safe lab environments. Duration, mode, schedule and fees are published only when confirmed. Enrollment terms, refund and cancellation policies will be published with confirmed course details.</p>
            <h2>5. Intellectual property</h2>
            <p>Website content, branding and course materials belong to CyberDarkRoom unless stated otherwise. Lab exercises and guides may be used for personal learning; redistribution of course materials requires permission.</p>
            <h2>6. Liability</h2>
            <p>Website content is provided for information. Security assessments reduce risk but cannot guarantee the absence of vulnerabilities. Nothing on this website constitutes a warranty of prevention or detection.</p>
            <h2>7. Responsible use expectations</h2>
            <p>Academy techniques are taught for authorized environments only. Applying course techniques to systems without written authorization is unlawful and violates these terms.</p>
            <h2>8. Changes and contact</h2>
            <p>These terms may be updated as services, courses and policies are finalized; continued use of the website means acceptance of the current version. Questions can be sent through the <Link href="/contact">contact page</Link>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
