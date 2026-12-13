"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { usePauseOffscreen } from "@/lib/pauseFrame";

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
  css,
  intercept,
  decorative,
  titleLogo,
  className = "card-embed",
}: {
  src: string;
  title: string;
  href?: string;
  pass?: string;
  /** Pointer cursor inside the embed even without href (the embed handles its own clicks). */
  pointer?: boolean;
  className?: string;
  /** CSS injected into the (same-origin) embed's document once it loads. */
  css?: string;
  /** With href: catch every click in the capture phase, so the embed never reacts to it. */
  intercept?: boolean;
  /** Background only: hidden from assistive tech, out of the tab order, no pointer events. */
  decorative?: boolean;
  /** currentColor SVG that replaces the embed's .card-title text, 20px tall (canvas 1797121264-3638). */
  titleLogo?: string;
}) {
  const [ready, setReady] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLIFrameElement>(null);
  usePauseOffscreen(ref);
  const wired = useRef(false);
  const styled = useRef(false);
  const logoed = useRef(false);
  const onReady = (el: HTMLIFrameElement) => {
    if (titleLogo && !logoed.current) {
      logoed.current = true;
      fetch(titleLogo)
        .then((r) => (r.ok ? r.text() : ""))
        .then((svg) => {
          const t = el.contentDocument?.querySelector<HTMLElement>(".card-title");
          if (!svg || !t) return;
          // Keep the name for assistive tech; the SVG itself is aria-hidden.
          t.setAttribute("aria-label", (t.textContent ?? "").trim());
          t.innerHTML = svg;
          t.style.lineHeight = "0";
          const g = t.querySelector("svg");
          if (g) g.style.cssText = "height:20px;width:auto;display:block";
        })
        .catch(() => {});
    }
    if (css && !styled.current) {
      try {
        const doc = el.contentDocument;
        if (doc) {
          const st = doc.createElement("style");
          st.textContent = css;
          doc.head.appendChild(st);
          styled.current = true;
        }
      } catch {
        /* cross-origin */
      }
    }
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
      if (pass !== undefined || intercept) {
        doc.addEventListener(
          "click",
          (ev) => {
            const t = ev.target as Element | null;
            if (pass && t?.closest?.(pass)) return;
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
      {...(decorative ? { "aria-hidden": true, tabIndex: -1 } : {})}
      onLoad={(e) => onReady(e.currentTarget)}
    />
  );
}
