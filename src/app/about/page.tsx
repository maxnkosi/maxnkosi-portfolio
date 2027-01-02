import Link from "next/link";
import { BackLink } from "@/components/BackLink";
import { Logo } from "@/components/Logo";
import { MenuButton } from "@/components/Menu";
import { ShaderBand } from "@/components/ShaderBand";
import { aboutDescription, aboutPage, disciplines, intro, site } from "@/content/site";
import { designSvg } from "@/lib/design";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `About, ${site.name}`,
  description: aboutDescription,
  path: "/about",
});

// Mirrors the About page in the design canvas (versions 1797061608-88da, 1797061766-547f and 1797065195-3a00).
export default function AboutPage() {
  return (
    <main id="main" className="dpage apage">
      {/* Same hero as /projects: one full-width glass, no dividers (canvas 1797065195-3a00). */}
      <div className="band band--hero band--short abhero">
        <ShaderBand name="about" glass={1} dividers={false} />
        <div className="hero-bar">
          <Logo href="/" />
          <div className="dtr">
            <BackLink />
            <MenuButton />
          </div>
        </div>
      </div>
      <div className="dbody">
        <div className="dtext">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="aphoto" src="/about/max-photo.webp" alt="Max Nkosi" width={960} height={958} />
          <h1 className="display">About.</h1>
          <p style={{ maxWidth: 620 }}>{intro.bio}</p>
          {/* Inside the sticky column (canvas 1797063111-f404). */}
          <div>
            <Link href="/contact" className="ctab" style={{ borderBottom: "1px solid var(--rule)" }}>
              Contact details
            </Link>
          </div>
        </div>
        <div className="acol">
          <ul className="dlist clist">
            {aboutPage.rows.map((r) => (
              <li key={r.label}>
                <span>{r.label}</span>
                {"lines" in r && r.lines ? (
                  <span>
                    {r.lines.map((l) => (
                      <span key={l} style={{ display: "block" }}>
                        {l}
                      </span>
                    ))}
                    <span style={{ display: "block", marginTop: 6 }}>{r.since}</span>
                  </span>
                ) : (
                  <span>{r.value}</span>
                )}
              </li>
            ))}
          </ul>
          {/* Tools grouped by discipline, reusing each discipline page's icons (canvas 1797061766-547f). */}
          <div className="atools">
            {disciplines.map((d) => (
              <div className="atg" key={d.slug}>
                <h2 className="atgh">{d.title}</h2>
                <ul>
                  {d.tools.map((t) => (
                    <li key={t.name}>
                      <span dangerouslySetInnerHTML={{ __html: designSvg("icons", t.icon) }} style={{ display: "contents" }} />
                      <span>{t.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
