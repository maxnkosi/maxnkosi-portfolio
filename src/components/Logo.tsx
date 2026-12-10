import Link from "next/link";

/** The painted Max Nkosi logo, drawn in the current text colour. */
export function Logo({ href }: { href?: string }) {
  if (href) {
    return <Link href={href} className="logo" aria-label="Max Nkosi, home" />;
  }
  return <div className="logo" role="img" aria-label="Max Nkosi" />;
}
