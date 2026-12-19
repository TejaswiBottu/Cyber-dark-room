import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { COURSES, CONTACT } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { SectionHead, Reveal } from "@/components/Reveal";
import { IconChip, CheckGrid, Callout, PageHero } from "@/components/Blocks";
import { Accordion } from "@/components/Accordion";
import { Btn } from "@/components/Btn";
import { StudentForm } from "@/components/Forms";

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = COURSES.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: c.seoTitle.replace(" | CyberDarkRoom Academy", "").replace(" | CyberDarkRoom", ""), description: c.seoDesc };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = COURSES.find((x) => x.slug === slug);
  if (!c) notFound();

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Courses", href: "/courses" }, { label: c.name }]}
        title={c.name}
        lead={c.outcome}
        chips={["CyberDarkRoom Academy", "12 modules", "Hands-on labs", "Starts from fundamentals"]}
      />

      <section className="section">
        <div className="container split">
          <Reveal className="panel">
            <span className="eyebrow">Overview</span>
            <h3 style={{ marginBottom: 10 }}>About this course</h3>
            <p>{c.overview}</p>
          </Reveal>
          <Reveal delay={1}>
            <h3 style={{ marginBottom: 14 }}>Learning objectives</h3>
            <CheckGrid items={c.objectives} />
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Audience</span>
            <h2>Who should enroll</h2>
            <p className="lead">Designed for learners who want practical, structured skills.</p>
          </Reveal>
          <Reveal delay={1}>
            <div className="chip-row" style={{ marginBottom: 22 }}>
              {c.who.map((w) => <span className="chip" key={w}><Icon name="users" /> {w}</span>)}
            </div>
            <Callout icon="info" title="Prerequisites — being finalized" text={c.prereq} amber />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Syllabus" title="Module-wise syllabus" lead="Twelve modules, from fundamentals to professional reporting." />
          <Reveal className="table-wrap">
            <table className="syllabus">
              <thead><tr><th scope="col">Module</th><th scope="col">Topics</th></tr></thead>
              <tbody>
                {c.modules.map((m, i) => (
                  <tr key={m}><td className="mod">{i + 1}</td><td className="topic">{m}</td></tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Tools" title="Tools and lab environment" lead="Every exercise runs against lab infrastructure — never against systems without authorization." />
          <div className="chip-row" style={{ justifyContent: "center", marginBottom: 26 }}>
            {c.tools.map((t) => <span className="chip" key={t}><Icon name="wrench" /> {t}</span>)}
          </div>
          <Callout
            icon="lock" title="Training safety note"
            text="All offensive security exercises must use intentionally vulnerable labs, owned systems or environments for which written authorization has been granted. AI output must be verified by learners and must not be treated as authoritative evidence."
          />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Practice</span>
            <h2>Practical projects &amp; assessment</h2>
            <p className="lead">Skills are demonstrated, not just discussed.</p>
          </Reveal>
          <Reveal delay={1}>
            <CheckGrid items={c.projects} />
          </Reveal>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Logistics" title="Duration, mode, schedule & fee" lead="Confirmed values only — we do not publish unconfirmed details." />
          <Reveal className="panel" style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
            <div className="chip-row" style={{ justifyContent: "center" }}>
              <span className="chip tbc">Duration: to be confirmed</span>
              <span className="chip tbc">Mode: to be confirmed</span>
              <span className="chip tbc">Schedule: to be confirmed</span>
              <span className="chip tbc">Fee: to be confirmed</span>
            </div>
            <p style={{ marginTop: 18 }}>These details are published here the moment they are confirmed. Enquire now and the Academy team will share the current batch information with you directly.</p>
            <Btn href={`/contact?type=student&course=${c.slug}`} variant="primary">Enquire About This Course <Icon name="arrow" /></Btn>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="People & certificate" title="Instructor and certificate details" />
          <div className="grid grid-2" style={{ maxWidth: 860, margin: "0 auto" }}>
            <Reveal className="meta-item">
              <IconChip icon="users" />
              <div>
                <h4>Instructor profile &amp; credentials</h4>
                <p>Delivered by verified professionals. Instructor names, biographies and credentials are published only after each instructor approves their profile — see the <Link href="/team">team page</Link>.</p>
              </div>
            </Reveal>
            <Reveal delay={1} className="meta-item">
              <IconChip icon="award" />
              <div>
                <h4>Certificate details</h4>
                <p>Whether a certificate is offered, and the exact issuing entity, are being finalized. Details will be published on this page once confirmed.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="FAQ" title="Course FAQs" />
          <Accordion items={c.faqs} idPrefix={`crs-${c.slug}`} />
        </div>
      </section>

      <section className="section" id="enquiry">
        <div className="container contact-layout">
          <div className="panel">
            <h3>Course enquiry — {c.name}</h3>
            <p style={{ marginBottom: 20 }}>Ask about prerequisites, batches or enrollment. The course is pre-selected below.</p>
            <StudentForm presetCourse={c.slug} />
          </div>
          <div>
            <div className="info-card">
              <IconChip icon="cap" />
              <div><h3>What happens next</h3><p>The Academy team reviews your background, answers your questions and shares confirmed batch details when available.</p></div>
            </div>
            <div className="info-card">
              <IconChip icon="book" />
              <div><h3>Review the syllabus first</h3><p>All 12 modules, tools and projects are listed above — no details are hidden behind an enquiry.</p></div>
            </div>
            <div className="info-card">
              <IconChip icon="mail" />
              <div>
                <h3>Direct contact</h3>
                <p>Prefer email or phone? Reach the Academy team directly — the form keeps your course context pre-selected.</p>
                <div className="contact-links">
                  <a href={`mailto:${CONTACT.trainEmail}`}>{CONTACT.trainEmail}</a>
                  <a href="tel:+919347172201">{CONTACT.phones[1]}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
