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

  // ---------- EL CAMINO (de lo más antiguo a lo más reciente) ----------
  journey: [
    {
      company: "Argal Alimentación", logo: "assets/logos/argal.png", color: "#ff4d5e", compact: true,
      label: { es: "Prácticas · universidad", en: "Internship · university" },
      roles: [{ role: { es: "Trade Marketing & Outlet Management Assistant", en: "Trade Marketing & Outlet Management Assistant" },
                from: "2018-06", to: "2019-09", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Primer contacto con el negocio desde dentro: cómo se vende en el punto de venta.",
              en: "First look at the business from the inside: how products actually sell at the point of sale." }
    },
    {
      company: "Henkel", logo: "assets/logos/henkel.svg", color: "#ff3b45", compact: true,
      label: { es: "Prácticas · máster", en: "Internship · master's" },
      roles: [{ role: { es: "Sales Analyst Intern", en: "Sales Analyst Intern" },
                from: "2020-01", to: "2021-01", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Análisis de ventas en un grupo global: aquí empezaron los datos.",
              en: "Sales analysis at a global group: where data came into the picture." }
    },
    {
      company: "EssilorLuxottica", logo: "assets/logos/essilorluxottica.svg", color: "#5b8def",
      roles: [{ role: { es: "Business Analyst", en: "Business Analyst" },
                from: "2021-06", to: "2022-04", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Análisis y reporting para el Comité de Dirección y soporte a Ventas y Marketing.",
              en: "Analysis and reporting for the Management Committee, supporting Sales & Marketing." },
      bullets: {
        es: ["Dashboards, previsión semanal de ventas y análisis de desviaciones", "Promociones: ROI, simulaciones y seguimiento por canal y marca"],
        en: ["Dashboards, weekly sales forecast and deviation analysis", "Promotions: ROI, simulations and tracking by channel and brand"]
      },
      tags: ["BI", "Forecasting", "KPIs"]
    },
    {
      company: "Zurich Insurance", logo: "assets/logos/zurich.svg", color: "#3d8bfd",
      roles: [{ role: { es: "Data Analyst", en: "Data Analyst" },
                from: "2022-04", to: "2023-07", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Automatización de procesos y enlace entre el departamento e IT en proyectos de software.",
              en: "Process automation and the link between the department and IT on software projects." },
      bullets: {
        es: ["Menos trabajo manual y respuestas más rápidas con un volumen creciente", "Premio Tripulante 10 (nov 2022)"],
        en: ["Less manual work and faster responses while volume grew", "Tripulante 10 award (Nov 2022)"]
      },
      tags: ["Automation", "IT liaison"]
    },
    {
      company: "Recipharm", logo: "assets/logos/recipharm.png", color: "#1fc2b8", featured: true,
      roles: [
        { role: { es: "Global Supply Chain · Data Analyst", en: "Global Supply Chain · Data Analyst" },
          from: "2023-07", to: "2024-02", place: { es: "Remoto", en: "Remote" } },
        { role: { es: "Global IT · BI Analyst (CorpBI)", en: "Global IT · BI Analyst (CorpBI)" },
          from: "2024-02", to: "2025-11", place: { es: "Remoto", en: "Remote" } }
      ],
      text: { es: "Primero dentro del negocio, en la cadena de suministro global; después en el equipo de BI corporativo, sosteniendo la arquitectura de datos de la compañía.",
              en: "First inside the business, in global supply chain; then in the corporate BI team, supporting the company's data architecture." },
      bullets: {
        es: ["Soporte y optimización de la arquitectura de datos corporativa: procesamiento y almacenamiento más eficientes", "Despliegue de S&OP y optimización del SQDC", "Análisis de capacidad y demanda para operaciones globales"],
        en: ["Supporting and optimising the corporate data architecture for more efficient processing and storage", "S&OP deployment and SQDC optimisation", "Capacity and demand analysis for global operations"]
      },
      impact: {
        es: ["Decisiones basadas en datos en toda la organización", "Una base de datos preparada para el crecimiento del negocio", "Puente entre operaciones y BI: primero entender el proceso, después modelar el dato"],
        en: ["Data-driven decisions across the organisation", "A data foundation ready for business growth", "A bridge between operations and BI: understand the process first, then model the data"]
      },
      tags: ["Data architecture", "CorpBI", "S&OP", "Capacity planning"]
    },
    {
      company: "Nuclio Digital School", logo: "assets/logos/nuclio.webp", color: "#ffc400", compact: true,
      label: { es: "Side job · en paralelo a Recipharm", en: "Side job · alongside Recipharm" },
      roles: [{ role: { es: "Data Science Academic Mentor", en: "Data Science Academic Mentor" },
                from: "2024-02", to: "2025-03", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Mentor de estudiantes en análisis de datos, machine learning y modelización estadística.",
              en: "Mentoring students in data analysis, machine learning and statistical modelling." }
    },
    {
      company: "Eurofragance", logo: "assets/logos/eurofragance.svg", color: "#ff4f7b", now: true, featured: true,
      roles: [{ role: { es: "Global BI Analyst · BSA & Controlling", en: "Global BI Analyst · BSA & Controlling" },
                from: "2025-11", to: null, place: { es: "Área de Barcelona", en: "Greater Barcelona" } }],
      text: { es: "Doy soporte a los departamentos de Finanzas (FICO) de todo el grupo, en plena migración de SAP R/3 a S/4HANA: entender qué necesita el negocio y construir los datos para que lo tenga.",
              en: "Supporting Finance (FICO) teams across the group during the SAP R/3 → S/4HANA migration: understanding what the business needs and building the data to deliver it." },
      bullets: {
        es: ["Soporte a la arquitectura de datos en SAP Datasphere", "SAP Analytics Cloud como plataforma central de reporting y planificación financiera", "IA aplicada para automatizar procesos y acercar los datos a quien decide"],
        en: ["Supporting the data architecture in SAP Datasphere", "SAP Analytics Cloud as the central platform for financial reporting and planning", "Applied AI to automate processes and bring data closer to decision-makers"]
      },
      impact: {
        es: ["Finanzas con una única plataforma para reportar y planificar", "Menos tiempo preparando datos, más tiempo analizándolos", "Acceso directo al dato para decidir antes y mejor"],
        en: ["Finance on a single platform for reporting and planning", "Less time preparing data, more time analysing it", "Direct access to data for faster, better decisions"]
      },
      tags: ["SAP Datasphere", "SAP Analytics Cloud", "S/4HANA", "AI automation"]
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
      path: { eyebrow: "03 — Mi camino", title: "De Argal a Eurofragance.", sub: "Haz scroll: el camino se recorre contigo y cada parada se enciende al llegar.", start: "Empieza el viaje ↓", now: "Hoy", featured: "Destacado", did: "Qué hacía", doing: "Qué hago", impact: "Impacto en el negocio" },
      stack: { eyebrow: "04 — Stack", title: "Con lo que trabajo." },
      edu: { eyebrow: "05 — Formación", title: "Nunca dejo de aprender.", certs: "Certificaciones", langs: "Idiomas" },
      contact: { eyebrow: "06 — Contacto", title: "¿Hablamos de datos?", text: "Negocio, SAP, BI o IA aplicada. Si tienes un reto con datos detrás, escríbeme.", li: "Escríbeme en LinkedIn", gh: "GitHub" },
      footer: "Hecho a mano con HTML, CSS y JavaScript · Barcelona",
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
      path: { eyebrow: "03 — Journey", title: "From Argal to Eurofragance.", sub: "Scroll: the road travels with you and every stop lights up as you reach it.", start: "Start the journey ↓", now: "Today", featured: "Highlight", did: "What I did", doing: "What I do", impact: "Business impact" },
      stack: { eyebrow: "04 — Stack", title: "What I work with." },
      edu: { eyebrow: "05 — Education", title: "Always learning.", certs: "Certifications", langs: "Languages" },
      contact: { eyebrow: "06 — Contact", title: "Let's talk data.", text: "Business, SAP, BI or applied AI. If you have a challenge with data behind it, drop me a line.", li: "Message me on LinkedIn", gh: "GitHub" },
      footer: "Hand-made with HTML, CSS and JavaScript · Barcelona",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      yr: ["yr", "yrs"], mo: ["mo", "mos"], present: "Today"
    }
  }
};
