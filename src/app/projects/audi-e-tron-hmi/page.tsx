import { BackLink } from "@/components/BackLink";
import { BOARD_SIZES, boardSrcSet } from "@/lib/boards";
import { MenuButton } from "@/components/Menu";
import { Logo } from "@/components/Logo";
import { ScaledFrame } from "@/components/ScaledFrame";
import { audiPage, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${audiPage.title}, ${site.name}`,
  description: audiPage.lead,
  path: `/projects/${audiPage.slug}`,
});

// Mirrors the Audi project page in the design canvas (version 1797058283-01f3).
export default function AudiPage() {
  return (
    <main id="main" className="dpage ppage">
      <div className="dtop">
        <Logo href="/" />
        <div className="dtr">
          <BackLink />
          <MenuButton />
        </div>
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
          <div className="ptry" aria-hidden="true">
            <span className="ptdot" />
            Interactive prototype · Press Start
          </div>
        </div>
        <p className="phint">{audiPage.hint}</p>
      </div>
      <div className="pgal pboards">
        {audiPage.boards.map((b) => (
          <figure className="pwide" key={b.src}>
            {/* Max's original board stays the largest candidate; smaller copies serve phones (src/lib/boards.ts). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.src} srcSet={boardSrcSet(b.src)} sizes={BOARD_SIZES} alt={b.alt} width={3840} height={2160} loading="lazy" decoding="async" />
          </figure>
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
