"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { hasCrumbs, nav } from "@/lib/crumbs";

// Back returns to the previous page at its scroll (canvas 1797061261-85ba).
// With nothing behind it, it goes to home at the top.
export function BackLink() {
  const router = useRouter();
  return (
    <Link
      href="/"
      className="dback"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        if (hasCrumbs()) router.back();
        else {
          nav.homeTop = true;
          router.push("/");
        }
      }}
    >
      Back
    </Link>
  );
}
