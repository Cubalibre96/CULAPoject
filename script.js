// Smooth scroll per i link della navbar (e altri link con data-scroll)
// Nota: rispetta prefers-reduced-motion e non forza animazioni.
function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
}

function setupSmoothScroll() {
  const links = document.querySelectorAll("a[data-scroll]");

  links.forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href") || "";
      if (!href.startsWith("#")) return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });
  });
}

// Dark mode toggle: aggiunge/rimuove la class "dark" su <html>
// Salva la preferenza in localStorage.
function setupThemeToggle() {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");

  if (!btn) return;

  const saved = localStorage.getItem("theme"); // "dark" | "light" | null
  const systemPrefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
  const shouldUseDark = saved ? saved === "dark" : systemPrefersDark;

  root.classList.toggle("dark", shouldUseDark);
  btn.setAttribute("aria-pressed", String(shouldUseDark));

  btn.addEventListener("click", () => {
    const isDark = root.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    btn.setAttribute("aria-pressed", String(isDark));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupSmoothScroll();
  setupThemeToggle();
});

