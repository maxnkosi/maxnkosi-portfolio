"use client";

/**
 * Light / dark switch. The label shows the theme you would switch to; which
 * label is visible is handled in CSS, so the server HTML is always correct.
 */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  };
  return (
    <button type="button" className="toggle" onClick={toggle}>
      <span className="to-light">
        Light<span className="visually-hidden"> mode</span>
      </span>
      <span className="to-dark">
        Dark<span className="visually-hidden"> mode</span>
      </span>
    </button>
  );
}
