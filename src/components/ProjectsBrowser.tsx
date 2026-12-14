"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  Box,
  BriefcaseBusiness,
  Camera,
  Clapperboard,
  LayoutGrid,
  MousePointerClick,
  Network,
  Palette,
  PenTool,
  type LucideIcon,
} from "lucide-react";

// Filter pills on the All projects page (canvas 1797060075-cf7e), with the
// Photography, Film and Art pills of canvas 1797061608-88da, and the
// sliding indicator and card swipe of canvas 1797060869-64e5.
const CHIPS: [string, string][] = [
  ["all", "All"],
  ["engineering", "Brand design"],
  ["systems", "Interaction design"],
  ["prototyping", "Prototyping"],
  ["business", "Business design"],
  ["product", "Product design"],
  ["photography", "Photography"],
  ["film", "Film"],
  ["art", "Art"],
];
// No projects yet for these (canvas 1797062753-9dfb): show a placeholder line.
const EMPTY = ["film"];
const KEYS = CHIPS.map(([k]) => k);
// Pill icons (canvas 1797062933-6550).
const ICONS: Record<string, LucideIcon> = {
  all: LayoutGrid,
  engineering: PenTool,
  systems: Network,
  prototyping: MousePointerClick,
  business: BriefcaseBusiness,
  product: Box,
  photography: Camera,
  film: Clapperboard,
  art: Palette,
};

export function ProjectsBrowser({ items }: { items: { key: string; cats: string[]; card: ReactNode }[] }) {
  const [pc, setPc] = useState("all");
  const [sw, setSw] = useState<string | undefined>(undefined);
  const flip = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const shown = items.filter((i) => pc === "all" || i.cats.includes(pc));
  const n = shown.length;

  const pick = (k: string) => {
    if (k === pc) return;
    flip.current = !flip.current;
    setSw((KEYS.indexOf(k) > KEYS.indexOf(pc) ? "r" : "l") + (flip.current ? "1" : "2"));
    setPc(k);
  };

  // Move the indicator under the active pill: snap on mount and resize, slide on change.
  const place = (instant: boolean) => {
    const el = box.current;
    const ind = el?.querySelector<HTMLElement>(".pind");
    const b = el?.querySelector<HTMLElement>(`.pchip[data-k="${pc}"]`);
    if (!ind || !b) return;
    if (instant) ind.style.transition = "none";
    ind.style.width = `${b.offsetWidth}px`;
    ind.style.height = `${b.offsetHeight}px`;
    ind.style.transform = `translate(${b.offsetLeft}px,${b.offsetTop}px)`;
    ind.style.opacity = "1";
    if (instant) {
      void ind.offsetWidth;
      ind.style.transition = "";
    }
  };
  const mounted = useRef(false);
  useLayoutEffect(() => {
    place(!mounted.current);
    mounted.current = true;
    const ro = new ResizeObserver(() => place(true));
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pc]);

  return (
    <>
      <div className="allpin">
        <h1 className="display">All projects.</h1>
        <p aria-live="polite">
          {n} {n === 1 ? "project" : "projects"}
        </p>
      </div>
      <section className="allpg" aria-label="Projects" data-sw={sw}>
        <div className="pcats" ref={box} role="group" aria-label="Filter projects by discipline">
          <span className="pind" aria-hidden="true" />
          {CHIPS.map(([k, label]) => {
            const Icon = ICONS[k];
            return (
              <button key={k} type="button" className="pchip" data-k={k} aria-pressed={pc === k} onClick={() => pick(k)}>
                <Icon size={14} strokeWidth={2} aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
        {EMPTY.includes(pc) && <p className="pempty">[PROJECTS FOR THIS CATEGORY]</p>}
        <ul className="work-grid">
          {shown.map((i, idx) => (
            <li key={i.key} style={{ display: "contents", ["--i" as string]: idx }}>
              {i.card}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
