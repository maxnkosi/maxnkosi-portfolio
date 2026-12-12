import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ScaledFrame } from "@/components/ScaledFrame";
import { audiPage, site } from "@/content/site";
import images from "@/generated/images.json";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${audiPage.title}, ${site.name}`,
  description: audiPage.lead,
  path: `/projects/${audiPage.slug}`,
});

// Mirrors the Audi project page in the design canvas (version 1797047014-0830).
export default function AudiPage() {
  const poster = (images as Record<string, { sources: { webp: { src: string }[] } }>)[audiPage.poster].sources.webp[0].src;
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
          <img src={poster} alt="" aria-hidden="true" />
          <ScaledFrame src={audiPage.embed.src} title={audiPage.embed.title} />
        </div>
        <p className="phint">{audiPage.hint}</p>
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
