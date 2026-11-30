/* Tema, lingua, reveal, copia email e menu. Un solo ambito, così
   storage e traduzioni non vengono riscritti tre volte. */

(function () {
  var root = document.documentElement;
  var dictionaries = window.I18N || {};
  var locales = { it: "it_IT", es: "es_ES", en: "en_US" };
  var desktop = window.matchMedia("(min-width: 992px)");
  var colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var menu = document.getElementById("mobile-menu");
  var state = { lang: "it" };

  function storage(key, value) {
    try {
      if (arguments.length === 1) {
        return localStorage.getItem(key);
      }
      localStorage.setItem(key, value);
    } catch (error) {
      return null;
    }
    return value;
  }

  function lookup(key) {
    var node = dictionaries[state.lang];
    var parts = key.split(".");
    for (var i = 0; i < parts.length; i++) {
      if (!node || typeof node !== "object") {
        return null;
      }
      node = node[parts[i]];
    }
    return typeof node === "string" ? node : null;
  }

  function text(key, fallback) {
    return lookup(key) || fallback;
  }

  function each(list, fn) {
    Array.prototype.forEach.call(list, fn);
  }

  function announce(message) {
    var live = document.getElementById("status-live");
    if (live) {
      live.textContent = message;
    }
  }

  function themeColor(theme) {
    return theme === "dark" ? "#0E1216" : "#F6F1EA";
  }

  function paintTheme(theme) {
    var dark = theme === "dark";
    var toggle = document.getElementById("theme-toggle");
    root.setAttribute("data-bs-theme", theme);
    root.style.colorScheme = theme;
    each(document.querySelectorAll('meta[name="theme-color"]'), function (meta) {
      meta.setAttribute("content", themeColor(theme));
    });
    if (!toggle) {
      return;
    }
    toggle.setAttribute("aria-pressed", dark ? "true" : "false");
    toggle.setAttribute("aria-label", text(
      dark ? "a11y.themeToLight" : "a11y.themeToDark",
      dark ? "Passa al tema chiaro" : "Passa al tema scuro"
    ));
  }

  function applyTheme(theme, persist) {
    if (persist) {
      storage("theme", theme);
    }
    var paint = function () {
      paintTheme(theme);
    };
    if (!reduceMotion.matches && document.startViewTransition) {
      document.startViewTransition(paint);
    } else {
      paint();
    }
  }

  function setMeta(selector, value) {
    var node = document.querySelector(selector);
    if (node && value) {
      node.setAttribute("content", value);
    }
  }

  function setYear() {
    var year = document.getElementById("current-year");
    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
  }

  function translate() {
    each(document.querySelectorAll("[data-i18n]"), function (node) {
      var value = lookup(node.getAttribute("data-i18n"));
      if (value !== null) {
        node.textContent = value;
      }
    });
    each(document.querySelectorAll("[data-i18n-html]"), function (node) {
      var value = lookup(node.getAttribute("data-i18n-html"));
      if (value !== null) {
        node.innerHTML = value;
      }
    });
    each(document.querySelectorAll("[data-i18n-attr]"), function (node) {
      node.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var bits = pair.split(":");
        var value;
        if (bits.length < 2) {
          return;
        }
        value = lookup(bits.slice(1).join(":"));
        if (value !== null) {
          node.setAttribute(bits[0], value);
        }
      });
    });
    each(document.querySelectorAll("[data-lang]"), function (node) {
      if (node.getAttribute("data-lang") === state.lang) {
        node.setAttribute("aria-current", "true");
      } else {
        node.removeAttribute("aria-current");
      }
    });
  }

  function applyLanguage(lang) {
    var title;
    var description;
    state.lang = lang;
    root.lang = lang;
    title = lookup("meta.title");
    description = lookup("meta.description");
    if (title) {
      document.title = title;
    }
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:locale"]', locales[lang]);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    translate();
    paintTheme(root.getAttribute("data-bs-theme") || "light");
    setYear();
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (error) {
      /* Su file:// la lingua resta applicata anche se l'URL non si aggiorna. */
    }
  }

  function resolveLang() {
    var params = null;
    var stored;
    var list;
    var i;
    var code;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (error) {
      params = null;
    }
    if (params && dictionaries[params.get("lang")]) {
      return params.get("lang");
    }
    stored = storage("lang");
    if (stored && dictionaries[stored]) {
      return stored;
    }
    list = navigator.languages || [navigator.language || "it"];
    for (i = 0; i < list.length; i++) {
      code = String(list[i] || "").toLowerCase().slice(0, 2);
      if (dictionaries[code]) {
        return code;
      }
    }
    return "it";
  }

  /* In desktop il menu è la navbar: non deve restare aria-hidden. */
  function syncNav() {
    if (!menu || !desktop.matches) {
      return;
    }
    menu.removeAttribute("aria-hidden");
    menu.removeAttribute("role");
    menu.removeAttribute("aria-modal");
  }

  function showToast(message) {
    var toastNode = document.getElementById("copy-toast");
    var label = document.getElementById("copy-toast-text");
    if (label) {
      label.textContent = message;
    }
    if (window.bootstrap && toastNode) {
      window.bootstrap.Toast.getOrCreateInstance(toastNode, { delay: 2400 }).show();
    } else {
      announce(message);
    }
  }

  function copyText(value) {
    var field = document.createElement("textarea");
    var ok = false;
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(field);
    return ok;
  }

  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
      announce(text(next === "dark" ? "a11y.themeDark" : "a11y.themeLight", next === "dark" ? "Tema scuro" : "Tema chiaro"));
    });
  }

  if (typeof colorScheme.addEventListener === "function") {
    colorScheme.addEventListener("change", function (event) {
      var saved = storage("theme");
      if (saved === "light" || saved === "dark") {
        return;
      }
      applyTheme(event.matches ? "dark" : "light", false);
    });
  }

  each(document.querySelectorAll("[data-lang]"), function (link) {
    link.addEventListener("click", function (event) {
      var chosen = link.getAttribute("data-lang");
      event.preventDefault();
      if (!dictionaries[chosen]) {
        return;
      }
      storage("lang", chosen);
      applyLanguage(chosen);
    });
  });

  if (dictionaries.it) {
    applyLanguage(resolveLang());
  } else {
    setYear();
    paintTheme(root.getAttribute("data-bs-theme") || "light");
  }

  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    each(reveals, function (node) {
      node.classList.add("is-in");
    });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    each(reveals, function (node) {
      observer.observe(node);
    });
  }

  var copyButton = document.getElementById("copy-email");
  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var email = copyButton.getAttribute("data-email") || "";
      var done = function (ok) {
        showToast(text(ok ? "contact.copied" : "contact.copyFail", ok
          ? "Email copiata negli appunti."
          : "Non sono riuscita a copiare l'email. Selezionala a mano."));
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () {
          done(true);
        }).catch(function () {
          done(copyText(email));
        });
      } else {
        done(copyText(email));
      }
    });
  }

  var toTop = document.querySelector(".to-top");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("is-on", window.scrollY > 480);
    }, { passive: true });
  }

  if (menu) {
    each(menu.querySelectorAll("a[href^='#']"), function (link) {
      link.addEventListener("click", function () {
        var instance = window.bootstrap && window.bootstrap.Offcanvas.getInstance(menu);
        if (instance) {
          instance.hide();
        }
      });
    });
    menu.addEventListener("hidden.bs.offcanvas", syncNav);
    if (typeof desktop.addEventListener === "function") {
      desktop.addEventListener("change", function (event) {
        var instance;
        if (!event.matches || !window.bootstrap) {
          return;
        }
        instance = window.bootstrap.Offcanvas.getInstance(menu);
        if (instance) {
          instance.hide();
        }
        syncNav();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", syncNav);
})();
