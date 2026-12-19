"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scroll-driven chrome: header .scrolled state, lime gradient scroll progress
 * bar, back-to-top button and [data-plx] parallax — all in one rAF loop.
 */
export function ScrollUI() {
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ticking = false;
    let plxEls: HTMLElement[] = [];

    const parallaxOn = () => !reduced.matches && window.innerWidth > 760;

    const collect = () => {
      plxEls = parallaxOn()
        ? Array.from(document.querySelectorAll<HTMLElement>("[data-plx]"))
        : [];
      plxEls.forEach((el) => { el.style.willChange = "transform"; });
    };

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 8);
      setShowTop(y > 640);
      const bar = barRef.current;
      if (bar && !reduced.matches) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      }
      if (parallaxOn()) {
        plxEls.forEach((el) => {
          const sp = parseFloat(el.dataset.plx || "0");
          el.style.transform = `translate3d(0,${(y * sp).toFixed(1)}px,0)`;
        });
      }
    };

    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };

    collect();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => { collect(); update(); });
    headerRef.current = document.getElementById("siteHeader");
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // keep header class in sync without re-rendering the tree
  useEffect(() => {
    const h = document.getElementById("siteHeader");
    if (h) h.classList.toggle("scrolled", scrolled);
  }, [scrolled]);

  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="sprogress" ref={barRef} aria-hidden="true" />
      <button
        className={`totop${showTop ? " show" : ""}`}
        aria-label="Back to top"
        onClick={toTop}
        style={{ visibility: showTop ? "visible" : "hidden" }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </button>
    </>
  );
}
