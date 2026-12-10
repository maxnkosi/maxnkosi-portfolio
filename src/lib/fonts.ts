import localFont from "next/font/local";

// Inter, self-hosted: Latin subset, the two weights the design uses (300, 400).
// next/font preloads these and adds a size-adjusted fallback to avoid layout shift.
export const inter = localFont({
  src: [
    { path: "../fonts/inter-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});
