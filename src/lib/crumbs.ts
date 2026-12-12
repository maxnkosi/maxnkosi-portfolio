// Invisible breadcrumb (canvas 1797061261-85ba). Every forward navigation
// pushes the page being left, with its scroll, onto a stack kept in
// sessionStorage. Back pops it and returns to that page at its scroll.
export type Crumb = { path: string; y: number };
const KEY = "mx-crumbs";

export function readCrumbs(): Crumb[] {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}
export function writeCrumbs(s: Crumb[]) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
}
export const hasCrumbs = () => readCrumbs().length > 0;

// Set by the Back button when the stack is empty: home opens at the top.
export const nav = { homeTop: false };
