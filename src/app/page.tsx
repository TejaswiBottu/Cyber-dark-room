import Link from "next/link";
import type { Metadata } from "next";
import { BRAND, TRUST, SIDES, SERVICES, COURSES, WHY, WORKFLOW_BIZ, WORKFLOW_STUDENT, HERO_LABELS, ARTICLES } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { Btn } from "@/components/Btn";
import { SectionHead, Reveal, Stagger, Stat } from "@/components/Reveal";
import { IconChip, Callout, CheckGrid, Flow } from "@/components/Blocks";
import { ServiceCard, CourseCard, ArticleCard } from "@/components/Cards";
import { Term, Skyline, Spot, LabsRail, StatusBar, Statement } from "@/components/HeroArt";

export const metadata: Metadata = {
  title: "CyberDarkRoom | Cybersecurity Services & Professional Training",
  description: "We think like attackers. CyberDarkRoom provides authorized cybersecurity services — VAPT, ethical hacking, API security, SOC and incident response — alongside practical, hands-on cybersecurity training.",
};

export default function HomePage() {
  return (
    <>
      <StatusBar />

      {/* ============ Cinematic hero ============ */}
      <section className="hero">
        <div className="orb-wrap ow1" data-plx="0.12" aria-hidden="true"><div className="orb o1" /></div>
        <div className="orb-wrap ow2" data-plx="0.09" aria-hidden="true"><div className="orb o2" /></div>
        <div className="orb-wrap ow3" data-plx="0.16" aria-hidden="true"><div className="orb o3" /></div>
        <Spot />
        <div className="scan" aria-hidden="true" />
        <Skyline />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-badge he" style={{ "--d": ".08s" } as React.CSSProperties}>⚠ Restricted zone — all testing authorized &amp; scoped</span>
            <h1>We think like attackers.<br /><span className="accent">Build your cyber future.</span></h1>
            <p className="hero-sub he" style={{ "--d": ".58s" } as React.CSSProperties}>
              <b>Authorized security testing &amp; hands-on hacking training.</b> Professional security services for organizations, structured Academy training for future professionals — every move scoped, documented and reported.
            </p>
            <div className="hero-ctas he" style={{ "--d": ".74s" } as React.CSSProperties}>
              <Btn href="/contact?type=business" variant="term" size="lg" magnetic>Secure my business</Btn>
              <Btn href="/contact?type=student" variant="term" size="lg" magnetic>Train me</Btn>
            </div>
            <div className="hero-labels he" style={{ "--d": ".92s" } as React.CSSProperties} aria-label="Service and training areas">
              {HERO_LABELS.map((l, i) => (
                <span key={l} style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
                  {i > 0 && <span className="dot" aria-hidden="true" />}
                  <span className="lbl">{l}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="holo-stage">
            <div className="holo-rings" aria-hidden="true">
              <div className="hring r1" /><div className="hring r2" /><div className="hring r3" />
            </div>
            <div className="hero-visual" data-plx="-0.05">
              <Term />
              <div className="float-card fc1">
                <div className="fc-ic"><Icon name="file" /></div>
                <div><b>Reporting</b><span>Executive summary + technical findings</span></div>
              </div>
              <div className="float-card fc2">
                <div className="fc-ic"><Icon name="lock" /></div>
                <div><b>Authorized scope</b><span>Written agreement before testing</span></div>
              </div>
            </div>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true"><span>Scroll</span><i /></div>
      </section>

      {/* ============ Trust strip ============ */}
      <section className="trust-strip">
        <div className="container">
          <Stagger className="trust-grid">
            {TRUST.map((t) => (
              <div className="trust-item" key={t.title}>
                <IconChip icon={t.icon} />
                <div><h3>{t.title}</h3><p>{t.text}</p></div>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ============ Choose your side ============ */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Choose your side"
            title="Two doors. One dark room."
            lead="Whether you defend a business or you want to learn how attackers think — both routes are authorized, structured and documented."
          />
          <Stagger className="grid grid-2">
            {SIDES.map((s) => (
              <div className="side-card" key={s.ghost}>
                <span className="ghost" aria-hidden="true">{s.ghost}</span>
                <span className="kick">{s.kick}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.items.map((it) => <li key={it}><Icon name="arrow" />{it}</li>)}
                </ul>
                <Btn href={s.href} variant="term" magnetic>{s.cta}</Btn>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ============ Who we are ============ */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Who we are</span>
            <h2>A cybersecurity partner for businesses and learners</h2>
            <p className="lead" style={{ marginBottom: 16 }}>{BRAND.intro.split(". We provide")[0]}.</p>
            <p style={{ marginBottom: 16 }}>We provide security assessment, vulnerability testing, network security, security operations and incident response services — delivered responsibly, with written authorization and a defined scope.</p>
            <p style={{ marginBottom: 24 }}>We also offer practical cybersecurity training designed for students, freshers and aspiring security professionals: structured courses, guided labs and projects that build real, in-demand skills.</p>
            <Btn href="/about" variant="navy">More About Us <Icon name="arrow" /></Btn>
          </Reveal>
          <Reveal delay={1}>
            <div className="card hover" style={{ marginBottom: 16, display: "flex", gap: 18, alignItems: "flex-start" }}>
              <IconChip icon="briefcase" />
              <div>
                <span className="chip" style={{ marginBottom: 10 }}>For businesses</span>
                <h3>Understand and reduce digital security risk</h3>
                <p>{BRAND.businessPromise}</p>
                <Link className="text-link" style={{ marginTop: 12, display: "inline-flex" }} href="/services">Explore services <Icon name="arrow" /></Link>
              </div>
            </div>
            <div className="card hover" style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
              <IconChip icon="cap" />
              <div>
                <span className="chip" style={{ marginBottom: 10 }}>For students</span>
                <h3>Build practical cybersecurity skills</h3>
                <p>{BRAND.studentPromise}</p>
                <Link className="text-link" style={{ marginTop: 12, display: "inline-flex" }} href="/courses">Explore courses <Icon name="arrow" /></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ The arsenal ============ */}
      <section className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="The arsenal"
            title="Six ways in."
            lead="Every one of them with written permission. Structured assessment, testing, research, infrastructure, monitoring and response — each with clear scope and professional documentation."
          />
          <Stagger className="grid grid-3">
            {SERVICES.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} total={SERVICES.length} />)}
          </Stagger>
          <div style={{ textAlign: "center", marginTop: 38 }}>
            <Btn href="/services" variant="primary">View All Services <Icon name="arrow" /></Btn>
          </div>
        </div>
      </section>

      <Statement />

      {/* ============ Academy ============ */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="CyberDarkRoom Academy"
            title="Select your level."
            lead="Four structured courses of 12 modules each — fundamentals first, then guided labs, projects and career preparation, all in safe lab environments."
          />
          <Stagger className="grid grid-2">
            {COURSES.map((c, i) => <CourseCard key={c.slug} c={c} i={i} />)}
          </Stagger>
          <div style={{ textAlign: "center", marginTop: 38 }}>
            <Btn href="/courses" variant="primary">Explore All Courses <Icon name="arrow" /></Btn>
          </div>
        </div>
      </section>

      {/* ============ Stats ============ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="stats-band" aria-label="CyberDarkRoom in numbers">
            <Stat n={6} label="Service lines — VAPT to incident response" />
            <Stat n={4} label="Academy courses — 12 modules each" />
            <Stat n={48} label="Hands-on syllabus modules" />
            <Stat n={12} label="Open security guides & resources" />
          </Reveal>
        </div>
      </section>

      {/* ============ Why ============ */}
      <section className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="Why CyberDarkRoom"
            title="Why choose CyberDarkRoom"
            lead="Six commitments that shape every engagement and every course."
          />
          <Stagger className="why-grid">
            {WHY.map((w) => (
              <div className="why-item" key={w.title}>
                <IconChip icon={w.icon} />
                <div><h3>{w.title}</h3><p>{w.text}</p></div>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ============ Workflows ============ */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we operate" title="Six moves. Zero surprises." lead="Two clear journeys — one standard of responsibility." />
          <Reveal style={{ marginBottom: 44 }}>
            <h3 style={{ marginBottom: 6 }}>Business workflow</h3>
            <p style={{ marginBottom: 16 }}>Consult → scope → authorize → test → report → fix.</p>
            <Flow steps={WORKFLOW_BIZ} />
          </Reveal>
          <Reveal>
            <h3 style={{ marginBottom: 6 }}>Student workflow</h3>
            <p style={{ marginBottom: 16 }}>From course selection to career preparation.</p>
            <Flow steps={WORKFLOW_STUDENT} />
          </Reveal>
        </div>
      </section>

      {/* ============ Labs ============ */}
      <section className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="Practical labs" title="In the dark room."
            lead="Sanitized examples from authorized projects and training labs — objective, outcome and tools, with no client details. Drag or scroll sideways."
            left
          />
          <Reveal><LabsRail /></Reveal>
          <div style={{ marginTop: 26 }}>
            <Callout
              icon="lock" title="Training safety note"
              text="All offensive security exercises use intentionally vulnerable labs, owned systems or environments for which written authorization has been granted. AI output must be verified by learners and is never treated as authoritative evidence."
            />
          </div>
        </div>
      </section>

      {/* ============ Team teaser ============ */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Our team</span>
            <h2>Mentorship by verified professionals</h2>
            <p className="lead">Our services are delivered by security practitioners, and our courses are taught by instructors who work in the field they teach.</p>
            <p style={{ marginBottom: 24 }}>We publish team profiles only with each member&apos;s explicit approval — names, roles, biographies, photos and professional links appear here as they are confirmed.</p>
            <div className="chip-row">
              <Btn href="/team" variant="navy">Meet the Team <Icon name="arrow" /></Btn>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div className="card">
              <h3 style={{ marginBottom: 14 }}>What every profile includes</h3>
              <CheckGrid items={["Professional photo and full name", "Designation and short biography", "Areas of expertise", "Relevant verified certifications, if any", "Approved professional links"]} />
              <p className="form-note" style={{ marginTop: 14 }}>Profiles are added only after each member has approved their listing.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ Blog teaser ============ */}
      <section className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="Blog & resources" title="Guides and security insights"
            lead="Short, practical reads from the worlds of web security, API security, bug bounty, SOC, networking and careers."
          />
          <Stagger className="grid grid-3">
            {ARTICLES.slice(0, 3).map((a) => <ArticleCard key={a.slug} a={a} />)}
          </Stagger>
          <div style={{ textAlign: "center", marginTop: 38 }}>
            <Btn href="/blog" variant="outline">Browse All Resources <Icon name="arrow" /></Btn>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <Spot />
            <h2>The door is open.</h2>
            <p>Two distinct routes, one team: request a business consultation, or enquire about an Academy course.</p>
            <div className="btn-row">
              <Btn href="/contact?type=business" variant="primary" size="lg">Business Enquiry <Icon name="arrow" /></Btn>
              <Btn href="/contact?type=student" variant="term" size="lg">Student Enquiry</Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
