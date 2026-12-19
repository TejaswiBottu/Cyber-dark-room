import type { Metadata } from "next";
import { SERVICES, WORKFLOW_BIZ } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { Btn } from "@/components/Btn";
import { SectionHead, Stagger } from "@/components/Reveal";
import { Callout, Flow, PageHero } from "@/components/Blocks";
import { ServiceCard } from "@/components/Cards";
import { Spot } from "@/components/HeroArt";

export const metadata: Metadata = {
  title: "Cybersecurity Services",
  description: "VAPT, ethical hacking, bug bounty and security research, networking and infrastructure security, SOC and incident response — delivered with written authorization and defined scope.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        title="Cybersecurity Services"
        lead="Six service lines delivered with written authorization, a defined scope and professional documentation — from first assessment to retested fixes."
      />

      <section className="section">
        <div className="container">
          <Stagger className="grid grid-3">
            {SERVICES.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} total={SERVICES.length} />)}
          </Stagger>
          <div style={{ marginTop: 40 }}>
            <Callout
              icon="shieldcheck" title="One methodology, applied honestly"
              text="Every service follows the same responsible workflow — consultation, scope definition, authorized assessment, reporting, remediation support and retesting where agreed. Engagement models and monitoring availability are confirmed during scoping; we never promise 24/7 monitoring or guaranteed prevention unless they are agreed deliverables."
            />
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Methodology" title="How every engagement runs" />
          <Flow steps={WORKFLOW_BIZ} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <Spot />
            <h2>Not sure which service fits?</h2>
            <p>Describe your systems and concerns — the consultation will identify the right starting point and scope.</p>
            <div className="btn-row">
              <Btn href="/contact?type=business" variant="primary" size="lg">Request a Consultation <Icon name="arrow" /></Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
