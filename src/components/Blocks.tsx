import type { ReactNode } from "react";
import { Icon } from "./Icon";
import type { IconName } from "@/lib/icons";

/** Numbered methodology stepper (horizontal rail on small screens). */
export function Flow({ steps }: { steps: { h: string; d: string }[] }) {
  return (
    <div className="flow" role="list">
      {steps.map((s, i) => (
        <div className="flow-step" role="listitem" key={s.h}>
          <div className="flow-num">{i + 1}</div>
          <h4>{s.h}</h4>
          <p>{s.d}</p>
        </div>
      ))}
    </div>
  );
}

/** Callout — lime info / crimson amber variant. */
export function Callout({ icon, title, text, amber }: { icon: IconName; title: string; text: ReactNode; amber?: boolean }) {
  return (
    <div className={`callout${amber ? " amber" : ""}`}>
      <Icon name={icon} />
      <div>
        <h4>{title}</h4>
        <p>{text}</p>
      </div>
    </div>
  );
}

/** Two-column checklist grid. */
export function CheckGrid({ items, icon = "check" }: { items: ReactNode[]; icon?: IconName }) {
  return (
    <div className="check-grid">
      {items.map((t, i) => (
        <div className="check-item" key={i}>
          <Icon name={icon} />
          <span>{t}</span>
        </div>
      ))}
    </div>
  );
}

/** Icon chip — lime plate / crimson navy variant. */
export function IconChip({ icon, navy }: { icon: IconName; navy?: boolean }) {
  return (
    <div className={`icon-chip${navy ? " navy" : ""}`}>
      <Icon name={icon} />
    </div>
  );
}

/** Page hero band for subpages (breadcrumbs + title + lead + chips).
    With `art`, renders the reference-banner layout: copy left, art panel right. */
export function PageHero({
  crumbs, title, lead, chips, art,
}: { crumbs: { label: string; href?: string }[]; title: ReactNode; lead?: string; chips?: string[]; art?: ReactNode }) {
  const copy = (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <span key={c.label} style={{ display: "inline-flex", gap: 8 }}>
              {c.href && !last ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
              {!last && <span className="sep" aria-hidden="true">/</span>}
            </span>
          );
        })}
      </nav>
      <h1>{title}</h1>
      {lead ? <p className="lead">{lead}</p> : null}
      {chips ? (
        <div className="chip-row">
          {chips.map((c) => <span className="chip" key={c}>{c}</span>)}
        </div>
      ) : null}
    </>
  );
  return (
    <section className={`page-hero${art ? " svc-hero" : ""}`}>
      <div className="container">
        {art ? (
          <div className="svc-hero-grid">
            <div>{copy}</div>
            <div className="svc-hero-art">{art}</div>
          </div>
        ) : copy}
      </div>
    </section>
  );
}
