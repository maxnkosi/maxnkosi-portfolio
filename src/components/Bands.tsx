import Link from "next/link";
import { disciplines } from "@/content/site";
import { Drawing } from "./Drawing";
import { ShaderBand } from "./ShaderBand";

/** Five transparent links over the shader, one per discipline. */
function Panes() {
  return (
    <nav className="panes" aria-label="Disciplines">
      {disciplines.map((d) => (
        <Link key={d.slug} href={`/${d.slug}`} className="pane" aria-label={`Open ${d.title}`}>
          <span className="pane-shade" />
        </Link>
      ))}
    </nav>
  );
}

/** One column per discipline: its label and, optionally, its line drawing.
 *  hero: the hero stage, which has its own Brand design (canvas 1797095654-7613) and Product design
 *  (canvas 1797096216-ab23) drawings. */
export function DrawingColumns({ labels, drawings, hero = false }: { labels: boolean; drawings: boolean; hero?: boolean }) {
  return (
    <div className={labels ? "cols cols--labels" : "cols"} aria-hidden="true">
      {disciplines.map((d) => (
        <div className="col" key={d.slug}>
          {labels && <span className="col-label">{d.title}</span>}
          {drawings && <Drawing name={(hero && d.heroDrawing) || d.drawing} />}
        </div>
      ))}
    </div>
  );
}

/** Shader band with clickable discipline columns. Used in the hero and the footer. */
export function Band({
  name,
  hero = false,
  drawings,
  children,
}: {
  name: string;
  hero?: boolean;
  drawings: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={hero ? "band band--hero" : "band"}>
      <ShaderBand name={name} />
      <Panes />
      <DrawingColumns labels drawings={drawings} />
      {children}
    </div>
  );
}
