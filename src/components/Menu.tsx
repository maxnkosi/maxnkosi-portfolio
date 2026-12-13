"use client";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";

// Menu (canvas 1797061608-88da): a Menu button in every top bar opens an
// orange panel over half the screen (full width, half height, from the top at
// 720px and below). The scrim, Close, Escape or picking a link closes it.
let open = false;
let opener: HTMLElement | null = null;
const subs = new Set<() => void>();
const set = (v: boolean) => {
  open = v;
  subs.forEach((f) => f());
};
const subscribe = (f: () => void) => {
  subs.add(f);
  return () => subs.delete(f);
};
const useOpen = () => useSyncExternalStore(subscribe, () => open, () => false);

export function MenuButton() {
  const isOpen = useOpen();
  return (
    <button
      type="button"
      className="ctab mbtn"
      aria-expanded={isOpen}
      aria-controls="mnav"
      onClick={(e) => {
        opener = e.currentTarget;
        set(true);
      }}
    >
      Menu
    </button>
  );
}

const ITEMS: [string, string][] = [
  ["/", "Home"],
  ["/projects", "Projects"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

// Theme switch at the top of the panel, left of Close (canvases
// 1797061855-cb45, 1797061931-6df7). Its look follows Max's shadcn
// ThemeSwitch (canvas 1797062272-0011), rebuilt as a plain button. It
// replaces the Light/Dark text toggle; the menu stays open when it is used.
function ThemeSwitch() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const sync = () => setDark(document.documentElement.dataset.theme !== "light");
    sync();
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);
  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  };
  // Sun and Moon icons are lucide-react's (ISC), inlined.
  const ic = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode" className="mtheme" onClick={toggle}>
      <span className="mknob" />
      <svg className="mic msun" {...ic}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
      <svg className="mic mmoon" {...ic}>
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    </button>
  );
}


// Glitch cells in the panel's bottom-left corner (canvas 1797159356-0b33, 1797159473-35f2): per cell
// [--x, --y desktop grid cell, --mx, --my mobile grid cell, --a open keyframe, --t duration,
// --d delay, --b close keyframe, --u duration, --e delay], times in seconds.
const PX: [number, number, number, number, string, number, number, string, number, number][] = [[1,10,1,5,"mo7",0.56,0.0,"mc5",0.42,0.05],[1,7,2,5,"mo6",0.56,0.02,"mc4",0.42,0.0],[1,8,3,5,"mo3",0.44,0.12,"mc2",0.42,0.08],[1,9,1,4,"mo4",0.38,0.02,"mc4",0.36,0.01],[2,9,5,5,"mo8",0.44,0.05,"mc8",0.42,0.07],[2,8,2,3,"mo7",0.56,0.08,"mc4",0.36,0.04],[2,10,4,4,"mo2",0.44,0.01,"mc4",0.42,0.08],[3,10,4,5,"mo9",0.5,0.02,"mc7",0.36,0.02],[2,7,7,5,"mo5",0.5,0.01,"mc5",0.36,0.06],[3,9,2,4,"mo9",0.5,0.07,"mc8",0.42,0.02],[1,6,3,3,"mo3",0.5,0.11,"mc6",0.36,0.05],[1,5,3,4,"mo9",0.56,0.07,"mc7",0.36,0.03],[3,7,1,3,"mo2",0.5,0.04,"mc3",0.42,0.03],[2,6,6,5,"mo7",0.5,0.11,"mc4",0.3,0.07],[3,6,6,4,"mo8",0.5,0.06,"mc8",0.42,0.08],[2,5,4,3,"mo1",0.56,0.03,"mc3",0.3,0.06],[1,4,1,2,"mo4",0.56,0.04,"mc2",0.42,0.06],[2,4,9,5,"mo4",0.38,0.02,"mc6",0.42,0.04]];

export function MenuPanel() {
  const isOpen = useOpen();
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") shut(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const shut = (refocus: boolean) => {
    set(false);
    if (refocus && opener?.isConnected) opener.focus();
  };

  return (
    <>
      <div className="mscrim" data-open={isOpen} onClick={() => shut(true)} aria-hidden="true" />
      <nav id="mnav" className="mnav" data-open={isOpen} aria-label="Menu">
        <div className="mpx" aria-hidden="true">
          {PX.map(([x, y, mx, my, a, t, d, b, u, e], i) => (
            <i
              key={i}
              style={{ "--x": x, "--y": y, "--mx": mx, "--my": my, "--a": a, "--t": `${t}s`, "--d": `${d}s`, "--b": b, "--u": `${u}s`, "--e": `${e}s` } as CSSProperties}
            />
          ))}
        </div>
        <div className="mtop">
          <ThemeSwitch />
          <button type="button" className="mclose" ref={close} onClick={() => shut(true)}>
            Close
          </button>
        </div>
        <ul className="mlist">
          {ITEMS.map(([href, label]) => (
            <li key={href}>
              <Link href={href} onClick={() => shut(false)}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
