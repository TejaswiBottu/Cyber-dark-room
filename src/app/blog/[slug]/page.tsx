import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ARTICLES } from "@/lib/data";
import { SectionHead, Stagger } from "@/components/Reveal";
import { Callout, PageHero } from "@/components/Blocks";
import { ArticleCard } from "@/components/Cards";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) notFound();

  const related = ARTICLES.filter((x) => x.slug !== a.slug);
  const same = related.filter((x) => x.cat === a.cat).slice(0, 2);
  const others = related.filter((x) => x.cat !== a.cat).slice(0, 1);
  const rel = [...same, ...others];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog & Resources", href: "/blog" }, { label: a.title }]}
        title={a.title}
        lead={a.excerpt}
        chips={[a.cat]}
      />

      <section className="section">
        <div className="container">
          <div className="prose">
            {a.body.map((p, i) => <p key={i}>{p}</p>)}
            <div style={{ marginTop: 30 }}>
              <Callout
                icon="cap" title="Learn this properly"
                text={<>This guide maps to CyberDarkRoom Academy and service work. Explore the <Link href="/courses">courses</Link> or the <Link href="/services">services</Link> behind it.</>}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Keep reading" title="Related guides" />
          <Stagger className="grid grid-3">
            {rel.map((r) => <ArticleCard key={r.slug} a={r} />)}
          </Stagger>
        </div>
      </section>
    </>
  );
}
