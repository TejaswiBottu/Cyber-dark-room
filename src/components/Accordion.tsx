"use client";

import { useState } from "react";
import type { Faq } from "@/lib/data";
import { Icon } from "./Icon";

/** Glassmorphic FAQ accordion with grid-rows height animation. */
export function Accordion({ items, idPrefix }: { items: Faq[]; idPrefix: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="acc">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div className={`acc-item${isOpen ? " open" : ""}`} key={i}>
            <h3 style={{ margin: 0 }}>
              <button
                className="acc-btn"
                aria-expanded={isOpen ? "true" : "false"}
                aria-controls={`${idPrefix}-p${i}`}
                id={`${idPrefix}-b${i}`}
                onClick={() => setOpen((cur) => (cur === i ? null : i))}
              >
                {f.q}
                <Icon name="chevdown" />
              </button>
            </h3>
            <div className="acc-panel" id={`${idPrefix}-p${i}`} role="region" aria-labelledby={`${idPrefix}-b${i}`}>
              <div><p>{f.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
