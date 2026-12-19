import Link from "next/link";
import type { Service, Course, Article } from "@/lib/data";
import { Icon } from "./Icon";
import { ServiceArt } from "./Artwork";
import { Tilt } from "./Tilt";

const pad2 = (n: number) => (n < 10 ? "0" : "") + n;

/** Service card with SVG scene, icon overlay, full title and description. */
export function ServiceCard({ s }: { s: Service; i?: number; total?: number }) {
  return (
    <Link className="svc-card" href={`/services/${s.slug}`}>
      <div className="svc-media">
        <ServiceArt slug={s.slug} />
        <span className="svc-icon"><Icon name={s.icon} /></span>
      </div>
      <div className="svc-body">
        <h3>{s.cardTitle ?? s.name}</h3>
        <p>{s.cardBlurb ?? s.short}</p>
        <span className="text-link">Learn More <Icon name="arrow" /></span>
      </div>
    </Link>
  );
}

/** Academy course index card. */
export function CourseCard({ c, i }: { c: Course; i?: number }) {
  const lvl = typeof i === "number"
    ? <span className="chip lvl">Level {pad2(i + 1)}</span>
    : <span className="chip neutral">Academy</span>;
  return (
    <Link className="card hover course-card" href={`/courses/${c.slug}`}>
      <Tilt className="card-tilt">
        <div className="top">
          <span className="chip"><Icon name="layers" /> 12 modules</span>
          {lvl}
        </div>
        <h3>{c.name}</h3>
        <p>{c.outcome}</p>
        <div className="course-actions">
          <span className="text-link">▶ Press start</span>
          <span className="text-link">View syllabus <Icon name="arrow" /></span>
        </div>
      </Tilt>
    </Link>
  );
}

/** Blog article card. */
export function ArticleCard({ a }: { a: Article }) {
  return (
    <Link className="card hover article-card" href={`/blog/${a.slug}`}>
      <span className="cat-chip">{a.cat}</span>
      <h3>{a.title}</h3>
      <p>{a.excerpt}</p>
      <span className="text-link">Read guide <Icon name="arrow" /></span>
    </Link>
  );
}
