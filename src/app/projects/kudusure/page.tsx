import { BackLink } from "@/components/BackLink";
import { BOARD_SIZES, boardSrcSet } from "@/lib/boards";
import { MenuButton } from "@/components/Menu";
import { EmbedFrame } from "@/components/EmbedFrame";
import { Logo } from "@/components/Logo";
import { kudusurePage as page, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${page.title}, ${site.name}`,
  description: page.lead,
  path: `/projects/${page.slug}`,
});

// Mirrors the KUDUSURE project page in the design canvas (version 1797064836-8a2f).
export default function KudusurePage() {
  const [first, ...rest] = page.boards;
  return (
    <main id="main" className="dpage ppage">
      {/* Brand band: top bar, header and the live board 01 (canvas 1797064714-0fac). */}
      <div className="kband">
        <EmbedFrame src={page.live.src} title="" css={page.fieldCss} decorative className="kfield" />
        <div className="dtop">
          <Logo href="/" />
          <div className="dtr">
            <BackLink />
            <MenuButton />
          </div>
        </div>
        <div className="phead">
          <div>
            <h1>{page.title}</h1>
            <p className="plead">{page.lead}</p>
          </div>
          <ul className="pmeta">
            {page.meta.map((m) => (
              <li key={m.label}>
                <span>{m.label}</span>
                <span>{m.value}</span>
              </li>
            ))}
          </ul>
        </div>
        <figure className="pwide klive">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={first.src} srcSet={boardSrcSet(first.src)} sizes={BOARD_SIZES} alt={first.alt} width={3840} height={2560} decoding="async" />
          <EmbedFrame
            src={page.live.src}
            title={page.live.title}
            pointer
            css={page.liveCss}
            className="kembed"
          />
        </figure>
      </div>
      <div className="pgal pboards">
        {rest.map((b) => (
          <figure className="pwide" key={b.src}>
            {/* The original board stays the largest candidate; smaller copies serve phones (src/lib/boards.ts). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.src} srcSet={boardSrcSet(b.src)} sizes={BOARD_SIZES} alt={b.alt} width={3840} height={2560} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
      <div className="psecs">
        {page.sections.map((s) => (
          <div key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
