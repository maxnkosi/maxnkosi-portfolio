"use client";

import { useEffect, useRef } from "react";
import { BOARD_SIZES, boardSrcSet } from "@/lib/boards";

/** A board figure: the webp poster, with its live 1920x1280 HTML board drawn over it once the
 *  figure scrolls into view, so the board's entrance animation plays when seen (canvas 1797093388-779d).
 *  The iframe is scaled to the figure's width, ignores the pointer, and is removed on unmount. */
export function LiveBoard({ src, alt, live }: { src: string; alt: string; live: string }) {
  const fig = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = fig.current;
    if (!el) return;
    let frame: HTMLIFrameElement | null = null;
    const fit = () => {
      if (frame) frame.style.transform = `scale(${el.clientWidth / 1920})`;
    };
    const ro = new ResizeObserver(fit);
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || frame) return;
        io.disconnect();
        frame = document.createElement("iframe");
        frame.className = "lboard-frame";
        frame.src = live;
        frame.title = "";
        frame.setAttribute("aria-hidden", "true");
        frame.tabIndex = -1;
        frame.width = "1920";
        frame.height = "1280";
        frame.addEventListener("load", () => frame?.classList.add("is-ready"), { once: true });
        fit();
        el.appendChild(frame);
        ro.observe(el);
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
      frame?.remove();
      frame = null;
    };
  }, [live]);

  return (
    <figure className="pwide lboard" ref={fig}>
      {/* The original board stays the largest candidate; smaller copies serve phones (src/lib/boards.ts). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} srcSet={boardSrcSet(src)} sizes={BOARD_SIZES} alt={alt} width={3840} height={2560} loading="lazy" decoding="async" />
    </figure>
  );
}
