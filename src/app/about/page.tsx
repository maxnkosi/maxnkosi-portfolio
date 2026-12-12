import Link from "next/link";
import { BackLink } from "@/components/BackLink";
import { Logo } from "@/components/Logo";
import { MenuButton } from "@/components/Menu";
import { aboutPage, intro, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `About, ${site.name}`,
  description: intro.bio,
  path: "/about",
});

// Mirrors the About page in the design canvas (version 1797061608-88da).
export default function AboutPage() {
  return (
    <main id="main" className="dpage">
      <div className="dtop">
        <Logo href="/" />
        <div className="dtr">
          <BackLink />
          <MenuButton />
        </div>
      </div>
      <div className="dbody">
        <div className="dtext">
          <h1 className="display">About.</h1>
          <p style={{ maxWidth: 620 }}>{intro.bio}</p>
        </div>
        <ul className="dlist clist">
          {aboutPage.rows.map((r) => (
            <li key={r.label}>
              <span>{r.label}</span>
              <span>{r.value}</span>
            </li>
          ))}
        </ul>
        <div>
          <Link href="/contact" className="ctab" style={{ borderBottom: "1px solid var(--rule)" }}>
            Contact details
          </Link>
        </div>
      </div>
    </main>
  );
}
