"use client";
import { useEffect, useRef } from "react";

/**
 * Floating thin orange scrollbar (canvas 1797231140-2d80; Max: "the white bar to disappear").
 * The native page scrollbar is hidden in globals.css, so it takes no lane and nothing sits beside
 * the full-bleed art. This draws a 4px orange thumb over the page instead. It follows the scroll
 * position and can be dragged; wheel, touch and keyboard scrolling are untouched. It is hidden from
 * assistive tech because the page itself still scrolls natively.
 */
export function FloatingScrollbar() {
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = track.current!;
    const th = thumb.current!;
    const de = document.documentElement;
    let raf = 0;
    const metrics = () => {
      const view = de.clientHeight;
      const total = de.scrollHeight;
      const h = Math.max(40, (view / total) * view);
      return { view, total, h, room: view - h, max: total - view };
    };
    // Layout reads (scrollHeight/clientHeight) happen only when the size changes, never per scroll
    // frame; a scroll frame only writes one transform, so the bar adds no layout work while scrolling.
    let m = metrics();
    const measure = () => {
      m = metrics();
      if (m.max <= 1) {
        t.style.display = "none";
        return;
      }
      t.style.display = "block";
      th.style.height = `${m.h}px`;
      move_();
    };
    const move_ = () => {
      raf = 0;
      if (m.max <= 1) return;
      th.style.transform = `translate3d(0,${(window.scrollY / m.max) * m.room}px,0)`;
    };
    const update = move_;
    // Max: the bar disappears when the page isn't scrolling. It shows while scrolling and for a
    // moment after; it also stays while the pointer is over it or it is being dragged (CSS).
    let hideTimer = 0;
    const reveal = () => {
      if (t.dataset.active !== "1") t.dataset.active = "1";
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => delete t.dataset.active, 900);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onScroll = () => {
      reveal();
      schedule();
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(de);
    ro.observe(document.body);

    let startY = 0;
    let startScroll = 0;
    const down = (e: PointerEvent) => {
      e.preventDefault();
      const m = metrics();
      const rect = th.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) {
        // Click on the track: centre the thumb there.
        window.scrollTo({ top: ((e.clientY - m.h / 2) / m.room) * m.max });
      }
      startY = e.clientY;
      startScroll = window.scrollY;
      t.setPointerCapture(e.pointerId);
      t.dataset.drag = "1";
    };
    const move = (e: PointerEvent) => {
      if (t.dataset.drag !== "1") return;
      const m = metrics();
      window.scrollTo({ top: startScroll + ((e.clientY - startY) / m.room) * m.max });
    };
    const up = (e: PointerEvent) => {
      delete t.dataset.drag;
      if (t.hasPointerCapture(e.pointerId)) t.releasePointerCapture(e.pointerId);
    };
    t.addEventListener("pointerdown", down);
    t.addEventListener("pointermove", move);
    t.addEventListener("pointerup", up);
    t.addEventListener("pointercancel", up);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(hideTimer);
      window.removeEventListener("resize", measure);
      ro.disconnect();
      t.removeEventListener("pointerdown", down);
      t.removeEventListener("pointermove", move);
      t.removeEventListener("pointerup", up);
      t.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div ref={track} className="fsb" aria-hidden="true">
      <div ref={thumb} className="fsb-thumb" />
    </div>
  );
}
