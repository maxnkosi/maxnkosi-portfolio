import { BackLink } from "@/components/BackLink";
import { MenuButton } from "@/components/Menu";
import { Logo } from "@/components/Logo";
import { kudusurePage as page, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${page.title}, ${site.name}`,
  description: page.lead,
  path: `/projects/${page.slug}`,
});

// Mirrors the KUDUSURE project page in the design canvas (version 1797064524-f2bf).
export default function KudusurePage() {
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
      <div className="pgal pboards">
        {page.boards.map((b) => (
          <figure className="pwide" key={b.src}>
            {/* Boards ship unchanged (no resizing or re-encoding), so a plain img. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.src} alt={b.alt} width={3840} height={2560} loading="lazy" decoding="async" />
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
