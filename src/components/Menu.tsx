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


// Pixel blocks that build the panel (canvas 1797158990-0fef, seed 7): per cell
// [--d desktop open delay, --c desktop close delay, --m mobile open, --n mobile close], in seconds.
const PX: number[][] = [[0.34,0.1,0.02,0.42],[0.32,0.12,0.01,0.43],[0.24,0.2,0.04,0.4],[0.13,0.31,0.06,0.38],[0.06,0.38,0.05,0.39],[0.01,0.43,0.01,0.43],[0.35,0.09,0.1,0.34],[0.25,0.19,0.03,0.41],[0.26,0.18,0.11,0.33],[0.19,0.25,0.05,0.39],[0.18,0.26,0.01,0.43],[0.1,0.34,0.03,0.41],[0.32,0.12,0.07,0.37],[0.28,0.16,0.16,0.28],[0.2,0.24,0.13,0.31],[0.2,0.24,0.1,0.34],[0.13,0.31,0.07,0.37],[0.01,0.43,0.08,0.36],[0.38,0.06,0.11,0.33],[0.28,0.16,0.13,0.31],[0.23,0.21,0.1,0.34],[0.22,0.22,0.14,0.3],[0.09,0.35,0.13,0.31],[0.06,0.38,0.17,0.27],[0.39,0.05,0.15,0.29],[0.36,0.08,0.13,0.31],[0.23,0.21,0.21,0.23],[0.14,0.3,0.18,0.26],[0.06,0.38,0.2,0.24],[0.09,0.35,0.19,0.25],[0.41,0.03,0.16,0.28],[0.32,0.12,0.19,0.25],[0.25,0.19,0.17,0.27],[0.22,0.22,0.23,0.21],[0.12,0.32,0.2,0.24],[0.01,0.43,0.2,0.24],[0.38,0.06,0.3,0.14],[0.34,0.1,0.21,0.23],[0.23,0.21,0.26,0.18],[0.12,0.32,0.24,0.2],[0.08,0.36,0.19,0.25],[0.01,0.43,0.27,0.17],[0.32,0.12,0.21,0.23],[0.29,0.15,0.28,0.16],[0.19,0.25,0.23,0.21],[0.19,0.25,0.29,0.15],[0.16,0.28,0.28,0.16],[0.03,0.41,0.23,0.21],[0.34,0.1,0.35,0.09],[0.35,0.09,0.26,0.18],[0.2,0.24,0.27,0.17],[0.15,0.29,0.3,0.14],[0.13,0.31,0.27,0.17],[0.0,0.44,0.29,0.15],[0.34,0.1,0.31,0.13],[0.35,0.09,0.32,0.12],[0.24,0.2,0.31,0.13],[0.2,0.24,0.25,0.19],[0.17,0.27,0.33,0.11],[0.1,0.34,0.34,0.1],[0.35,0.09,0.35,0.09],[0.25,0.19,0.38,0.06],[0.19,0.25,0.31,0.13],[0.15,0.29,0.32,0.12],[0.1,0.34,0.31,0.13],[0.0,0.44,0.32,0.12],[0.31,0.13,0.34,0.1],[0.24,0.2,0.4,0.04],[0.25,0.19,0.32,0.12],[0.15,0.29,0.34,0.1],[0.1,0.34,0.31,0.13],[0.1,0.34,0.42,0.02]];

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
          {PX.map(([d, c, m, n], i) => (
            <i key={i} style={{ "--d": `${d}s`, "--c": `${c}s`, "--m": `${m}s`, "--n": `${n}s` } as CSSProperties} />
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
