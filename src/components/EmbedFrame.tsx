"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Live HTML thumbnail over the card's static poster image; fades in once loaded.
 * With href, a click inside the (same-origin) embed opens that page, as in the canvas.
 */
export function EmbedFrame({ src, title, href }: { src: string; title: string; href?: string }) {
  const [ready, setReady] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLIFrameElement>(null);
  const wired = useRef(false);
  const onReady = (el: HTMLIFrameElement) => {
    setReady(true);
    if (!href || wired.current) return;
    try {
      const doc = el.contentDocument;
      if (!doc) return;
      wired.current = true;
      doc.documentElement.style.cursor = "pointer";
      doc.addEventListener("click", () => router.push(href));
    } catch {
      /* cross-origin: leave the embed as it is */
    }
  };
  // The frame can finish loading before hydration attaches onLoad.
  useEffect(() => {
    const el = ref.current;
    const doc = el?.contentDocument;
    if (el && doc && doc.readyState === "complete" && doc.URL !== "about:blank") onReady(el);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <iframe
      ref={ref}
      className={ready ? "card-embed is-ready" : "card-embed"}
      src={src}
      title={title}
      loading="lazy"
      onLoad={(e) => onReady(e.currentTarget)}
    />
  );
}
