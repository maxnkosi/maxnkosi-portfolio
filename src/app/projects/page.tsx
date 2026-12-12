import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ProjectCard } from "@/components/ProjectCard";
import { ShaderBand } from "@/components/ShaderBand";
import { ThemeToggle } from "@/components/ThemeToggle";
import { homeDescription, projects, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `All projects, ${site.name}`,
  description: homeDescription,
  path: "/projects",
});

// All projects page (canvas 1797059505-9033 and 1797059896-3bda, section data-d="projects").
export default function AllProjects() {
  return (
    <main id="main" className="allp">
      <header className="hero">
        {/* Plain fluid hero: shader and top bar only (canvas 1797059896-3bda) */}
        <div className="band band--hero band--plain">
          <ShaderBand name="allp" glass={0} />
          <div className="hero-bar">
            <Logo href="/" />
            <div className="hero-actions">
              <Link href="/contact" className="ctab">
                Contact
              </Link>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="allpin">
        <h1 className="display">All projects.</h1>
        <p>{projects.length} projects</p>
      </div>

      <section className="allpg" aria-label="Projects">
        <ul className="work-grid">
          {projects.map((p) => (
            <li key={p.name} style={{ display: "contents" }}>
              <ProjectCard project={p} noEmbed />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
