"use client";

import { useEffect, useRef, type ReactNode } from "react";

function useInView<T extends HTMLElement>(threshold = 0.12, rootMargin = "0px 0px -24px 0px") {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { el.classList.add("in"); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { el.classList.add("in"); io.unobserve(el); }
      });
    }, { threshold, rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return ref;
}

/** Scroll-reveal wrapper (fade-up on enter). */
export function Reveal({ children, delay, className, style, as = "div" }: { children: ReactNode; delay?: 1 | 2 | 3; className?: string; style?: React.CSSProperties; as?: "div" | "section" }) {
  const ref = useInView<HTMLDivElement>();
  const Tag = as as "div";
  return (
    <Tag ref={ref} className={`reveal${delay ? ` d${delay}` : ""}${className ? " " + className : ""}`} style={style}>
      {children}
    </Tag>
  );
}

/**
 * Staggered grid: children reveal one after another (70ms apart).
 * Children are assigned --i automatically.
 */
export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`stagger${className ? " " + className : ""}`}>
      {children}
    </div>
  );
}

/**
 * Section headline with scroll-triggered word split (.sw spans) and
 * character cascade (.sc spans) — mirrors the v5 motion engine.
 */
export function SectionHead({ eyebrow, title, lead, left }: { eyebrow?: string; title: ReactNode; lead?: string; left?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const h2 = el.querySelector("h2");
    if (!h2 || h2.dataset.split === "1") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { el.classList.add("in-view"); return; }

    // word split
    const walk = (node: Node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3 && child.textContent?.trim()) {
          const frag = document.createDocumentFragment();
          let i = 0;
          child.textContent.trim().split(/\s+/).forEach((word) => {
            const s = document.createElement("span");
            s.className = "sw";
            s.textContent = word;
            s.style.setProperty("--sd", `${(i * 0.045).toFixed(3)}s`);
            i++;
            frag.appendChild(s);
            frag.appendChild(document.createTextNode(" "));
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1 && (child as HTMLElement).tagName !== "BR") {
          walk(child);
        }
      });
    };
    h2.setAttribute("aria-label", h2.textContent || "");
    walk(h2);
    h2.dataset.split = "1";

    if (!("IntersectionObserver" in window)) { el.classList.add("in-view"); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { el.classList.add("in-view"); io.unobserve(el); }
      });
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`section-head${left ? " left" : ""}`} ref={wrapRef}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
  );
}

/** Count-up stat number revealed on scroll. */
export function Stat({ n, label }: { n: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const b = el?.querySelector("b");
    if (!el || !b) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduced) { b.textContent = String(n); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        io.unobserve(el);
        const t0 = performance.now(), dur = 1400;
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          b.textContent = String(Math.round(n * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [n]);
  return (
    <div className="stat" ref={ref}>
      <b>0</b>
      <span>{label}</span>
    </div>
  );
}
