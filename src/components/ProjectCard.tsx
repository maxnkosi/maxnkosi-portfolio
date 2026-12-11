import type { Project } from "@/content/site";
import { designSvg } from "@/lib/design";
import { EmbedFrame } from "./EmbedFrame";
import { ProjectImage } from "./ProjectImage";

export function ProjectCard({ project }: { project: Project }) {
  const cls = ["card"];
  if (project.image) {
    cls.push("card--image");
    if (project.darkTop) cls.push("card--dark-top");
    if (project.darkBottom) cls.push("card--dark-bottom");
    if (project.darkenBlur) cls.push("card--darken-blur");
  }
  return (
    <article className={cls.join(" ")}>
      {project.image ? (
        <>
          <ProjectImage image={project.image} alt={project.imageAlt ?? ""} position={project.imagePosition} />
          {project.embed && (
            <EmbedFrame src={project.embed.src} title={project.embed.title} />
          )}
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className={`pbk pbk${n}`} aria-hidden="true" />
          ))}
          {project.explore && (
            <button type="button" className="xbtn">
              Explore
            </button>
          )}
        </>
      ) : (
        <div className="card-empty">[PROJECT IMAGE]</div>
      )}
      <div className="card-top">
        {project.wordmark ? (
          <h2
            className="card-title card-title--mark"
            dangerouslySetInnerHTML={{ __html: designSvg("brand", project.wordmark) }}
          />
        ) : (
          <h2 className="card-title">{project.name}</h2>
        )}
        <span className="card-category">{project.category ?? "[PROJECT CATEGORY]"}</span>
      </div>
      <div className="card-body">
        <div className={project.wordmark ? "card-head card-head--mark" : "card-head"}>
          <span className="card-role">{project.role}</span>
        </div>
        <div className="card-meta">
          <p>{project.summary}</p>
          <span>{project.year}</span>
        </div>
      </div>
    </article>
  );
}
