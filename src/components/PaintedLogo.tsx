"use client";

import { useEffect, useRef } from "react";
import logos from "@/generated/logos.json";

/*
 * The animated logos from the design canvas (latest port: 1796919765-e7da).
 * The SVGs are large and carry their own animation CSS in a <style> element,
 * so they load as cached static files from public/ and are inlined on the
 * client, keeping the page's own CSS small. If one can't load, the static
 * masked logo shows instead.
 *
 * - hero: public/logo-paint.svg, paints in once on load.
 * - loop: public/logo-loop.svg, a 20s cycle (10s logo, 10s photo); loads
 *   when near the screen and pauses while off screen.
 */
export function PaintedLogo({ variant = "hero" }: { variant?: "hero" | "loop" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let live = true;
    const inject = () =>
      // Lighter, content-hashed copies made by scripts/build-images.mjs.
      fetch(variant === "loop" ? logos.loop : logos.hero)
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
    // Load early (half a screen ahead); run the animations only while the
    // section is within 120px of the screen (canvas 1796928966-900e).
    const load = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !el.dataset.loaded) {
          el.dataset.loaded = "1";
          inject();
          load.disconnect();
        }
      },
      { rootMargin: "50% 0px" },
    );
    const run = new IntersectionObserver(
      ([entry]) => el.classList.toggle("is-offscreen", !entry.isIntersecting),
      { rootMargin: "120px 0px" },
    );
    load.observe(el);
    run.observe(el);
    return () => {
      live = false;
      load.disconnect();
      run.disconnect();
    };
  }, [variant]);
  return variant === "loop" ? (
    <div ref={ref} className="logo-loop" aria-hidden="true" />
  ) : (
    <div ref={ref} className="logo2" role="img" aria-label="Max Nkosi" />
  );
}
