# maxnkosi-portfolio

Personal portfolio for [maxnkosi.com](https://maxnkosi.com).

## What this is

- Next.js 16 (App Router) and TypeScript.
- `output: 'export'` in `next.config.ts`: the site is plain static files. There are no server functions, API routes or runtime image optimisation.
- Built to the design canvas **"Max Nkosi site concept: Design Generalist" (Dec 9 2026)**. The canvas is the single source of truth: make design changes in the canvas first, then update the code to match.
- All copy lives in `src/content/site.ts`. Text in `[SQUARE BRACKETS]` is a placeholder from the design; replace it there once the design has the real copy.

## Local setup

Requires Node 20.9 or newer.

```sh
npm install
npm run dev         # generates images, then starts next dev on http://localhost:3000
npm run build       # generates images, then writes the static site to ./out
npm run typecheck   # tsc --noEmit
npm run preview     # serves ./out locally (run build first)
```

`npm run images` runs the image step on its own.

## Project structure

```
assets/projects/          Source project images (one file per project)
public/
  drawings/               The 5 animated line drawings, loaded client-side to keep HTML small
  img/                    Generated AVIF/WebP project images (gitignored)
  _headers                Cloudflare Pages security and cache headers
  og.png, icon.png, apple-touch-icon.png, logo.svg
scripts/
  build-images.mjs        Project images -> public/img + src/generated/images.json
  make-brand-assets.cjs   Renders og.png and the icons (needs Playwright)
src/
  app/
    page.tsx              Home: hero band, intro, work grid, contact, footer band
    [discipline]/page.tsx One static page per discipline (5 pages, from site.ts)
    not-found.tsx         404 page
    layout.tsx            <html>, theme script, Person JSON-LD
    sitemap.ts            /sitemap.xml
    robots.ts             /robots.txt
  components/             Bands, Drawing, Logo, ProjectCard, ProjectImage, ShaderBand, ThemeToggle
  content/site.ts         All copy, projects and disciplines
  design/
    icons/                Tool icons, SVGs exported from the canvas, inlined at build
    brand/                Project wordmarks, SVGs exported from the canvas, inlined at build
  fonts/                  Self-hosted Inter 300/400, Latin subset (next/font/local, preloaded)
  generated/              images.json manifest (gitignored, written by build-images.mjs)
  lib/                    design.ts (SVG loader), fonts.ts, metadata.ts
  styles/
    tokens.css            Design tokens
    globals.css           Layout and components
    drawings.css          Line drawing animations
```

## Adding a project

Change the design first, then follow it here.

1. Put the image in `assets/projects/<key>.png` (`.jpg`, `.jpeg` and `.webp` also work). Use at least 1920px wide so 2x screens stay sharp; smaller images are never upscaled.
2. Add an entry to `projects` in `src/content/site.ts`:

   ```ts
   {
     name: "Project name",
     role: "Sole product designer",
     summary: "One line about the project.",
     year: "2026",
     image: "<key>",                 // file name without extension
     imageAlt: "What the image shows", // required for accessibility
     imagePosition: "center top",    // optional, CSS object-position in the 4:3 card
     wordmark: "<file>",             // optional, src/design/brand/<file>.svg, shown instead of the name
   },
   ```

3. Run `npm run build` (or `npm run dev`).

`scripts/build-images.mjs` reads every image in `assets/projects/` and writes AVIF and WebP files at 480, 720, 960, 1280, 1600 and 1920px wide (only widths below the original, plus the original width) to `public/img/`. It also writes `src/generated/images.json` with each image's width and height, which `ProjectImage` uses so the browser reserves space and nothing shifts while loading. Files are only re-encoded when the source is newer.

The grid is 2 per row on desktop and 1 per row under 720px, as designed. A project without an `image` shows the `[PROJECT IMAGE]` placeholder card.

## Design tokens and theme

- Colour, type, spacing, shape and motion tokens are CSS custom properties in `src/styles/tokens.css`, taken from the canvas.
- Dark is the default. Light is set with `data-theme="light"` on `<html>`.
- The theme toggle saves the choice in `localStorage` (`theme`). A small inline script in `layout.tsx` applies it before first paint, so there is no flash.

## Motion and accessibility

- With `prefers-reduced-motion: reduce`, the line drawings show complete and still, and the shader renders one still frame.
- The shader also falls back to a still frame on devices without GPU acceleration (software WebGL) and on devices that render frames too slowly (over ~50ms). It only animates while on screen.
- Visible focus states on links and buttons, a skip link, and full keyboard navigation (discipline panes are links).
- Images carry `imageAlt`; decorative SVGs and canvases are `aria-hidden`.

## SEO

- Per-page title, description and canonical URL (on `https://maxnkosi.com`) via `src/lib/metadata.ts`.
- Open Graph and Twitter card image: `public/og.png` (1200x630). Regenerate it, with the icons, using `node scripts/make-brand-assets.cjs`. This needs Playwright with Chromium, which is not a project dependency (for example `npx playwright install chromium` with `playwright` installed). Re-run only when the logo, headline or colours change.
- `/sitemap.xml` (home and the 5 discipline pages) and `/robots.txt` are generated at build.
- Person JSON-LD in `src/app/layout.tsx`.

## Deployment

Hosted on Cloudflare Pages, project `maxnkosi-portfolio`, free tier. Build output directory: `out`.

### Current method: Direct Upload

```sh
npm run build
npx wrangler pages deploy out --project-name maxnkosi-portfolio --branch <branch>
```

- A deploy with `--branch main` is the production deployment.
- Any other branch gets a preview URL: `https://<branch>.maxnkosi-portfolio.pages.dev`.
- Authentication: set `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` (an API token with the "Cloudflare Pages: Edit" permission), or run `npx wrangler login`.

### Optional: Git integration

Connect the GitHub repo in the Cloudflare dashboard (Workers & Pages > project > Settings > Builds) with:

- Build command: `npm run build`
- Build output directory: `out`
- Node version: 22

### Headers

`public/_headers` is copied into `out/` and sets security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) and cache headers (`/_next/static/*` immutable for a year, `/img/*` a week, drawings and logo a day).

### Custom domain

`maxnkosi.com` and `www.maxnkosi.com` are **not attached yet**. The plan, once Max approves the preview:

1. Attach both as custom domains on the Pages project.
2. Replace the old Framer DNS records.
3. Redirect `www` to the apex domain.
4. Turn on Always Use HTTPS.

No DNS change happens without Max's approval.

## Limits

- No single file over 25 MB (Cloudflare Pages limit).
- Long videos must sit behind a click-to-load poster, not autoplay.
