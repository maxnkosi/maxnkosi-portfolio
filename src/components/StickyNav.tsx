"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { BackLink } from "./BackLink";
import { Logo } from "./Logo";
import { MenuButton } from "./Menu";

/**
 * Sticky top bar (canvas 1797150527-83ad): slides in when the page scrolls up and hides when it
 * scrolls down (40px in total) or is within 120px of the top. Same contents as the page's own top bar; Back is
 * left out on Home.
 */
export function StickyNav() {
  const ref = useRef<HTMLDivElement>(null);
  const home = usePathname() === "/";
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Canvas 1797159258-a229: shows after 4px of cumulative scroll up, hides only after 40px of
    // cumulative scroll down, and ignores scrolls within 350ms of a resize (mobile address bar).
    let last = Math.max(0, window.scrollY);
    let acc = 0;
    let rz = 0;
    const on = () => {
      const y = Math.max(0, window.scrollY);
      const dy = y - last;
      last = y;
      if (y < 120) {
        el.classList.remove("on");
        acc = 0;
        return;
      }
      if (performance.now() - rz < 350) return;
      if (dy < 0) {
        acc = acc > 0 ? dy : acc + dy;
        if (acc < -4) el.classList.add("on");
      } else if (dy > 0) {
        acc = acc < 0 ? dy : acc + dy;
        if (acc > 40) el.classList.remove("on");
      }
    };
    const onResize = () => {
      rz = performance.now();
      last = Math.max(0, window.scrollY);
    };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return (
    <div ref={ref} className="snav">
      <Logo href="/" />
      <div className="dtr">
        {!home && <BackLink />}
        <MenuButton />
      </div>
    </div>
  );
}
