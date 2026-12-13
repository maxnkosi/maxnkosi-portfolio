import Link from "next/link";
import { MenuButton } from "@/components/Menu";
import { Band, DrawingColumns } from "@/components/Bands";
import { PaintedLogo } from "@/components/PaintedLogo";
import { RefractFilter } from "@/components/PauseOffscreen";
import { ProjectCard } from "@/components/ProjectCard";
import { Glow } from "@/components/ShaderBand";
import { contact, homeDescription, homeProjects, intro, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: site.title, description: homeDescription, path: "/" });

// SVG filter used by the card blur (gives the frosted strip a slight ripple).
const refractFilter = `<filter id="refract" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.018" numOctaves="2" seed="7" result="noise"><animate attributeName="baseFrequency" dur="14s" values="0.006 0.018;0.009 0.024;0.006 0.018" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="noise" scale="24" xChannelSelector="R" yChannelSelector="G"/></filter>`;

export default function Home() {
  return (
    <main id="main">
      <div className="stage">
        {/* Line drawings, pinned over the hero and intro */}
        <div className="rail" aria-hidden="true">
          <div className="rail-pin">
            <DrawingColumns labels={false} drawings hero />
          </div>
        </div>

        <header id="top" className="hero">
          <Band name="hero" hero drawings={false}>
            <div className="hero-bar">
              <PaintedLogo />
              <div className="hero-actions">
                <MenuButton />
              </div>
            </div>
          </Band>
        </header>

 <section id="intro" className="intro" aria-labelledby="intro-title">
            <Glow band="hero" from="bottom" className="glow glow--top" />
            <div className="intro-inner">
              <div className="intro-lead">
                <h1 id="intro-title" className="display">
                  {intro.headline}
                </h1>
              </div>
              <p className="intro-bio">{intro.bio}</p>
            </div>
          </section>
      </div>

      <RefractFilter html={refractFilter} watch="#work" />

      <section id="work" className="work" aria-label="Work">
        <ul className="work-grid work-grid--home">
          {homeProjects.map((p) => (
            <li key={p.name} style={{ display: "contents" }}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
        <div className="work-more">
          <Link href="/projects" className="button02" aria-label="View All Projects">
            <span className="button02_bg" aria-hidden="true">
              <span className="button02_bg-left"><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /></span>
              <span className="button02_bg-mid" />
              <span className="button02_bg-right"><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /><span className="button02_bg-pixel" /></span>
            </span>
            <span data-text="View All Projects" className="button02_inner">
              <span className="button02_text">View All Projects</span>
            </span>
          </Link>
        </div>
      </section>

      <section className="biglogo" aria-hidden="true">
        <PaintedLogo variant="loop" />
      </section>

      <div className="end">
        <section id="contact" className="contact" aria-labelledby="contact-title">
          <Glow band="footer" from="top" className="glow" />
          <div className="contact-inner">
            <h2 id="contact-title" className="display">
              {contact.headline}
            </h2>
            <p className="contact-line">{contact.line}</p>
            <ul className="contact-links">
              {contact.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} rel="me noopener" target="_blank">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/contact" className="ctab">
                  All contact details
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <footer className="footer">
          <Band name="footer" drawings>
            <div className="footer-meta">
              <span>{site.copyright}</span>
              <span>
                {site.handle} · {site.email}
              </span>
            </div>
          </Band>
        </footer>
      </div>
    </main>
  );
}
