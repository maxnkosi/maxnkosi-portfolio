"use client";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

// Swipe page transitions (canvas 1797060363-58cf). Next.js remounts this
// template on every navigation. Going to an inner page slides it in from the
// right; going back to home slides home in from the left. The first load
// does not animate.
// Scroll (canvas 1797060765-22a2): a new page opens at the top with no smooth
// scroll (data-scroll-behavior on <html>), and returning to home restores
// where home was left.
let firstLoad = true;
let homeY = 0;

export default function Template({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const home = path === "/";

  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>(".root");
    if (!root) return;
    if (firstLoad) {
      firstLoad = false;
      return;
    }
    root.dataset.dir = home ? "back" : "fwd";
  }, [home]);

  // Layout effect: its cleanup runs in the same commit that removes home,
  // before the browser fires the scroll event caused by the shorter page.
  useLayoutEffect(() => {
    if (!home) return;
    if (homeY > 0) {
      const y = homeY;
      // After Next.js has applied its own scroll-to-top for the navigation.
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "instant" }));
    }
    const save = () => (homeY = window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [home]);

  return <>{children}</>;
}
