import type { Project } from "@/content/site";
import { designSvg } from "@/lib/design";
import Link from "next/link";
import { CardLink } from "./CardLink";
import { EmbedFrame } from "./EmbedFrame";
import { ProjectImage } from "./ProjectImage";

export function ProjectCard({ project }: { project: Project }) {
  const cls = ["card"];
  if (project.image) {
    cls.push("card--image");
    if (project.darkTop) cls.push("card--dark-top");
    if (project.darkBottom) cls.push("card--dark-bottom");
    if (project.darkenBlur) cls.push("card--darken-blur");
    if (project.tallBlur) cls.push("card--tall-blur");
  }
  if (project.href) cls.push("pcard");
  if (project.embed?.ownChrome) cls.push("card--own");
  const chrome = !project.embed?.ownChrome;
  const inner = (
    <>
      {project.image ? (
        <>
          <ProjectImage
            image={project.image}
            alt={project.imageAlt ?? ""}
            position={project.imagePosition}
          />
          {project.embed && (
            <EmbedFrame
              src={project.embed.src}
              title={project.embed.title}
              href={project.href}
              pass={project.embed.pass}
              css={project.embed.css}
              titleLogo={project.embed.titleLogo}
              intercept={project.embed.ownChrome}
            />
          )}
          {chrome &&
            [1, 2, 3, 4].map((n) => (
              <div key={n} className={`pbk pbk${n}`} aria-hidden="true" />
            ))}
          {project.explore &&
            (project.href ? (
              <Link
                href={project.href}
                className="xbtn"
                aria-label={`Explore ${project.name}`}
              >
                Explore
              </Link>
            ) : (
              <button type="button" className="xbtn">
                Explore
              </button>
            ))}
        </>
      ) : (
        <div className="card-empty">[PROJECT IMAGE]</div>
      )}
      {!chrome && (
        <h2 className="visually-hidden">
          {/* Keyboard route to the page when the card has no visible Explore button. */}
          {project.href && !project.explore ? (
            <Link href={project.href} className="card-skip">{project.name}</Link>
          ) : (
            project.name
          )}
        </h2>
      )}
      {chrome && project.href && !project.explore && (
        /* Keyboard route to the page: the card itself opens it on click (canvas 1797084639-5550). */
        <Link href={project.href} className="card-skip visually-hidden">
          Open {project.name}
        </Link>
      )}
      {chrome && (
        <>
          <div className="card-top">
            {project.wordmark ? (
              <h2
                className="card-title card-title--mark"
                dangerouslySetInnerHTML={{
                  __html: designSvg("brand", project.wordmark),
                }}
              />
            ) : (
              <h2 className="card-title">{project.name}</h2>
            )}
            <span className="card-category">
              {project.category ?? "[PROJECT CATEGORY]"}
            </span>
          </div>
          <div className="card-body">
            <div
              className={
                project.wordmark ? "card-head card-head--mark" : "card-head"
              }
            >
              <span className="card-role">{project.role}</span>
            </div>
            <div className="card-meta">
              <p>{project.summary}</p>
              <span>{project.year}</span>
            </div>
          </div>
        </>
      )}
    </>
  );
  return project.href ? (
    <CardLink href={project.href} className={cls.join(" ")}>
      {inner}
    </CardLink>
  ) : (
    <article className={cls.join(" ")} data-soon="">
      {inner}
      <span className="soon-pill">Coming soon</span>
    </article>
  );
}
