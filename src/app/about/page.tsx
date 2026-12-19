import type { Metadata } from "next";
import { BRAND, VALUES, SERVICES, COURSES } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { Btn } from "@/components/Btn";
import { SectionHead, Reveal, Stagger } from "@/components/Reveal";
import { IconChip, Callout, CheckGrid, PageHero } from "@/components/Blocks";
import { Spot } from "@/components/HeroArt";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about CyberDarkRoom — a cybersecurity services and professional training company. Mission, vision, core values and how we work with businesses and learners.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        title="About CyberDarkRoom"
        lead={BRAND.intro}
        chips={["Secure. Defend. Empower.", BRAND.statement]}
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Our purpose</span>
            <h2>Mission &amp; vision</h2>
            <p className="lead">Two goals that pull in the same direction: safer organizations and stronger professionals.</p>
          </Reveal>
          <Reveal delay={1}>
            <div className="card mv-card hover" style={{ marginBottom: 30 }}>
              <IconChip icon="target" />
              <h3>Mission</h3>
              <p>To make cybersecurity practical, accessible and effective by delivering responsible security services and hands-on learning experiences.</p>
            </div>
            <div className="card mv-card hover">
              <IconChip icon="globe" />
              <h3>Vision</h3>
              <p>To contribute to a safer digital world by helping organizations improve security and empowering people with relevant cybersecurity knowledge and skills.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="What guides us" title="Core values" lead="Six principles that shape how we test, teach and communicate." />
          <Stagger className="grid grid-3">
            {VALUES.map((v) => (
              <div className="value-item" key={v.title}>
                <IconChip icon={v.icon} />
                <div><h3>{v.title}</h3><p>{v.text}</p></div>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Two equal journeys"
            title="What we do — for businesses and for students"
            lead="Services and training are given equal prominence, because both halves make the mission real."
          />
          <Stagger className="grid grid-2">
            <div className="card hover">
              <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 16 }}>
                <IconChip icon="briefcase" />
                <h3 style={{ margin: 0 }}>For businesses</h3>
              </div>
              <p style={{ marginBottom: 16 }}>{BRAND.businessPromise}</p>
              <CheckGrid items={SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} style={{ color: "inherit" }}>{s.name}</Link>)} />
              <Btn href="/services" variant="navy" className="" >Explore Services <Icon name="arrow" /></Btn>
            </div>
            <div className="card hover">
              <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 16 }}>
                <IconChip icon="cap" />
                <h3 style={{ margin: 0 }}>For students &amp; learners</h3>
              </div>
              <p style={{ marginBottom: 16 }}>{BRAND.studentPromise}</p>
              <CheckGrid items={COURSES.map((c) => <Link key={c.slug} href={`/courses/${c.slug}`} style={{ color: "inherit" }}>{c.name}</Link>)} />
              <Btn href="/courses" variant="navy">Explore Courses <Icon name="arrow" /></Btn>
            </div>
          </Stagger>
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Responsible principles</span>
            <h2>How we test and how we teach</h2>
            <p className="lead">The same rules apply to client systems and to classrooms.</p>
          </Reveal>
          <Reveal delay={1}>
            <CheckGrid items={[
              "We test only with written authorization and a defined scope",
              "Offensive training happens only in intentionally vulnerable labs",
              "Findings are communicated honestly and handled responsibly",
              "AI-assisted output is verified by professionals and learners",
              "Sensitive information is never exposed in projects or case studies",
            ]} />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Callout
            icon="users" title="Leadership and team"
            text="Team profiles are published only with each member\u2019s explicit consent. Names, designations, biographies, photos and professional links appear on the team page as they are approved."
          />
          <div style={{ textAlign: "center", marginTop: 34 }}>
            <Btn href="/team" variant="navy">Visit Our Team Page <Icon name="arrow" /></Btn>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <Spot />
            <h2>Let&apos;s Strengthen Your Security or Start Your Cybersecurity Journey</h2>
            <p>Whether you manage systems or you are starting a career, the next step is a short conversation.</p>
            <div className="btn-row">
              <Btn href="/contact?type=business" variant="primary" size="lg">Business Enquiry <Icon name="arrow" /></Btn>
              <Btn href="/contact?type=student" variant="ghost" size="lg">Student Enquiry <Icon name="arrow" /></Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
