"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

const STEPS: [string, number][] = [
  ["Initializing", 18],
  ["Loading modules", 46],
  ["Verifying scope", 74],
  ["Authorized", 100],
];

/** Cyberpunk pre-boot loading screen. Hidden under reduced-motion. */
export function BootScreen() {
  const [pct, setPct] = useState(0);
  const [status, setStatus] = useState("Initializing");
  const [done, setDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRemoved(true);
      return;
    }
    let i = 0;
    const tick = setInterval(() => {
      if (i >= STEPS.length) { clearInterval(tick); return; }
      setPct(STEPS[i][1]);
      setStatus(STEPS[i][0]);
      i++;
    }, 300);
    const hide = () => {
      clearInterval(tick);
      setPct(100);
      setDone(true);
      setTimeout(() => setRemoved(true), 620);
    };
    const t = setTimeout(hide, 1700);
    return () => { clearInterval(tick); clearTimeout(t); };
  }, []);

  if (removed) return null;
  return (
    <div className={`boot${done ? " done" : ""}`} aria-hidden="true">
      <svg className="boot-mark" viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill="#1D1D1D" />
        <path d="M20 7l10 3.8v8c0 7-4.4 12.6-10 14.8-5.6-2.2-10-7.8-10-14.8v-8L20 7z" stroke="#B7F36B" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M15 19.5l3.4 3.4 6.6-7.4" stroke="#F5F5F5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="boot-name">
        Cyber<em>DarkRoom</em>
      </span>
      <div className="boot-bar"><i style={{ width: `${pct}%` }} /></div>
      <span className="boot-status">{status}</span>
      <LogoMark id="boot-hidden" />
    </div>
  );
}
