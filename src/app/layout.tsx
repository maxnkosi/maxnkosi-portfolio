import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { inter } from "@/lib/fonts";
import { metadataBase } from "@/lib/metadata";
import { MenuPanel } from "@/components/Menu";
import { FloatingScrollbar } from "@/components/FloatingScrollbar";
import { StickyNav } from "@/components/StickyNav";
import { SITE_URL, contactPage, homeDescription, site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase,
  title: site.title,
  description: homeDescription,
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "64x64" }],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0e" },
    { media: "(prefers-color-scheme: light)", color: "#f3f4f4" },
  ],
};

// Applies a saved theme before first paint, so there is no flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.jobTitle,
  url: SITE_URL,
  image: `${SITE_URL}/about/max-photo.webp`,
  address: { "@type": "PostalAddress", addressLocality: "Johannesburg", addressCountry: "ZA" },
  email: "mailto:max@maxnkosi.com",
  // Every public profile on the contact page, LinkedIn included.
  sameAs: contactPage.rows.flatMap((r) => (r.href?.startsWith("https://") ? [r.href] : [])),
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: SITE_URL,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="root">
          <MenuPanel />
          <StickyNav />
          <FloatingScrollbar />
          {children}
        </div>
      </body>
    </html>
  );
}
