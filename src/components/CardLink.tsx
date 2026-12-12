"use client";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Card that opens its project page on click (canvas .pcard). Keyboard users reach the
 * page through the card's Explore link, so the article itself is not a tab stop.
 */
export function CardLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  const router = useRouter();
  return (
    <article
      className={className}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) return;
        router.push(href);
      }}
    >
      {children}
    </article>
  );
}
