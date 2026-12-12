"use client";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import { nav, readCrumbs, writeCrumbs } from "@/lib/crumbs";

// Swipe page transitions (canvas 1797060363-58cf) and the invisible
// breadcrumb (canvas 1797061261-85ba). Next.js remounts this template on
// every navigation.
// - Forward: push the page being left (with its scroll), open the new page at
//   the top, slide it in from the right.
// - Back (the Back button or the browser's): pop the stack, return to that
//   page at its saved scroll, slide it in from the left.
// - Home by the logo or any home link: clear the stack, return to where home
//   was left (or the top when Back had nothing behind it).
// The first load does not animate.
let firstLoad = true;
let popped = false;
let cur = { path: "", y: 0 };
let homeY = 0;
// Capture phase, so it runs before Next.js's own popstate handler renders the
// page being returned to.
if (typeof window !== "undefined")
  window.addEventListener("popstate", () => (popped = true), true);

function restore(y: number) {
  const els = [document.documentElement, document.body];
  els.forEach((el) => (el.style.scrollSnapType = "none"));
  // After Next.js has applied its own scroll for the navigation.
  requestAnimationFrame(() => {
    window.scrollTo({ top: y, behavior: "instant" });
    setTimeout(() => els.forEach((el) => (el.style.scrollSnapType = "")), 120);
  });
}

export default function Template({ children }: { children: React.ReactNode }) {
  const path = usePathname();

  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>(".root");
    const home = path === "/";
    if (firstLoad) {
      firstLoad = false;
      cur = { path, y: window.scrollY };
    } else {
      const stack = readCrumbs();
      const top = stack[stack.length - 1];
      let dir: "fwd" | "back";
      let y = 0;
      if (popped && top && top.path === path) {
        stack.pop();
        y = top.y;
        dir = "back";
        if (home) stack.length = 0;
      } else if (home) {
        stack.length = 0;
        y = nav.homeTop ? 0 : homeY;
        dir = "back";
      } else {
        stack.push(cur);
        dir = "fwd";
      }
      writeCrumbs(stack);
      popped = false;
      nav.homeTop = false;
      if (root) root.dataset.dir = dir;
      if (y > 0) restore(y);
      cur = { path, y };
    }
    // Layout effect: its cleanup runs in the same commit that removes this
    // page, before the browser fires the scroll event of the next one.
    const save = () => {
      cur.y = window.scrollY;
      if (home) homeY = cur.y;
    };
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [path]);

  return <>{children}</>;
}
