// ✏️ CONTENIDO DE LA WEB. Es el único fichero que necesitas tocar para cambiar textos.
// Cada texto tiene versión { es, en }. Las fechas van como "AAAA-MM"; to: null = hoy.
// Las duraciones ("1 año 4 meses") se calculan solas.
//   featured: true  -> tarjeta grande con "Qué hago" + "Impacto"
//   compact: true   -> tarjeta pequeña (prácticas, side jobs)
const DATA = {
  name: "Nil Ramos Díaz",
  photo: "assets/nil-portrait.jpg",
  links: {
    linkedin: "https://www.linkedin.com/in/nilramosdiaz/",
    github: "https://github.com/nilradi"
  },

  // ---------- EL CAMINO (de lo más reciente a lo más antiguo: se lee de arriba abajo) ----------
  // learned  -> "Qué entendí del negocio"
  // impact   -> "Impacto en el negocio"
  // parallel -> lo que hacía a la vez (kind: "study" = estudios, "side" = side job). Fechas "AAAA-MM" o solo "AAAA".
  journey: [
    {
      company: "Eurofragance", logo: "assets/logos/eurofragance.svg", color: "#ff4f7b", now: true, featured: true,
      roles: [{ role: { es: "Global BI Analyst · BSA & Controlling", en: "Global BI Analyst · BSA & Controlling" },
                from: "2025-11", to: null, place: { es: "Área de Barcelona", en: "Greater Barcelona" } }],
      text: { es: "Doy soporte a Finanzas (FICO) en todo el grupo, en plena migración de SAP R/3 a S/4HANA: entender qué necesita el negocio y construir los datos para que lo tenga.",
              en: "Supporting Finance (FICO) across the group during the SAP R/3 → S/4HANA migration: understanding what the business needs and building the data to deliver it." },
      bullets: {
        es: ["Soporte a la arquitectura de datos en SAP Datasphere", "SAP Analytics Cloud como plataforma central de reporting y planificación financiera", "IA aplicada para automatizar procesos y acercar los datos a quien decide"],
        en: ["Supporting the data architecture in SAP Datasphere", "SAP Analytics Cloud as the central platform for financial reporting and planning", "Applied AI to automate processes and bring data closer to decision-makers"]
      },
      learned: {
        es: ["Cómo funciona el reporting financiero de un grupo global: sociedades, monedas y cierres que tienen que cuadrar",
             "Qué necesita Finanzas en una migración de ERP: continuidad y números comparables antes y después del cambio",
             "Cómo se pasa del presupuesto al seguimiento real frente a plan cuando todo vive en la misma plataforma"],
        en: ["How financial reporting works in a global group: entities, currencies and closings that have to reconcile",
             "What Finance needs during an ERP migration: continuity, and numbers that compare before and after the switch",
             "How budget turns into actual-vs-plan tracking when everything lives on one platform"]
      },
      impact: {
        es: ["Finanzas con una única plataforma para reportar y planificar", "Menos tiempo preparando datos, más tiempo analizándolos", "Acceso directo al dato para decidir antes y mejor"],
        en: ["Finance on a single platform for reporting and planning", "Less time preparing data, more time analysing it", "Direct access to data for faster, better decisions"]
      },
      tags: ["SAP Datasphere", "SAP Analytics Cloud", "S/4HANA", "AI automation"]
    },
    {
      company: "Recipharm", logo: "assets/logos/recipharm.png", color: "#1fc2b8", featured: true,
      roles: [
        { role: { es: "Global IT · BI Analyst (CorpBI)", en: "Global IT · BI Analyst (CorpBI)" },
          from: "2024-02", to: "2025-11", place: { es: "Remoto", en: "Remote" } },
        { role: { es: "Global Supply Chain · Data Analyst", en: "Global Supply Chain · Data Analyst" },
          from: "2023-07", to: "2024-02", place: { es: "Remoto", en: "Remote" } }
      ],
      text: { es: "Entré por el negocio, en la cadena de suministro global, y pasé al equipo de BI corporativo para sostener la arquitectura de datos de la compañía.",
              en: "I came in through the business, in global supply chain, and moved to the corporate BI team to support the company's data architecture." },
      bullets: {
        es: ["Soporte y optimización de la arquitectura de datos corporativa: procesamiento y almacenamiento más eficientes", "Despliegue de S&OP y optimización del SQDC", "Análisis de capacidad y demanda para operaciones globales"],
        en: ["Supporting and optimising the corporate data architecture for more efficient processing and storage", "S&OP deployment and SQDC optimisation", "Capacity and demand analysis for global operations"]
      },
      learned: {
        es: ["La cadena de suministro farmacéutica de punta a punta: capacidad de planta, demanda y cómo se equilibran en el S&OP",
             "Cómo se mide una operación industrial: seguridad, calidad, entrega y coste (SQDC)",
             "Que la arquitectura de datos solo vale si responde a las preguntas del negocio y crece con él"],
        en: ["Pharma supply chain end to end: plant capacity, demand and how S&OP balances them",
             "How an industrial operation is measured: safety, quality, delivery and cost (SQDC)",
             "That data architecture is only worth it if it answers the business's questions and grows with it"]
      },
      impact: {
        es: ["Decisiones basadas en datos en toda la organización", "Una base de datos preparada para el crecimiento del negocio", "Puente entre operaciones y BI: primero entender el proceso, después modelar el dato"],
        en: ["Data-driven decisions across the organisation", "A data foundation ready for business growth", "A bridge between operations and BI: understand the process first, then model the data"]
      },
      parallel: [
        { kind: "study", title: { es: "Postgrado en Data Science & Machine Learning con Python", en: "Postgraduate Degree, Data Science & Machine Learning with Python" },
          org: "Universitat de Barcelona", logo: "assets/logos/ub.svg", from: "2023-10", to: "2024-07" },
        { kind: "side", title: { es: "Data Science Academic Mentor", en: "Data Science Academic Mentor" },
          org: "Nuclio Digital School", logo: "assets/logos/nuclio.webp", from: "2024-02", to: "2025-03" }
      ],
      tags: ["Data architecture", "CorpBI", "S&OP", "Capacity planning"]
    },
    {
      company: "Zurich Insurance", logo: "assets/logos/zurich.svg", color: "#3d8bfd",
      roles: [{ role: { es: "Data Analyst", en: "Data Analyst" },
                from: "2022-04", to: "2023-07", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Analista de datos en un departamento con cada vez más volumen: automatizar el trabajo manual y hacer de enlace con IT en los proyectos de software.",
              en: "Data analyst in a department with ever-growing volume: automating manual work and acting as the link with IT on software projects." },
      learned: {
        es: ["Cómo funciona una operación de seguros por dentro: volúmenes, plazos de respuesta (SLA) y dónde se pierde el tiempo",
             "Traducir lo que necesita el negocio a requisitos que IT pueda construir"],
        en: ["How an insurance operation works from the inside: volumes, response times (SLA) and where time gets lost",
             "Turning what the business needs into requirements IT can build"]
      },
      impact: {
        es: ["Menos trabajo manual y respuestas más rápidas", "Más volumen absorbido sin perder nivel de servicio", "Premio Tripulante 10 (nov 2022)"],
        en: ["Less manual work and faster responses", "More volume handled without losing service level", "Tripulante 10 award (Nov 2022)"]
      },
      parallel: [
        { kind: "study", title: { es: "Bootcamp en Data Science e IA", en: "Bootcamp, Data Science & AI" },
          org: "Nuclio Digital School", logo: "assets/logos/nuclio.webp", from: "2022-09", to: "2023-05" }
      ],
      tags: ["Automation", "IT liaison"]
    },
    {
      company: "EssilorLuxottica", logo: "assets/logos/essilorluxottica.svg", color: "#5b8def",
      roles: [{ role: { es: "Business Analyst", en: "Business Analyst" },
                from: "2021-06", to: "2022-04", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Análisis y reporting para el Comité de Dirección, con soporte directo a Ventas y Marketing.",
              en: "Analysis and reporting for the Management Committee, directly supporting Sales & Marketing." },
      bullets: {
        es: ["Dashboards y herramientas para Ventas y Marketing", "Previsión semanal de ventas y análisis de desviaciones por canal y marca", "Promociones y rappels: ROI, simulaciones, provisiones y seguimiento"],
        en: ["Dashboards and tools for Sales & Marketing", "Weekly sales forecast and deviation analysis by channel and brand", "Promotions and rebates: ROI, simulations, provisions and tracking"]
      },
      learned: {
        es: ["Cómo se gestiona una red comercial por canal, marca y cliente",
             "Que una promoción o un rappel se decide con números: ROI, simulación y seguimiento",
             "Qué necesita ver un Comité de Dirección para decidir: pocos KPIs y bien definidos"],
        en: ["How a commercial network is managed by channel, brand and customer",
             "That a promotion or a rebate is decided with numbers: ROI, simulation and tracking",
             "What a Management Committee needs to see to decide: few KPIs, well defined"]
      },
      impact: {
        es: ["Reporting pensado para decidir en el Comité de Dirección", "Desviaciones de ventas detectadas cada semana", "KPIs a medida para medir rendimiento y eficacia"],
        en: ["Reporting built for decisions at the Management Committee", "Sales deviations spotted every week", "Custom KPIs to measure performance and effectiveness"]
      },
      tags: ["BI", "Forecasting", "KPIs"]
    },
    {
      company: "Henkel", logo: "assets/logos/henkel.svg", color: "#ff3b45", compact: true,
      label: { es: "Prácticas · máster", en: "Internship · master's" },
      roles: [{ role: { es: "Sales Analyst Intern", en: "Sales Analyst Intern" },
                from: "2020-01", to: "2021-01", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Análisis de ventas en un gran fabricante de bienes de consumo: aquí empezaron los datos.",
              en: "Sales analysis at a major consumer goods manufacturer: where data came into the picture." },
      learned: {
        es: ["Cómo vende un gran fabricante de consumo y cómo se lee su dato de ventas", "El primer salto: de la cifra a explicar por qué se mueve"],
        en: ["How a major consumer goods maker sells, and how to read its sales data", "The first leap: from the number to explaining why it moves"]
      },
      parallel: [
        { kind: "study", title: { es: "Máster en Marketing Digital y e-Commerce", en: "Master's Degree, Digital Marketing & e-Commerce" },
          org: "EAE Business School", logo: "assets/logos/eae.png", from: "2020", to: "2021" }
      ]
    },
    {
      company: "Argal Alimentación", logo: "assets/logos/argal.png", color: "#ff4d5e", compact: true,
      label: { es: "Prácticas · universidad", en: "Internship · university" },
      roles: [{ role: { es: "Trade Marketing & Outlet Management Assistant", en: "Trade Marketing & Outlet Management Assistant" },
                from: "2018-06", to: "2019-09", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Primeras prácticas, en trade marketing y gestión del punto de venta.",
              en: "First internship, in trade marketing and point-of-sale management." },
      learned: {
        es: ["El negocio donde se decide la compra: cómo la ejecución en tienda se convierte en ventas", "La base comercial sobre la que después he construido todo lo demás"],
        en: ["The business where the purchase is decided: how in-store execution turns into sales", "The commercial foundation I've built everything else on"]
      },
      parallel: [
        { kind: "study", title: { es: "Grado en Administración y Dirección de Empresas, Marketing", en: "Degree in Business Administration & Management, Marketing" },
          org: "Universitat de Barcelona", logo: "assets/logos/ub.svg", from: "2015", to: "2019" }
      ]
    }
  ],

  // ---------- FORMACIÓN ----------
  education: [
    { school: "Universitat de Barcelona", logo: "assets/logos/ub.svg", years: "2023 – 2024",
      title: { es: "Postgrado en Data Science & Machine Learning con Python", en: "Postgraduate Degree, Data Science & Machine Learning with Python" } },
    { school: "Nuclio Digital School", logo: "assets/logos/nuclio.webp", years: "2022 – 2023",
      title: { es: "Bootcamp en Data Science e IA", en: "Bootcamp, Data Science & AI" } },
    { school: "EAE Business School", logo: "assets/logos/eae.png", years: "2020 – 2021",
      title: { es: "Máster en Marketing Digital y e-Commerce", en: "Master's Degree, Digital Marketing & e-Commerce" } },
    { school: "Universitat de Barcelona", logo: "assets/logos/ub.svg", years: "2015 – 2019",
      title: { es: "Grado en Administración y Dirección de Empresas, Marketing", en: "Degree in Business Administration & Management, Marketing" } },
    { school: "Bachillerato Internacional", logo: "assets/logos/ibo.svg", years: "2013 – 2015",
      title: { es: "International Baccalaureate", en: "International Baccalaureate" } }
  ],

  certifications: [
    "Leverage Data Science for a More Agile Supply Chain",
    "The Ultimate MySQL Bootcamp: Go from SQL Beginner to Expert",
    "English C1–C2",
    "First Certificate in English (B2)",
    "DELF A2"
  ],

  // dots: 5 = nativo. Basado en los niveles de LinkedIn.
  languages: [
    { name: { es: "Catalán", en: "Catalan" }, level: { es: "Nativo", en: "Native" }, dots: 5 },
    { name: { es: "Español", en: "Spanish" }, level: { es: "Nativo", en: "Native" }, dots: 5 },
    { name: { es: "Inglés", en: "English" }, level: { es: "Profesional completo · C1–C2", en: "Full professional · C1–C2" }, dots: 4 },
    { name: { es: "Francés", en: "French" }, level: { es: "Básico profesional · A2", en: "Limited working · A2" }, dots: 2 }
  ],

  stack: [
    { title: { es: "Ecosistema SAP", en: "SAP ecosystem" }, icon: "layers",
      items: ["SAP Datasphere", "SAP Analytics Cloud", "SAP S/4HANA", "SAP R/3"] },
    { title: { es: "Datos e IA", en: "Data & AI" }, icon: "spark",
      items: ["Python", "SQL", "Machine Learning", "Generative AI", "AI automation"] },
    { title: { es: "Negocio", en: "Business" }, icon: "chart",
      items: ["FICO reporting", "Financial planning", "S&OP", "Capacity & demand", "Sales forecasting"] },
    { title: { es: "Arquitectura", en: "Architecture" }, icon: "code",
      items: ["Data modelling", "Data architecture", "BI dashboards", "JavaScript"] }
  ],

  // ---------- TEXTOS DE LA INTERFAZ ----------
  ui: {
    es: {
      title: "Nil Ramos Díaz — Global BI Analyst",
      nav: { about: "Enfoque", ai: "IA", path: "Camino", stack: "Stack", edu: "Formación", contact: "Contacto" },
      switchTo: "English",
      hero: {
        eyebrow: "Global BI Analyst · Barcelona",
        rolesPre: "Especializado en",
        roles: ["arquitectura de datos.", "IA para automatizar procesos.", "datos para decidir mejor.", "SAP Datasphere y SAC."],
        lead: "Conecto negocio, datos e IA. Primero entiendo cómo funciona la compañía; después me apoyo en la arquitectura de datos, el BI y la inteligencia artificial para que las decisiones lleguen antes y mejor informadas.",
        cta: "Recorre mi camino", cta2: "LinkedIn",
        f1: "Ahora mismo", f1b: "Global BI Analyst en Eurofragance",
        f2: "Negocio · Datos · IA", f2b: "desde 2018",
        f3: "Barcelona"
      },
      strip: "Mi trayectoria",
      kpis: [
        { value: 6, suf: "+", count: true, label: "años uniendo datos y negocio" },
        { value: 2022, label: "empecé con machine learning e IA, antes de ChatGPT" },
        { value: "Global", label: "alcance de mis roles de datos desde 2023" },
        { value: 4, count: true, label: "idiomas: catalán, español, inglés y francés" }
      ],
      about: {
        eyebrow: "01 — Enfoque",
        title: "La tecnología es el medio. El negocio, el objetivo.",
        text: "He trabajado con modelos, pipelines y dashboards, y he aprendido dónde está el valor de verdad: entender cómo funciona el negocio y usar el stack tecnológico para generar impacto, no al revés.",
        pillars: [
          { n: "01", t: "Entender el negocio", d: "Antes de tocar un dato, entiendo el proceso: finanzas, supply chain, ventas. Hacer la pregunta correcta vale más que cualquier modelo.", tags: ["FICO", "Supply chain", "Ventas"] },
          { n: "02", t: "Arquitectura y acceso al dato", d: "Datos bien modelados, fiables y accesibles en SAP Datasphere y SAP Analytics Cloud: una sola versión de la verdad para decidir.", tags: ["SAP Datasphere", "SAC"] },
          { n: "03", t: "IA que automatiza y acerca el dato", d: "Uso la IA para automatizar procesos repetitivos y para que quien decide pueda consultar los datos sin esperar a nadie.", tags: ["Python", "IA generativa"] }
        ]
      },
      ai: {
        eyebrow: "02 — IA",
        title: "En la IA desde antes del boom.",
        text: "Empecé a formarme en data science e inteligencia artificial en septiembre de 2022, dos meses antes de que llegara ChatGPT. Desde entonces la IA ha pasado de ser un modelo en un notebook a una herramienta del día a día, y hoy la uso donde más aporta: automatizar procesos y llevar el dato a quien tiene que decidir.",
        steps: [
          { date: "sep 2022", t: "Bootcamp en Data Science e IA", s: "Nuclio Digital School" },
          { date: "nov 2022", t: "Llega ChatGPT", s: "El mundo descubre la IA generativa", marker: true },
          { date: "2023 – 2024", t: "Postgrado en Data Science y Machine Learning", s: "Universitat de Barcelona" },
          { date: "2024 – 2025", t: "Mentor de Data Science", s: "Nuclio Digital School" },
          { date: "Hoy", t: "IA aplicada al negocio", s: "Automatización y acceso al dato en Eurofragance", now: true }
        ],
        uses: [
          { icon: "bolt", t: "Automatizar procesos", d: "Tareas repetitivas de preparación, control y reporting que pasan a hacerse solas, para dedicar el tiempo a analizar." },
          { icon: "search", t: "Acceso al dato para decidir", d: "Preguntar a los datos en lenguaje natural y obtener respuestas fiables, sin depender de un informe que llega tarde." }
        ]
      },
      path: { eyebrow: "03 — Mi camino", title: "De hoy hacia atrás.", sub: "Empieza en el presente y baja en el tiempo. En cada etapa: qué entendí del negocio, qué impacto tuvo y qué estudiaba a la vez, porque muchas cosas pasaron al mismo tiempo.", start: "Empieza hoy ↓", now: "Hoy", featured: "Destacado", did: "Qué hacía", doing: "Qué hago", learned: "Qué entendí del negocio", impact: "Impacto en el negocio", parallel: "A la vez", kinds: { study: "Estudios", side: "Side job" } },
      stack: { eyebrow: "04 — Stack", title: "Con lo que trabajo." },
      edu: { eyebrow: "05 — Formación", title: "Nunca dejo de aprender.", certs: "Certificaciones", langs: "Idiomas" },
      contact: { eyebrow: "06 — Contacto", title: "¿Hablamos de datos?", text: "Negocio, SAP, BI o IA aplicada. Si tienes un reto con datos detrás, escríbeme.", li: "Escríbeme en LinkedIn", gh: "GitHub" },
      footer: "Diseñada y programada con Claude Code, la IA de Anthropic, a partir de mis ideas y mi trayectoria",
      months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
      yr: ["año", "años"], mo: ["mes", "meses"], present: "Hoy"
    },
    en: {
      title: "Nil Ramos Díaz — Global BI Analyst",
      nav: { about: "Approach", ai: "AI", path: "Journey", stack: "Stack", edu: "Education", contact: "Contact" },
      switchTo: "Español",
      hero: {
        eyebrow: "Global BI Analyst · Barcelona",
        rolesPre: "Focused on",
        roles: ["data architecture.", "AI-driven automation.", "data for better decisions.", "SAP Datasphere & SAC."],
        lead: "I connect business, data and AI. First I understand how the company works; then I lean on data architecture, BI and artificial intelligence so decisions come faster and better informed.",
        cta: "Walk my journey", cta2: "LinkedIn",
        f1: "Right now", f1b: "Global BI Analyst at Eurofragance",
        f2: "Business · Data · AI", f2b: "since 2018",
        f3: "Barcelona"
      },
      strip: "My path so far",
      kpis: [
        { value: 6, suf: "+", count: true, label: "years bringing data and business together" },
        { value: 2022, label: "started with machine learning and AI, before ChatGPT" },
        { value: "Global", label: "scope of my data roles since 2023" },
        { value: 4, count: true, label: "languages: Catalan, Spanish, English, French" }
      ],
      about: {
        eyebrow: "01 — Approach",
        title: "Technology is the means. Business is the goal.",
        text: "I've worked with models, pipelines and dashboards, and learned where the real value is: understanding how the business works and using the tech stack to create impact — not the other way round.",
        pillars: [
          { n: "01", t: "Understand the business", d: "Before touching any data, I understand the process: finance, supply chain, sales. Asking the right question beats any model.", tags: ["FICO", "Supply chain", "Sales"] },
          { n: "02", t: "Data architecture & access", d: "Well-modelled, reliable and accessible data in SAP Datasphere and SAP Analytics Cloud: one version of the truth to decide on.", tags: ["SAP Datasphere", "SAC"] },
          { n: "03", t: "AI that automates and opens data up", d: "I use AI to automate repetitive processes and to let decision-makers query data without waiting on anyone.", tags: ["Python", "Generative AI"] }
        ]
      },
      ai: {
        eyebrow: "02 — AI",
        title: "Into AI before the boom.",
        text: "I started training in data science and artificial intelligence in September 2022, two months before ChatGPT arrived. Since then AI has gone from a model in a notebook to an everyday tool, and today I use it where it adds the most: automating processes and getting data to the people who make decisions.",
        steps: [
          { date: "Sep 2022", t: "Data Science & AI Bootcamp", s: "Nuclio Digital School" },
          { date: "Nov 2022", t: "ChatGPT arrives", s: "The world discovers generative AI", marker: true },
          { date: "2023 – 2024", t: "Postgraduate in Data Science & Machine Learning", s: "Universitat de Barcelona" },
          { date: "2024 – 2025", t: "Data Science Mentor", s: "Nuclio Digital School" },
          { date: "Today", t: "AI applied to business", s: "Automation and data access at Eurofragance", now: true }
        ],
        uses: [
          { icon: "bolt", t: "Automating processes", d: "Repetitive preparation, control and reporting tasks that run on their own, so time goes into analysis." },
          { icon: "search", t: "Data access for decisions", d: "Asking the data in plain language and getting reliable answers, instead of waiting for a report that arrives late." }
        ]
      },
      path: { eyebrow: "03 — Journey", title: "From today, backwards.", sub: "It starts in the present and goes back in time. At every stage: what I learned about the business, the impact it had and what I was studying alongside, because a lot of it happened at the same time.", start: "Starting today ↓", now: "Today", featured: "Highlight", did: "What I did", doing: "What I do", learned: "What I learned about the business", impact: "Business impact", parallel: "At the same time", kinds: { study: "Studies", side: "Side job" } },
      stack: { eyebrow: "04 — Stack", title: "What I work with." },
      edu: { eyebrow: "05 — Education", title: "Always learning.", certs: "Certifications", langs: "Languages" },
      contact: { eyebrow: "06 — Contact", title: "Let's talk data.", text: "Business, SAP, BI or applied AI. If you have a challenge with data behind it, drop me a line.", li: "Message me on LinkedIn", gh: "GitHub" },
      footer: "Designed and coded with Claude Code, Anthropic's AI, from my ideas and my career",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      yr: ["yr", "yrs"], mo: ["mo", "mos"], present: "Today"
    }
  }
};
