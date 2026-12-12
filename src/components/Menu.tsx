"use client";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";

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
