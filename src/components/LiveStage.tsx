"use client";
import { useEffect, useRef, useState } from "react";
import { usePauseOffscreen } from "@/lib/pauseFrame";

/**
 * Interactive model on a project page (canvas 1797092859-ce0c, N1 stage). The frame fills the
 * 16:9 stage at its own size (no scaling) and only loads while the page is open. Once loaded it
 * gets the page's CSS, shows the pill until the first press inside, and lets the wheel scroll the
 * page unless the pointer is over the knob (then the wheel turns it; canvas 1797148757-c1ec).
 */
export function LiveStage({ src, title, css, pill, ratio }: { src: string; title: string; css: string; pill?: string; ratio?: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  usePauseOffscreen(ref);
  const [ready, setReady] = useState(false);
  const wired = useRef(false);
  const onReady = () => {
    const el = ref.current;
    const stage = el?.parentElement;
    if (!el || !stage || wired.current) return;
    wired.current = true;
    try {
      const doc = el.contentDocument;
      const win = el.contentWindow;
      if (doc && win) {
        const st = doc.createElement("style");
        st.textContent = css;
        doc.head.appendChild(st);
        win.addEventListener(
          "wheel",
          (ev) => {
            const knob = doc.querySelector(".knob-face");
            if (!knob) {
              ev.stopImmediatePropagation();
              return;
            }
            const r = knob.getBoundingClientRect();
            const rad = Math.max(r.width, r.height) * 0.6;
            const dx = ev.clientX - (r.left + r.width / 2);
            const dy = ev.clientY - (r.top + r.height / 2);
            if (Math.hypot(dx, dy) > rad) ev.stopImmediatePropagation();
          },
          { capture: true },
        );
        doc.addEventListener("pointerdown", () => stage.classList.add("used"), { once: true });
      }
    } catch {
      /* cross-origin: leave the model as it is */
    }
    stage.classList.add("ready");
    setReady(true);
  };
  // The frame can finish loading before hydration attaches onLoad.
  useEffect(() => {
    const doc = ref.current?.contentDocument;
    if (doc && doc.readyState === "complete" && doc.URL !== "about:blank") onReady();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="pstage n1stage" style={ratio ? { aspectRatio: ratio } : undefined}>
      <iframe ref={ref} src={src} title={title} className={ready ? "is-ready" : undefined} onLoad={onReady} />
      {pill && (
        <div className="ptry" aria-hidden="true">
          <span className="ptdot" />
          {pill}
        </div>
      )}
    </div>
  );
}
