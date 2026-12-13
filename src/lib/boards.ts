// Srcset for a project board. The original 3840px file (public/projects/...) is
// unchanged and stays the largest candidate; the smaller copies are made by
// scripts/build-images.mjs (BOARD_WIDTHS there must match WIDTHS here).
const WIDTHS = [800, 1200, 1600, 2400];

/** Boards span the content width on every screen. */
export const BOARD_SIZES = "100vw";

/** "/projects/audi/x.webp" -> "/img/boards/audi/x-800.webp 800w, ..., /projects/audi/x.webp 3840w" */
export function boardSrcSet(src: string, originalWidth = 3840): string {
  const m = src.match(/^\/projects\/([^/]+)\/([^/]+)\.webp$/);
  if (!m) return `${src} ${originalWidth}w`;
  const [, project, name] = m;
  return [...WIDTHS.map((w) => `/img/boards/${project}/${name}-${w}.webp ${w}w`), `${src} ${originalWidth}w`].join(", ");
}
