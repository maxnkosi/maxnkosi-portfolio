import { BackLink } from "@/components/BackLink";
import { MenuButton } from "@/components/Menu";
import { Logo } from "@/components/Logo";
import { contactPage, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `Contact, ${site.name}`,
  description: `${contactPage.line} Email, phone and social links for Max Nkosi.`,
  path: "/contact",
});

// Mirrors the contact page in the design canvas (version 1796992594-e133).
export default function ContactPage() {
  return (
    <main id="main" className="dpage">
      <div className="dtop">
        <Logo href="/" />
        <div className="dtr">
          <BackLink />
          <MenuButton />
        </div>
      </div>
      <div className="dbody">
        <div className="dtext">
          <h1 className="display">{contactPage.headline}</h1>
          <p>{contactPage.line}</p>
        </div>
        <ul className="dlist clist">
          {contactPage.rows.map((r) => (
            <li key={r.label}>
              <span>{r.label}</span>
              <span>
                {r.href ? (
                  r.href.startsWith("http") ? (
                    <a href={r.href} rel="me noopener" target="_blank">
                      {r.value}
                    </a>
                  ) : (
                    <a href={r.href}>{r.value}</a>
                  )
                ) : (
                  r.value
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
