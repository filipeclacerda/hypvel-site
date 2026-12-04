// Tema claro ou escuro. Carrega no <head>, antes da página aparecer, para não
// piscar o tema errado. Sem escolha salva, segue o sistema de quem visita.
(function () {
  const root = document.documentElement;
  const key = "tema";
  const system = matchMedia("(prefers-color-scheme: light)");
  const colors = { light: "#f6f6fb", dark: "#07080c" };

  let saved = null;
  try {
    saved = localStorage.getItem(key);
  } catch {
    saved = null;
  }

  function current() {
    if (saved === "light" || saved === "dark") return saved;
    return system.matches ? "light" : "dark";
  }

  function apply() {
    const theme = current();
    root.setAttribute("data-theme", theme);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", colors[theme]);

    const button = document.querySelector("[data-theme-toggle]");
    if (button) {
      button.setAttribute(
        "aria-label",
        theme === "light" ? "Usar o tema escuro" : "Usar o tema claro",
      );
    }
  }

  apply();

  system.addEventListener("change", apply);

  document.addEventListener("DOMContentLoaded", function () {
    apply();
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    button.addEventListener("click", function () {
      saved = current() === "light" ? "dark" : "light";
      try {
        localStorage.setItem(key, saved);
      } catch {
        // Sem armazenamento: o tema vale só nesta visita.
      }
      apply();
    });
  });
})();
