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


// Glitch cells over the panel (canvas 1797159167-9fc5): per cell
// [--a open keyframe, --t duration, --d delay, --b close keyframe, --u duration, --e delay], times in seconds.
const PX: [string, number, number, string, number, number][] = [["mo3",0.56,0.05,"mc5",0.42,0.02],["mo6",0.44,0.01,"mc4",0.36,0.01],["mo4",0.38,0.07,"mc6",0.36,0.08],["mo4",0.44,0.07,"mc5",0.42,0.01],["mo1",0.38,0.09,"mc2",0.36,0.04],["mo6",0.44,0.08,"mc5",0.36,0.0],["mo1",0.5,0.05,"mc6",0.42,0.08],["mo6",0.5,0.04,"mc6",0.3,0.04],["mo1",0.38,0.05,"mc5",0.36,0.03],["mo7",0.38,0.03,"mc6",0.3,0.04],["mo7",0.56,0.01,"mc4",0.42,0.02],["mo4",0.38,0.04,"mc3",0.3,0.08],["mo6",0.44,0.03,"mc1",0.3,0.0],["mo3",0.44,0.08,"mc4",0.3,0.04],["mo2",0.44,0.05,"mc6",0.36,0.01],["mo3",0.38,0.03,"mc2",0.42,0.02],["mo7",0.44,0.05,"mc2",0.42,0.05],["mo1",0.44,0.05,"mc2",0.3,0.06],["mo3",0.56,0.01,"mc3",0.3,0.02],["mo4",0.5,0.04,"mc1",0.36,0.01],["mo4",0.44,0.1,"mc5",0.3,0.05],["mo2",0.44,0.09,"mc2",0.3,0.06],["mo7",0.56,0.11,"mc2",0.42,0.01],["mo1",0.38,0.06,"mc1",0.36,0.02],["mo5",0.56,0.1,"mc3",0.42,0.04],["mo4",0.38,0.02,"mc6",0.36,0.04],["mo6",0.38,0.03,"mc5",0.3,0.06],["mo1",0.56,0.03,"mc4",0.3,0.01],["mo3",0.44,0.01,"mc5",0.3,0.07],["mo7",0.44,0.07,"mc6",0.3,0.04],["mo3",0.38,0.0,"mc3",0.42,0.01],["mo1",0.5,0.02,"mc3",0.3,0.01],["mo4",0.38,0.11,"mc6",0.42,0.06],["mo1",0.5,0.01,"mc3",0.36,0.07],["mo6",0.38,0.1,"mc4",0.42,0.0],["mo4",0.38,0.07,"mc4",0.3,0.01],["mo1",0.56,0.09,"mc3",0.36,0.07],["mo5",0.56,0.06,"mc4",0.42,0.01],["mo6",0.5,0.07,"mc1",0.36,0.0],["mo7",0.56,0.09,"mc1",0.42,0.07],["mo2",0.5,0.04,"mc1",0.42,0.05],["mo4",0.56,0.06,"mc3",0.3,0.03],["mo4",0.56,0.1,"mc2",0.3,0.07],["mo3",0.5,0.03,"mc5",0.3,0.04],["mo6",0.38,0.11,"mc1",0.36,0.07],["mo1",0.5,0.11,"mc4",0.36,0.03],["mo4",0.5,0.09,"mc6",0.42,0.04],["mo1",0.5,0.1,"mc1",0.3,0.05],["mo2",0.5,0.08,"mc3",0.42,0.0],["mo1",0.44,0.0,"mc4",0.36,0.02],["mo1",0.38,0.05,"mc1",0.42,0.04],["mo4",0.38,0.08,"mc3",0.3,0.07],["mo2",0.38,0.09,"mc6",0.42,0.06],["mo1",0.5,0.06,"mc3",0.42,0.04],["mo7",0.56,0.1,"mc2",0.42,0.07],["mo1",0.56,0.02,"mc6",0.36,0.02],["mo7",0.56,0.07,"mc1",0.42,0.07],["mo6",0.56,0.04,"mc3",0.3,0.01],["mo6",0.38,0.03,"mc6",0.36,0.08],["mo7",0.5,0.03,"mc5",0.42,0.07],["mo3",0.38,0.05,"mc1",0.42,0.03],["mo2",0.44,0.1,"mc1",0.3,0.03],["mo1",0.5,0.08,"mc5",0.3,0.04],["mo7",0.56,0.11,"mc6",0.36,0.05],["mo5",0.56,0.06,"mc2",0.36,0.07],["mo4",0.5,0.04,"mc2",0.36,0.08],["mo6",0.44,0.04,"mc5",0.3,0.08],["mo4",0.56,0.02,"mc5",0.42,0.01],["mo1",0.38,0.06,"mc4",0.3,0.04],["mo3",0.38,0.06,"mc5",0.42,0.01],["mo7",0.56,0.11,"mc4",0.36,0.02],["mo3",0.5,0.05,"mc2",0.36,0.04],["mo1",0.38,0.11,"mc4",0.3,0.06],["mo7",0.44,0.02,"mc1",0.3,0.05],["mo3",0.44,0.07,"mc3",0.3,0.04],["mo4",0.5,0.09,"mc5",0.42,0.04],["mo3",0.56,0.1,"mc4",0.42,0.01],["mo2",0.44,0.06,"mc6",0.42,0.05],["mo6",0.5,0.11,"mc2",0.36,0.05],["mo7",0.44,0.09,"mc2",0.3,0.07],["mo1",0.44,0.09,"mc2",0.36,0.03],["mo3",0.44,0.02,"mc4",0.42,0.05],["mo1",0.5,0.11,"mc2",0.36,0.01],["mo4",0.44,0.1,"mc3",0.36,0.01],["mo1",0.56,0.02,"mc5",0.3,0.01],["mo1",0.5,0.11,"mc2",0.3,0.05],["mo1",0.56,0.01,"mc6",0.3,0.03],["mo3",0.5,0.05,"mc5",0.42,0.03],["mo4",0.44,0.02,"mc1",0.36,0.03],["mo3",0.44,0.01,"mc2",0.3,0.03],["mo1",0.56,0.07,"mc6",0.3,0.04],["mo7",0.5,0.11,"mc3",0.42,0.06],["mo1",0.44,0.11,"mc4",0.42,0.06],["mo6",0.56,0.02,"mc2",0.3,0.01],["mo3",0.38,0.0,"mc4",0.36,0.08],["mo7",0.44,0.03,"mc1",0.42,0.02],["mo2",0.44,0.06,"mc4",0.36,0.04],["mo3",0.38,0.09,"mc2",0.42,0.0],["mo4",0.44,0.03,"mc6",0.36,0.04],["mo6",0.56,0.0,"mc6",0.36,0.02],["mo7",0.56,0.12,"mc5",0.42,0.07],["mo1",0.38,0.07,"mc4",0.42,0.06],["mo1",0.56,0.06,"mc2",0.3,0.07],["mo4",0.38,0.05,"mc5",0.36,0.03],["mo4",0.5,0.04,"mc5",0.36,0.04],["mo2",0.5,0.0,"mc3",0.3,0.05],["mo4",0.56,0.01,"mc4",0.36,0.06],["mo1",0.5,0.01,"mc6",0.3,0.03],["mo3",0.38,0.06,"mc2",0.42,0.07],["mo1",0.38,0.01,"mc2",0.36,0.04],["mo2",0.5,0.06,"mc1",0.3,0.03],["mo1",0.56,0.07,"mc4",0.42,0.05],["mo3",0.44,0.11,"mc6",0.42,0.01],["mo3",0.5,0.09,"mc5",0.42,0.07],["mo2",0.44,0.08,"mc5",0.3,0.02],["mo2",0.44,0.11,"mc6",0.3,0.05],["mo1",0.56,0.0,"mc3",0.3,0.01],["mo4",0.38,0.11,"mc1",0.3,0.04],["mo4",0.56,0.06,"mc3",0.3,0.03],["mo3",0.38,0.1,"mc2",0.36,0.06],["mo4",0.56,0.05,"mc2",0.36,0.03],["mo1",0.5,0.03,"mc2",0.42,0.07],["mo1",0.5,0.07,"mc6",0.36,0.07],["mo1",0.56,0.07,"mc1",0.36,0.07],["mo3",0.38,0.04,"mc1",0.42,0.05],["mo5",0.5,0.03,"mc4",0.3,0.02],["mo4",0.5,0.11,"mc3",0.36,0.06],["mo4",0.5,0.05,"mc6",0.36,0.04]];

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
          {PX.map(([a, t, d, b, u, e], i) => (
            <i key={i} style={{ "--a": a, "--t": `${t}s`, "--d": `${d}s`, "--b": b, "--u": `${u}s`, "--e": `${e}s` } as CSSProperties} />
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
