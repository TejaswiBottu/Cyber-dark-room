"use client";

import { useState } from "react";
import type { Article } from "@/lib/data";
import { ArticleCard } from "./Cards";

/** Client-side category filter for the blog grid. */
export function BlogFilter({ cats, articles }: { cats: string[]; articles: Article[] }) {
  const [active, setActive] = useState("All");
  const all = ["All", ...cats];
  const shown = active === "All" ? articles : articles.filter((a) => a.cat === active);
  return (
    <>
      <div className="filter-row" role="group" aria-label="Filter articles by category">
        {all.map((c) => (
          <button
            key={c}
            className="chip-btn"
            data-cat={c}
            aria-pressed={c === active ? "true" : "false"}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-3" id="articleGrid">
        {shown.map((a) => (
          <div data-acat={a.cat} key={a.slug}>
            <ArticleCard a={a} />
          </div>
        ))}
      </div>
    </>
  );
}
