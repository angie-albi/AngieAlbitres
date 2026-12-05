/* ==========================================================================
   DIZIONARI MULTILINGUA IT / ES / EN (js/i18n.js)
   ==========================================================================
   Questo file contiene tutti i testi traducibili del portfolio in tre lingue:
   italiano ("it"), spagnolo ("es") e inglese ("en").

   Come funziona:
- Le chiavi di questo oggetto corrispondono agli attributi presenti in index.html:
  - data-i18n="percorso.chiave"       -> sostituisce solo testo (textContent)
  - data-i18n-html="percorso.chiave"  -> sostituisce HTML formattato (innerHTML)
  - data-i18n-attr="attr:chiave"      -> aggiorna attributi (es. aria-label)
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
    "hero": {
      "name": "Angie Albitres",
      "term": {
        "cmd": "whoami",
        "cityValue": "Saluggia, Vercelli",
        "stack": "focus",
        "stackValue": "Frontend · Java · SQL",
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
      "email": "albitres2004@gmail.com"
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
        "description": "Portfolio di Angie Albitres, Junior Software Developer laureanda in Informatica all'Università del Piemonte Orientale. Competenze in Frontend, Java e SQL. Disponibile subito."
      },
      "a11y": {
        "skip": "Vai al contenuto",
        "home": "AA, inizio",
        "lang": "Lingua",
        "themeToDark": "Passa al tema scuro",
        "themeToLight": "Passa al tema chiaro",
        "newTab": " (si apre in una nuova scheda)",
        "github": "GitHub (si apre in una nuova scheda)",
        "linkedin": "LinkedIn (si apre in una nuova scheda)",
        "top": "Torna su",
        "themeDark": "Tema scuro",
        "themeLight": "Tema chiaro",
        "technologies": "Tecnologie",
        "experienceChips": "Ambiti e tecnologie",
        "educationChips": "Ambiti di studio",
        "languageChips": "Livello e utilizzo",
        "toneChips": "Competenze trasversali"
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
        "close": "Chiudi",
        "languages": "Lingue"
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
      "realbit": {
        "eyebrow": "Stage e tesi",
        "title": "Evoluzione continua di un gestionale medicale senza interrompere i flussi operativi",
        "summary": "Ho contribuito all'evoluzione di un gestionale medicale PHP/Laravel in ambiente regolamentato, curando il restyling dell'interfaccia, lo sviluppo di nuovi moduli funzionali e una ricerca semantica interna.",
        "periodLabel": "Periodo",
        "period": "250 ore · Mag–Giu 2026",
        "roleLabel": "Ruolo",
        "role": "Software Developer Intern",
        "constraintLabel": "Vincolo",
        "constraint": "Dati e modelli AI elaborati interamente in locale per garantire privacy e conformità.",
        "problemLabel": "Problema",
        "problem": "Modernizzare AdminLTE verso Metronic. Aggiungere funzionalità senza regressioni.",
        "decisionLabel": "Decisione",
        "decision": "Usare un JS Bridge intermedio. Mantenere il backend esistente durante la migrazione.",
        "detailsSummary": "Dettagli tecnici e verifiche",
        "uiTitle": "Migrazione UI",
        "uiText": "Ho adattato selettori, eventi e componenti da Bootstrap 4/AdminLTE a Bootstrap 5/Metronic.",
        "uiTest": "Ho sostituito i drawer con Offcanvas e gestito il logout con un form POST nascosto. Ho alternato i temi tramite .env e confrontato i flussi prima e dopo la migrazione.",
        "ragTitle": "Ricerca semantica locale",
        "ragText": "Ho indicizzato progetti, task, template e tag estratti da MariaDB/MySQL. Una configurazione Artisan selezionava campi e lingue.",
        "ragText2": "Due modelli locali generavano embedding e commenti sui primi tre risultati tramite API compatibili con OpenAI. MariaDB/MySQL calcolava la distanza coseno con funzioni vettoriali native.",
        "verifyTitle": "Verifica e collaborazione",
        "verifyText": "Ho testato CRUD, assegnazioni, approvazioni, revisioni, ricerca asincrona ed export.",
        "reviewText": "Ho lavorato con revisioni settimanali del tutor e una review intermedia con un responsabile. Ho redatto il manuale utente per operatori e responsabili."
      },
      "stack": {
        "title": "Competenze",
        "languages": "Linguaggi",
        "frameworks": "Framework & Database",
        "tools": "Strumenti & Testing"
      },
      "projects": {
        "title": "Progetti principali",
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
          "role": "Ho progettato lo schema PostgreSQL e il frontend web con autenticazione JWT.",
          "choice": "Autenticazione JWT stateless tra quattro microservizi, PostgreSQL e Mosquitto isolati in Docker."
        },
        "trainly": {
          "title": "Trainly – E-commerce Fitness Full-Stack",
          "context": "Progetto individuale",
          "summary": "Copre catalogo, carrello persistente, checkout ordini e pannello amministrativo CRUD in un'applicazione pubblicata su Render",
          "role": "Ho progettato schema database, backend Express, autenticazione, viste EJS e deploy su Render.",
          "choice": "Ho separato route Express e query SQLite con MVC e DAO, usando Passport.js e middleware per i ruoli."
        },
        "tms": {
          "title": "TMS – Triage Management System",
          "context": "Team · 3 persone · UPO",
          "summary": "Coordina il percorso del paziente in pronto soccorso dalla segreteria alla visita medica e alla refertazione",
          "role": "Ho curato requisiti, documentazione, classi DAO, prenotazioni RF1 e calendario RF4 in collaborazione.",
          "choice": "Ho separato GUI JavaFX, dominio e dati con MVC e DAO, usando eccezioni custom e JUnit 5."
        },
        "acdc": {
          "title": "Compilatore AcDc",
          "context": "Progetto individuale · UPO",
          "summary": "Traduce il linguaggio tipizzato ac in istruzioni per la calcolatrice a stack dc rilevando errori prima della generazione",
          "role": "Ho implementato scanner, parser ricorsivo, AST, Symbol Table, Type Checking, generatore dc e test JUnit.",
          "choice": "Ho usato Visitor Pattern sull'AST per separare controlli di tipo e generazione del codice dc."
        },
        "liste": {
          "title": "Gestore Liste Articoli",
          "context": "Progetto individuale · UPO",
          "summary": "Gestisce catalogo, liste personali, cestino e totali con ricerca e salvataggio locale su file",
          "role": "Ho sviluppato modello, eccezioni, controller, interfaccia Swing, persistenza su file e test JUnit.",
          "choice": "Ho separato il dominio MVC dalla GUI, usando eccezioni custom per validare le regole con JUnit."
        }
      },
      "experience": {
        "title": "Esperienza",
        "techLabel": "Ambiti e tecnologie",
        "realbit": {
          "date": "Mag 2026 – Giu 2026",
          "p1": "Stage curriculare (250 ore) sullo sviluppo evolutivo di un gestionale medicale PHP/Laravel conforme ai requisiti MDR.",
          "p2": "Migrazione UI da AdminLTE a Metronic tramite JS Bridge, sviluppo di nuovi moduli funzionali e ricerca semantica locale.",
          "chipRag": "RAG locale"
        },
        "tutor": {
          "date": "Feb 2025 – Dic 2025",
          "role": "Tutor alla Didattica e Orientamento",
          "p1": "Affiancamento nello studio delle materie informatiche di base, anche con studenti internazionali e con DSA.",
          "p2": "Attività allo sportello SOSTA: orientamento universitario, colloqui con le matricole e supporto sul metodo di studio.",
          "chip1": "Programmazione",
          "chip2": "Didattica",
          "chip3": "Orientamento",
          "chip4": "Supporto DSA"
        },
        "trainer": {
          "date": "Gen 2025 – Dic 2025",
          "role": "Formatrice Junior in ambito Digitale",
          "org": "Fondazione Mondo Digitale, Torino",
          "p1": "Conduzione di laboratori pratici nelle scuole medie e superiori su logica di programmazione e pensiero computazionale.",
          "p2": "Moduli didattici su Cloud Computing e introduzione all'Intelligenza Artificiale.",
          "chip1": "Logica di programmazione",
          "chip2": "Cloud",
          "chip3": "Intelligenza Artificiale",
          "chip4": "Formazione"
        }
      },
      "education": {
        "title": "Formazione e lingue",
        "focusLabel": "Ambiti principali",
        "languagesTitle": "Lingue",
        "lang": {
          "it": "Italiano",
          "itLevel": "Madrelingua",
          "es": "Spagnolo",
          "esLevel": "Madrelingua",
          "en": "Inglese",
          "enLevel": "Livello B1"
        },
        "uni": {
          "date": "2023 – In corso",
          "degree": "Laurea Triennale in Informatica",
          "thesis": "Tesi: <em>Evoluzione di una piattaforma gestionale enterprise: modernizzazione dell'interfaccia utente e ricerca semantica tramite RAG con LLM locale</em>.",
          "average": "Media ponderata: 26,5/30.",
          "exams": "Esami chiave: Prog. 1 (30L), DB (30), Paradigmi (30), Sistemi in Rete (30), Ing. Software (28).",
          "chip2": "Database",
          "chip3": "Ingegneria del Software",
          "chip4": "Sistemi in Rete"
        },
        "diploma": {
          "title": "Diploma in Sistemi Informativi Aziendali",
          "grade": "Voto: 88/100.",
          "focus": "Focus su informatica gestionale, progettazione di database, analisi dei flussi operativi ed economia aziendale.",
          "chip1": "Informatica gestionale",
          "chip2": "SQL & Database",
          "chip3": "Flussi aziendali"
        }
      },
      "contact": {
        "title": "Mettiamoci in contatto!",
        "emailLabel": "Email",
        "copy": "Copia email",
        "copied": "Email copiata negli appunti.",
        "copyFail": "Non sono riuscita a copiare l'email. Selezionala a mano."
      },
      "languages": {
        "eyebrow": "Competenze linguistiche",
        "title": "Lingue",
        "it": {
          "level": "Madrelingua",
          "name": "Italiano",
          "desc": "Padronanza completa in ambito accademico, professionale e nella redazione di documentazione tecnica.",
          "chipLevel": "C2 · Madrelingua",
          "chipUse": "Documentazione tecnica"
        },
        "es": {
          "level": "Madrelingua",
          "name": "Spagnolo",
          "desc": "Padronanza nativa con piena fluidità orale e scritta in contesti professionali e internazionali.",
          "chipLevel": "C2 · Madrelingua",
          "chipUse": "Comunicazione attiva"
        },
        "en": {
          "level": "Livello B1 · Idoneità universitaria",
          "name": "Inglese",
          "desc": "Comprensione di documentazione tecnica, specifiche software e risorse informatiche.",
          "chipLevel": "B1 · Intermedio",
          "chipUse": "Lettura tecnica"
        }
      }
    },

    /* === SPAGNOLO === */
    "es": {
      "meta": {
        "description": "Portfolio de Angie Albitres, Junior Software Developer próxima a graduarse en Informática en la Università del Piemonte Orientale. Competencias en Frontend, Java y SQL. Disponible de inmediato."
      },
      "a11y": {
        "skip": "Saltar al contenido",
        "home": "AA, inicio",
        "lang": "Idioma",
        "themeToDark": "Activar tema oscuro",
        "themeToLight": "Activar tema claro",
        "newTab": " (se abre en una pestaña nueva)",
        "github": "GitHub (se abre en una pestaña nueva)",
        "linkedin": "LinkedIn (se abre en una pestaña nueva)",
        "top": "Volver arriba",
        "themeDark": "Tema oscuro",
        "themeLight": "Tema claro",
        "technologies": "Tecnologías",
        "experienceChips": "Áreas y tecnologías",
        "educationChips": "Áreas de estudio",
        "languageChips": "Nivel y uso",
        "toneChips": "Competencias transversales"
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
        "close": "Cerrar",
        "languages": "Idiomas"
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
        "p3": "El diploma en <strong>Sistemas de Información Empresarial</strong> me ha proporcionado una base sólida per analizzare i flussi operativi e comprendere i processi aziendali prima di tradurli a codice."
      },
      "realbit": {
        "eyebrow": "Prácticas y tesis",
        "title": "Evolución continua de un software de gestión médica sin interrumpir los flussi operativi",
        "summary": "He contribuido a la evolución de un software de gestión médica PHP/Laravel en un entorno regolato, encargándome del rediseño de la interfaz, el desarrollo de nuevos módulos funcionales y una búsqueda semántica interna.",
        "periodLabel": "Periodo",
        "period": "250 horas · May–Jun 2026",
        "roleLabel": "Rol",
        "role": "Software Developer Intern",
        "constraintLabel": "Restricción",
        "constraint": "Dati e modelli di IA elaborati interamente in locale per garantire la privacy e il rispetto delle normative.",
        "problemLabel": "Problema",
        "problem": "Modernizar AdminLTE hacia Metronic. Añadir funcionalidades sin regresiones.",
        "decisionLabel": "Decisión",
        "decision": "Usar un JS Bridge intermedio. Mantener el backend esistente durante la migración.",
        "detailsSummary": "Detalles técnicos y pruebas",
        "uiTitle": "Migración de UI",
        "uiText": "Adapté selectores, eventi e componenti da Bootstrap 4/AdminLTE a Bootstrap 5/Metronic.",
        "uiTest": "Sustituí los cajones por Offcanvas y gestioné el cierre de sesión mediante un formulario POST oculto. Alterné los temi tramite .env e confrontato i flussi prima e dopo la migrazione.",
        "ragTitle": "Búsqueda semántica local",
        "ragText": "Indexé proyectos, tareas, plantillas y etiquetas extraídos de MariaDB/MySQL. Una configuración Artisan seleccionaba campos e idiomas.",
        "ragText2": "Dos modelli locali generavano embeddings e resúmenes dei tre primi risultati tramite API compatibili con OpenAI. MariaDB/MySQL calcolava la distanza coseno con funzioni vettoriali nativas.",
        "verifyTitle": "Verifica e collaborazione",
        "verifyText": "He probado CRUD, asignaciones, aprobaciones, revisiones, búsqueda asíncrona y exportación.",
        "reviewText": "Trabajé con revisiones settimanali del tutor e una revisión intermedia con una responsabile. Redacté el manual de usuario per operatori e responsabili."
      },
      "stack": {
        "title": "Competencias",
        "languages": "Lenguajes",
        "frameworks": "Frameworks y bases de datos",
        "tools": "Herramientas y testing"
      },
      "projects": {
        "title": "Progetti principali",
        "github": "Código GitHub",
        "demo": "Demo Live",
        "techLabel": "Tecnologie",
        "detailsSummary": "Detalles técnicos",
        "roleLabel": "Mi rol",
        "choiceLabel": "Decisión tecnica",
        "playnode": {
          "title": "PlayNode – Plataforma de Torneos IoT",
          "context": "Equipo · 4 persone · UPO",
          "summary": "Gestiona partidas y torneos in vivo collegando il frontend web, dispositivi IoT e simulatori mediante MQTT Mosquitto.",
          "role": "Diseñé el esquema PostgreSQL y el frontend web con autenticazione JWT.",
          "choice": "Autenticazione JWT senza stato tra quattro microservizi, con PostgreSQL e Mosquitto isolati in Docker."
        },
        "trainly": {
          "title": "Trainly – E-commerce Fitness Full-Stack",
          "context": "Proyecto individual",
          "summary": "Cubre catálogo, carrito persistente, checkout de pedidos y panel administrativo CRUD en una aplicación publicada en Render",
          "role": "Diseñé el esquema de base de datos, backend Express, autenticación, vistas EJS y despliegue en Render.",
          "choice": "Separé rutas Express y consultas SQLite con MVC e DAO, usando Passport.js y middleware para los roles."
        },
        "tms": {
          "title": "TMS – Triage Management System",
          "context": "Equipo · 3 persone · UPO",
          "summary": "Coordina el recorrido del paziente in pronto soccorso dalla segreteria alla visita medica e alla refertazione",
          "role": "Gestioné requisiti, documentazione, classi DAO, prenotazioni RF1 e calendario RF4 in collaborazione.",
          "choice": "Separé GUI JavaFX, dominio y dati con MVC y DAO, usando excepciones personalizadas y JUnit 5."
        },
        "acdc": {
          "title": "Compilatore AcDc",
          "context": "Proyecto individual · UPO",
          "summary": "Traduce el linguaggio tipado ac a instrucciones para la calculadora de pila dc detectando errores antes de la generazione",
          "role": "Implementé escáner, parser recursivo, AST, Symbol Table, Type Checking, generador dc y pruebas JUnit.",
          "choice": "Usé Visitor Pattern sobre el AST para separare comprobación de tipos y generación del código dc."
        },
        "liste": {
          "title": "Gestor de Listas de Artículos",
          "context": "Proyecto individual · UPO",
          "summary": "Gestiona catálogo, listas personales, papelera y totales con búsqueda y guardado local en archivo",
          "role": "Desarrollé modelo, excepciones, controlador, interfaz Swing, persistencia en archivo y pruebas JUnit.",
          "choice": "Separé el dominio MVC de la GUI, usando excepciones personalizadas para validar las reglas con JUnit."
        }
      },
      "experience": {
        "title": "Experiencia",
        "techLabel": "Áreas y tecnologías",
        "realbit": {
          "date": "May 2026 – Jun 2026",
          "p1": "Prácticas curriculares (250 horas) en el desarrollo evolutivo de un software de gestión médica PHP/Laravel conforme a MDR.",
          "p2": "Migración UI de AdminLTE a Metronic mediante JS Bridge, sviluppo di nuovi moduli funzionali e ricerca semantica locale.",
          "chipRag": "RAG locale"
        },
        "tutor": {
          "date": "Feb 2025 – Dic 2025",
          "role": "Tutora de Docencia e Orientación",
          "p1": "Apoyo al estudio de asignaturas básicas de informática, incluyendo estudiantes internacionales e con difficoltà di apprendimento.",
          "p2": "Atención en el servicio SOSTA: orientación universitaria, entrevistas a estudiantes de nuevo ingreso y método de estudio.",
          "chip1": "Programmazione",
          "chip3": "Orientazione"
        },
        "trainer": {
          "date": "Ene 2025 – Dic 2025",
          "role": "Formadora Junior en Ámbito Digital",
          "org": "Fondazione Mondo Digitale, Turín",
          "p1": "Talleres prácticos en centros de secundaria y bachillerato sobre lógica de programación y pensamiento computacional.",
          "p2": "Módulos formativos sobre Cloud Computing e introducción a la Inteligencia Artificial.",
          "chip1": "Lógica de programación",
          "chip2": "Cloud",
          "chip3": "Inteligencia Artificiale",
          "chip4": "Formazione"
        }
      },
      "education": {
        "title": "Formación e idiomas",
        "focusLabel": "Áreas principales",
        "languagesTitle": "Idiomas",
        "lang": {
          "it": "Italiano",
          "itLevel": "Nativo",
          "es": "Español",
          "esLevel": "Nativo",
          "en": "Inglés",
          "enLevel": "Nivel B1"
        },
        "uni": {
          "date": "2023 – En curso",
          "degree": "Grado en Ingeniería Informática",
          "thesis": "Tesis: <em>Evolución de una plataforma de gestión empresarial: modernización de la interfaz de usuario y búsqueda semántica mediante RAG con LLM local</em>.",
          "average": "Nota media ponderada: 26,5/30.",
          "exams": "Asignaturas clave: Programación 1 (30L), Bases de Datos (30), Paradigmas (30), Sistemas en Red (30), Ingeniería del Software (28).",
          "chip2": "Bases de datos",
          "chip3": "Ingeniería del Software",
          "chip4": "Sistemas en Red"
        },
        "diploma": {
          "title": "Bachillerato Técnico en Sistemas de Información Empresarial",
          "grade": "Calificación: 88/100.",
          "focus": "Enfoque en informática de gestión, diseño de bases de datos, análisis de flujos operativos y economía empresarial.",
          "chip1": "Informática de gestión",
          "chip2": "SQL & Bases de datos",
          "chip3": "Flujos empresariales"
        }
      },
      "contact": {
        "title": "¡Pongámonos en contacto!",
        "emailLabel": "Email",
        "copy": "Copiar email",
        "copied": "Email copiado al portapapeles.",
        "copyFail": "No se pudo copiar el email. Selecciónalo manualmente."
      },
      "languages": {
        "eyebrow": "Competencias lingüísticas",
        "title": "Idiomas",
        "it": {
          "level": "Nativo",
          "name": "Italiano",
          "desc": "Dominio completo in contesti accademici e professionali, nonché nella redazione di documentazione tecnica.",
          "chipLevel": "C2 · Nativo",
          "chipUse": "Documentazione tecnica"
        },
        "es": {
          "level": "Nativo",
          "name": "Español",
          "desc": "Competencia nativa con plena fluidez oral y escrita in contesti professionali e internazionali.",
          "chipLevel": "C2 · Nativo",
          "chipUse": "Comunicación attiva"
        },
        "en": {
          "level": "Nivel B1 · Aptitud universitaria",
          "name": "Inglés",
          "desc": "Comprensión de documentación técnica, especificaciones de software y risorse informatiche.",
          "chipLevel": "B1 · Intermedio",
          "chipUse": "Lectura tecnica"
        }
      }
    },

    /* === INGLESE === */
    "en": {
      "meta": {
        "description": "Portfolio of Angie Albitres, Junior Software Developer and final-year Computer Science student at Università del Piemonte Orientale. Skilled in Frontend, Java, and SQL. Available immediately."
      },
      "a11y": {
        "skip": "Skip to content",
        "home": "AA, home",
        "lang": "Language",
        "themeToDark": "Switch to dark theme",
        "themeToLight": "Switch to light theme",
        "newTab": " (opens in a new tab)",
        "github": "GitHub (opens in a new tab)",
        "linkedin": "LinkedIn (opens in a new tab)",
        "top": "Back to top",
        "themeDark": "Dark theme",
        "themeLight": "Light theme",
        "technologies": "Technologies",
        "experienceChips": "Areas and technologies",
        "educationChips": "Areas of study",
        "languageChips": "Level and use",
        "toneChips": "Cross-functional skills"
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
        "close": "Close",
        "languages": "Languages"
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
      "realbit": {
        "eyebrow": "Internship & thesis",
        "title": "Continuously evolving a medical management system without interrupting operational workflows",
        "summary": "I contributed to the evolution of a PHP/Laravel medical management system in a regulated environment, working on interface redesign, new functional modules, and internal semantic search.",
        "periodLabel": "Period",
        "period": "250 hours · May–Jun 2026",
        "roleLabel": "Role",
        "role": "Software Developer Intern",
        "constraintLabel": "Constraint",
        "constraint": "AI data and models processed entirely locally to ensure privacy and compliance.",
        "problemLabel": "Problem",
        "problem": "Modernise AdminLTE to Metronic. Add new features without introducing regressions.",
        "decisionLabel": "Decision",
        "decision": "Use an intermediate JS Bridge. Keep the existing backend intact during migration.",
        "detailsSummary": "Technical details & checks",
        "uiTitle": "UI Migration",
        "uiText": "I adapted selectors, events, and components from Bootstrap 4/AdminLTE to Bootstrap 5/Metronic.",
        "uiTest": "I replaced drawers with Offcanvas and handled logout via a hidden POST form. I toggled themes via .env and compared workflows before and after migration.",
        "ragTitle": "Local semantic search",
        "ragText": "I indexed projects, tasks, templates, and tags extracted from MariaDB/MySQL. An Artisan configuration selected fields and languages.",
        "ragText2": "Two local models generated embeddings and summaries on the top three results via OpenAI-compatible APIs. MariaDB/MySQL computed cosine distance using native vector functions.",
        "verifyTitle": "Verification & collaboration",
        "verifyText": "I tested CRUD operations, assignments, approvals, revisions, async search, and exports.",
        "reviewText": "I worked with weekly tutor reviews and a mid-internship review with a manager. I wrote the user manual for operators and managers."
      },
      "stack": {
        "title": "Skills",
        "languages": "Languages",
        "frameworks": "Frameworks & Databases",
        "tools": "Tools & Testing"
      },
      "projects": {
        "title": "Selected projects",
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
          "role": "I designed the PostgreSQL schema and the web frontend with JWT authentication.",
          "choice": "Stateless JWT authentication across four microservices, with PostgreSQL and Mosquitto isolated in Docker."
        },
        "trainly": {
          "title": "Trainly – Full-Stack Fitness E-commerce",
          "context": "Individual project",
          "summary": "Covers product catalogue, persistent shopping cart, order checkout, and CRUD admin dashboard in an app deployed on Render",
          "role": "I designed the database schema, Express backend, authentication, EJS views, and Render deployment.",
          "choice": "I separated Express routes and SQLite queries with MVC and DAO, using Passport.js and role-based middleware."
        },
        "tms": {
          "title": "TMS – Triage Management System",
          "context": "Team · 3 people · UPO",
          "summary": "Coordinates the emergency-room patient journey from front-desk intake to medical examination and clinical reporting",
          "role": "I handled requirements, documentation, DAO classes, RF1 bookings, and RF4 scheduling in collaboration.",
          "choice": "I separated JavaFX GUI, domain, and data layers with MVC and DAO, using custom exceptions and JUnit 5."
        },
        "acdc": {
          "title": "AcDc Compiler",
          "context": "Individual project · UPO",
          "summary": "Translates the typed ac source language into dc stack-calculator instructions while detecting errors before generation",
          "role": "I implemented the scanner, recursive parser, AST, Symbol Table, Type Checking, dc generator, and JUnit tests.",
          "choice": "I used the Visitor Pattern on the AST to separate type checks from dc target-code generation."
        },
        "liste": {
          "title": "Article List Manager",
          "context": "Individual project · UPO",
          "summary": "Manages a catalogue, personal lists, trash, search, totals, and local file persistence",
          "role": "I developed the object model, exceptions, controller, Swing interface, file persistence, and JUnit tests.",
          "choice": "I separated the MVC domain from the GUI and used custom exceptions to test rules with JUnit."
        }
      },
      "experience": {
        "title": "Experience",
        "techLabel": "Areas and technologies",
        "realbit": {
          "date": "May 2026 – Jun 2026",
          "p1": "Curricular internship (250 hours) on the continuous evolution of an MDR-compliant PHP/Laravel medical management system.",
          "p2": "UI migration from AdminLTE to Metronic via a JS Bridge, development of new functional modules, and local semantic search.",
          "chipRag": "Local RAG"
        },
        "tutor": {
          "date": "Feb 2025 – Dec 2025",
          "role": "Teaching & Orientation Tutor",
          "p1": "Academic tutoring in core computer science courses, supporting international students and students with learning disabilities.",
          "p2": "SOSTA desk activities: academic guidance, freshman interviews, and study-method coaching.",
          "chip1": "Programming",
          "chip2": "Teaching",
          "chip3": "Orientation",
          "chip4": "Learning support"
        },
        "trainer": {
          "date": "Jan 2025 – Dec 2025",
          "role": "Junior Digital Trainer",
          "org": "Fondazione Mondo Digitale, Turin",
          "p1": "Hands-on workshops in middle and high schools focused on programming logic and computational thinking.",
          "p2": "Practical modules on Cloud Computing and introductory Artificial Intelligence.",
          "chip1": "Programming logic",
          "chip2": "Cloud",
          "chip3": "Artificial Intelligence",
          "chip4": "Training"
        }
      },
      "education": {
        "title": "Education & Languages",
        "focusLabel": "Core areas",
        "languagesTitle": "Languages",
        "lang": {
          "it": "Italian",
          "itLevel": "Native",
          "es": "Spanish",
          "esLevel": "Native",
          "en": "English",
          "enLevel": "B1 Level"
        },
        "uni": {
          "date": "2023 – Present",
          "degree": "B.Sc. in Computer Science",
          "thesis": "Thesis: <em>Evolution of an enterprise management platform: user interface modernization and semantic search via RAG with a local LLM</em>.",
          "average": "Weighted GPA: 26.5/30.",
          "exams": "Key courses: Programming 1 (30L), Databases (30), Programming Paradigms (30), Networked Systems (30), Software Engineering (28).",
          "chip2": "Databases",
          "chip3": "Software Engineering",
          "chip4": "Networked Systems"
        },
        "diploma": {
          "title": "High School Diploma in Business Information Systems",
          "grade": "Final grade: 88/100.",
          "focus": "Focus on management informatics, database design, business workflow analysis, and business economics.",
          "chip1": "Management informatics",
          "chip2": "SQL & Databases",
          "chip3": "Business workflows"
        }
      },
      "contact": {
        "title": "Let's talk",
        "emailLabel": "Email",
        "copy": "Copy email",
        "copied": "Email copied to the clipboard.",
        "copyFail": "I couldn't copy the email. Please select it manually."
      },
      "languages": {
        "eyebrow": "Language skills",
        "title": "Languages",
        "it": {
          "level": "Native",
          "name": "Italian",
          "desc": "Full professional and academic proficiency, including the writing of technical documentation.",
          "chipLevel": "C2 · Native",
          "chipUse": "Technical documentation"
        },
        "es": {
          "level": "Native",
          "name": "Spanish",
          "desc": "Native proficiency with fluent oral and written communication in professional and international settings.",
          "chipLevel": "C2 · Native",
          "chipUse": "Active communication"
        },
        "en": {
          "level": "B1 · University requirement",
          "name": "English",
          "desc": "Strong comprehension of technical documentation, software specifications, and computer-science resources.",
          "chipLevel": "B1 · Intermediate",
          "chipUse": "Technical reading"
        }
      }
    }
  };

  /* ------------------------------------------------------------------------
3. UNIONE DEI TESTI CONDIVISI ED ESPORTAZIONE GLOBALE
     ------------------------------------------------------------------------ */

  /**
- Copia ricorsivamente dentro "target" (una lingua specifica) le chiavi
- presenti in "source" (l'oggetto shared), solo se non già definite.
- In questo modo eventuali traduzioni specifiche hanno sempre la priorità.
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

  // Allineamento finale: evita chiavi mancanti e mantiene coerenti testi,
  // messaggi accessibili e metadati nelle tre lingue.
  var corrections = {
    "it": {
      "meta": { "imageAlt": "Angie Albitres, Junior Software Developer" },
      "a11y": {
        "themeDark": "Tema scuro",
        "themeLight": "Tema chiaro",
        "technologies": "Tecnologie",
        "experienceChips": "Ambiti e tecnologie",
        "educationChips": "Ambiti di studio",
        "languageChips": "Livello e utilizzo",
        "toneChips": "Competenze trasversali"
      },
      "nav": { "languages": "Lingue" },
      "experience": {
        "eyebrow": "Percorso professionale",
        "detailsSummary": "Dettagli attività"
      },
      "education": {
        "title": "Formazione",
        "eyebrow": "Percorso accademico",
        "detailsSummary": "Dettagli percorso"
      },
      "languages": {
        "eyebrow": "Competenze linguistiche",
        "title": "Lingue",
        "it": {
          "level": "Madrelingua",
          "name": "Italiano",
          "desc": "Padronanza completa in ambito accademico, professionale e nella redazione di documentazione tecnica.",
          "chipLevel": "C2 · Madrelingua",
          "chipUse": "Documentazione tecnica"
        },
        "es": {
          "level": "Madrelingua",
          "name": "Spagnolo",
          "desc": "Padronanza nativa con piena fluidità orale e scritta in contesti professionali e internazionali.",
          "chipLevel": "C2 · Madrelingua",
          "chipUse": "Comunicazione attiva"
        },
        "en": {
          "level": "Livello B1 · Idoneità universitaria",
          "name": "Inglese",
          "desc": "Comprensione di documentazione tecnica, specifiche software e risorse informatiche.",
          "chipLevel": "B1 · Intermedio",
          "chipUse": "Lettura tecnica"
        }
      }
    },
    "es": {
      "meta": { "imageAlt": "Angie Albitres, Junior Software Developer" },
      "a11y": {
        "themeDark": "Tema oscuro",
        "themeLight": "Tema claro",
        "technologies": "Tecnologías",
        "experienceChips": "Áreas y tecnologías",
        "educationChips": "Áreas de estudio",
        "languageChips": "Nivel y uso",
        "toneChips": "Competencias transversales"
      },
      "nav": { "languages": "Idiomas" },
      "realbit": {
        "ragText2": "Dos modelos locales generaron embeddings y resúmenes de los tres primeros resultados mediante API compatibles con OpenAI. MariaDB/MySQL calculó la distancia coseno con funzioni vettoriali nativas.",
        "reviewText": "Trabajé con revisiones semanales del tutor y una revisión intermedia con una responsabile. Redacté el manual de usuario para operadores y responsables.",
        "uiTest": "Sustituí los cajones por Offcanvas y gestioné el cierre de sesión mediante un formulario POST oculto. Alterné los temas mediante .env e comparé los flussi antes y después de la migración."
      },
      "projects": {
        "playnode": {
          "summary": "Gestiona partidas y torneos en vivo collegando il frontend web, dispositivi IoT e simulatori tramite MQTT Mosquitto.",
          "choice": "Autenticazione JWT senza stato tra quattro microservizi, con PostgreSQL e Mosquitto isolati in Docker."
        }
      },
      "experience": {
        "eyebrow": "Trayectoria professionale",
        "detailsSummary": "Detalles de la actividad",
        "realbit": { "p1": "Prácticas curriculares (250 ore) in la evolución continua di un gestionale medicale PHP/Laravel conforme a MDR." },
        "tutor": {
          "chip1": "Programmazione",
          "chip3": "Orientamento"
        },
        "trainer": { "chip3": "Inteligencia Artificiale", "chip4": "Formazione" }
      },
      "education": {
        "title": "Formación",
        "eyebrow": "Trayectoria académica",
        "detailsSummary": "Dettagli del percorso"
      },
      "languages": {
        "eyebrow": "Competencias lingüísticas",
        "title": "Idiomas",
        "it": {
          "level": "Nativo",
          "name": "Italiano",
          "desc": "Dominio completo in contesti accademici e professionali, nonché nella redazione di documentazione tecnica.",
          "chipLevel": "C2 · Nativo",
          "chipUse": "Documentazione tecnica"
        },
        "es": {
          "level": "Nativo",
          "name": "Español",
          "desc": "Competencia nativa con plena fluidez oral y escrita in contesti professionali e internazionali.",
          "chipLevel": "C2 · Nativo",
          "chipUse": "Comunicación attiva"
        },
        "en": {
          "level": "Nivel B1 · Aptitud universitaria",
          "name": "Inglés",
          "desc": "Comprensión de documentación técnica, especificaciones de software y risorse informatiche.",
          "chipLevel": "B1 · Intermedio",
          "chipUse": "Lectura tecnica"
        }
      }
    },
    "en": {
      "meta": { "imageAlt": "Angie Albitres, Junior Software Developer" },
      "a11y": {
        "themeDark": "Dark theme",
        "themeLight": "Light theme",
        "technologies": "Technologies",
        "experienceChips": "Areas and technologies",
        "educationChips": "Areas of study",
        "languageChips": "Level and use",
        "toneChips": "Cross-functional skills"
      },
      "nav": { "languages": "Languages" },
      "experience": {
        "eyebrow": "Professional experience",
        "detailsSummary": "Activity details",
        "trainer": { "chip4": "Training" }
      },
      "education": {
        "title": "Education",
        "eyebrow": "Academic background",
        "detailsSummary": "Programme details"
      },
      "languages": {
        "eyebrow": "Language skills",
        "title": "Languages",
        "it": {
          "level": "Native",
          "name": "Italian",
          "desc": "Full professional and academic proficiency, including the writing of technical documentation.",
          "chipLevel": "C2 · Native",
          "chipUse": "Technical documentation"
        },
        "es": {
          "level": "Native",
          "name": "Spanish",
          "desc": "Native proficiency with fluent oral and written communication in professional and international settings.",
          "chipLevel": "C2 · Native",
          "chipUse": "Active communication"
        },
        "en": {
          "level": "B1 · University requirement",
          "name": "English",
          "desc": "Strong comprehension of technical documentation, software specifications, and computer-science resources.",
          "chipLevel": "B1 · Intermediate",
          "chipUse": "Technical reading"
        }
      }
    }
  };

  function merge(target, patch) {
    Object.keys(patch).forEach(function (key) {
      if (patch[key] && typeof patch[key] === "object") {
        target[key] = target[key] || {};
        merge(target[key], patch[key]);
      } else {
        target[key] = patch[key];
      }
    });
  }

  Object.keys(corrections).forEach(function (lang) {
    merge(locales[lang], corrections[lang]);
  });

  var spanishFixes = {
    "realbit": {
      "ragText2": "Dos modelos locales generaron embeddings y resúmenes de los tres primeros resultados mediante API compatibles con OpenAI. MariaDB/MySQL calculó la distancia coseno con funzioni vettoriali nativas.",
      "reviewText": "Trabajé con revisiones semanales del tutor y una revisión intermedia con una responsabile. Redacté el manual de usuario para operadores y responsables.",
      "uiTest": "Sustituí los cajones por Offcanvas y gestioné el cierre de sesión mediante un formulario POST oculto. Alterné los temas mediante .env e comparé los flussi antes y después de la migración."
    },
    "projects": {
      "playnode": {
        "summary": "Gestiona partidas y torneos en vivo collegando il frontend web, dispositivi IoT e simulatori tramite MQTT Mosquitto.",
        "choice": "Autenticazione JWT senza stato tra quattro microservizi, con PostgreSQL e Mosquitto isolati in Docker."
      }
    },
    "experience": {
      "eyebrow": "Trayectoria professionale",
      "detailsSummary": "Detalles de la actividad",
      "realbit": { "p1": "Prácticas curriculares (250 ore) in la evolución continua di un gestionale medicale PHP/Laravel conforme a MDR." },
      "tutor": {
        "chip1": "Programmazione",
        "chip3": "Orientamento"
      },
      "trainer": { "chip3": "Inteligencia Artificiale", "chip4": "Formazione" }
    },
    "education": { "title": "Formación", "eyebrow": "Trayectoria académica", "detailsSummary": "Detalles del recorrido" },
    "languages": {
      "it": { "desc": "Dominio completo en contextos académicos y profesionales, así como en la redacción de documentación técnica.", "chipUse": "Documentación técnica" },
      "es": { "desc": "Competencia nativa con plena fluidez oral y escrita en contextos profesionales e internacionales.", "chipUse": "Comunicación activa" },
      "en": { "desc": "Comprensión de documentación técnica, especificaciones de software y recursos informáticos.", "chipUse": "Lectura técnica" }
    }
  };
  merge(locales.es, spanishFixes);
  merge(locales.it, { "experience": { "trainer": { "chip4": "Formazione" } } });
  merge(locales.en, { "experience": { "trainer": { "chip4": "Training" } } });

  // Completa ogni lingua ("it", "es", "en") con i campi condivisi di "shared"
  Object.keys(locales).forEach(function (lang) {
    fill(locales[lang], shared);
  });

  // Rende i dizionari completi accessibili a js/script.js
  window.I18N = locales;
})();