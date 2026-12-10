// Pre-generates responsive AVIF and WebP files for every project image.
//
// Input:  assets/projects/<key>.(png|jpg|jpeg|webp)
// Output: public/img/<key>-<width>.(avif|webp)
//         src/generated/images.json  (sizes + srcsets, read by <ProjectImage>)
//
// Runs before `next dev` and `next build`. Files are only re-encoded when the
// source is newer than the output, so repeat runs are fast.
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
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
