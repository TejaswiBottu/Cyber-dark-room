"use client";

import { useRef, type ReactNode } from "react";

/**
 * 3D tilt wrapper: pointer-tracked perspective rotation + lime pointer shine.
 * Disabled on touch, small screens and reduced-motion.
 */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth <= 981) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--tx", `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--ty", `${((py + 0.5) * 100).toFixed(1)}%`);
    el.style.transform = `perspective(900px) rotateX(${(-py * 3.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg) translateY(-3px)`;
  };
  const leave = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };

  return (
    <div ref={ref} data-tilt="" className={className} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}
