import type { Metadata } from "next";
import { SERVICES, COURSES, CONTACT } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { Btn } from "@/components/Btn";
import { Stagger } from "@/components/Reveal";
import { IconChip, Callout, PageHero } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Get Started",
  description: "Choose your path: request a business security consultation or enquire about a CyberDarkRoom Academy course.",
};

export default function GetStartedPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Get Started" }]}
        title="Get Started"
        lead="Choose your route: a business consultation or a course enquiry. Both start with a short form."
      />

      <section className="section">
        <div className="container grid grid-2">
          <Stagger>
            <div className="card hover gs-card">
              <span className="big-num" aria-hidden="true">01</span>
              <IconChip icon="briefcase" />
              <h3>For businesses — request a consultation</h3>
              <p style={{ marginTop: 8 }}>Tell us about your systems, concerns and goals. We will discuss scope, authorization, timeline and deliverables before any work begins.</p>
              <ul>
                {SERVICES.slice(0, 4).map((s) => <li key={s.slug}><Icon name="check" />{s.name}</li>)}
                <li><Icon name="check" />Custom scopes on request</li>
              </ul>
              <Btn href="/contact?type=business" variant="primary" magnetic>Start a Business Enquiry <Icon name="arrow" /></Btn>
            </div>
          </Stagger>
          <Stagger>
            <div className="card hover gs-card">
              <span className="big-num" aria-hidden="true">02</span>
              <IconChip icon="cap" />
              <h3>For students — enquire about a course</h3>
              <p style={{ marginTop: 8 }}>Review the syllabus, prerequisites and outcomes, then ask the Academy team about enrollment and batch details.</p>
              <ul>
                {COURSES.map((c) => <li key={c.slug}><Icon name="check" />{c.name}</li>)}
              </ul>
              <Btn href="/contact?type=student" variant="primary" magnetic>Start a Student Enquiry <Icon name="arrow" /></Btn>
            </div>
          </Stagger>
        </div>
        <div className="container" style={{ marginTop: 34 }}>
          <Callout
            icon="info" title="How enquiries are handled"
            text={<>Each enquiry is routed to the right team — services or Academy. Prefer direct channels? Business: {CONTACT.bizEmail} · {CONTACT.phones[0]} — Training: {CONTACT.trainEmail} · {CONTACT.phones[1]} — or use the forms above to keep all context in one message.</>}
          />
        </div>
      </section>
    </>
  );
}
