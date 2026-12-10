"use client";

import { useEffect, useRef } from "react";

/*
 * The hero logo, painted in stroke by stroke and ending with the cross
 * (design canvas version 1796918027-abe8). The SVG is large, so it loads as a
 * cached static file (public/logo-paint.svg) and is inlined on the client,
 * because its stroke animations need it inline. If it can't load, the static
 * masked logo shows instead.
 */
export function PaintedLogo() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let live = true;
    fetch("/logo-paint.svg")
      .then((r) => (r.ok ? r.text() : Promise.reject()))
      .then((svg) => {
        if (live) el.innerHTML = svg;
      })
      .catch(() => {
        if (live) el.classList.add("logo");
      });
    return () => {
      live = false;
    };
  }, []);
  return <div ref={ref} className="logo2" role="img" aria-label="Max Nkosi" />;
}
