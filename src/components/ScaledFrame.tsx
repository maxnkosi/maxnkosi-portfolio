"use client";
import { useEffect, useRef, useState } from "react";
import { usePauseOffscreen } from "@/lib/pauseFrame";

/**
 * The full cluster rendered at 1280x720 and scaled to the stage width (canvas setAudiFull),
 * so its own narrow-screen layout and scrollbars never show. Fades in once loaded.
 */
export function ScaledFrame({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  usePauseOffscreen(ref);
  const [ready, setReady] = useState(false);
  const wired = useRef(false);

  // Interaction cue (canvas 1797058283-01f3): the stage shows "Press Start" once the frame
  // loads, and hides it after the first pointer or key press inside the cluster.
  const onReady = () => {
    setReady(true);
    const el = ref.current;
    const stage = el?.parentElement;
    if (!el || !stage || wired.current) return;
    stage.classList.add("ready");
    stage.classList.remove("used");
    try {
      const doc = el.contentDocument;
      if (!doc) return;
      wired.current = true;
      const used = () => stage.classList.add("used");
      doc.addEventListener("pointerdown", used, { once: true });
      doc.addEventListener("keydown", used, { once: true });
    } catch {
      // Cross-origin frame: leave the cue up.
    }
  };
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
      if (el.contentDocument?.readyState === "complete" && el.contentDocument.URL !== "about:blank") onReady();
    } catch {
      setReady(true);
    }
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <iframe
      ref={ref}
      className={ready ? "is-ready" : undefined}
      src={src}
      title={title}
      onLoad={onReady}
    />
  );
}
