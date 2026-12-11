"use client";
import { useState } from "react";

/** Live HTML thumbnail over the card's static poster image; fades in once loaded. */
export function EmbedFrame({ src, title }: { src: string; title: string }) {
  const [ready, setReady] = useState(false);
  return (
    <iframe
      className={ready ? "card-embed is-ready" : "card-embed"}
      src={src}
      title={title}
      loading="lazy"
      onLoad={() => setReady(true)}
    />
  );
}
