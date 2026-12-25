import Link from "next/link";
import type { Metadata } from "next";
import { BRAND, TRUST, SIDES, SERVICES, COURSES, WHY, WORKFLOW_BIZ, WORKFLOW_STUDENT, HERO_LABELS, ARTICLES } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { Btn } from "@/components/Btn";
import { SectionHead, Reveal, Stagger, Stat } from "@/components/Reveal";
import { IconChip, Callout, CheckGrid, Flow } from "@/components/Blocks";
import { ServiceCard, CourseCard, ArticleCard } from "@/components/Cards";
import { Spot, LabsRail, Statement } from "@/components/HeroArt";
import { HeroScene } from "@/components/Artwork";

export const metadata: Metadata = {
  title: "CyberDarkRoom | Cybersecurity Services & Professional Training",
  description: "We think like attackers. CyberDarkRoom provides authorized cybersecurity services — VAPT, ethical hacking, API security, SOC and incident response — alongside practical, hands-on cybersecurity training.",
};

export default function HomePage() {
  return (
    <>
      {/* ============ Cinematic hero ============ */}
      <section className="hero">
        <div className="hero-bg" data-plx="0.05" aria-hidden="true"><HeroScene /></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-badge he" style={{ "--d": ".08s" } as React.CSSProperties}>
              <i className="pulse-dot" aria-hidden="true" /> Secure. Defend. Empower.
            </span>
            <h1 className="hero-title he" style={{ "--d": ".18s" } as React.CSSProperties}>
              <span className="w" style={{ "--wd": ".30s" } as React.CSSProperties}>Secure</span>{" "}
              <span className="w" style={{ "--wd": ".38s" } as React.CSSProperties}>Your</span>
              <span className="hero-line2">
                <span className="w" style={{ "--wd": ".46s" } as React.CSSProperties}>Digital</span>{" "}
                <span className="w" style={{ "--wd": ".54s" } as React.CSSProperties}>World.</span>
              </span>
              <span className="hero-line2">
                <span className="hl-green he" style={{ "--d": ".68s" } as React.CSSProperties}>Build Your</span>{" "}
                <span className="hl-gold he" style={{ "--d": ".82s" } as React.CSSProperties}>Cyber Future.</span>
              </span>
            </h1>
            <p className="hero-sub he" style={{ "--d": ".42s" } as React.CSSProperties}>
              CyberDarkRoom delivers professional cybersecurity solutions and practical industry-focused training to help organizations strengthen digital security and individuals develop in-demand cybersecurity skills.
            </p>
            <div className="hero-ctas he" style={{ "--d": ".58s" } as React.CSSProperties}>
              <Btn href="/services" variant="primary" size="lg" magnetic>
                <Icon name="shieldcheck" /> Explore Our Services <Icon name="arrow" />
              </Btn>
              <Btn href="/courses" variant="outline" size="lg" magnetic>
                <Icon name="cap" /> Explore Our Courses <Icon name="arrow" />
              </Btn>
              <Link href="/contact" className="hero-text-link">Talk to Our Experts <Icon name="arrow" /></Link>
            </div>
          </div>

          <div className="hero-side he student-flow" style={{ "--d": ".48s" } as React.CSSProperties}>
            <div className="aud-scroll-track">
              <div className="aud-card aud-biz">
                <div className="aud-copy">
                  <div className="aud-head">
                    <span className="aud-ic aud-ic-gold"><Icon name="briefcase" /></span>
                    <div>
                      <span className="aud-kick gold">For Businesses</span>
                      <h3>Authorized Security Services</h3>
                    </div>
                  </div>
                  <p>We help organizations understand and reduce digital security risks through authorized security services.</p>
                  <Link className="aud-link gold" href="/contact?type=business">Request a Consultation <Icon name="arrow" /></Link>
                </div>
              </div>

              <div className="aud-card aud-academy">
                <div className="aud-copy">
                  <div className="aud-head">
                    <span className="aud-ic"><Icon name="cap" /></span>
                    <div>
                      <span className="aud-kick">For Students &amp; Learners</span>
                      <h3>CyberDarkRoom Academy</h3>
                    </div>
                  </div>
                  <p>We help learners build practical cybersecurity knowledge through structured training and safe hands-on labs.</p>
                  <Link className="aud-link" href="/courses">Enquire About Courses <Icon name="arrow" /></Link>
                </div>
              </div>

              {/* Duplicate set for seamless auto-scroll loop */}
              <div className="aud-card aud-biz">
                <div className="aud-copy">
                  <div className="aud-head">
                    <span className="aud-ic aud-ic-gold"><Icon name="briefcase" /></span>
                    <div>
                      <span className="aud-kick gold">For Businesses</span>
                      <h3>Authorized Security Services</h3>
                    </div>
                  </div>
                  <p>We help organizations understand and reduce digital security risks through authorized security services.</p>
                  <Link className="aud-link gold" href="/contact?type=business">Request a Consultation <Icon name="arrow" /></Link>
                </div>
              </div>

              <div className="aud-card aud-academy">
                <div className="aud-copy">
                  <div className="aud-head">
                    <span className="aud-ic"><Icon name="cap" /></span>
                    <div>
                      <span className="aud-kick">For Students &amp; Learners</span>
                      <h3>CyberDarkRoom Academy</h3>
                    </div>
                  </div>
                  <p>We help learners build practical cybersecurity knowledge through structured training and safe hands-on labs.</p>
                  <Link className="aud-link" href="/courses">Enquire About Courses <Icon name="arrow" /></Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="hero-strip he" style={{ "--d": ".66s" } as React.CSSProperties} aria-label="Service and training areas">
            {HERO_LABELS.map((l) => (
              <span className="hero-strip-item" key={l.label}>
                <Icon name={l.icon} /><span>{l.label}</span>
              </span>
            ))}
          </div>
        </div>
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

      {/* ============ Services ============ */}
      <section className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="Our services"
            title="Cybersecurity services"
            lead="Six service lines — structured assessment, testing, research, infrastructure, monitoring and response — each delivered with written authorization, a defined scope and clear documentation."
          />
          <Stagger className="grid grid-3 svc-grid">
            {SERVICES.map((s) => <ServiceCard key={s.slug} s={s} />)}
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
