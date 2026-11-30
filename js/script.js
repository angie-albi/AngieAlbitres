/* Tema e anno. La lingua e le interazioni arrivano negli step successivi. */

(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var year = document.getElementById("current-year");
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  function readTheme() {
    try {
      return localStorage.getItem("theme");
    } catch (error) {
      return null;
    }
  }

  function writeTheme(value) {
    try {
      localStorage.setItem("theme", value);
    } catch (error) {
      /* file:// o storage bloccato: il tema resta solo per questa visita */
    }
  }

  function themeColor(theme) {
    return theme === "dark" ? "#0E1216" : "#F6F1EA";
  }

  function syncToggle(theme) {
    if (!toggle) {
      return;
    }
    var dark = theme === "dark";
    toggle.setAttribute("aria-pressed", dark ? "true" : "false");
    var label = dark ? "Passa al tema chiaro" : "Passa al tema scuro";
    if (window.I18N && window.AA && window.AA.lang) {
      var pack = window.I18N[window.AA.lang];
      if (pack && pack.a11y) {
        label = dark ? pack.a11y.themeToLight : pack.a11y.themeToDark;
      }
    }
    toggle.setAttribute("aria-label", label);
  }

  function applyTheme(theme, persist) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var paint = function () {
      root.setAttribute("data-bs-theme", theme);
      root.style.colorScheme = theme;
      var metas = document.querySelectorAll('meta[name="theme-color"]');
      for (var i = 0; i < metas.length; i++) {
        metas[i].setAttribute("content", themeColor(theme));
      }
      syncToggle(theme);
    };

    if (persist) {
      writeTheme(theme);
    }

    if (!reduce && document.startViewTransition) {
      document.startViewTransition(paint);
    } else {
      paint();
    }
  }

  syncToggle(root.getAttribute("data-bs-theme") || "light");

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
      announce(next === "dark" ? "Tema scuro" : "Tema chiaro");
    });
  }

  function announce(message) {
    var live = document.getElementById("status-live");
    if (live) {
      live.textContent = message;
    }
  }

  /* Senza una scelta salvata, il sito segue il sistema anche a runtime. */
  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", function (event) {
      if (readTheme() === "light" || readTheme() === "dark") {
        return;
      }
      applyTheme(event.matches ? "dark" : "light", false);
    });
  }

  window.AA = window.AA || {};
  window.AA.applyTheme = applyTheme;
  window.AA.syncToggle = syncToggle;
  window.AA.announce = announce;
})();
