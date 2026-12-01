/* ==========================================================================
   DIZIONARI MULTILINGUA IT / ES / EN (js/i18n.js)
   ==========================================================================
   Questo file contiene tutti i testi traducibili del portfolio in tre lingue:
   italiano ("it"), spagnolo ("es") e inglese ("en").

   Come funziona:
   - Le chiavi di questo oggetto corrispondono agli attributi presenti in index.html:
       * data-i18n="percorso.chiave"       -> sostituisce solo testo (textContent)
       * data-i18n-html="percorso.chiave"  -> sostituisce HTML formattato (innerHTML)
       * data-i18n-attr="attr:chiave"      -> aggiorna attributi (es. aria-label)
   - "shared" raccoglie solo i valori identici nelle tre lingue (nomi propri,
     nomi delle tecnologie, indirizzo email, ecc.) per evitare duplicazioni.
   - La funzione ricorsiva fill() copia i valori di "shared" dentro ciascuna
     lingua prima di esporre il risultato globale su window.I18N.
   - L'italiano già scritto dentro index.html funge da contenuto predefinito
     immediatamente leggibile anche se JavaScript è disabilitato.
   ========================================================================== */
(function () {
  /* ------------------------------------------------------------------------
     1. TESTI CONDIVISI TRA TUTTE LE LINGUE (nomi propri, stack, email)
     ------------------------------------------------------------------------ */
  var shared = {
    "meta": {
      "title": "Angie Albitres | Portfolio"
    },
    "lang": {
      "it": "IT",
      "es": "ES",
      "en": "EN"
    },
    "nav": {
      "stack": "Stack"
    },
    "hero": {
      "name": "Angie Albitres ",
      "role": "Junior Software Developer",
      "term": {
        "cmd": "whoami",
        "cityValue": "Saluggia, Vercelli",
        "stack": "stack",
        "stackValue": "Java, SQL, PHP/Laravel",
        "languagesValue": "IT · ES · EN"
      }
    },
    "stack": {
      "java": "Java",
      "sql": "SQL",
      "php": "PHP",
      "javascript": "JavaScript",
      "python": "Python",
      "htmlcss": "HTML5 / CSS3",
      "spring": "Spring Boot",
      "laravel": "Laravel",
      "node": "Node.js",
      "express": "Express.js",
      "postgres": "PostgreSQL",
      "mysql": "MySQL",
      "sqlite": "SQLite",
      "bootstrap": "Bootstrap 5",
      "docker": "Docker",
      "git": "Git",
      "gitlab": "GitLab",
      "maven": "Maven",
      "junit": "JUnit 5"
    },
    "projects": {
      "playnode": {
        "t1": "Java",
        "t2": "Spring Boot",
        "t3": "PostgreSQL",
        "t4": "Docker",
        "t5": "MQTT",
        "t6": "JS"
      },
      "trainly": {
        "t1": "Node.js",
        "t2": "Express",
        "t3": "SQLite",
        "t4": "EJS",
        "t5": "Passport.js",
        "t6": "Bcrypt"
      },
      "tms": {
        "title": "TMS – Triage Management System",
        "t1": "Java",
        "t2": "JavaFX",
        "t3": "SQLite",
        "t4": "JDBC",
        "t5": "Maven",
        "t6": "JUnit 5"
      },
      "acdc": {
        "t1": "Java",
        "t2": "Compiler Design",
        "t3": "Visitor Pattern",
        "t4": "JUnit"
      },
      "liste": {
        "t1": "Java",
        "t2": "Java Swing",
        "t4": "JUnit"
      }
    },
    "experience": {
      "realbit": {
        "role": "Software Developer Intern",
        "org": "RealBit S.r.l., Vercelli"
      },
      "tutor": {
        "org": "Università del Piemonte Orientale, Vercelli"
      }
    },
    "education": {
      "uni": {
        "org": "Università del Piemonte Orientale, Vercelli"
      },
      "diploma": {
        "date": "2018 – 2023",
        "org": "ITC \"Piero Calamandrei\", Crescentino (VC)"
      }
    },
    "contact": {
      "email": "albitres2004@gmail.com",
      "location": "Saluggia, Vercelli"
    },
    "footer": {
      "rights": "&copy; <span id=\"current-year\"></span> Angie Albitres"
    }
  };

  /* ------------------------------------------------------------------------
     2. TRADUZIONI SPECIFICHE PER LINGUA (IT, ES, EN)
     ------------------------------------------------------------------------ */
  var locales = {
    /* === ITALIANO === */
    "it": {
      "meta": {
        "description": "Portfolio di Angie Albitres , Junior Software Developer laureanda in Informatica all'Università del Piemonte Orientale. Java, SQL, PHP/Laravel. Disponibile subito."
      },
      "a11y": {
        "skip": "Vai al contenuto",
        "home": "AA, inizio",
        "lang": "Lingua",
        "themeToDark": "Passa al tema scuro",
        "themeToLight": "Passa al tema chiaro",
        "themeDark": "Tema scuro",
        "themeLight": "Tema chiaro",
        "newTab": " (si apre in una nuova scheda)",
        "github": "GitHub (si apre in una nuova scheda)",
        "linkedin": "LinkedIn (si apre in una nuova scheda)",
        "email": "Email",
        "top": "Torna su"
      },
      "nav": {
        "primary": "Sezioni",
        "about": "Chi sono",
        "projects": "Progetti",
        "experience": "Esperienza",
        "education": "Formazione",
        "contact": "Contatti",
        "menu": "Apri il menu",
        "menuTitle": "Menu",
        "close": "Chiudi"
      },
      "hero": {
        "hello": "Ciao!",
        "studies": "Laureanda in Informatica @ UPO",
        "profile": "Studentessa di Informatica prossima alla laurea, con esperienza aziendale su applicativi gestionali (Laravel/PHP) e solide basi in Java e SQL. Il diploma in Sistemi Informativi Aziendali affianca alle competenze tecniche una chiara visione dei processi aziendali.",
        "available": "Disponibile subito",
        "cv": "Scarica CV",
        "contact": "Contattami",
        "terminalLabel": "Riepilogo",
        "term": {
          "city": "città",
          "thesis": "tesi",
          "thesisValue": "RAG con LLM locale",
          "languages": "lingue"
        }
      },
      "about": {
        "title": "Chi sono",
        "body": "Laureanda in Informatica presso l'Università del Piemonte Orientale <strong>immediatamente disponibile</strong> per un inserimento operativo. Unisco un'esperienza aziendale sullo sviluppo di applicativi gestionali enterprise (<strong>PHP/Laravel</strong>) a solide basi in <strong>Java, SQL</strong> e architetture modernizzate. Il diploma in <strong>Sistemi Informativi Aziendali</strong> mi permette di comprendere fin da subito i processi di business dietro ai requisiti software."
      },
      "stack": {
        "title": "Tech stack",
        "languages": "Linguaggi",
        "frameworks": "Framework & Database",
        "tools": "Strumenti & Testing"
      },
      "projects": {
        "title": "Progetti principali",
        "team": "In team",
        "solo": "In autonomia",
        "github": "Vedi su GitHub",
        "techLabel": "Tecnologie",
        "playnode": {
          "title": "PlayNode – Piattaforma Tornei IoT",
          "text": "Piattaforma a microservizi sviluppata in team: progettazione database PostgreSQL, frontend web e implementazione di un microservizio backend."
        },
        "trainly": {
          "title": "Trainly – E-commerce Fitness",
          "text": "Web app full-stack sviluppata in autonomia e pubblicata online su Render, con catalogo, carrello, area admin e autenticazione protetta."
        },
        "tms": {
          "text": "Gestionale ospedaliero MVC sviluppato in team: analisi dei requisiti, documentazione tecnica, sviluppo e test automatici con JUnit 5."
        },
        "acdc": {
          "title": "Compilatore AcDc",
          "text": "Compilatore da <em>ac</em> a <em>dc</em> con parser a discesa ricorsiva, AST, Symbol Table, Type Checking e test end-to-end."
        },
        "liste": {
          "title": "Gestore Liste Articoli",
          "t3": "Pattern MVC",
          "text": "Desktop app OOP per la gestione di inventari con pattern MVC, validazione dati, eccezioni custom e test di unità."
        }
      },
      "experience": {
        "title": "Esperienza",
        "realbit": {
          "date": "Mag 2026 – Giu 2026",
          "p1": "Stage curriculare (250h) su gestionale medicale in PHP/Laravel (conformità MDR).",
          "p2": "Migrazione UI da AdminLTE a Metronic (Bootstrap 5) tramite layer di compatibilità JS/jQuery senza alterare il backend; sviluppo moduli applicativi, prototipo RAG con LLM locale e manuale utente."
        },
        "tutor": {
          "date": "Feb 2025 – Dic 2025",
          "role": "Tutor alla Didattica e Orientamento",
          "text": "Supporto allo studio delle materie informatiche (inclusi studenti internazionali e con DSA) e orientamento in itinere."
        },
        "trainer": {
          "date": "Gen 2025 – Dic 2025",
          "role": "Formatrice Junior in ambito Digitale",
          "org": "Fondazione Mondo Digitale, Torino",
          "text": "Conduzione di laboratori pratici nelle scuole medie e superiori su logica di programmazione, Cloud e Intelligenza Artificiale."
        }
      },
      "education": {
        "title": "Formazione",
        "uni": {
          "date": "2023 – In corso",
          "degree": "Laurea Triennale in Informatica",
          "thesis": "Tesi: <em>Evoluzione di una piattaforma gestionale enterprise: modernizzazione dell'interfaccia utente e ricerca semantica tramite RAG con LLM locale</em>.",
          "average": "Media ponderata: 26,5/30.",
          "exams": "Esami chiave: Prog. 1 (30L), DB (30), Paradigmi (30), Sistemi in Rete (30), Ing. Software (28)."
        },
        "diploma": {
          "title": "Diploma in Sistemi Informativi Aziendali",
          "grade": "Voto: 88/100",
          "focus": "Focus: Informatica gestionale, database ed economia aziendale."
        }
      },
      "contact": {
        "title": "Mettiamoci in contatto!",
        "emailLabel": "Email",
        "copy": "Copia email",
        "copyLabel": "Copia l'indirizzo email",
        "copied": "Email copiata negli appunti.",
        "copyFail": "Non sono riuscita a copiare l'email. Selezionala a mano.",
        "locationLabel": "Località"
      },
      "footer": {
        "built": "Realizzato con HTML, CSS & Bootstrap."
      }
    },
    /* === SPAGNOLO === */
    "es": {
      "meta": {
        "description": "Portfolio de Angie Albitres , Junior Software Developer y estudiante de Informática en la Università del Piemonte Orientale. Java, SQL, PHP/Laravel. Disponible de inmediato."
      },
      "a11y": {
        "skip": "Saltar al contenido",
        "home": "AA, inicio",
        "lang": "Idioma",
        "themeToDark": "Activar tema oscuro",
        "themeToLight": "Activar tema claro",
        "themeDark": "Tema oscuro",
        "themeLight": "Tema claro",
        "newTab": " (se abre en una pestaña nueva)",
        "github": "GitHub (se abre en una pestaña nueva)",
        "linkedin": "LinkedIn (se abre en una pestaña nueva)",
        "email": "Correo",
        "top": "Volver arriba"
      },
      "nav": {
        "primary": "Secciones",
        "about": "Sobre mí",
        "projects": "Proyectos",
        "experience": "Experiencia",
        "education": "Formación",
        "contact": "Contacto",
        "menu": "Abrir el menú",
        "menuTitle": "Menú",
        "close": "Cerrar"
      },
      "hero": {
        "hello": "¡Hola!",
        "studies": "Estudiante de Informática @ UPO",
        "profile": "Estudiante de Informática a punto de graduarse, con experiencia en empresa en aplicaciones de gestión (Laravel/PHP) y una base sólida en Java y SQL. El diploma en Sistemas de Información Empresarial suma a la competencia técnica una visión clara de los procesos de negocio.",
        "available": "Disponible de inmediato",
        "cv": "Descargar CV",
        "contact": "Contáctame",
        "terminalLabel": "Resumen",
        "term": {
          "city": "ciudad",
          "thesis": "tesis",
          "thesisValue": "RAG con LLM local",
          "languages": "idiomas"
        }
      },
      "about": {
        "title": "Sobre mí",
        "body": "Estudiante de Informática en la Università del Piemonte Orientale, <strong>disponible de inmediato</strong> para incorporarme. Uno la experiencia en empresa desarrollando software de gestión enterprise (<strong>PHP/Laravel</strong>) con una base sólida en <strong>Java, SQL</strong> y arquitecturas modernizadas. El diploma en <strong>Sistemas de Información Empresarial</strong> me permite entender desde el primer día los procesos de negocio que hay detrás de los requisitos."
      },
      "stack": {
        "title": "Tech stack",
        "languages": "Lenguajes",
        "frameworks": "Frameworks y bases de datos",
        "tools": "Herramientas y testing"
      },
      "projects": {
        "title": "Proyectos principales",
        "team": "En equipo",
        "solo": "En autonomía",
        "github": "Ver en GitHub",
        "techLabel": "Tecnologías",
        "playnode": {
          "title": "PlayNode – Plataforma de torneos IoT",
          "text": "Plataforma de microservicios desarrollada en equipo: diseño de la base de datos PostgreSQL, frontend web e implementación de un microservicio de backend."
        },
        "trainly": {
          "title": "Trainly – E-commerce de fitness",
          "text": "Aplicación web full-stack desarrollada en autonomía y publicada en Render, con catálogo, carrito, área de administración y autenticación protegida."
        },
        "tms": {
          "text": "Sistema hospitalario MVC desarrollado en equipo: análisis de requisitos, documentación técnica, desarrollo y pruebas automáticas con JUnit 5."
        },
        "acdc": {
          "title": "Compilador AcDc",
          "text": "Compilador de <em>ac</em> a <em>dc</em> con parser de descenso recursivo, AST, tabla de símbolos, comprobación de tipos y pruebas de extremo a extremo."
        },
        "liste": {
          "title": "Gestor de listas de artículos",
          "t3": "Patrón MVC",
          "text": "Aplicación de escritorio orientada a objetos para gestionar inventarios, con patrón MVC, validación de datos, excepciones propias y pruebas unitarias."
        }
      },
      "experience": {
        "title": "Experiencia",
        "realbit": {
          "date": "Mayo 2026 – Junio 2026",
          "p1": "Prácticas curriculares (250 h) en un sistema de gestión médica con PHP/Laravel (conformidad MDR).",
          "p2": "Migración de la interfaz de AdminLTE a Metronic (Bootstrap 5) mediante una capa de compatibilidad JS/jQuery, sin tocar el backend; desarrollo de módulos, prototipo RAG con un LLM local y manual de usuario."
        },
        "tutor": {
          "date": "Febrero 2025 – Diciembre 2025",
          "role": "Tutora de didáctica y orientación",
          "text": "Apoyo al estudio de las asignaturas de informática (incluidos estudiantes internacionales y con dificultades específicas de aprendizaje) y orientación durante la carrera."
        },
        "trainer": {
          "date": "Enero 2025 – Diciembre 2025",
          "role": "Formadora junior en el ámbito digital",
          "org": "Fondazione Mondo Digitale, Turín",
          "text": "Talleres prácticos en escuelas medias y secundarias sobre lógica de programación, nube e inteligencia artificial."
        }
      },
      "education": {
        "title": "Formación",
        "uni": {
          "date": "2023 – En curso",
          "degree": "Grado en Informática",
          "thesis": "Tesis: <em>Evolución de una plataforma de gestión enterprise: modernización de la interfaz y búsqueda semántica mediante RAG con un LLM local</em>.",
          "average": "Nota media ponderada: 26,5/30 (escala universitaria italiana: 18 es el aprobado, 30 la nota máxima y 30L equivale a 30 cum laude).",
          "exams": "Asignaturas clave: Prog. 1 (30L, cum laude), DB (30), Paradigmas (30), Sistemas en red (30), Ing. del software (28)."
        },
        "diploma": {
          "title": "Diploma en Sistemas de Información Empresarial",
          "grade": "Nota: 88/100 (escala de la escuela secundaria italiana).",
          "focus": "Enfoque: informática de gestión, bases de datos y economía empresarial."
        }
      },
      "contact": {
        "title": "¡Hablemos!",
        "emailLabel": "Correo",
        "copy": "Copiar correo",
        "copyLabel": "Copiar la dirección de correo",
        "copied": "Correo copiado al portapapeles.",
        "copyFail": "No pude copiar el correo. Selecciónalo a mano.",
        "locationLabel": "Ubicación"
      },
      "footer": {
        "built": "Hecho con HTML, CSS y Bootstrap."
      }
    },
    /* === INGLESE === */
    "en": {
      "meta": {
        "description": "Portfolio of Angie Albitres , Junior Software Developer and Computer Science student at the Università del Piemonte Orientale. Java, SQL, PHP/Laravel. Available to start immediately."
      },
      "a11y": {
        "skip": "Skip to content",
        "home": "AA, home",
        "lang": "Language",
        "themeToDark": "Switch to dark theme",
        "themeToLight": "Switch to light theme",
        "themeDark": "Dark theme",
        "themeLight": "Light theme",
        "newTab": " (opens in a new tab)",
        "github": "GitHub (opens in a new tab)",
        "linkedin": "LinkedIn (opens in a new tab)",
        "email": "Email",
        "top": "Back to top"
      },
      "nav": {
        "primary": "Sections",
        "about": "About",
        "projects": "Projects",
        "experience": "Experience",
        "education": "Education",
        "contact": "Contact",
        "menu": "Open menu",
        "menuTitle": "Menu",
        "close": "Close"
      },
      "hero": {
        "hello": "Hi!",
        "studies": "Computer Science student @ UPO",
        "profile": "Computer Science student close to graduation, with company experience on business applications (Laravel/PHP) and a solid grounding in Java and SQL. A diploma in Business Information Systems adds a clear view of business processes to the technical skills.",
        "available": "Available now",
        "cv": "Download CV",
        "contact": "Contact me",
        "terminalLabel": "Summary",
        "term": {
          "city": "city",
          "thesis": "thesis",
          "thesisValue": "RAG with a local LLM",
          "languages": "languages"
        }
      },
      "about": {
        "title": "About",
        "body": "Computer Science student at the Università del Piemonte Orientale, <strong>available to start immediately</strong>. I combine company experience building enterprise business software (<strong>PHP/Laravel</strong>) with a solid grounding in <strong>Java, SQL</strong> and modernised architectures. A diploma in <strong>Business Information Systems</strong> means I can read the business process behind a software requirement from day one."
      },
      "stack": {
        "title": "Tech stack",
        "languages": "Languages",
        "frameworks": "Frameworks & databases",
        "tools": "Tools & testing"
      },
      "projects": {
        "title": "Selected projects",
        "team": "In a team",
        "solo": "Independently",
        "github": "View on GitHub",
        "techLabel": "Technologies",
        "playnode": {
          "title": "PlayNode – IoT tournament platform",
          "text": "Microservice platform built in a team: PostgreSQL database design, web frontend and a backend microservice."
        },
        "trainly": {
          "title": "Trainly – Fitness e-commerce",
          "text": "Full-stack web app built independently and deployed on Render, with a catalogue, cart, admin area and protected authentication."
        },
        "tms": {
          "text": "Hospital management system built in a team with MVC: requirements analysis, technical documentation, development and automated tests with JUnit 5."
        },
        "acdc": {
          "title": "AcDc compiler",
          "text": "Compiler from <em>ac</em> to <em>dc</em> with a recursive-descent parser, AST, symbol table, type checking and end-to-end tests."
        },
        "liste": {
          "title": "Article list manager",
          "t3": "MVC pattern",
          "text": "Object-oriented desktop app for inventory management, using MVC, data validation, custom exceptions and unit tests."
        }
      },
      "experience": {
        "title": "Experience",
        "realbit": {
          "date": "May 2026 – Jun 2026",
          "p1": "Curricular internship (250h) on a medical management system in PHP/Laravel (MDR compliance).",
          "p2": "UI migration from AdminLTE to Metronic (Bootstrap 5) through a JS/jQuery compatibility layer, without changing the backend; application modules, a RAG prototype with a local LLM, and a user manual."
        },
        "tutor": {
          "date": "Feb 2025 – Dec 2025",
          "role": "Teaching and Orientation Tutor",
          "text": "Study support for computer science courses (including international students and students with specific learning difficulties) and in-course orientation."
        },
        "trainer": {
          "date": "Jan 2025 – Dec 2025",
          "role": "Junior Digital Trainer",
          "org": "Fondazione Mondo Digitale, Turin",
          "text": "Hands-on workshops in middle and secondary schools on programming logic, cloud and artificial intelligence."
        }
      },
      "education": {
        "title": "Education",
        "uni": {
          "date": "2023 – Present",
          "degree": "BSc in Computer Science",
          "thesis": "Thesis: <em>Evolution of an enterprise management platform: user-interface modernisation and semantic search through RAG with a local LLM</em>.",
          "average": "Weighted average: 26.5/30 (Italian university scale: 18 is a pass, 30 is the top mark, 30L means 30 cum laude).",
          "exams": "Key exams: Prog. 1 (30L, cum laude), DB (30), Paradigms (30), Network Systems (30), Software Engineering (28)."
        },
        "diploma": {
          "title": "Diploma in Business Information Systems",
          "grade": "Grade: 88/100 (Italian secondary-school scale).",
          "focus": "Focus: business computing, databases and business economics."
        }
      },
      "contact": {
        "title": "Let's talk",
        "emailLabel": "Email",
        "copy": "Copy email",
        "copyLabel": "Copy the email address",
        "copied": "Email copied to the clipboard.",
        "copyFail": "I couldn't copy the email. Please select it manually.",
        "locationLabel": "Location"
      },
      "footer": {
        "built": "Built with HTML, CSS & Bootstrap."
      }
    }
  };

  /* ------------------------------------------------------------------------
     3. UNIONE DEI TESTI CONDIVISI ED ESPORTAZIONE GLOBALE
     ------------------------------------------------------------------------ */

  /**
   * Copia ricorsivamente dentro "target" (una lingua specifica) le chiavi
   * presenti in "source" (l'oggetto shared), solo se non già definite.
   * In questo modo eventuali traduzioni specifiche hanno sempre la priorità.
   */
  function fill(target, source) {
    Object.keys(source).forEach(function (key) {
      var value = source[key];
      if (value && typeof value === "object") {
        // Se la chiave è un sotto-oggetto (es. "hero.term"), scende in profondità
        target[key] = target[key] || {};
        fill(target[key], value);
      } else if (target[key] === undefined) {
        // Copia il valore condiviso solo se la lingua non ne ha già uno proprio
        target[key] = value;
      }
    });
  }

  // Completa ogni lingua ("it", "es", "en") con i campi condivisi di "shared"
  Object.keys(locales).forEach(function (lang) {
    fill(locales[lang], shared);
  });

  // Rende i dizionari completi accessibili a js/script.js
  window.I18N = locales;
})();
