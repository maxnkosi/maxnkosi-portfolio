"use client";

import { useEffect, useRef } from "react";

/*
 * A logo that paints in stroke by stroke (design canvas 1796918027-abe8 and
 * 1796918248-f55f). The SVGs are large, so they load as cached static files
 * from public/ and are inlined on the client, because their stroke
 * animations need them inline. If one can't load, the static masked logo
 * shows instead.
 *
 * - hero: public/logo-paint.svg, plays once on load.
 * - loop: public/logo-loop.svg, loads when near the screen, loops every 9s
 *   and pauses while off screen.
 */
export function PaintedLogo({ variant = "hero" }: { variant?: "hero" | "loop" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let live = true;
    const inject = () =>
      fetch(variant === "loop" ? "/logo-loop.svg" : "/logo-paint.svg")
        .then((r) => (r.ok ? r.text() : Promise.reject()))
        .then((svg) => {
          if (live) el.innerHTML = svg;
        })
        .catch(() => {
          if (live) el.classList.add("logo");
        });
    if (variant === "hero") {
      inject();
      return () => {
        live = false;
      };
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("is-offscreen", !entry.isIntersecting);
        if (entry.isIntersecting && !el.dataset.loaded) {
          el.dataset.loaded = "1";
          inject();
        }
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    return () => {
      live = false;
      io.disconnect();
    };
  }, [variant]);
  return variant === "loop" ? (
    <div ref={ref} className="logo-loop" aria-hidden="true" />
  ) : (
    <div ref={ref} className="logo2" role="img" aria-label="Max Nkosi" />
  );
}
