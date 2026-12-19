import Link from "next/link";
import type { Service, Course, Article } from "@/lib/data";
import { Icon } from "./Icon";
import { IconChip } from "./Blocks";
import { Tilt } from "./Tilt";

const pad2 = (n: number) => (n < 10 ? "0" : "") + n;

/** Arsenal / services index card. */
export function ServiceCard({ s, i, total }: { s: Service; i?: number; total?: number }) {
  const num = typeof i === "number" && total
    ? <div className="top"><span className="chip lvl">{pad2(i + 1)} / {pad2(total)}</span></div>
    : null;
  return (
    <Link className="card hover course-card" href={`/services/${s.slug}`}>
      <Tilt className="card-tilt">
        {num}
        <IconChip icon={s.icon} />
        <h3>{s.name}</h3>
        <p>{s.short}</p>
        <div className="course-actions">
          <span className="text-link">Deploy <Icon name="arrow" /></span>
        </div>
      </Tilt>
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
