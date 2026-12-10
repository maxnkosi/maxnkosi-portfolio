import type { Project } from "@/content/site";
import { designSvg } from "@/lib/design";
import { ProjectImage } from "./ProjectImage";

export function ProjectCard({ project }: { project: Project }) {
  const hasImage = Boolean(project.image);
  return (
    <article className={hasImage ? "card card--image" : "card"}>
      {project.image ? (
        <>
          <ProjectImage image={project.image} alt={project.imageAlt ?? ""} position={project.imagePosition} />
          <div className="card-blur" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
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
