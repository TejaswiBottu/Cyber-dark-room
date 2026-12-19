import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie and local storage usage on the CyberDarkRoom website.",
};

export default function CookiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Cookie Policy" }]}
        title="Cookie Policy"
        lead="What this website stores in your browser — and what it deliberately does not."
      />
      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>Current state</h2>
            <p>This website performs <strong>no tracking</strong> and uses <strong>no advertising cookies</strong>. Your form input stays on the page you are viewing and is processed only for validation.</p>
            <h2>Why there is no banner</h2>
            <p>Cookie banners are required when non-essential cookies are placed on your device. Because none are placed, there is nothing to consent to. If analytics are enabled in the future, this policy will be updated and consent will be handled before any tracking loads.</p>
            <h2>Third-party content</h2>
            <p>The page loads web fonts from Google Fonts. The font provider may receive standard technical request data (such as your IP address) when the font is fetched; this is inherent to font delivery and not used by this site for tracking. If fonts fail to load, the site falls back to your system fonts.</p>
            <h2>Questions</h2>
            <p>If you have questions about this policy, use the <Link href="/contact">contact page</Link> and mark your message &ldquo;Cookie question&rdquo;.</p>
          </div>
        </div>
      </section>
    </>
  );
}
