import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ProjectImage } from "@/components/ProjectImage";
import { ScaledFrame } from "@/components/ScaledFrame";
import { audiPage, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${audiPage.title}, ${site.name}`,
  description: audiPage.lead,
  path: `/projects/${audiPage.slug}`,
});

// Gallery image widths: full content width, and a third of it above 860px.
const WIDE = "calc(100vw - 40px)";
const THIRD = "(max-width: 860px) calc(100vw - 40px), calc(33vw - 40px)";

// Mirrors the Audi project page in the design canvas (version 1797056436-b6f2).
export default function AudiPage() {
  return (
    <main id="main" className="dpage ppage">
      <div className="dtop">
        <Logo href="/" />
        <Link href="/" className="dback">
          Back
        </Link>
      </div>
      <div className="phead">
        <div>
          <h1>{audiPage.title}</h1>
          <p className="plead">{audiPage.lead}</p>
        </div>
        <ul className="pmeta">
          {audiPage.meta.map((m) => (
            <li key={m.label}>
              <span>{m.label}</span>
              <span>{m.value}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <div className="pstage">
          <ScaledFrame src={audiPage.embed.src} title={audiPage.embed.title} />
        </div>
        <p className="phint">{audiPage.hint}</p>
      </div>
      <div className="pgal pboards">
        {audiPage.boards.map((b) => (
          <figure className="pwide" key={b.src}>
            {/* Max's boards ship unchanged (no resizing or re-encoding), so a plain img. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.src} alt={b.alt} width={3840} height={2160} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
      <div className="pgal">
        <figure className="pwide">
          <ProjectImage image={audiPage.gallery.wide.image} alt={audiPage.gallery.wide.alt} className="pimg" sizes={WIDE} />
        </figure>
        {audiPage.gallery.rows.map((row, i) => (
          <div className="prow" key={i}>
            {row.map((f) => (
              <figure key={f.image}>
                <ProjectImage image={f.image} alt={f.alt} className="pimg" sizes={THIRD} />
                <figcaption>{f.caption}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
      <div className="psecs">
        {audiPage.sections.map((s) => (
          <div key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
