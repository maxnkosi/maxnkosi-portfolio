"use client";
import { useEffect, useRef, useState } from "react";

/**
 * The full cluster rendered at 1280x720 and scaled to the stage width (canvas setAudiFull),
 * so its own narrow-screen layout and scrollbars never show. Fades in once loaded.
 */
export function ScaledFrame({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const fit = () => {
      const w = box.clientWidth;
      if (w) el.style.transform = `scale(${w / 1280})`;
    };
    fit();
    // The frame can finish loading before hydration attaches onLoad.
    try {
      if (el.contentDocument?.readyState === "complete" && el.contentDocument.URL !== "about:blank") setReady(true);
    } catch {
      setReady(true);
    }
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);
  return (
    <iframe
      ref={ref}
      className={ready ? "is-ready" : undefined}
      src={src}
      title={title}
      onLoad={() => setReady(true)}
    />
  );
}
