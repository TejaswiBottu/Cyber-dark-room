import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, WORKFLOW_BIZ, ENGAGEMENT_STD, CONTACT } from "@/lib/data";
import { SectionHead, Reveal } from "@/components/Reveal";
import { IconChip, CheckGrid, Callout, Flow, PageHero } from "@/components/Blocks";
import { Accordion } from "@/components/Accordion";
import { BusinessForm } from "@/components/Forms";
import { ServiceArt } from "@/components/Artwork";

/** Reference-banner title treatment: white lines, blue line, optional white tail. */
const HERO_LINES: Record<string, { white: string[]; blue?: string; tail?: string }> = {
  vapt: { white: ["Vulnerability Assessment &"], blue: "Penetration Testing" },
  "ethical-hacking": { white: ["Ethical Hacking"], blue: "Services" },
  "bug-bounty": { white: ["Bug Bounty &"], blue: "Security Research" },
  "network-security": { white: ["Networking &"], blue: "Infrastructure", tail: "Security" },
  soc: { white: ["Security Operations Center"], blue: "(SOC) Services" },
  "incident-response": { white: ["Incident Response"], blue: "Services" },
};

/** Banner artwork per service (right-side hero panel); SVG scene fallback otherwise. */
const HERO_IMAGES: Record<string, string> = {
  "bug-bounty": "/images/services/bug-bounty.png",
  "ethical-hacking": "/images/services/ethical-hacking.png",
  "network-security": "/images/services/network-security.png",
};

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.seoTitle.replace(" | CyberDarkRoom", ""), description: s.seoDesc };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();

  const lines = HERO_LINES[s.slug] ?? { white: [s.full] };
  const heroImg = HERO_IMAGES[s.slug];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.name }]}
        title={
          <>
            {lines.white.map((l) => <span key={l} className="svc-title-line">{l}</span>)}
            {lines.blue ? <span className="svc-title-blue">{lines.blue}</span> : null}
            {lines.tail ? <span className="svc-title-tail">{lines.tail}</span> : null}
          </>
        }
        lead={s.overview}
        chips={["Written authorization required", "Defined scope", "Professional documentation"]}
        art={heroImg ? <img src={heroImg} alt={`${s.name} — CyberDarkRoom`} /> : <ServiceArt slug={s.slug} />}
      />

      <section className="section">
        <div className="container split">
          <Reveal className="panel">
            <span className="eyebrow">Overview</span>
            <h3 style={{ marginBottom: 10 }}>What this service is</h3>
            <p style={{ marginBottom: 14 }}>{s.overview}</p>
            <p>{s.short} The engagement follows our standard responsible workflow, ending in reporting you can act on.</p>
          </Reveal>
          <Reveal delay={1}>
            <h3 style={{ marginBottom: 14 }}>Problems we help you address</h3>
            <CheckGrid items={s.problems} />
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Scope" title="Service scope" lead="Concrete capabilities included in this service line." />
          <CheckGrid items={s.scope} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Methodology" title="Engagement methodology" lead="The same responsible workflow applied to every client engagement." />
          <Flow steps={WORKFLOW_BIZ} />
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Deliverables" title="Typical deliverables" lead="What you receive at the end of the engagement." />
          <CheckGrid items={s.deliverables} />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Engagement requirements</span>
            <h2>Before testing begins</h2>
            <p className="lead">Three conditions keep every engagement safe, legal and useful.</p>
          </Reveal>
          <Reveal delay={1}>
            <div className="meta-list">
              {ENGAGEMENT_STD.map((e) => (
                <div className="meta-item" key={e.h}>
                  <IconChip icon="lock" navy />
                  <div><h4>{e.h}</h4><p>{e.d}</p></div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16 }}>
              <Callout
                icon="shieldcheck" title="Service governance note"
                text="Service boundaries are defined accurately: each engagement is advisory, project-based, retainer-based or continuously managed as agreed in scope. Claims such as 24/7 monitoring, guaranteed prevention or forensic capabilities are made only when the company can actually deliver them."
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
          <Accordion items={s.faqs} idPrefix={`svc-${s.slug}`} />
        </div>
      </section>

      <section className="section" id="enquiry">
        <div className="container contact-layout">
          <div className="panel">
            <h3>{s.cta}</h3>
            <p style={{ marginBottom: 20 }}>Tell us about your environment and objectives — the scope is agreed with you before anything is tested.</p>
            <BusinessForm presetService={s.slug} />
          </div>
          <div>
            <div className="info-card">
              <IconChip icon="search" />
              <div><h3>What happens next</h3><p>A consultant reviews your description, then contacts you to discuss scope, authorization, timeline and deliverables.</p></div>
            </div>
            <div className="info-card">
              <IconChip icon="clock" />
              <div><h3>Response time</h3><p>Enquiries are reviewed and routed to the right team — you will hear back with concrete next steps.</p></div>
            </div>
            <div className="info-card">
              <IconChip icon="file" />
              <div><h3>Reporting</h3><p>Every engagement ends with an executive summary and a technical report — see the FAQ above for details.</p></div>
            </div>
            <div className="info-card">
              <IconChip icon="mail" />
              <div>
                <h3>Direct contact</h3>
                <p>Prefer email or phone? Reach the services team directly — the form keeps all scope context in one place.</p>
                <div className="contact-links">
                  <a href={`mailto:${CONTACT.bizEmail}`}>{CONTACT.bizEmail}</a>
                  <a href="tel:+917331176488">{CONTACT.phones[0]}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
