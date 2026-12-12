"use client";
import { useState, type ReactNode } from "react";

// Filter pills on the All projects page (canvas 1797060075-cf7e).
const CHIPS: [string, string][] = [
  ["all", "All"],
  ["engineering", "Brand design"],
  ["systems", "Systems design"],
  ["prototyping", "Prototyping"],
  ["business", "Business design"],
  ["product", "Product design"],
];

export function ProjectsBrowser({ items }: { items: { key: string; cats: string[]; card: ReactNode }[] }) {
  const [pc, setPc] = useState("all");
  const shown = items.filter((i) => pc === "all" || i.cats.includes(pc));
  const n = shown.length;
  return (
    <>
      <div className="allpin">
        <h1 className="display">All projects.</h1>
        <p aria-live="polite">
          {n} {n === 1 ? "project" : "projects"}
        </p>
      </div>
      <section className="allpg" aria-label="Projects">
        <div className="pcats" role="group" aria-label="Filter projects by discipline">
          {CHIPS.map(([k, label]) => (
            <button key={k} type="button" className="pchip" data-k={k} aria-pressed={pc === k} onClick={() => setPc(k)}>
              {label}
            </button>
          ))}
        </div>
        <ul className="work-grid">
          {shown.map((i) => (
            <li key={i.key} style={{ display: "contents" }}>
              {i.card}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
