"use client";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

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
// 1797061855-cb45 and 1797061931-6df7). It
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
  return (
    <button type="button" role="switch" aria-checked={dark} className="mtheme" onClick={toggle}>
      <span className="mtrack" aria-hidden="true">
        <span className="mknob" />
      </span>
      Dark mode
    </button>
  );
}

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
