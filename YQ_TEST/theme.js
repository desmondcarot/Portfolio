"use strict";

// Loaded synchronously in <head> so the saved theme applies before first paint.
(function () {
  const key = "youthquake-theme";
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const colors = { light: root.dataset.lightColor || "#f6f7f4", dark: root.dataset.darkColor || "#12131a" };

  function stored() {
    try {
      const value = localStorage.getItem(key);
      return value === "dark" || value === "light" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function apply(theme) {
    root.dataset.theme = theme;
    root.dataset.bsTheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = colors[theme];
    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      button.setAttribute("aria-pressed", String(theme === "dark"));
    });
  }

  apply(stored() || (media.matches ? "dark" : "light"));

  media.addEventListener("change", event => {
    if (!stored()) apply(event.matches ? "dark" : "light");
  });

  document.addEventListener("DOMContentLoaded", () => {
    apply(root.dataset.theme);
    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      button.addEventListener("click", () => {
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(key, next);
        } catch (error) {
          console.error("Could not save theme preference:", error);
        }
        apply(next);
      });
    });
  });
})();
