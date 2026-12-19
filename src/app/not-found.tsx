import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Btn } from "@/components/Btn";
import { PageHero } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested does not exist. Return to the CyberDarkRoom homepage.",
};

export default function NotFound() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Not Found" }]}
        title="Page not found"
        lead="The page you were looking for does not exist. It may have moved — the navigation above covers everything."
      />
      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <div className="panel" style={{ maxWidth: 560, margin: "0 auto" }}>
            <h3 style={{ marginBottom: 10 }}>Where to next?</h3>
            <div className="chip-row" style={{ justifyContent: "center" }}>
              <Link className="chip" href="/services">Services</Link>
              <Link className="chip" href="/courses">Courses</Link>
              <Link className="chip" href="/blog">Blog</Link>
              <Link className="chip" href="/contact">Contact</Link>
            </div>
            <Btn href="/" variant="primary">Back to Home <Icon name="arrow" /></Btn>
          </div>
        </div>
      </section>
    </>
  );
}
