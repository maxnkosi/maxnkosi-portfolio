import { notFound } from "next/navigation";
import Link from "next/link";
import { BackLink } from "@/components/BackLink";
import { MenuButton } from "@/components/Menu";
import { Drawing } from "@/components/Drawing";
import { Logo } from "@/components/Logo";
import { ProjectImage } from "@/components/ProjectImage";
import { audiPage, disciplines, projects, site } from "@/content/site";
import { designSvg } from "@/lib/design";
import { pageMetadata } from "@/lib/metadata";

type Params = { discipline: string };

// Related cards: four per row, two under 720px.
const REL = "(max-width: 720px) 50vw, 25vw";

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return disciplines.map((d) => ({ discipline: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { discipline } = await params;
  const d = disciplines.find((x) => x.slug === discipline);
  if (!d) return {};
  return pageMetadata({ title: `${d.title}, ${site.name}`, description: d.description, path: `/${d.slug}` });
}

export default async function DisciplinePage({ params }: { params: Promise<Params> }) {
  const { discipline } = await params;
  const d = disciplines.find((x) => x.slug === discipline);
  if (!d) notFound();
  // Related projects row (canvas 1797059210-e3f7), drawn from the work cards.
  const related = (Array.isArray(d.projects) ? d.projects : [])
    .map((n) => projects.find((p) => p.name === n))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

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
        <div>
          <Drawing name={d.drawing} label={`${d.title} line drawing`} />
        </div>
        <div className="dtext">
          <h1 className="display">{d.title}</h1>
          <p>{d.description}</p>
          <ol className="dlist">
            {d.practices.map((p, i) => (
              <li key={p}>
                <span>{p}</span>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              </li>
            ))}
          </ol>
          <div>
            <h2 className="dsmall dtools-label">Tools</h2>
            <ul className="dtools">
              {d.tools.map((t) => (
                <li key={t.name} title={t.name}>
                  <span dangerouslySetInnerHTML={{ __html: designSvg("icons", t.icon) }} style={{ display: "contents" }} />
                  {t.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <div className="drel">
          <h2 className="drelh">Related projects</h2>
          <div className="drelg">
            {related.map((p) => {
              const inner = (
                <>
                  <div className="drci">
                    {p.image ? (
                      <ProjectImage image={p.image} alt="" className="drcimg" sizes={REL} />
                    ) : (
                      <span className="drph">[PROJECT IMAGE]</span>
                    )}
                    {!p.href && <span className="soon-pill">Coming soon</span>}
                  </div>
                  <div className="drct">
                    <span>{p.href === `/projects/${audiPage.slug}` ? audiPage.title : p.name}</span>
                    <span>{p.category}</span>
                  </div>
                </>
              );
              return p.href ? (
                <Link key={p.name} href={p.href} className="drc pcard">
                  {inner}
                </Link>
              ) : (
                <div key={p.name} className="drc" data-soon="">
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </main>
  );
}
