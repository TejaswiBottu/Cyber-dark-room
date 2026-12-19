"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useRef } from "react";
import { Icon } from "./Icon";

type Variant = "primary" | "ghost" | "term" | "outline" | "navy";
type Size = "sm" | "md" | "lg";

const base = "btn";
const variantCls: Record<Variant, string> = {
  primary: "btn-primary",
  ghost: "btn-ghost",
  term: "btn-term",
  outline: "btn-outline",
  navy: "btn-navy",
};
const sizeCls: Record<Size, string> = { sm: "btn-sm", md: "", lg: "btn-lg" };

/**
 * Magnetic CTA button / link. Uses pointer-tracking magnetism on fine
 * pointers (desktop) and degrades to a plain button on touch/reduced motion.
 */
export function Btn({
  href, onClick, children, variant = "primary", size = "md",
  magnetic = false, type = "button", disabled, ariaLabel, className,
}: {
  href?: string; onClick?: () => void; children: ReactNode;
  variant?: Variant; size?: Size; magnetic?: boolean;
  type?: "button" | "submit"; disabled?: boolean; ariaLabel?: string; className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);

  const enter = (e: React.PointerEvent) => {
    if (!magnetic || disabled) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${(dx * 0.16).toFixed(1)}px,${(dy * 0.24).toFixed(1)}px)`;
  };
  const leave = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };

  const cls = `${base} ${variantCls[variant]} ${sizeCls[size]}${className ? " " + className : ""}`;

  if (href) {
    return (
      <Link
        href={href}
        ref={ref as never}
        className={cls}
        aria-label={ariaLabel}
        data-magnetic={magnetic ? "" : undefined}
        onPointerEnter={enter}
        onPointerLeave={leave}
      >
        {children}
      </Link>
    );
  }
  return (
    <button
      ref={ref as never}
      type={type}
      className={cls}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      data-magnetic={magnetic ? "" : undefined}
      onPointerEnter={enter}
      onPointerLeave={leave}
    >
      {children}
    </button>
  );
}

/** Arrow glyph used inside CTA buttons. */
export function BtnArrow() {
  return <Icon name="arrow" />;
}
