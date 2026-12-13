// Pre-generates responsive AVIF and WebP files for every project image.
//
// Input:  assets/projects/<key>.(png|jpg|jpeg|webp)
// Output: public/img/<key>-<width>.(avif|webp)
//         src/generated/images.json  (sizes + srcsets, read by <ProjectImage>)
//
// Runs before `next dev` and `next build`. Files are only re-encoded when the
// source is newer than the output, so repeat runs are fast.
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "assets/projects");
const OUT = path.join(ROOT, "public/img");
const MANIFEST = path.join(ROOT, "src/generated/images.json");

// Card widths on screen run from ~320px (phone) to ~920px (1920 desktop, two
// per row); the larger steps cover 2x screens.
const WIDTHS = [480, 720, 960, 1280, 1600, 1920];
const FORMATS = {
  avif: (img) => img.avif({ quality: 55, effort: 6 }),
  webp: (img) => img.webp({ quality: 78, effort: 5 }),
};

async function newer(src, out) {
  try {
    const [a, b] = await Promise.all([stat(src), stat(out)]);
    return a.mtimeMs > b.mtimeMs;
  } catch {
    return true;
  }
}

await mkdir(OUT, { recursive: true });
await mkdir(path.dirname(MANIFEST), { recursive: true });

const manifest = {};
const files = (await readdir(SRC)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort();

for (const file of files) {
  const key = file.replace(/\.[^.]+$/, "");
  const input = path.join(SRC, file);
  const { width, height } = await sharp(input).metadata();
  // Never upscale: keep the steps below the original, plus the original width.
  const widths = [...new Set([...WIDTHS.filter((w) => w < width), width])];
  const entry = { width, height, sources: {} };

  for (const [format, encode] of Object.entries(FORMATS)) {
    entry.sources[format] = [];
    for (const w of widths) {
      const name = `${key}-${w}.${format}`;
      const out = path.join(OUT, name);
      if (await newer(input, out)) {
        await encode(sharp(input).resize({ width: w, withoutEnlargement: true })).toFile(out);
      }
      entry.sources[format].push({ w, src: `/img/${name}` });
    }
  }
  manifest[key] = entry;
  console.log(`images: ${key} (${width}x${height}) -> ${widths.join(", ")}`);
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");

// Project boards (public/projects/<project>/*.webp, Max's 3840px originals) stay
// untouched and are still served to large screens. Smaller WebP copies go to
// public/img/boards/<project>/<name>-<width>.webp for phones and laptops; see
// src/lib/boards.ts for the matching srcset.
const BOARDS = path.join(ROOT, "public/projects");
const BOARD_OUT = path.join(ROOT, "public/img/boards");
const BOARD_WIDTHS = [800, 1200, 1600, 2400];

for (const project of (await readdir(BOARDS, { withFileTypes: true })).filter((d) => d.isDirectory())) {
  const dir = path.join(BOARDS, project.name);
  const outDir = path.join(BOARD_OUT, project.name);
  await mkdir(outDir, { recursive: true });
  const boards = (await readdir(dir)).filter((f) => f.endsWith(".webp")).sort();
  for (const file of boards) {
    const input = path.join(dir, file);
    for (const w of BOARD_WIDTHS) {
      const out = path.join(outDir, file.replace(/\.webp$/, `-${w}.webp`));
      if (await newer(input, out)) {
        await sharp(input).resize({ width: w, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(out);
      }
    }
  }
  console.log(`boards: ${project.name} (${boards.length}) -> ${BOARD_WIDTHS.join(", ")} + original`);
}

// Logo loop (public/logo-loop.svg, regenerated from the design canvas): its
// embedded PNGs are re-encoded as WebP (the photo at q90, the tiny pixel-art
// images lossless) so the file is ~40% lighter with the same look. Written to
// public/img/logo-loop.<hash>.svg (content-hashed, so it can be cached for
// good) and named in src/generated/logos.json for <PaintedLogo>.
const LOGOS = { loop: "logo-loop.svg", hero: "logo-paint.svg" };
const logoManifest = {};
for (const [key, file] of Object.entries(LOGOS)) {
  let svg = await readFile(path.join(ROOT, "public", file), "utf8");
  const before = svg.length;
  const pngs = [...new Set(svg.match(/data:image\/png;base64,[A-Za-z0-9+/=]+/g) ?? [])];
  for (const uri of pngs) {
    const png = Buffer.from(uri.slice(uri.indexOf(",") + 1), "base64");
    const { width } = await sharp(png).metadata();
    // Small images are pixel art drawn with image-rendering:pixelated: keep every pixel.
    const webp = await sharp(png)
      .webp(width <= 300 ? { lossless: true, effort: 6 } : { quality: 90, alphaQuality: 100, effort: 6 })
      .toBuffer();
    if (webp.length < png.length) svg = svg.split(uri).join(`data:image/webp;base64,${webp.toString("base64")}`);
  }
  const hash = createHash("sha256").update(svg).digest("hex").slice(0, 10);
  const name = `${file.replace(/\.svg$/, "")}.${hash}.svg`;
  await writeFile(path.join(OUT, name), svg);
  logoManifest[key] = `/img/${name}`;
  console.log(`logos: ${file} ${Math.round(before / 1024)} KB -> ${Math.round(svg.length / 1024)} KB (${name})`);
}
await writeFile(path.join(ROOT, "src/generated/logos.json"), JSON.stringify(logoManifest, null, 2) + "\n");
