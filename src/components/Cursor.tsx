"use client";

import { useEffect, useRef } from "react";

/**
 * Custom futuristic cursor: lime dot + lerped trailing ring that swells
 * crimson over interactive elements. Auto-disabled on touch, small screens
 * and reduced-motion.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const small = window.matchMedia("(max-width: 760px)");
    if (reduced.matches || !fine.matches || small.matches) return;

    const dot = dotRef.current, ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("custom-cursor");
    let rx = 0, ry = 0, tx = 0, ty = 0;
    let raf = 0;

    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      dot.style.transform = `translate(${tx}px,${ty}px)`;
    };
    const loop = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      ring.style.transform = `translate(${rx.toFixed(1)}px,${ry.toFixed(1)}px)`;
      raf = requestAnimationFrame(loop);
    };
    const HOT = "a,button,[data-tilt],.chip-btn,.acc-btn,input,select,textarea,label";
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest?.(HOT)) ring.classList.add("hot");
    };
    const out = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest?.(HOT)) ring.classList.remove("hot");
    };
    const down = () => ring.classList.add("press");
    const up = () => ring.classList.remove("press");

    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.addEventListener("pointerdown", down);
    document.addEventListener("pointerup", up);

    return () => {
      document.documentElement.classList.remove("custom-cursor");
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  );
}
