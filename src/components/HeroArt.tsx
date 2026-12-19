"use client";

import { useEffect, useRef } from "react";
import { TERM_LINES, LABS } from "@/lib/data";
import { Icon } from "./Icon";

/** Typed glass terminal for the hero. Lines type out live; reduced-motion shows them instantly. */
export function Term() {
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const lines = Array.from(body.querySelectorAll<HTMLElement>(".tline"));
    const caret = body.querySelector<HTMLElement>(".term-caret");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      lines.forEach((l) => { l.textContent = l.dataset.full || ""; });
      if (caret) caret.style.display = "none";
      return;
    }
    lines.forEach((l) => { l.textContent = ""; });
    let li = 0;
    let stopped = false;
    const typeLine = () => {
      if (stopped || li >= lines.length) return;
      const el = lines[li], full = el.dataset.full || "";
      let ci = 0;
      const step = () => {
        if (stopped) return;
        el.textContent = full.slice(0, ++ci);
        if (ci < full.length) setTimeout(step, 14 + Math.random() * 26);
        else { li++; setTimeout(typeLine, 260); }
      };
      step();
    };
    typeLine();
    return () => { stopped = true; };
  }, []);

  return (
    <div className="term he" style={{ "--d": ".35s" } as React.CSSProperties}>
      <div className="term-bar" aria-hidden="true">
        <i /><i /><i />
        <span className="term-title">cdr@darkroom:~</span>
        <span className="term-rec"><span className="rec-dot" />REC</span>
      </div>
      <div className="term-body" ref={bodyRef} aria-hidden="true">
        {TERM_LINES.map((l, i) => (
          <span key={i} className={`tline ${l.k}`} data-full={l.c} />
        ))}
        <span className="term-caret" aria-hidden="true" />
      </div>
    </div>
  );
}

/** Cursor-following spotlight overlay (pointer sets --mx/--my). */
export function Spot() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const spot = ref.current?.parentElement;
    if (!spot) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, cx = 0, cy = 0;
    const onMove = (e: PointerEvent) => {
      cx = e.clientX; cy = e.clientY;
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
        const r = spot.getBoundingClientRect();
        ref.current?.style.setProperty("--mx", `${(cx - r.left).toFixed(0)}px`);
        ref.current?.style.setProperty("--my", `${(cy - r.top).toFixed(0)}px`);
      });
    };
    spot.addEventListener("pointermove", onMove);
    return () => { spot.removeEventListener("pointermove", onMove); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return <div className="spot" ref={ref} aria-hidden="true" />;
}

/** Futuristic city skyline: three parallax depth layers + lime/crimson windows + beacon spires. */
export function Skyline() {
  return (
    <div className="skyline" aria-hidden="true">
      <svg viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" data-plx="0.05">
        <defs>
          <linearGradient id="skA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1F1F1F" /><stop offset="1" stopColor="#171717" /></linearGradient>
          <linearGradient id="skB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#181818" /><stop offset="1" stopColor="#101010" /></linearGradient>
        </defs>
        {/* far layer */}
        <g fill="url(#skB)" opacity=".7"><path d="M0 300V190l40-18v-38h26v46l34 16V300z" /><path d="M130 300V150h24l10-22 10 22h22v150z" /><path d="M230 300V120h30l8-26 8 26h26v180z" /><path d="M330 300V170h36v-30h16v30h30v130z" /><path d="M430 300V96h22v-22h22v22h20v204z" /><path d="M520 300V140h34v-26h14v26h28v160z" /><path d="M890 300V128h26l10-24 10 24h24v172z" /><path d="M990 300V160h30v-30h18v30h26v140z" /><path d="M1090 300V104h24v-24h20v24h26v196z" /><path d="M1190 300V150h28l10-22 10 22h22v150z" /><path d="M1290 300V180h34v-28h14v28h28v120z" /><path d="M1380 300V140h30v204z" /></g>
        {/* near layer with antenna spires */}
        <g fill="url(#skA)"><path d="M60 300V210l30-14v-40h18v46l26 12V300z" /><path d="M180 300V168h26l8-20 8 20h20v132z" /><path d="M280 300V132h34l10-26 10 26h30v168z" /><path d="M400 300V184h40v-34h14v34h34v116z" /><path d="M510 300V110h24V82h14v28h20v190z" /><path d="M620 300V156h36v-28h16v28h30v144z" /><path d="M700 300v-70l20-10 20 10v70z" /><path d="M780 300V140h30l8-22 8 22h26v160z" /><path d="M950 300V150h38v-30h16v30h32v150z" /><path d="M1060 300V126h26V96h14v30h24v174z" /><path d="M1160 300V172h30l8-18 8 18h22v128z" /><path d="M1260 300V188h36v-30h14v30h30v112z" /><path d="M1360 300V158h34v142z" /></g>
        {/* neon windows */}
        <g fill="#B7F36B" opacity=".42"><rect x="418" y="150" width="6" height="6" /><rect x="432" y="122" width="6" height="6" /><rect x="288" y="176" width="6" height="6" /><rect x="306" y="204" width="6" height="6" /><rect x="522" y="160" width="6" height="6" /><rect x="788" y="196" width="6" height="6" /><rect x="806" y="168" width="6" height="6" /><rect x="960" y="212" width="6" height="6" /><rect x="978" y="184" width="6" height="6" /><rect x="1068" y="196" width="6" height="6" /><rect x="1168" y="228" width="6" height="6" /><rect x="1268" y="244" width="6" height="6" /></g>
        <g fill="#B45C68" opacity=".55"><rect x="140" y="212" width="6" height="6" /><rect x="70" y="250" width="6" height="6" /><rect x="414" y="262" width="6" height="6" /><rect x="636" y="236" width="6" height="6" /><rect x="790" y="242" width="6" height="6" /><rect x="1390" y="252" width="6" height="6" /></g>
        {/* beacon lights on spires */}
        <g fill="#E86A8A"><circle cx="541" cy="74" r="3" opacity=".9" /><circle cx="1077" cy="88" r="3" opacity=".9" /></g>
      </svg>
      <div className="fog" />
    </div>
  );
}

/** Horizontal drag/scroll labs rail with progress bar and edge fades. */
export function LabsRail() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current, rail = railRef.current;
    const lf = leftRef.current, rf = rightRef.current, bar = barRef.current;
    if (!wrap || !rail) return;

    const paint = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      if (bar) {
        if (max > 0) {
          const w = rail.clientWidth / rail.scrollWidth;
          bar.style.transform = `scaleX(${w.toFixed(3)})`;
        } else {
          bar.style.transform = "scaleX(1)";
        }
      }
      lf?.classList.toggle("show", rail.scrollLeft > 12);
      rf?.classList.toggle("show", rail.scrollLeft < max - 12);
    };
    const onScroll = () => requestAnimationFrame(paint);

    let down = false, sx = 0, sl = 0, moved = false;
    const pdown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true; sx = e.clientX; sl = rail.scrollLeft; moved = false;
      rail.classList.add("dragging");
    };
    const pmove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 4) moved = true;
      rail.scrollLeft = sl - dx;
    };
    const pup = () => { down = false; rail.classList.remove("dragging"); };
    const clickGuard = (e: Event) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };

    rail.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", paint);
    rail.addEventListener("pointerdown", pdown);
    window.addEventListener("pointermove", pmove);
    window.addEventListener("pointerup", pup);
    rail.addEventListener("click", clickGuard, true);
    paint();
    return () => {
      rail.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", paint);
      rail.removeEventListener("pointerdown", pdown);
      window.removeEventListener("pointermove", pmove);
      window.removeEventListener("pointerup", pup);
      rail.removeEventListener("click", clickGuard, true);
    };
  }, []);

  return (
    <div className="rail-wrap" ref={wrapRef}>
      <div className="rail-fade left" ref={leftRef} aria-hidden="true" />
      <div className="rail-fade right" ref={rightRef} aria-hidden="true" />
      <div className="labs-rail" ref={railRef} data-rail>
        {LABS.map((l) => (
          <div className="lab-card" data-tilt key={l.cmd}>
            <div className="lab-bar" aria-hidden="true"><i /><i /><i /></div>
            <div className="lab-body">
              <div className="lab-cmd">$ {l.cmd}</div>
              <h3>{l.title}</h3>
              <p>{l.text}</p>
              <div className="lab-tools">
                {l.tools.map((t) => <span className="chip" key={t}>{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="rail-progress" aria-hidden="true"><i ref={barRef} /></div>
    </div>
  );
}

/** Terminal status bar (above hero). */
export function StatusBar() {
  return (
    <div className="statusbar" aria-hidden="true">
      <span className="sb-l"><span className="rec-dot" /><b>reccam_03 // darkroom</b></span>
      <span className="sig">signal: unstable</span>
      <span className="sb-r">CyberDarkRoom // security · training</span>
    </div>
  );
}

/** Statement marquee band. */
export function Statement() {
  const items = ["Every system has a weakness. We find it first.", "SECURE // DEFEND // EMPOWER"];
  const Item = ({ t }: { t: string }) => (
    <span className="sitem">
      {t === items[0] ? <>Every system has a weakness. <em>We find it first.</em></> : t}
      <span className="sdot" aria-hidden="true" />
    </span>
  );
  const G = ({ hidden }: { hidden?: boolean }) => (
    <div className="sgroup" aria-hidden={hidden || undefined}>
      {[...items, ...items].map((t, i) => <Item key={i} t={t} />)}
    </div>
  );
  return (
    <section className="statement" aria-hidden="true">
      <div className="statement-track">
        <G />
        <G hidden />
      </div>
    </section>
  );
}

export { Icon };
