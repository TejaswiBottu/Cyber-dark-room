import type { Metadata } from "next";
import { FAQ_BIZ, FAQ_STU } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { Btn } from "@/components/Btn";
import { SectionHead } from "@/components/Reveal";
import { PageHero } from "@/components/Blocks";
import { Accordion } from "@/components/Accordion";
import { Spot } from "@/components/HeroArt";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about CyberDarkRoom security services and Academy courses — scope, reporting, retesting, labs, tools and enrollment.",
};

export default function FaqPage() {
  const biz = [FAQ_BIZ.vapt, FAQ_BIZ.scope, FAQ_BIZ.report, FAQ_BIZ.retest, FAQ_BIZ.soc];
  const stu = [FAQ_STU.join, FAQ_STU.prior, FAQ_STU.labs, FAQ_STU.tools, FAQ_STU.fees, FAQ_STU.cert];
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
        title="Frequently Asked Questions"
        lead="Straight answers for businesses evaluating our services and students considering a course."
      />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="For businesses" title="Services & engagements" />
          <Accordion items={biz} idPrefix="fb" />
          <div style={{ marginTop: 54 }}>
            <SectionHead eyebrow="For students" title="Academy & courses" />
            <Accordion items={stu} idPrefix="fs" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <Spot />
            <h2>Still have a question?</h2>
            <p>The enquiry forms reach the right team — business or Academy.</p>
            <div className="btn-row">
              <Btn href="/contact?type=business" variant="primary" size="lg">Ask as a Business <Icon name="arrow" /></Btn>
              <Btn href="/contact?type=student" variant="ghost" size="lg">Ask as a Student</Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
