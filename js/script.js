/* Tema, lingua, reveal, copia email e menu. */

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
      var lang = (window.AA && window.AA.lang) || "it";
      var pack = window.I18N && window.I18N[lang] && window.I18N[lang].a11y;
      var message = next === "dark" ? "Tema scuro" : "Tema chiaro";
      if (pack) {
        message = next === "dark" ? pack.themeDark : pack.themeLight;
      }
      announce(message);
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

/* Lingua: ?lang=, poi localStorage, poi il browser, infine italiano. */
(function () {
  var dictionaries = window.I18N;
  if (!dictionaries) {
    return;
  }

  var locales = { it: "it_IT", es: "es_ES", en: "en_US" };

  function readStore(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      /* storage non disponibile */
    }
  }

  function lookup(lang, key) {
    var node = dictionaries[lang];
    var parts = key.split(".");
    for (var i = 0; i < parts.length; i++) {
      if (!node || typeof node !== "object") {
        return null;
      }
      node = node[parts[i]];
    }
    return typeof node === "string" ? node : null;
  }

  function resolveLang() {
    var params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (error) {
      params = null;
    }
    var fromUrl = params ? params.get("lang") : null;
    if (fromUrl && dictionaries[fromUrl]) {
      return fromUrl;
    }
    var stored = readStore("lang");
    if (stored && dictionaries[stored]) {
      return stored;
    }
    var list = navigator.languages || [navigator.language || "it"];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i] || "").toLowerCase().slice(0, 2);
      if (dictionaries[code]) {
        return code;
      }
    }
    return "it";
  }

  function setMeta(selector, attr, value) {
    var node = document.querySelector(selector);
    if (node && value) {
      node.setAttribute(attr, value);
    }
  }

  function applyLanguage(lang) {
    window.AA.lang = lang;
    document.documentElement.lang = lang;

    var title = lookup(lang, "meta.title");
    var description = lookup(lang, "meta.description");
    if (title) {
      document.title = title;
    }
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:locale"]', "content", locales[lang]);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var value = lookup(lang, textNodes[i].getAttribute("data-i18n"));
      if (value !== null) {
        textNodes[i].textContent = value;
      }
    }

    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j++) {
      var html = lookup(lang, htmlNodes[j].getAttribute("data-i18n-html"));
      if (html !== null) {
        htmlNodes[j].innerHTML = html;
      }
    }

    var attrNodes = document.querySelectorAll("[data-i18n-attr]");
    for (var k = 0; k < attrNodes.length; k++) {
      var pairs = attrNodes[k].getAttribute("data-i18n-attr").split(";");
      for (var p = 0; p < pairs.length; p++) {
        var bits = pairs[p].split(":");
        if (bits.length < 2) {
          continue;
        }
        var attrValue = lookup(lang, bits.slice(1).join(":"));
        if (attrValue !== null) {
          attrNodes[k].setAttribute(bits[0], attrValue);
        }
      }
    }

    var switches = document.querySelectorAll("[data-lang]");
    for (var s = 0; s < switches.length; s++) {
      if (switches[s].getAttribute("data-lang") === lang) {
        switches[s].setAttribute("aria-current", "true");
      } else {
        switches[s].removeAttribute("aria-current");
      }
    }

    var year = document.getElementById("current-year");
    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
    if (window.AA.syncToggle) {
      window.AA.syncToggle(document.documentElement.getAttribute("data-bs-theme") || "light");
    }

    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (error) {
      /* file:// può rifiutare URL assoluti: la lingua resta comunque applicata */
    }
  }

  var links = document.querySelectorAll("[data-lang]");
  for (var n = 0; n < links.length; n++) {
    links[n].addEventListener("click", function (event) {
      event.preventDefault();
      var chosen = this.getAttribute("data-lang");
      if (!dictionaries[chosen]) {
        return;
      }
      writeStore("lang", chosen);
      applyLanguage(chosen);
    });
  }

  applyLanguage(resolveLang());
})();

/* Reveal, copia email, torna su, menu mobile. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");

  if (reduce || !("IntersectionObserver" in window)) {
    for (var i = 0; i < reveals.length; i++) {
      reveals[i].classList.add("is-in");
    }
  } else {
    var observer = new IntersectionObserver(function (entries) {
      for (var n = 0; n < entries.length; n++) {
        if (entries[n].isIntersecting) {
          entries[n].target.classList.add("is-in");
          observer.unobserve(entries[n].target);
        }
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    for (var j = 0; j < reveals.length; j++) {
      observer.observe(reveals[j]);
    }
  }

  function phrase(group, key, fallback) {
    var lang = (window.AA && window.AA.lang) || "it";
    var pack = window.I18N && window.I18N[lang] && window.I18N[lang][group];
    return (pack && pack[key]) || fallback;
  }

  var copyButton = document.getElementById("copy-email");
  var toastNode = document.getElementById("copy-toast");

  function showToast(message) {
    var text = document.getElementById("copy-toast-text");
    if (text) {
      text.textContent = message;
    }
    if (window.bootstrap && toastNode) {
      window.bootstrap.Toast.getOrCreateInstance(toastNode, { delay: 2400 }).show();
    } else if (window.AA && window.AA.announce) {
      window.AA.announce(message);
    }
  }

  function fallbackCopy(value) {
    var field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.inset = "0";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(field);
    return ok;
  }

  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var email = copyButton.getAttribute("data-email") || "";
      var done = function (ok) {
        showToast(ok
          ? phrase("contact", "copied", "Email copiata negli appunti.")
          : phrase("contact", "copyFail", "Non sono riuscita a copiare l'email. Selezionala a mano."));
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () {
          done(true);
        }).catch(function () {
          done(fallbackCopy(email));
        });
      } else {
        done(fallbackCopy(email));
      }
    });
  }

  var toTop = document.querySelector(".to-top");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("is-on", window.scrollY > 480);
    }, { passive: true });
  }

  var menu = document.getElementById("mobile-menu");
  if (menu) {
    var menuLinks = menu.querySelectorAll("a[href^='#']");
    for (var m = 0; m < menuLinks.length; m++) {
      menuLinks[m].addEventListener("click", function () {
        if (!window.bootstrap) {
          return;
        }
        var instance = window.bootstrap.Offcanvas.getInstance(menu);
        if (instance) {
          instance.hide();
        }
      });
    }
  }

  document.body.addEventListener("activate.bs.scrollspy", function (event) {
    var href = event.relatedTarget && event.relatedTarget.getAttribute("href");
    var mobile = document.querySelectorAll(".mobile-links a");
    for (var s = 0; s < mobile.length; s++) {
      mobile[s].classList.toggle("active", mobile[s].getAttribute("href") === href);
    }
  });
})();
