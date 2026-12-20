"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { CONTACT } from "@/lib/data";
import { IconChip, PageHero } from "./Blocks";
import { BusinessForm, StudentForm } from "./Forms";

function ContactInner() {
  const sp = useSearchParams();
  const initialBiz = sp.get("type") !== "student";
  const presetService = sp.get("service") || undefined;
  const presetCourse = sp.get("course") || undefined;
  const [biz, setBiz] = useState(initialBiz);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        title="Contact Us"
        lead="Two distinct enquiry routes — business consultations and Academy course questions — each landing with the right team."
      />

      <section className="section">
        <div className="container contact-layout">
          <div>
            <div className="tabs" role="tablist" aria-label="Enquiry type">
              <button
                className="tab-btn" id="tab-biz" role="tab"
                aria-selected={biz ? "true" : "false"} aria-controls="panel-biz"
                onClick={() => setBiz(true)}
              >
                Business Enquiry
              </button>
              <button
                className="tab-btn" id="tab-stu" role="tab"
                aria-selected={!biz ? "true" : "false"} aria-controls="panel-stu"
                onClick={() => setBiz(false)}
              >
                Student Enquiry
              </button>
            </div>
            <div id="panel-biz" role="tabpanel" aria-labelledby="tab-biz" className="panel" hidden={!biz}>
              <h3 style={{ marginBottom: 8 }}>Request a consultation or quote</h3>
              <p style={{ marginBottom: 22 }}>Tell us about your systems, scope and objectives. The journey: consultation, scope definition, authorized assessment, reporting, remediation support — and retesting if agreed.</p>
              <BusinessForm presetService={presetService} />
            </div>
            <div id="panel-stu" role="tabpanel" aria-labelledby="tab-stu" className="panel" hidden={biz}>
              <h3 style={{ marginBottom: 8 }}>Course details or enrollment</h3>
              <p style={{ marginBottom: 22 }}>Review the syllabus first — then ask about prerequisites, batches and enrollment.</p>
              <StudentForm presetCourse={presetCourse} />
            </div>
          </div>
          <div>
            <div className="info-card">
              <IconChip icon="mail" />
              <div>
                <h3>Business enquiries</h3>
                <p>Security services, scope discussions and consultations.</p>
                <p style={{ marginTop: 6 }}><a href={`mailto:${CONTACT.bizEmail}`}>{CONTACT.bizEmail}</a></p>
              </div>
            </div>
            <div className="info-card">
              <IconChip icon="cap" />
              <div>
                <h3>Student enquiries</h3>
                <p>Course details, batches and enrollment questions.</p>
                <p style={{ marginTop: 6 }}><a href={`mailto:${CONTACT.trainEmail}`}>{CONTACT.trainEmail}</a></p>
              </div>
            </div>
            <div className="info-card">
              <IconChip icon="phone" />
              <div>
                <h3>Call us</h3>
                <div className="contact-links">
                  <a href="tel:+917331176488">{CONTACT.phones[0]}</a>
                  <a href="tel:+919347172201">{CONTACT.phones[1]}</a>
                </div>
              </div>
            </div>
            <div className="info-card">
              <IconChip icon="chat" />
              <div>
                <h3>WhatsApp</h3>
                <div className="contact-links">
                  <a href={CONTACT.whatsapp[0]} target="_blank" rel="noopener">{CONTACT.phones[0]}</a>
                  <a href={CONTACT.whatsapp[1]} target="_blank" rel="noopener">{CONTACT.phones[1]}</a>
                </div>
              </div>
            </div>
            <div className="info-card">
              <IconChip icon="globe" />
              <div>
                <h3>Social</h3>
                <div className="contact-links">
                  <a href={CONTACT.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
                  <a href={CONTACT.instagram} target="_blank" rel="noopener">Instagram ↗</a>
                  <a href={CONTACT.youtube} target="_blank" rel="noopener">YouTube ↗</a>
                  <a href={CONTACT.facebook} target="_blank" rel="noopener">Facebook ↗</a>
                  <a href={CONTACT.x} target="_blank" rel="noopener">X ↗</a>
                </div>
              </div>
            </div>
            <div className="info-card">
              <IconChip icon="clock" />
              <div>
                <h3>Response time</h3>
                <p>Enquiries are reviewed and routed to the right team — you will hear back with concrete next steps.</p>
                <span className="chip tbc">Operating hours: to be confirmed</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  return (
    <Suspense>
      <ContactInner />
    </Suspense>
  );
}
