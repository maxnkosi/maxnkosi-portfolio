"use client";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

// Swipe page transitions (canvas 1797060363-58cf). Next.js remounts this
// template on every navigation. Going to an inner page slides it in from the
// right; going back to home slides home in from the left. The first load
// does not animate.
let firstLoad = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>(".root");
    if (!root) return;
    if (firstLoad) {
      firstLoad = false;
      return;
    }
    root.dataset.dir = path === "/" ? "back" : "fwd";
  }, [path]);
  return <>{children}</>;
}
