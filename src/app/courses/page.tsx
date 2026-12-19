import type { Metadata } from "next";
import { COURSES, WORKFLOW_STUDENT } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { Btn } from "@/components/Btn";
import { SectionHead, Stagger } from "@/components/Reveal";
import { Callout, Flow, PageHero } from "@/components/Blocks";
import { CourseCard } from "@/components/Cards";
import { Spot } from "@/components/HeroArt";

export const metadata: Metadata = {
  title: "Cybersecurity Training Courses",
  description: "Practical courses in Ethical Hacking, Web Application VAPT, API Security Testing and SOC L1 With AI — 12 modules each, taught in safe lab environments.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Courses" }]}
        title="CyberDarkRoom Academy"
        lead="Practical cybersecurity training for students, freshers and career changers — four structured courses, twelve modules each, taught in safe lab environments."
        chips={["Lab-based learning", "Starts from fundamentals", "Mentorship by verified professionals"]}
      />

      <section className="section">
        <div className="container">
          <Stagger className="grid grid-2">
            {COURSES.map((c, i) => <CourseCard key={c.slug} c={c} i={i} />)}
          </Stagger>
          <div style={{ marginTop: 40 }}>
            <Callout
              icon="cap" title="The Academy, visually distinct — same standard"
              text="The Academy is a training space, separate from client services, but it follows the same corporate design values and the same safety rules: every offensive exercise runs in intentionally vulnerable labs or authorized environments."
            />
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Learning journey" title="Student workflow" lead="From course selection to career preparation." />
          <Flow steps={WORKFLOW_STUDENT} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <Spot />
            <h2>Ready to start learning?</h2>
            <p>Review a syllabus, or enquire about enrollment and the next batch.</p>
            <div className="btn-row">
              <Btn href="/courses/ethical-hacking" variant="primary" size="lg">View Ethical Hacking <Icon name="arrow" /></Btn>
              <Btn href="/contact?type=student" variant="ghost" size="lg">Student Enquiry <Icon name="arrow" /></Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
