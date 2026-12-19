import type { Metadata } from "next";
import { BLOG_CATS, ARTICLES } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { Btn } from "@/components/Btn";
import { PageHero } from "@/components/Blocks";
import { BlogFilter } from "@/components/BlogFilter";
import { Spot } from "@/components/HeroArt";

export const metadata: Metadata = {
  title: "Blog & Resources",
  description: "Practical cybersecurity guides: web security, API security, bug bounty and responsible disclosure, SOC analysis, networking and career roadmaps.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog & Resources" }]}
        title="Blog & Resources"
        lead="Practical, honest cybersecurity guides — web security, API security, bug bounty, SOC analysis, networking and career roadmaps."
      />

      <section className="section">
        <div className="container">
          <BlogFilter cats={BLOG_CATS} articles={ARTICLES} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <Spot />
            <h2>Turn reading into practice</h2>
            <p>Every guide maps to a course module or a service scope — go one step further.</p>
            <div className="btn-row">
              <Btn href="/courses" variant="primary" size="lg">Explore Courses <Icon name="arrow" /></Btn>
              <Btn href="/services" variant="ghost" size="lg">Explore Services</Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
