import Link from "next/link";
import { Band } from "@/components/Bands";
import { Logo } from "@/components/Logo";
import { ProjectCard } from "@/components/ProjectCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { homeDescription, projects, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `All projects, ${site.name}`,
  description: homeDescription,
  path: "/projects",
});

// All projects page (canvas 1797059505-9033, section data-d="projects").
export default function AllProjects() {
  return (
    <main id="main" className="allp">
      <header className="hero">
        <Band name="allp" hero drawings>
          <div className="hero-bar">
            <Logo href="/" />
            <div className="hero-actions">
              <Link href="/contact" className="ctab">
                Contact
              </Link>
              <ThemeToggle />
            </div>
          </div>
        </Band>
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
