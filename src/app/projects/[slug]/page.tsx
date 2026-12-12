import { notFound } from "next/navigation";
import { BackLink } from "@/components/BackLink";
import { Logo } from "@/components/Logo";
import { MenuButton } from "@/components/Menu";
import { ProjectImage } from "@/components/ProjectImage";
import { projectPageSections, projects, site } from "@/content/site";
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

// Generic project page, one template for the card-only projects (canvas 1797084639-5550, section.pgen).
// Everything comes from the project's card or is a placeholder.
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = pages.find((x) => x.slug === slug);
  if (!p) notFound();
  const meta = [
    { label: "Category", value: p.category ?? "[PROJECT CATEGORY]" },
    { label: "Scope", value: "[SCOPE]" },
    { label: "Role", value: p.role },
    { label: "Year", value: p.year },
  ];
  return (
    <main id="main" className="dpage ppage pgen">
      <div className="dtop">
        <Logo href="/" />
        <div className="dtr">
          <BackLink />
          <MenuButton />
        </div>
      </div>
      <div className="phead">
        <div>
          <h1>{p.name}</h1>
          <p className="plead">{p.summary}</p>
        </div>
        <ul className="pmeta">
          {meta.map((m) => (
            <li key={m.label}>
              <span>{m.label}</span>
              <span>{m.value}</span>
            </li>
          ))}
        </ul>
      </div>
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
      <div className="psecs">
        {projectPageSections.map((s) => (
          <div key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
