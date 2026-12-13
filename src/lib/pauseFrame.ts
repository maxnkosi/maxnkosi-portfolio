import { useEffect, type RefObject } from "react";

/**
 * Pauses a same-origin iframe's animations while it is off screen, and resumes
 * them when it comes back. Live cards and boards otherwise keep animating after
 * the visitor scrolls past them, which costs weak phones a lot.
 *
 * Paused: CSS animations and transitions (animation-play-state), SVG SMIL, and
 * requestAnimationFrame loops (callbacks are held and run on resume). Timers
 * that only update text are left alone. Returns a cleanup function.
 */
export function pauseWhenOffscreen(frame: HTMLIFrameElement, margin = "100px"): () => void {
  let win: (Window & typeof globalThis) | null = null;
  let doc: Document | null = null;
  try {
    win = frame.contentWindow as (Window & typeof globalThis) | null;
    doc = frame.contentDocument;
  } catch {
    return () => {}; // cross-origin: leave it alone
  }
  if (!win || !doc || !doc.head) return () => {};

  const realRaf = win.requestAnimationFrame.bind(win);
  const held: FrameRequestCallback[] = [];
  let paused = false;
  win.requestAnimationFrame = (cb: FrameRequestCallback) => {
    if (!paused) return realRaf(cb);
    held.push(cb);
    return 0;
  };
  const style = doc.createElement("style");
  style.textContent =
    "html.is-paused *,html.is-paused *::before,html.is-paused *::after{animation-play-state:paused!important}";
  doc.head.appendChild(style);

  const set = (p: boolean) => {
    if (p === paused || !doc) return;
    paused = p;
    doc.documentElement.classList.toggle("is-paused", p);
    doc.querySelectorAll("svg").forEach((svg) => (p ? svg.pauseAnimations() : svg.unpauseAnimations()));
    if (!p) held.splice(0).forEach((cb) => realRaf(cb));
  };
  const io = new IntersectionObserver(([e]) => set(!e.isIntersecting), { rootMargin: `${margin} 0px` });
  io.observe(frame);
  return () => {
    io.disconnect();
    set(false);
  };
}


/** Arms pauseWhenOffscreen on an iframe element each time it loads. */
export function usePauseOffscreen(ref: RefObject<HTMLIFrameElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let stop = () => {};
    const arm = () => {
      stop();
      try {
        if (!el.contentDocument || el.contentDocument.URL === "about:blank") return;
      } catch {
        return;
      }
      stop = pauseWhenOffscreen(el);
    };
    try {
      if (el.contentDocument?.readyState === "complete") arm();
    } catch {
      /* cross-origin */
    }
    el.addEventListener("load", arm);
    return () => {
      el.removeEventListener("load", arm);
      stop();
    };
  }, [ref]);
}
