"use client";

import { useEffect, useRef } from "react";

/*
 * One of the five animated line drawings (public/drawings/<name>.svg).
 * The SVGs are large, so they load as cached static files and are inlined on
 * the client (their CSS animations need them inline), instead of being
 * repeated in every page's HTML.
 */
const cache = new Map<string, Promise<string>>();

function load(name: string) {
  let p = cache.get(name);
  if (!p) {
    p = fetch(`/drawings/${name}.svg`).then((r) => (r.ok ? r.text() : ""));
    cache.set(name, p);
  }
  return p;
}

export function Drawing({ name, label }: { name: string; label?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let live = true;
    // Load when within a screen of the viewport, then pause the animation
    // whenever the drawing is off screen.
    const io = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("is-offscreen", !entry.isIntersecting);
        if (!entry.isIntersecting || el.dataset.loaded) return;
        el.dataset.loaded = "1";
        load(name).then((svg) => {
          if (!live) return;
          // The wrapper carries the accessible name; the SVG itself is presentational.
          el.innerHTML = svg
            .replace(/\srole="img"/, "")
            .replace(/\saria-label="[^"]*"/, "")
            .replace(/^<svg\b/, '<svg aria-hidden="true" focusable="false"');
        });
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => {
      live = false;
      io.disconnect();
    };
  }, [name]);

  return label ? (
    <span ref={ref} className="drawing" role="img" aria-label={label} />
  ) : (
    <span ref={ref} className="drawing" aria-hidden="true" />
  );
}
