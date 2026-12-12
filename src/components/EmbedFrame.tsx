"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Live HTML thumbnail over the card's static poster image; fades in once loaded.
 * With href, a click inside the (same-origin) embed opens that page, as in the canvas.
 * With pass, clicks inside that selector stay with the embed's own script; every other
 * click is caught in the capture phase, so the embed never reacts to it.
 */
export function EmbedFrame({
  src,
  title,
  href,
  pass,
  pointer,
  className = "card-embed",
}: {
  src: string;
  title: string;
  href?: string;
  pass?: string;
  /** Pointer cursor inside the embed even without href (the embed handles its own clicks). */
  pointer?: boolean;
  className?: string;
}) {
  const [ready, setReady] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLIFrameElement>(null);
  const wired = useRef(false);
  const onReady = (el: HTMLIFrameElement) => {
    setReady(true);
    if (pointer && !href) {
      try {
        const doc = el.contentDocument;
        if (doc) doc.documentElement.style.cursor = "pointer";
      } catch {
        /* cross-origin */
      }
      return;
    }
    if (!href || wired.current) return;
    try {
      const doc = el.contentDocument;
      if (!doc) return;
      wired.current = true;
      doc.documentElement.style.cursor = "pointer";
      if (pass) {
        doc.addEventListener(
          "click",
          (ev) => {
            const t = ev.target as Element | null;
            if (t?.closest?.(pass)) return;
            ev.stopPropagation();
            ev.preventDefault();
            router.push(href);
          },
          true,
        );
      } else {
        doc.addEventListener("click", () => router.push(href));
      }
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
      className={ready ? `${className} is-ready` : className}
      src={src}
      title={title}
      loading="lazy"
      onLoad={(e) => onReady(e.currentTarget)}
    />
  );
}
