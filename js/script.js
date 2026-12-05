/* ==========================================================================
   LOGICA INTERATTIVA DEL PORTFOLIO (js/script.js)
   ==========================================================================
   Gestisce in un unico modulo isolato (IIFE):
   1. Cambio tema chiaro/scuro e sincronizzazione con le preferenze di sistema
   2. Sistema multilingua (IT / ES / EN) tramite window.I18N (definito in i18n.js)
   3. Animazione di ingresso delle sezioni allo scorrimento (.reveal)
   4. Copia dell'indirizzo email negli appunti con notifica Toast
   5. Pulsante "Torna su" su mobile e chiusura/pulizia del menu Offcanvas
   ========================================================================== */

(function () {
  /* ------------------------------------------------------------------------
     1. RIFERIMENTI INIZIALI E STATO DELL'APPLICAZIONE 
     ------------------------------------------------------------------------ */

  // Elemento radice <html> su cui vengono impostati "lang" e "data-bs-theme"
  var root = document.documentElement;
  // Dizionario delle traduzioni caricato da js/i18n.js (oggetto vuoto se assente)
  var dictionaries = window.I18N || {};
  // Mappa dai codici lingua brevi ai formati Open Graph per i metadati social
  var locales = { it: "it_IT", es: "es_ES", en: "en_US" };

  // Media query JS reattive: rilevano layout desktop, tema di sistema e riduzione movimento
  var desktop = window.matchMedia("(min-width: 992px)");
  var colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Pannello del menu laterale mobile (su desktop viene mostrato come barra fissa)
  var menu = document.getElementById("mobile-menu");
  // Stato corrente della lingua attiva (predefinito: italiano)
  var state = { lang: "it" };

  /* ------------------------------------------------------------------------
     2. FUNZIONI DI UTILITÀ GENERALE
     ------------------------------------------------------------------------ */

  /**
   * Legge o scrive una chiave in localStorage in modo sicuro.
   * Con 1 argomento legge il valore; con 2 argomenti lo salva.
   * Il try/catch evita errori se il browser blocca lo storage (es. navigazione privata).
   */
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

  /**
   * Cerca una stringa nel dizionario della lingua attiva seguendo un percorso
   * separato da punti (es. "hero.term.city" -> dictionaries["it"]["hero"]["term"]["city"]).
   * Restituisce null se la chiave non esiste o non è una stringa.
   */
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

  /**
   * Restituisce la traduzione per "key", oppure "fallback" se non trovata.
   */
  function text(key, fallback) {
    return lookup(key) || fallback;
  }

  /**
   * Scorciatoia per iterare su NodeList o collezioni DOM come se fossero array.
   */
  function each(list, fn) {
    Array.prototype.forEach.call(list, fn);
  }

  /**
   * Invia un messaggio vocale discreto agli screen reader tramite la live region
   * nascosta #status-live (es. quando cambia il tema o fallisce un toast).
   */
  function announce(message) {
    var live = document.getElementById("status-live");
    if (live) {
      live.textContent = message;
    }
  }

  /* ------------------------------------------------------------------------
     3. GESTIONE DEL TEMA (CHIARO / SCURO)
     ------------------------------------------------------------------------ */

  /**
   * Restituisce il colore esadecimale della barra di stato mobile per il tema scelto.
   */
  function themeColor(theme) {
    return theme === "dark" ? "#0E1216" : "#F6F1EA";
  }

  /**
   * Applica visivamente il tema ("light" o "dark") al DOM:
   * - aggiorna l'attributo data-bs-theme su <html> (usato da CSS e Bootstrap)
   * - aggiorna colorScheme e i tag <meta name="theme-color">
   * - aggiorna stato aria-pressed ed etichetta accessibile del pulsante toggle
   */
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

  /**
   * Attiva il tema scelto, salvandolo in localStorage se persist === true.
   * Se il browser supporta la View Transitions API e l'utente non ha disattivato
   * le animazioni, esegue una morbida dissolvenza incrociata.
   */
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

  /* ------------------------------------------------------------------------
     4. AGGIORNAMENTO METADATI, ANNO FOOTER E TRADUZIONE DEL DOM
     ------------------------------------------------------------------------ */

  /**
   * Aggiorna l'attributo "content" di un tag <meta> se elemento e valore esistono.
   */
  function setMeta(selector, value) {
    var node = document.querySelector(selector);
    if (node && value) {
      node.setAttribute("content", value);
    }
  }

  /**
   * Inserisce automaticamente l'anno corrente nello span #current-year del footer.
   */
  function setYear() {
    var year = document.getElementById("current-year");
    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
  }

  /**
   * Traduce tutti gli elementi marcati nel DOM:
   * - [data-i18n]: aggiorna solo il testo (sicuro contro XSS)
   * - [data-i18n-html]: aggiorna HTML interno (usato per <strong>, <em>, &copy;)
   * - [data-i18n-attr]: aggiorna attributi nel formato "attributo:chiave;..."
   * - [data-lang]: segna la lingua attiva nei link del selettore con aria-current="true"
   */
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
        // Ricompone eventuale testo dopo il primo ":" nel caso ce ne fossero altri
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

  /**
   * Cambia la lingua attiva dell'intera pagina:
   * aggiorna <html lang>, <title>, meta Open Graph/Twitter, testi DOM,
   * etichetta del tema, anno nel footer e parametro "?lang=" nella barra degli indirizzi.
   */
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
    setMeta('meta[property="og:image:alt"]', lookup("meta.imageAlt") || "Angie Albitres, Junior Software Developer");
    translate();
    // Ri-renderizza l'etichetta accessibile del bottone tema nella nuova lingua
    paintTheme(root.getAttribute("data-bs-theme") || "light");
    // Ripristina l'anno nel footer dopo che data-i18n-html ha ricreato #current-year
    setYear();
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      // replaceState aggiorna l'URL senza ricaricare la pagina né sporcare la cronologia
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (error) {
      /* Su file:// la lingua resta applicata anche se l'URL non si aggiorna. */
    }
  }

  /**
   * Determina la lingua iniziale seguendo un ordine preciso di priorità:
   * 1. Parametro URL (?lang=it|es|en)
   * 2. Preferenza salvata dall'utente in localStorage
   * 3. Lingue configurate nel browser (navigator.languages)
   * 4. Fallback predefinito: italiano ("it")
   */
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
      // Prende solo le prime 2 lettere (es. "en-GB" -> "en")
      code = String(list[i] || "").toLowerCase().slice(0, 2);
      if (dictionaries[code]) {
        return code;
      }
    }
    return "it";
  }

  /* ------------------------------------------------------------------------
     5. NAVIGAZIONE RESPONSIVE, TOAST E COPIA NEGLI APPUNTI
     ------------------------------------------------------------------------ */

  /* In desktop il menu è la navbar visibile: Bootstrap offcanvas potrebbe aver
     aggiunto aria-hidden/role/aria-modal su mobile, che vanno rimossi su schermi grandi. */
  function syncNav() {
    if (!menu || !desktop.matches) {
      return;
    }
    menu.removeAttribute("aria-hidden");
    menu.removeAttribute("role");
    menu.removeAttribute("aria-modal");
  }

  /**
   * Mostra un breve messaggio Toast di Bootstrap in basso sullo schermo.
   * Se Bootstrap non è disponibile, ripiega sull'annuncio accessibile.
   */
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

  /**
   * Fallback per copiare testo negli appunti sui browser o contesti (es. HTTP/file://)
   * dove l'API moderna navigator.clipboard non è disponibile.
   * Crea una <textarea> invisibile temporanea, seleziona il testo ed esegue "copy".
   */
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

  /* ------------------------------------------------------------------------
     6. INIZIALIZZAZIONE E ASCOLTATORI DI EVENTI
     ------------------------------------------------------------------------ */

  // 6.1 Pulsante di cambio tema chiaro/scuro
  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true); // true = salva la scelta manuale dell'utente
      announce(text(next === "dark" ? "a11y.themeDark" : "a11y.themeLight", next === "dark" ? "Tema scuro" : "Tema chiaro"));
    });
  }

  // 6.2 Cambio automatico del tema se l'utente modifica la preferenza del sistema operativo
  //     (solo se non ha già impostato manualmente un tema salvato in localStorage)
  if (typeof colorScheme.addEventListener === "function") {
    colorScheme.addEventListener("change", function (event) {
      var saved = storage("theme");
      if (saved === "light" || saved === "dark") {
        return;
      }
      applyTheme(event.matches ? "dark" : "light", false);
    });
  }

  // 6.3 Pulsanti di cambio lingua (IT / ES / EN)
  each(document.querySelectorAll("[data-lang]"), function (link) {
    link.addEventListener("click", function (event) {
      var chosen = link.getAttribute("data-lang");
      event.preventDefault(); // Evita il ricaricamento completo della pagina
      if (!dictionaries[chosen]) {
        return;
      }
      storage("lang", chosen);
      applyLanguage(chosen);
    });
  });

  // 6.4 Avvio iniziale di lingua, anno e tema
  if (dictionaries.it) {
    applyLanguage(resolveLang());
  } else {
    setYear();
    paintTheme(root.getAttribute("data-bs-theme") || "light");
  }

  // 6.5 Comparsa graduale delle sezioni (.reveal) al loro ingresso nello schermo
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    // Se l'utente preferisce niente animazioni (o il browser è vecchio), mostra tutto subito
    each(reveals, function (node) {
      node.classList.add("is-in");
    });
  } else {
    // Attiva la classe .is-in appena almeno il 12% della sezione è visibile
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target); // Smette di osservare dopo la prima comparsa
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    each(reveals, function (node) {
      observer.observe(node);
    });
  }

  // 6.6 Pulsante "Copia email" nella sezione Contatti
  var copyButton = document.getElementById("copy-email");
  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var email = copyButton.getAttribute("data-email") || "";
      var done = function (ok) {
        showToast(text(ok ? "contact.copied" : "contact.copyFail", ok
          ? "Email copiata negli appunti."
          : "Non sono riuscita a copiare l'email. Selezionala a mano."));
      };
      // Usa l'API Clipboard moderna in contesti sicuri (HTTPS/localhost), altrimenti usa copyText()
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

  // 6.7 Mostra il pulsante "Torna su" solo dopo aver scorso più di 480px
  var toTop = document.querySelector(".to-top");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("is-on", window.scrollY > 480);
    }, { passive: true }); // passive: true migliora la fluidità dello scorrimento
  }

  // 6.8 Gestione automatica del menu mobile Offcanvas
  if (menu) {
    // Chiude il drawer laterale quando si clicca una voce di navigazione interna (#...)
    each(menu.querySelectorAll("a[href^='#']"), function (link) {
      link.addEventListener("click", function () {
        var instance = window.bootstrap && window.bootstrap.Offcanvas.getInstance(menu);
        if (instance) {
          instance.hide();
        }
      });
    });
    // Ripulisce eventuali attributi ARIA quando il menu si chiude
    menu.addEventListener("hidden.bs.offcanvas", syncNav);
    // Se si allarga la finestra fino al breakpoint desktop, chiude l'offcanvas e ripristina la navbar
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

  // Sincronizza lo stato accessibile del menu al caricamento completo del DOM
  document.addEventListener("DOMContentLoaded", syncNav);
})();
