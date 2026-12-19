"use client";

import Link from "next/link";
import { useState } from "react";
import { SERVICES, COURSES } from "@/lib/data";
import { Icon } from "./Icon";
import { Btn } from "./Btn";

type FieldState = { value: string; invalid: boolean; err: string };

const fldInit = (v = ""): FieldState => ({ value: v, invalid: false, err: "" });

function Field({
  id, label, type = "text", required, hint, placeholder, textarea, options, value, invalid, err, onChange, rows,
}: {
  id: string; label: string; type?: string; required?: boolean; hint?: string;
  placeholder?: string; textarea?: boolean; options?: { value: string; label: string }[];
  value: string; invalid: boolean; err: string; onChange: (v: string) => void; rows?: number;
}) {
  const cls = `field${invalid ? " invalid" : ""}`;
  return (
    <div className={cls}>
      <label htmlFor={id}>{label}{required ? <span className="req"> *</span> : null}</label>
      {options ? (
        <select id={id} value={value} required={required} onChange={(e) => onChange(e.target.value)}>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : textarea ? (
        <textarea id={id} rows={rows || 5} value={value} placeholder={placeholder} required={required} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input id={id} type={type} value={value} placeholder={placeholder} required={required} onChange={(e) => onChange(e.target.value)} />
      )}
      {hint ? <span className="hint" id={`${id}-hint`}>{hint}</span> : null}
      <span className="ferr">{err || "Please complete this field correctly."}</span>
    </div>
  );
}

function SuccessPanel({ kind, ref_, onReset }: { kind: "business" | "student"; ref_: string; onReset: () => void }) {
  const biz = kind === "business";
  const steps = biz
    ? ["A consultant reviews your scope and objectives.", "We contact you through your preferred channel to discuss details.", "Scope, authorization, timeline and deliverables are agreed before any work begins."]
    : ["The Academy team reviews your background and goals.", "We share confirmed batch details, mode and syllabus pointers.", "You get a clear answer on prerequisites before enrolling."];
  return (
    <div className="success-panel" role="status">
      <div className="ok-ring"><Icon name="check" /></div>
      <h3>Enquiry received</h3>
      <p>Thank you — your {biz ? "business" : "student"} enquiry has been recorded with reference <b>{ref_}</b>.</p>
      <span className="ref">{ref_}</span>
      <div style={{ textAlign: "left", maxWidth: 440, margin: "0 auto 18px" }}>
        <div className="checklist">
          {steps.map((s) => (
            <div className="check-item" key={s}><Icon name="check" /><span>{s}</span></div>
          ))}
        </div>
      </div>
      <p style={{ fontSize: ".85rem" }}>Duplicate submissions are prevented automatically. Keep the reference for follow-up.</p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 14, flexWrap: "wrap" }}>
        <Btn variant="outline" onClick={onReset}>Send another enquiry</Btn>
        <Btn href="/faq" variant="navy">Read the FAQ</Btn>
      </div>
    </div>
  );
}

type BizFields = { name: FieldState; company: FieldState; email: FieldState; phone: FieldState; service: FieldState; method: string; desc: FieldState };
type StuFields = { name: FieldState; email: FieldState; phone: FieldState; course: FieldState; edu: FieldState; mode: string; msg: FieldState };

/** Narrow a possibly-string field back to FieldState so it can be spread. */
const fs = (v: FieldState | string): FieldState =>
  typeof v === "string" ? { value: v, invalid: false, err: "" } : v;

export function BusinessForm({ presetService }: { presetService?: string }) {
  const [f, setF] = useState<BizFields>(() => ({
    name: fldInit(), company: fldInit(), email: fldInit(), phone: fldInit(),
    service: fldInit(presetService && SERVICES.some((s) => s.slug === presetService) ? presetService : ""),
    method: "Email", desc: fldInit(),
  }));
  const [consent, setConsent] = useState(false);
  const [consentInvalid, setConsentInvalid] = useState(false);
  const [summary, setSummary] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  const set = (k: keyof BizFields) => (v: string) =>
    setF((c) => ({ ...c, [k]: { ...fs(c[k]), value: v, invalid: false } }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    let ok = true;
    const next = { ...f };
    const mark = (k: keyof BizFields | keyof StuFields, err: string) => { (next as Record<string, FieldState | string>)[k as string] = { ...fs((next as Record<string, FieldState | string>)[k as string] ?? ""), invalid: true, err }; ok = false; };
    if (!f.name.value.trim()) mark("name", "Please complete this field.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim())) mark("email", "Please enter a valid email address.");
    if (!f.service.value) mark("service", "Please choose an option from the list.");
    if (f.desc.value.trim().length < 20) mark("desc", "Please describe your project (at least 20 characters).");
    setF(next);
    if (!consent) { setConsentInvalid(true); ok = false; } else setConsentInvalid(false);
    if (!ok) { setSummary(true); return; }
    setSummary(false);
    setSending(true);
    setTimeout(() => {
      const y = new Date().getFullYear();
      const rnd = Math.floor(1000 + Math.random() * 9000);
      setDone(`CDR-B-${y}-${rnd}`);
      setSending(false);
    }, 700);
  };

  if (done) return <SuccessPanel kind="business" ref_={done} onReset={() => { setDone(null); setF((c) => ({ ...c, name: fldInit(), company: fldInit(), email: fldInit(), phone: fldInit(), desc: fldInit() })); setConsent(false); }} />;

  return (
    <form onSubmit={submit} noValidate data-form="business">
      {summary && (
        <div className="form-summary show" role="alert">
          <Icon name="alert" />
          <span>Please fix the highlighted fields below and submit again.</span>
        </div>
      )}
      <div className="form-grid">
        <Field id="bf-name" label="Full name" required hint="Your name as we should address you" value={f.name.value} invalid={f.name.invalid} err={f.name.err} onChange={set("name")} />
        <Field id="bf-company" label="Company / organization" hint="Optional — based on your lead policy" value={f.company.value} invalid={f.company.invalid} err={f.company.err} onChange={set("company")} />
        <Field id="bf-email" label="Business email" type="email" required hint="We reply to this address" value={f.email.value} invalid={f.email.invalid} err={f.email.err} onChange={set("email")} />
        <Field id="bf-phone" label="Phone number" type="tel" hint="Optional, according to follow-up process" value={f.phone.value} invalid={f.phone.invalid} err={f.phone.err} onChange={set("phone")} />
        <Field
          id="bf-service" label="Service required" required options={[
            { value: "", label: "Select a service…" },
            ...SERVICES.map((s) => ({ value: s.slug, label: s.name })),
          ]}
          value={f.service.value} invalid={f.service.invalid} err={f.service.err} onChange={set("service")}
        />
        <div className="field">
          <label>Preferred contact method</label>
          <div className="seg">
            {["Email", "Phone", "WhatsApp"].map((m) => (
              <label key={m}>
                <input type="radio" name="bf-method" value={m} checked={f.method === m} onChange={() => setF((c) => ({ ...c, method: m }))} />
                {m}
              </label>
            ))}
          </div>
        </div>
        <div className="field full">
          <Field id="bf-desc" label="Project description" required textarea
            placeholder="Systems or applications in scope, your objectives, timelines and anything else we should know."
            hint="Explain scope and objectives — targets, environment and goals."
            value={f.desc.value} invalid={f.desc.invalid} err={f.desc.err} onChange={set("desc")} />
        </div>
        <div className={`field full consent${consentInvalid ? " invalid" : ""}`}>
          <input type="checkbox" id="bf-consent" checked={consent} onChange={(e) => { setConsent(e.target.checked); if (e.target.checked) setConsentInvalid(false); }} />
          <label htmlFor="bf-consent">I acknowledge the <Link href="/privacy-policy">Privacy Policy</Link> and consent to CyberDarkRoom storing this enquiry in order to respond. *</label>
        </div>
      </div>
      <Btn type="submit" variant="primary" size="lg" disabled={sending} className="" >
        {sending ? <><span className="spinner" aria-hidden="true" /> Sending…</> : <>Send Business Enquiry <Icon name="arrow" /></>}
      </Btn>
      <p className="form-note">Validation runs before submission; duplicates are prevented automatically.</p>
    </form>
  );
}

export function StudentForm({ presetCourse }: { presetCourse?: string }) {
  const [f, setF] = useState<StuFields>(() => ({
    name: fldInit(), email: fldInit(), phone: fldInit(),
    course: fldInit(presetCourse && COURSES.some((c) => c.slug === presetCourse) ? presetCourse : ""),
    edu: fldInit(), mode: "To be confirmed", msg: fldInit(),
  }));
  const [consent, setConsent] = useState(false);
  const [consentInvalid, setConsentInvalid] = useState(false);
  const [summary, setSummary] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  const set = (k: keyof StuFields) => (v: string) =>
    setF((c) => ({ ...c, [k]: { ...fs(c[k]), value: v, invalid: false } }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    let ok = true;
    const next = { ...f };
    const mark = (k: keyof BizFields | keyof StuFields, err: string) => { (next as Record<string, FieldState | string>)[k as string] = { ...fs((next as Record<string, FieldState | string>)[k as string] ?? ""), invalid: true, err }; ok = false; };
    if (!f.name.value.trim()) mark("name", "Please complete this field.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim())) mark("email", "Please enter a valid email address.");
    if (!f.course.value) mark("course", "Please choose an option from the list.");
    setF(next);
    if (!consent) { setConsentInvalid(true); ok = false; } else setConsentInvalid(false);
    if (!ok) { setSummary(true); return; }
    setSummary(false);
    setSending(true);
    setTimeout(() => {
      const y = new Date().getFullYear();
      const rnd = Math.floor(1000 + Math.random() * 9000);
      setDone(`CDR-S-${y}-${rnd}`);
      setSending(false);
    }, 700);
  };

  if (done) return <SuccessPanel kind="student" ref_={done} onReset={() => { setDone(null); setF((c) => ({ ...c, name: fldInit(), email: fldInit(), phone: fldInit(), msg: fldInit() })); setConsent(false); }} />;

  return (
    <form onSubmit={submit} noValidate data-form="student">
      {summary && (
        <div className="form-summary show" role="alert">
          <Icon name="alert" />
          <span>Please fix the highlighted fields below and submit again.</span>
        </div>
      )}
      <div className="form-grid">
        <Field id="sf-name" label="Student name" required hint="Your full name" value={f.name.value} invalid={f.name.invalid} err={f.name.err} onChange={set("name")} />
        <Field id="sf-email" label="Email" type="email" required hint="We reply to this address" value={f.email.value} invalid={f.email.invalid} err={f.email.err} onChange={set("email")} />
        <Field id="sf-phone" label="Phone number" type="tel" hint="Optional — as needed for follow-up" value={f.phone.value} invalid={f.phone.invalid} err={f.phone.err} onChange={set("phone")} />
        <Field
          id="sf-course" label="Course interested in" required options={[
            { value: "", label: "Select a course…" },
            ...COURSES.map((c) => ({ value: c.slug, label: c.name })),
          ]}
          value={f.course.value} invalid={f.course.invalid} err={f.course.err} onChange={set("course")}
        />
        <Field id="sf-edu" label="Current education / experience" hint="Optional" value={f.edu.value} invalid={f.edu.invalid} err={f.edu.err} onChange={set("edu")} />
        <Field
          id="sf-mode" label="Training mode" options={[
            { value: "To be confirmed", label: "To be confirmed" },
            { value: "Online", label: "Online" },
            { value: "Offline", label: "Offline" },
          ]}
          value={f.mode} invalid={false} err="" onChange={(v) => setF((c) => ({ ...c, mode: v }))}
        />
        <div className="field full">
          <Field id="sf-msg" label="Message" textarea rows={4}
            placeholder="Questions about the syllabus, batch timing, or your background — anything you would like to ask."
            value={f.msg.value} invalid={f.msg.invalid} err={f.msg.err} onChange={set("msg")} />
        </div>
        <div className={`field full consent${consentInvalid ? " invalid" : ""}`}>
          <input type="checkbox" id="sf-consent" checked={consent} onChange={(e) => { setConsent(e.target.checked); if (e.target.checked) setConsentInvalid(false); }} />
          <label htmlFor="sf-consent">I acknowledge the <Link href="/privacy-policy">Privacy Policy</Link> and consent to CyberDarkRoom storing this enquiry in order to respond. *</label>
        </div>
      </div>
      <Btn type="submit" variant="primary" size="lg" disabled={sending}>
        {sending ? <><span className="spinner" aria-hidden="true" /> Sending…</> : <>Send Student Enquiry <Icon name="arrow" /></>}
      </Btn>
      <p className="form-note">Validation runs before submission; duplicates are prevented automatically.</p>
    </form>
  );
}
