import { notFound } from "next/navigation";
import { BOARD_SIZES, boardSrcSet } from "@/lib/boards";
import { BackLink } from "@/components/BackLink";
import { Logo } from "@/components/Logo";
import { MenuButton } from "@/components/Menu";
import { LiveBoard } from "@/components/LiveBoard";
import { LiveStage } from "@/components/LiveStage";
import { designSvg } from "@/lib/design";
import { ProjectImage } from "@/components/ProjectImage";
import { projectPageExtras, projectPageSections, projects, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

const pages = projects.filter((p) => p.slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map((p) => ({ slug: p.slug! }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = pages.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({ title: `${p.name}, ${site.name}`, description: `${p.name}: ${p.category ?? ""}`, path: `/projects/${slug}` });
}

// Generic project page, one template for the card-only projects (canvas 1797084639-5550 and 1797092859-ce0c, section.pgen).
// Everything comes from the project's card or is a placeholder.
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = pages.find((x) => x.slug === slug);
  if (!p) notFound();
  const extra = projectPageExtras[slug] ?? {};
  const meta = [
    { label: "Category", value: p.category ?? "[PROJECT CATEGORY]" },
    { label: "Scope", value: extra.scope ?? "[SCOPE]" },
    { label: "Role", value: p.role },
    { label: "Year", value: p.year },
  ];
  const top = (
    <div className="dtop">
      <Logo href="/" />
      <div className="dtr">
        <BackLink />
        <MenuButton />
      </div>
    </div>
  );
  const title = (
    <div>
      <h1>{p.name}</h1>
      <p className="plead">{p.lead ?? p.summary}</p>
    </div>
  );
  const metaList = (
    <ul className="pmeta">
      {meta.map((m) => (
        <li key={m.label}>
          <span>{m.label}</span>
          <span>{m.value}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <main id="main" className="dpage ppage pgen" data-d={slug}>
      {extra.stage?.hero ? (
        <div className="phero">
          <LiveStage src={extra.stage.src} title={extra.stage.title} css={extra.stage.css} pill={extra.stage.pill} />
          {top}
          <div>
            <h1 className="pmark" aria-label={p.name} dangerouslySetInnerHTML={{ __html: designSvg("brand", extra.stage.hero.wordmark) }} />
            <p className="pline">{extra.stage.hero.line}</p>
            <p className="plead">{p.lead ?? p.summary}</p>
            {metaList}
          </div>
        </div>
      ) : (
        <>
          {top}
          <div className="phead">
            {title}
            {metaList}
          </div>
          {extra.stage && (
            <div>
              <LiveStage src={extra.stage.src} title={extra.stage.title} css={extra.stage.css} pill={extra.stage.pill} />
              {extra.stage.hint && <p className="phint">{extra.stage.hint}</p>}
            </div>
          )}
        </>
      )}
      {extra.boards ? (
        <div className="pgal pboards">
          {extra.boards.map((b) => b.live ? (
            <LiveBoard key={b.src} src={b.src} alt={b.alt} live={b.live} />
          ) : (
            <figure className="pwide" key={b.src}>
              {/* The original board stays the largest candidate; smaller copies serve phones (src/lib/boards.ts). */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.src} srcSet={boardSrcSet(b.src)} sizes={BOARD_SIZES} alt={b.alt} width={3840} height={b.height ?? 2560} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      ) : (
        <>
          {p.image ? (
            <figure className="pcover">
              <ProjectImage
                image={p.image}
                alt={p.imageAlt ?? ""}
                position={p.imagePosition}
                priority
                sizes="(max-width: 720px) calc(100vw - 40px), 640px"
                className="pcover-media"
              />
            </figure>
          ) : (
            <figure className="pcover pcph">
              <span>[PROJECT IMAGE]</span>
            </figure>
          )}
          <div className="pgal">
            <figure className="pcph pwideph">
              <span>[PROJECT IMAGES]</span>
            </figure>
          </div>
        </>
      )}
      <div className="psecs">
        {(extra.sections ?? projectPageSections).map((s) => (
          <div key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
