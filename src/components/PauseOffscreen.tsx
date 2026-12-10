"use client";

import { useEffect, useRef } from "react";

/**
 * Inline SVG whose SMIL animations (the card blur's ripple filter) pause while
 * the work grid is off screen, so it costs nothing elsewhere on the page.
 */
export function RefractFilter({ html, watch }: { html: string; watch: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    const target = document.querySelector(watch);
    if (!svg || !target) return;
    svg.pauseAnimations();
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()));
    io.observe(target);
    return () => io.disconnect();
  }, [watch]);
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: "absolute" }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
