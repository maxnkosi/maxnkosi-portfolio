"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { BackLink } from "./BackLink";
import { Logo } from "./Logo";
import { MenuButton } from "./Menu";

/**
 * Sticky top bar (canvas 1797150527-83ad): slides in when the page scrolls up and hides when it
 * scrolls down or is within 120px of the top. Same contents as the page's own top bar; Back is
 * left out on Home.
 */
export function StickyNav() {
  const ref = useRef<HTMLDivElement>(null);
  const home = usePathname() === "/";
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      if (y < 120) el.classList.remove("on");
      else if (y < last - 4) el.classList.add("on");
      else if (y > last + 4) el.classList.remove("on");
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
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
