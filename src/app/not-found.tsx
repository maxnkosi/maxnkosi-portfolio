import Link from "next/link";
import { Logo } from "@/components/Logo";

// Not in the design yet: a minimal page built only from existing design parts.
export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="dpage">
      <div className="dtop">
        <Logo href="/" />
        <Link href="/" className="dback">
          Back
        </Link>
      </div>
      <div className="dbody">
        <h1 className="display">Page not found.</h1>
      </div>
    </main>
  );
}
