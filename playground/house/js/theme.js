// Usage: import { initThemeToggle } from "./theme.js"; initThemeToggle(document.querySelector("#theme-toggle"));
const COLORS = { dark: "#11150e", light: "#eef7f1" };

export function setTheme(t) {
  t = t === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", t);
  try { localStorage.setItem("theme", t); } catch { /* storage blocked */ }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", COLORS[t]);
  return t;
}

export function initThemeToggle(button) {
  if (!button) return;
  const sync = (t) => {
    // pressed = light theme on. The name stays fixed and keeps the visible text, so voice control
    // ("click Light / dark") and screen readers agree (WCAG 2.5.3 Label in Name).
    button.setAttribute("aria-pressed", String(t === "light"));
  };
  const cur = () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
  sync(cur());
  button.addEventListener("click", () => sync(setTheme(cur() === "light" ? "dark" : "light")));
}
