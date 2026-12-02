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
      "name": "Angie Albitres",
      "term": {
        "cmd": "whoami",
        "cityValue": "Saluggia, Vercelli",
        "stack": "focus",
        "stackValue": "Frontend · Java · SQL",
        "languagesValue": "IT · ES · EN (B1)"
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
        "description": "Portfolio di Angie Albitres, prossima alla laurea in Informatica. Esperienza in stage su gestionale Laravel, progetti in Java e SQL. Disponibile subito tra Torino e Vercelli."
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
        "realbit": "Stage e tesi",
        "stack": "Competenze",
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
        "role": "Junior Software Developer",
        "studies": "Laureanda in Informatica @ UPO",
        "available": "Disponibile subito",
        "cv": "Scarica CV",
        "contact": "Contattami",
        "terminalLabel": "Riepilogo",
        "term": {
          "city": "città",
          "thesis": "tesi",
          "thesisValue": "Gestionale in ambito medicale",
          "languages": "lingue"
        }
      },
      "about": {
        "title": "Chi sono",
        "p1": "Sono prossima alla laurea in Informatica e porto nel mio lavoro un approccio pratico, orientato alla comprensione e alla risoluzione di problemi concreti.",
        "p2": "L'esperienza maturata durante lo stage ha rafforzato il mio interesse per lo sviluppo <strong>frontend</strong>, affiancato da competenze solide su <strong>database</strong>, <strong>Java</strong> e progettazione software.",
        "p3": "Il diploma in <strong>Sistemi Informativi Aziendali</strong> mi ha fornito una solida base per analizzare i flussi operativi e comprendere i processi aziendali prima di tradurli in codice."
      },
      "approach": {
        "title": "Come lavoro",
        "c1": {
          "title": "Prima capisco il problema",
          "p1": "Scompongo i requisiti e verifico i flussi esistenti prima di modificare il codice.",
          "p2": "Documento sempre le scelte fatte, come nel manuale utente scritto durante lo stage."
        },
        "c2": {
          "title": "Confronto e verifica",
          "p1": "Lavoro volentieri in code review e confronto diretto con i colleghi.",
          "p2": "Controllo i flussi principali e gli errori sui dati prima di chiudere un compito."
        },
        "c3": {
          "title": "Uso responsabile dell'AI",
          "p1": "Uso l'AI per le parti semplici e ripetitive del lavoro.",
          "p2": "Rivedo sempre tutto il codice generato e verifico ogni passaggio nelle parti complesse."
        }
      },
      "realbit": {
        "eyebrow": "Stage e tesi",
        "title": "Evoluzione continua di un gestionale medicale senza interrompere i flussi operativi",
        "summary": "Ho contribuito all'evoluzione di un gestionale medicale PHP/Laravel in ambiente regolamentato, curando il restyling dell'interfaccia, lo sviluppo di nuovi moduli funzionali e una ricerca semantica interna.",
        "constraint": "Dati e modelli AI elaborati interamente in locale per garantire privacy e conformità.",
        "contextLabel": "Contesto",
        "context": "Lavoravo su un modulo in autonomia seguita dal tutor aziendale, con Git su GitLab e review insieme a un collega.",
        "constraintsLabel": "Vincoli",
        "constraints": "Aggiornare l'interfaccia senza toccare il backend. Per la ricerca semantica, mantenere dati e modello in locale senza estensioni vettoriali nel database.",
        "actionsLabel": "Cosa ho fatto",
        "actions": "Ho migrato l'interfaccia da AdminLTE a Metronic con un layer JS/jQuery e sviluppato nuovi moduli. Ho corretto bug nella ricerca asincrona, costruito un prototipo RAG e scritto il manuale utente.",
        "detailsSummary": "Dettagli tecnici e verifiche",
        "uiTitle": "Migrazione UI e moduli",
        "uiText": "Il layer di compatibilità ha adattato selettori ed eventi tra Bootstrap 4 e 5. Ho sostituito i drawer con Offcanvas e gestito il logout con form POST.",
        "uiModules": "Ho sviluppato le entità Tag, Progetti e Revisioni, i Task con Quick View e approvazione, Template, Prodotti e Business Units.",
        "ragTitle": "Ricerca asincrona e prototipo RAG",
        "ragText": "Nella ricerca globale asincrona ho risolto bug di raggruppamento SQL, eager loading, autenticazione e XSS.",
        "ragText2": "Nel prototipo RAG un comando Artisan salvava gli embedding in MySQL/MariaDB. Il server LLM rispondeva via tunnel SSH e PHP calcolava la similarità coseno: funzionante, non ottimizzato.",
        "verifyTitle": "Verifiche e revisioni",
        "verifyText": "Ho testato CRUD, assegnazioni, approvazioni, revisioni, ricerca asincrona ed export.",
        "reviewText": "Ogni parte è passata dalle review settimanali con il tutor e da una verifica intermedia con un collega."
      },
      "stack": {
        "title": "Competenze",
        "languages": "Linguaggi",
        "frameworks": "Framework & Database",
        "tools": "Strumenti & Testing",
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
        "title": "Progetti principali",
        "team": "In team",
        "team3": "In team",
        "solo": "In autonomia",
        "github": "Codice GitHub",
        "demo": "Demo Live",
        "techLabel": "Tecnologie",
        "detailsSummary": "Approfondimento tecnico",
        "roleLabel": "Il mio ruolo",
        "choiceLabel": "Scelta tecnica",
        "playnode": {
          "title": "PlayNode – Piattaforma Tornei IoT",
          "context": "Team · 4 persone · UPO",
          "summary": "Gestisce partite e tornei dal vivo collegando frontend web, dispositivi IoT e simulatori tramite MQTT Mosquitto",
          "role": "Ho progettato lo schema PostgreSQL e il frontend web con autenticazione JWT",
          "choice": "Autenticazione JWT stateless tra quattro microservizi, PostgreSQL e Mosquitto isolati in Docker",
        },
        "trainly": {
          "title": "Trainly – E-commerce fitness full-stack",
          "context": "Proyecto individual",
          "summary": "Cubre catálogo, carrito persistente, checkout de pedidos y panel administrativo CRUD en una aplicación publicada en Render",
          "role": "Diseñé el esquema de dati, backend Express, autenticazione, viste EJS e il despliegue in Render",
          "choice": "Separé rutas Express y consultas SQLite con MVC e DAO, usando Passport.js y middleware per i ruoli",
        },
        "tms": {
          "title": "TMS – Triage Management System",
          "context": "Equipo · 3 persone · UPO",
          "summary": "Coordina il percorso del paziente in pronto soccorso dalla segreteria alla visita medica e alla refertazione",
          "role": "Ho curato requisiti, documentazione, classi DAO, prenotazioni RF1 e calendario RF4 in collaborazione",
          "choice": "Ho separato GUI JavaFX, dominio e dati con MVC e DAO, usando otto eccezioni custom e JUnit 5",
        },
        "acdc": {
          "title": "Compilatore AcDc",
          "context": "Progetto individuale · UPO",
          "summary": "Traduce il linguaggio tipato ac a istruzioni per la calcolatrice a stack dc rilevando errori prima della generazione",
          "role": "Ho implementato scanner, parser ricorsivo, AST, Symbol Table, Type Checking, generatore dc e test JUnit",
          "choice": "Ho usato Visitor Pattern sull'AST per separare controlli di tipo e generazione del codice dc",
        },
        "liste": {
          "title": "Gestore Liste Articoli",
          "context": "Progetto individuale · UPO",
          "summary": "Gestisce catalogo, liste personali, cestino e totali con ricerca e salvataggio locale su file",
          "role": "Ho sviluppato modello, eccezioni, controller, interfaccia Swing, persistenza su file e test JUnit",
          "choice": "Ho separato il dominio MVC dalla GUI, usando eccezioni custom per validare le regole con JUnit",
        }
      },
      "seeking": {
        "title": "Cosa cerco",
        "card1Title": "Ruoli e disponibilità",
        "card1p1": "Ho già completato il tirocinio curriculare e mi manca un solo esame alla laurea.",
        "card1p2": "Sono disponibile da subito per qualsiasi tipo di contratto.",
        "card1p3": "Cerco ruoli junior o stage in ambito software, Java e frontend.",
        "card2Title": "Sede e ambiente di lavoro",
        "b1": "Zona Torino o Vercelli, in presenza oppure in modalità ibrida.",
        "b2": "Team in cui lavorare su codice reale fin da subito.",
        "b3": "Affiancamento iniziale e code review regolari per crescere sul campo."
      },
      "experience": {
        "title": "Esperienza",
        "realbit": {
          "date": "Mag 2026 – Giu 2026",
          "p1": "Stage curriculare di 250 ore su gestionale medicale conforme MDR.",
          "p2": "Migrazione interfaccia, nuovi moduli, fix ricerca asincrona, prototipo RAG locale e manuale utente."
        },
        "tutor": {
          "date": "Feb 2025 – Dic 2025",
          "role": "Tutor alla Didattica e Orientamento",
          "p1": "Due incarichi da 100 ore all'UPO. Nel primo ho seguito studenti sui corsi di programmazione, algoritmi e architettura, inclusi internazionali e con DSA.",
          "p2": "Nel secondo, allo sportello SOSTA, ho fatto orientamento, interviste alle matricole e supporto sul metodo di studio. Scomponevo i problemi prima della sintassi."
        },
        "trainer": {
          "date": "Gen 2025 – Dic 2025",
          "role": "Formatrice Junior in ambito Digitale",
          "org": "Fondazione Mondo Digitale, Torino",
          "p1": "Circa 40 ore in aula su due progetti. Con Coding Girls ho seguito 4 classi di prima media con Scratch fino alla premiazione finale.",
          "p2": "Con Roll Cloud ho tenuto lezioni su AI e cloud in due classi delle superiori, metà teoria e metà pratica. Adattavo ritmo ed esercizi ai gruppi."
        }
      },
      "education": {
        "title": "Formazione e lingue",
        "uni": {
          "date": "2023 – In corso (prossima alla laurea)",
          "degree": "Laurea Triennale in Informatica",
          "thesis": "Tesi: <em>Evoluzione di una piattaforma gestionale enterprise: modernizzazione dell'interfaccia utente e ricerca semantica tramite RAG con LLM locale</em>.",
          "average": "Media ponderata: 26,5/30 (manca un esame).",
          "exams": "Esami principali: Prog. 1 (30L), DB (30), Paradigmi (30), Sistemi in Rete (30), Ing. Software (28)."
        },
        "diploma": {
          "title": "Diploma in Sistemi Informativi Aziendali",
          "grade": "Voto: 88/100.",
          "focus": "Materie principali: informatica gestionale, database ed economia aziendale."
        },
        "languagesTitle": "Lingue",
        "langIt": "Italiano",
        "langItLevel": "Madrelingua",
        "langEs": "Spagnolo",
        "langEsLevel": "Madrelingua",
        "langEn": "Inglese",
        "langEnLevel": "Livello B1"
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
        "description": "Portfolio de Angie Albitres, próxima a graduarse en Informática. Prácticas en aplicación de gestión con Laravel, proyectos en Java y SQL. Disponible de inmediato entre Turín y Vercelli."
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
        "realbit": "Prácticas y tesis",
        "stack": "Competencias",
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
        "role": "Junior Software Developer",
        "studies": "Estudiante de Informática en fase final @ UPO",
        "available": "Disponible de inmediato",
        "cv": "Descargar CV",
        "contact": "Contáctame",
        "terminalLabel": "Resumen",
        "term": {
          "city": "ciudad",
          "thesis": "tesis",
          "thesisValue": "Software de gestión médica",
          "languages": "idiomas"
        }
      },
      "about": {
        "title": "Sobre mí",
        "p1": "Estoy próxima a graduarme en Informática y aporto a mi trabajo un enfoque práctico, orientado a comprender y resolver problemas concretos.",
        "p2": "La experiencia adquirida durante las prácticas ha reforzado mi interés por el desarrollo <strong>frontend</strong>, acompañado de conocimientos sólidos en <strong>bases de datos</strong>, <strong>Java</strong> y diseño de software.",
        "p3": "El diploma en <strong>Sistemas de Información Empresarial</strong> me ha proporcionado una base sólida para analizar los flujos operativos y comprender los procesos empresariales antes de traducirlos a código."
      },
      "approach": {
        "title": "Cómo trabajo",
        "c1": {
          "title": "Primero entiendo el problema",
          "p1": "Divido los requisiti e verifico i flussi esistenti prima di modificare il codice.",
          "p2": "Documento sempre le decisioni prese, come nel manuale utente che ho redatto durante le pratiche."
        },
        "c2": {
          "title": "Revisión e pruebas",
          "p1": "Trabajo a gusto in code review e in revisión directa con mis compañeros.",
          "p2": "Compruebo los flussi principali e gli errori sui dati prima di chiudere un compito."
        },
        "c3": {
          "title": "Uso responsable de la IA",
          "p1": "Uso la IA para las parti semplici e ripetitive del lavoro.",
          "p2": "Reviso siempre todo el risultato y verifico cada passo en las parti complesas."
        }
      },
      "realbit": {
        "eyebrow": "Prácticas y tesis",
        "title": "Evolución continua de un software de gestión médica sin interrumpir los flujos operativos",
        "summary": "He contribuido a la evolución de un software de gestión médica PHP/Laravel en un entorno regulado, encargándome del rediseño de la interfaz, el desarrollo de nuevos módulos funcionales y una búsqueda semántica interna.",
        "contextLabel": "Contesto",
        "context": "Trabajé en un modulo con autonomia junto a un tutor de empresa, usando Git en GitLab e revisiones con un compañero.",
        "constraintsLabel": "Restricciones",
        "constraint": "Dati e modelli di IA elaborati interamente in locale per garantire privacy e conformità.",
        "actionsLabel": "Qué hice",
        "actions": "Migré la interfaz de AdminLTE a Metronic con una capa JS/jQuery y creé nuevos moduli. Corregí errores en la búsqueda asíncrona, armé un prototipo RAG y escribí el manual de usuario.",
        "detailsSummary": "Detalles técnicos y pruebas",
        "uiTitle": "Migración de UI y módulos",
        "uiText": "La capa de compatibilidad adaptó selectores y eventi tra Bootstrap 4 e 5. Reemplacé los cajones por Offcanvas y resolví el cierre de sesión con un formulario POST.",
        "uiModules": "Desarrollé las entidades Tag, Proyectos y Revisiones, Tareas con Quick View y aprobación, Plantillas, Productos y Business Units.",
        "ragTitle": "Búsqueda asíncrona y prototipo RAG",
        "ragText": "En la búsqueda global asíncrona corregí errores de agrupación SQL, carga eager, autenticación y XSS.",
        "ragText2": "En el prototipo RAG un comando Artisan guardaba los embeddings en MySQL/MariaDB. El servidor LLM respondía por túnel SSH y PHP calculaba la similitud coseno: funcional, sin optimizar.",
        "verifyTitle": "Pruebas y revisiones",
        "verifyText": "He probado CRUD, asignaciones, aprobaciones, revisiones, búsqueda asíncrona y exportación.",
        "reviewText": "Cada entrega pasó por revisiones semanales con el tutor y una revisión intermedia con un compañero."
      },
      "stack": {
        "title": "Competencias",
        "languages": "Lenguajes",
        "frameworks": "Frameworks y bases de datos",
        "tools": "Herramientas y testing",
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
        "title": "Progetti principali",
        "team": "In team",
        "team3": "In team",
        "solo": "In autonomia",
        "github": "Codice GitHub",
        "demo": "Demo Live",
        "techLabel": "Tecnologie",
        "detailsSummary": "Dettagli tecnici",
        "roleLabel": "Il mio ruolo",
        "choiceLabel": "Decisión tecnica",
        "playnode": {
          "title": "PlayNode – Plataforma di tornei IoT",
          "context": "Equipo · 4 persone · UPO",
          "summary": "Gestiona partidas e tornei in vivo collegando frontend web, dispositivi IoT e simulatori mediante MQTT Mosquitto",
          "role": "Diseñé el esquema PostgreSQL e il frontend web con autenticazione JWT",
          "choice": "Autenticazione JWT stateless tra quattro microservizi, PostgreSQL e Mosquitto isolati in Docker",
        },
        "trainly": {
          "title": "Trainly – E-commerce fitness full-stack",
          "context": "Proyecto individual",
          "summary": "Cubre catálogo, carrito persistente, checkout de pedidos y panel administrativo CRUD en una aplicación publicada en Render",
          "role": "Diseñé el esquema de dati, backend Express, autenticazione, viste EJS e il despliegue in Render",
          "choice": "Separé rutas Express y consultas SQLite con MVC y DAO, usando Passport.js y middleware per i ruoli",
        },
        "tms": {
          "title": "TMS – Triage Management System",
          "context": "Equipo · 3 persone · UPO",
          "summary": "Coordina il percorso del paziente in pronto soccorso dalla segreteria alla visita medica e alla refertazione",
          "role": "Ho curato requisiti, documentazione, classi DAO, prenotazioni RF1 e calendario RF4 in collaborazione",
          "choice": "Ho separato GUI JavaFX, dominio e dati con MVC e DAO, usando otto eccezioni custom e JUnit 5",
        },
        "acdc": {
          "title": "Compilatore AcDc",
          "context": "Proyecto individual · UPO",
          "summary": "Traduce el linguaggio tipato ac a istruzioni per la calcolatrice a stack dc rilevando errori prima della generazione",
          "role": "Implementé scanner, parser recursivo, AST, Symbol Table, Type Checking, generatore dc y pruebas JUnit",
          "choice": "Usé Visitor Pattern sobre el AST para separar comprobación de tipos y generación de código dc",
        },
        "liste": {
          "title": "Gestor de listas de artículos",
          "context": "Proyecto individual · UPO",
          "summary": "Gestiona catálogo, liste personali, papelera e totali con ricerca e salvataggio locale in archivo",
          "role": "Desarrollé modelo, excepciones, controlador, interfaz Swing, persistencia en archivo y pruebas JUnit",
          "choice": "Separé el dominio MVC de la GUI, usando excepciones custom per validare le regole con JUnit",
        }
      },
      "seeking": {
        "title": "Cosa cerco",
        "card1Title": "Ruoli e disponibilità",
        "card1p1": "Ho già completato il tirocinio curriculare e mi manca un solo esame alla laurea.",
        "card1p2": "Sono disponibile da subito per qualsiasi tipo di contratto.",
        "card1p3": "Cerco ruoli junior o stage in ambito software, Java e frontend.",
        "card2Title": "Sede e ambiente di lavoro",
        "b1": "Zona Torino o Vercelli, in presenza oppure in modalità ibrida.",
        "b2": "Team in cui lavorare su codice reale fin da subito.",
        "b3": "Affiancamento iniziale e code review regolari per crescere sul campo."
      },
      "experience": {
        "title": "Esperienza",
        "realbit": {
          "date": "Mag 2026 – Giu 2026",
          "p1": "Stage curriculare di 250 ore su gestionale medicale conforme MDR.",
          "p2": "Migrazione interfaccia, nuovi moduli, fix ricerca asincrona, prototipo RAG locale e manuale utente."
        },
        "tutor": {
          "date": "Feb 2025 – Dic 2025",
          "role": "Tutor alla Didattica e Orientamento",
          "p1": "Due incarichi da 100 ore all'UPO. Nel primo ho seguito studenti sui corsi di programmazione, algoritmi e architettura, inclusi internazionali e con DSA.",
          "p2": "Nel secondo, allo sportello SOSTA, ho fatto orientamento, interviste alle matricole e supporto sul metodo di studio. Scomponevo i problemi prima della sintassi."
        },
        "trainer": {
          "date": "Gen 2025 – Dic 2025",
          "role": "Formatrice Junior in ambito Digitale",
          "org": "Fondazione Mondo Digitale, Torino",
          "p1": "Circa 40 ore in aula su due progetti. Con Coding Girls ho seguito 4 classi di prima media con Scratch fino alla premiazione finale.",
          "p2": "Con Roll Cloud ho tenuto lezioni su AI e cloud in due classi delle superiori, metà teoria e metà pratica. Adattavo ritmo ed esercizi ai gruppi."
        }
      },
      "education": {
        "title": "Formazione e lingue",
        "uni": {
          "date": "2023 – In corso (prossima alla laurea)",
          "degree": "Laurea Triennale in Informatica",
          "thesis": "Tesi: <em>Evoluzione di una piattaforma gestionale enterprise: modernizzazione dell'interfaccia utente e ricerca semantica tramite RAG con LLM locale</em>.",
          "average": "Media ponderata: 26,5/30 (manca un esame).",
          "exams": "Esami principali: Prog. 1 (30L), DB (30), Paradigmi (30), Sistemi in Rete (30), Ing. Software (28)."
        },
        "diploma": {
          "title": "Diploma in Sistemi Informativi Aziendali",
          "grade": "Voto: 88/100.",
          "focus": "Materie principali: informatica gestionale, database ed economia aziendale."
        },
        "languagesTitle": "Lingue",
        "langIt": "Italiano",
        "langItLevel": "Madrelingua",
        "langEs": "Spagnolo",
        "langEsLevel": "Madrelingua",
        "langEn": "Inglese",
        "langEnLevel": "Livello B1"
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

    /* === INGLESE === */
    "en": {
      "meta": {
        "description": "Portfolio of Angie Albitres, final-year Computer Science student. Internship experience on a Laravel business app, Java and SQL projects. Available now around Turin and Vercelli."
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
        "realbit": "Internship & thesis",
        "stack": "Skills",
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
        "role": "Junior Software Developer",
        "studies": "Final-year Computer Science student @ UPO",
        "available": "Available now",
        "cv": "Download CV",
        "contact": "Contact me",
        "terminalLabel": "Summary",
        "term": {
          "city": "city",
          "thesis": "thesis",
          "thesisValue": "Medical management system",
          "languages": "languages"
        }
      },
      "about": {
        "title": "About",
        "p1": "I am nearing graduation in Computer Science and bring a practical approach to my work, focused on understanding and solving concrete problems.",
        "p2": "The experience gained during my internship strengthened my interest in <strong>frontend</strong> development, alongside solid skills in <strong>databases</strong>, <strong>Java</strong>, and software design.",
        "p3": "My diploma in <strong>Business Information Systems</strong> gave me a solid foundation for analysing operational workflows and understanding business processes before translating them into code."
      },
      "approach": {
        "title": "How I work",
        "c1": {
          "title": "Understand the problem first",
          "p1": "I break down requirements and check existing flows before changing code.",
          "p2": "I document decisions clearly, as I did in the user manual written during my internship."
        },
        "c2": {
          "title": "Review and verify",
          "p1": "I enjoy peer code reviews and direct technical feedback.",
          "p2": "I test main user flows and edge cases before marking work as done."
        },
        "c3": {
          "title": "Responsible use of AI",
          "p1": "I use AI tools for simple, repetitive parts of a task.",
          "p2": "I always review every line and check each step carefully on complex logic."
        }
      },
      "realbit": {
        "eyebrow": "Internship & thesis",
        "title": "Continuously evolving a medical management system without interrupting operational workflows",
        "summary": "I contributed to the evolution of a PHP/Laravel medical management system in a regulated environment, working on interface redesign, new functional modules, and internal semantic search.",
        "contextLabel": "Context",
        "context": "I worked independently on a module under a company tutor's guidance, using GitLab and peer code reviews with a colleague.",
        "constraintsLabel": "Constraints",
        "constraint": "AI data and models processed entirely locally to ensure privacy and compliance.",
        "actionsLabel": "What I did",
        "actions": "I migrated the UI from AdminLTE to Metronic via a JS/jQuery layer and built new modules. I fixed async search bugs, built a RAG prototype, and wrote the user manual.",
        "detailsSummary": "Technical details & checks",
        "uiTitle": "UI migration and modules",
        "uiText": "The compatibility layer bridged selectors and events between Bootstrap 4 and 5. I replaced drawers with Offcanvas and handled logout via a POST form.",
        "uiModules": "I built modules for Tags, Projects and Revisions, Tasks with Quick View and approval workflows, Templates, Products, and Business Units.",
        "ragTitle": "Async search & RAG prototype",
        "ragText": "In global async search I fixed SQL grouping bugs, eager loading issues, authentication checks, and XSS vulnerabilities.",
        "ragText2": "In the RAG prototype an Artisan command stored embeddings in MySQL/MariaDB. The local LLM ran behind an SSH tunnel and PHP computed cosine similarity: working, not yet optimised.",
        "verifyTitle": "Testing and reviews",
        "verifyText": "I tested CRUD, assignments, approvals, revisions, async search, and export.",
        "reviewText": "Work was checked in weekly tutor reviews and a mid-internship review with a colleague."
      },
      "stack": {
        "title": "Skills",
        "languages": "Languages",
        "frameworks": "Frameworks & Databases",
        "tools": "Tools & Testing",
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
        "title": "Selected projects",
        "team": "Team",
        "team3": "Team",
        "solo": "Solo",
        "github": "GitHub code",
        "demo": "Live demo",
        "techLabel": "Technologies",
        "detailsSummary": "Technical details",
        "roleLabel": "My role",
        "choiceLabel": "Technical choice",
        "playnode": {
          "title": "PlayNode – IoT Tournament Platform",
          "context": "Team · 4 people · UPO",
          "summary": "Manages live matches and tournaments by connecting a web frontend, IoT devices, and simulators through MQTT Mosquitto",
          "role": "I designed the PostgreSQL schema and the web frontend with JWT authentication",
          "choice": "Stateless JWT authentication across four microservices, with PostgreSQL and Mosquitto isolated in Docker",
        },
        "trainly": {
          "title": "Trainly – E-commerce fitness full-stack",
          "context": "Proyecto individual",
          "summary": "Cubre catálogo, carrito persistente, checkout de pedidos y panel administrativo CRUD en una aplicación publicada en Render",
          "role": "Diseñé el esquema de dati, backend Express, autenticazione, viste EJS e il despliegue in Render",
          "choice": "Separé rutas Express y consultas SQLite con MVC y DAO, usando Passport.js y middleware per i ruoli",
        },
        "tms": {
          "title": "TMS – Triage Management System",
          "context": "Equipo · 3 persone · UPO",
          "summary": "Coordina il percorso del paziente in pronto soccorso dalla segreteria alla visita medica e alla refertazione",
          "role": "Ho curato requisiti, documentazione, classi DAO, prenotazioni RF1 e calendario RF4 in collaborazione",
          "choice": "Ho separato GUI JavaFX, dominio e dati con MVC e DAO, usando otto eccezioni custom e JUnit 5",
        },
        "acdc": {
          "title": "AcDc Compiler",
          "context": "Individual project · UPO",
          "summary": "Translates the typed ac source language into dc stack-calculator instructions while detecting errors before generation",
          "role": "I implemented the scanner, recursive parser, AST, Symbol Table, Type Checking, dc generator, and JUnit tests",
          "choice": "I used the Visitor Pattern on the AST to separate type checks from dc target-code generation",
        },
        "liste": {
          "title": "Article List Manager",
          "context": "Individual project · UPO",
          "summary": "Manages a catalogue, personal lists, trash, search, totals, and local file persistence",
          "role": "I developed the object model, exceptions, controller, Swing interface, file persistence, and JUnit tests",
          "choice": "I separated the MVC domain from the GUI and used custom exceptions to test rules with JUnit",
        }
      },
      "seeking": {
        "title": "What I am looking for",
        "card1Title": "Roles & availability",
        "card1p1": "I have completed my curricular internship and have only one exam left before graduating.",
        "card1p2": "I am available immediately for any contract type.",
        "card1p3": "I am looking for junior roles or internships in software, Java, and frontend.",
        "card2Title": "Location & team fit",
        "b1": "Turin or Vercelli area, on-site or hybrid.",
        "b2": "A team where I can contribute to production code right away.",
        "b3": "Initial mentoring and regular code reviews to keep growing on the job."
      },
      "experience": {
        "title": "Experience",
        "realbit": {
          "date": "May 2026 – Jun 2026",
          "p1": "250-hour curricular internship on an MDR-compliant medical management app.",
          "p2": "UI migration, new modules, async search fixes, local RAG prototype, and user manual."
        },
        "tutor": {
          "date": "Feb 2025 – Dec 2025",
          "role": "Teaching & Orientation Tutor",
          "p1": "Two 100-hour appointments at UPO. I supported students in programming, algorithms, and computer architecture, including international students and students with learning differences.",
          "p2": "At the SOSTA desk I handled orientation, freshman interviews, and study-method guidance. I broke problems into small steps before looking at syntax."
        },
        "trainer": {
          "date": "Jan 2025 – Dec 2025",
          "role": "Junior Digital Trainer",
          "org": "Fondazione Mondo Digitale, Turin",
          "p1": "Around 40 classroom hours across two projects. In Coding Girls I guided four middle-school classes using Scratch up to the final award event.",
          "p2": "In Roll Cloud I taught AI and cloud to two high-school classes, half theory and half practice. I adapted exercises to different paces."
        }
      },
      "education": {
        "title": "Education & languages",
        "uni": {
          "date": "2023 – Present (nearing graduation)",
          "degree": "BSc in Computer Science",
          "thesis": "Thesis: <em>Evolution of an enterprise management platform: user-interface modernisation and semantic search through RAG with a local LLM</em>.",
          "average": "Weighted average: 26.5/30 on the 18–30 Italian scale (one exam left).",
          "exams": "Key exams: Programming 1 (30L), Databases (30), Paradigms (30), Network Systems (30), Software Engineering (28)."
        },
        "diploma": {
          "title": "Diploma in Business Information Systems",
          "grade": "Grade: 88/100 (Italian secondary-school scale).",
          "focus": "Focus: business computing, databases, and business economics."
        },
        "languagesTitle": "Languages",
        "langIt": "Italian",
        "langItLevel": "Native",
        "langEs": "Spanish",
        "langEsLevel": "Native",
        "langEn": "English",
        "langEnLevel": "B1 level"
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
