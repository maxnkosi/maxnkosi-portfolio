import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";
import { ShaderBand } from "@/components/ShaderBand";
import { ThemeToggle } from "@/components/ThemeToggle";
import { homeDescription, projects, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `All projects, ${site.name}`,
  description: homeDescription,
  path: "/projects",
});

// All projects page (canvas 1797059505-9033 and 1797059896-3bda, 1797060075-cf7e, 1797060095-10a4, 1797060149-1395, 1797060226-5bf0, 1797060972-bd15, 1797061061-d733, section data-d="projects").
export default function AllProjects() {
  return (
    <main id="main" className="allp">
      <header className="hero">
        {/* Half-height hero: shader and top bar only (canvas 1797059896-3bda, 1797059997-f08a, 1797060095-10a4, 1797060149-1395, 1797060226-5bf0: one full-width glass, no dividers) */}
        <div className="band band--hero band--short">
          <ShaderBand name="allp" glass={1} dividers={false} />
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

      <ProjectsBrowser
        items={projects.map((p) => ({ key: p.name, cats: p.cats ?? [], card: <ProjectCard project={p} /> }))}
      />
    </main>
  );
}
