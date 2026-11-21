// Navegación móvil y pequeños detalles de interfaz.
(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");

  if (toggle && nav) {
    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      nav.classList.remove("is-open");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
      nav.classList.toggle("is-open", !isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener("pointerdown", (event) => {
      if (toggle.getAttribute("aria-expanded") === "true" && !event.target.closest(".site-header")) {
        closeMenu();
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 821px)");
    const handleDesktopChange = (event) => {
      if (event.matches) closeMenu();
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", handleDesktopChange);
    } else {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    const root = document.documentElement;
    const themeLabel = themeToggle.querySelector(".theme-toggle-label");
    let savedTheme = "dark";
    try {
      savedTheme = localStorage.getItem("gama-theme") || "dark";
    } catch (_) {}

    const setTheme = (theme, save = false) => {
      const isLight = theme === "light";
      root.dataset.theme = isLight ? "light" : "dark";
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute("aria-label", isLight ? "Activar modo oscuro" : "Activar modo claro");
      themeToggle.setAttribute("title", isLight ? "Activar modo oscuro" : "Activar modo claro");
      if (themeLabel) themeLabel.textContent = isLight ? "Modo oscuro" : "Modo claro";
      if (save) {
        try {
          localStorage.setItem("gama-theme", root.dataset.theme);
        } catch (_) {}
      }
    };

    setTheme(savedTheme);
    themeToggle.addEventListener("click", () => {
      setTheme(root.dataset.theme === "light" ? "dark" : "light", true);
    });
  }

  const year = document.querySelector("#current-year");
  if (year) year.textContent = new Date().getFullYear();
})();
