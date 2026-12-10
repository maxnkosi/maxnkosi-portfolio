import { readFileSync } from "node:fs";
import path from "node:path";

// Reads SVG files exported from the design canvas (src/design/**). These are
// inlined into the HTML at build time so their CSS animations can run.
const DESIGN_DIR = path.join(process.cwd(), "src/design");
const cache = new Map<string, string>();

export function designSvg(kind: "icons" | "brand", name: string): string {
  const key = `${kind}/${name}`;
  let svg = cache.get(key);
  if (!svg) {
    svg = readFileSync(path.join(DESIGN_DIR, kind, `${name}.svg`), "utf8").trim();
    cache.set(key, svg);
  }
  return svg;
}
