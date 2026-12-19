"use client";

import { TICKER } from "@/lib/data";

/** Warning ticker — crimson hazard band above the header (pauses on hover). */
export function Ticker() {
  const group = (
    <div className="tgroup">
      {TICKER.map((t) => (
        <span key={t} className="titem">{t}</span>
      ))}
    </div>
  );
  return (
    <div className="ticker" aria-label="Security notices">
      <div className="ticker-track">
        {group}
        <div className="tgroup" aria-hidden="true">
          {TICKER.map((t) => (
            <span key={t} className="titem">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
