import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { Btn } from "@/components/Btn";
import { Reveal, Stagger } from "@/components/Reveal";
import { IconChip, Callout, CheckGrid, PageHero } from "@/components/Blocks";
import { Spot } from "@/components/HeroArt";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the verified professionals behind CyberDarkRoom services and Academy courses. Profiles are published with each member\u2019s consent.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Team" }]}
        title="Our Team"
        lead="The verified professionals behind CyberDarkRoom services and Academy courses — practitioners first, published with consent."
        chips={["Profiles published with consent", "Verified professionals"]}
      />

      <section className="section">
        <div className="container">
          <Callout
            icon="users" title="Publishing policy"
            text="Team profiles are added only with each member\u2019s explicit approval. We do not publish placeholder people as employees — names, roles, biographies, photos and professional links appear here as they are confirmed."
          />
          <Stagger className="grid grid-2" >
            <div className="card hover" style={{ marginTop: 24 }}>
              <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 14 }}>
                <IconChip icon="shieldcheck" />
                <h3 style={{ margin: 0 }}>Security services practitioners</h3>
              </div>
              <p>Professionals who deliver client engagements across VAPT, ethical hacking, bug bounty and security research, networking and infrastructure security, SOC and incident response.</p>
            </div>
            <div className="card hover" style={{ marginTop: 24 }}>
              <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 14 }}>
                <IconChip icon="cap" />
                <h3 style={{ margin: 0 }}>Academy instructors</h3>
              </div>
              <p>Verified professionals who teach the courses, run the guided labs, review project work and mentor learners — profiles and credentials published with their approval.</p>
            </div>
          </Stagger>
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Profile template</span>
            <h2>What every profile will include</h2>
            <p className="lead">A consistent, honest format for every member — no invented credentials.</p>
          </Reveal>
          <Reveal delay={1}>
            <CheckGrid items={["A professional photo", "Full name and designation", "A short biography", "Areas of expertise", "Relevant verified certifications, if any", "An approved LinkedIn URL"]} />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <Spot />
            <h2>Want to work with the team?</h2>
            <p>Start with a conversation — a consultation for your organization, or an enrolment discussion for your career.</p>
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
