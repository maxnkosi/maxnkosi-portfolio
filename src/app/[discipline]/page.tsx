import { notFound } from "next/navigation";
import Link from "next/link";
import { Drawing } from "@/components/Drawing";
import { Logo } from "@/components/Logo";
import { disciplines, site } from "@/content/site";
import { designSvg } from "@/lib/design";
import { pageMetadata } from "@/lib/metadata";

type Params = { discipline: string };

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

  return (
    <main id="main" className="dpage">
      <div className="dtop">
        <Logo href="/" />
        <Link href="/" className="dback">
          Back
        </Link>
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
          <p className="dsmall">
            {typeof d.projects === "string" ? (
              d.projects
            ) : (
              <>
                Projects: <span className="dfg">{d.projects.join(", ")}</span>
              </>
            )}
          </p>
        </div>
      </div>
    </main>
  );
}
