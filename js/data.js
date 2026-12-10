// ✏️ CONTENIDO DE LA WEB. Es el único fichero que necesitas tocar para cambiar textos.
// Cada texto tiene versión { es, en }. Las fechas van como "AAAA-MM"; to: null = hoy.
// Las duraciones ("1 año 4 meses") se calculan solas.
const DATA = {
  name: "Nil Ramos Díaz",
  photo: "assets/nil.jpg",
  links: {
    linkedin: "https://www.linkedin.com/in/nilramosdiaz/",
    github: "https://github.com/nilradi"
  },

  // ---------- EL CAMINO (de lo más antiguo a lo más reciente) ----------
  journey: [
    {
      company: "Argal Alimentación", logo: "assets/logos/argal.png", color: "#ff4d5e",
      roles: [{ role: { es: "Trade Marketing & Outlet Management Assistant", en: "Trade Marketing & Outlet Management Assistant" },
                from: "2018-06", to: "2019-09", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Donde empezó todo: entender cómo se vende de verdad, punto de venta a punto de venta.",
              en: "Where it all started: learning how things really sell, one outlet at a time." },
      tags: ["Trade marketing", "Retail"]
    },
    {
      company: "Henkel", logo: "assets/logos/henkel.svg", color: "#ff3b45",
      roles: [{ role: { es: "Sales Analyst Intern", en: "Sales Analyst Intern" },
                from: "2020-01", to: "2021-01", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Primer contacto serio con el análisis de datos de ventas en un grupo global.",
              en: "First hands-on experience analysing sales data at a global group." },
      tags: ["Sales analytics"]
    },
    {
      company: "EssilorLuxottica", logo: "assets/logos/essilorluxottica.svg", color: "#5b8def",
      roles: [{ role: { es: "Business Analyst", en: "Business Analyst" },
                from: "2021-06", to: "2022-04", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Análisis y reporting para el Comité de Dirección y soporte a Ventas y Marketing.",
              en: "Analysis and reporting for the Management Committee, supporting Sales & Marketing." },
      bullets: {
        es: ["Dashboards y herramientas combinando BI y Excel", "Promociones: análisis de ROI, simulaciones y seguimiento por canal y marca", "Previsión semanal de ventas y análisis de desviaciones", "Rappels comerciales y KPIs ad-hoc de rendimiento"],
        en: ["Dashboards and tools combining BI and Excel", "Promotions: ROI analysis, simulations and tracking by channel and brand", "Weekly sales forecast and deviation analysis", "Commercial rappels and ad-hoc performance KPIs"]
      },
      tags: ["BI", "Forecasting", "ROI", "KPIs"]
    },
    {
      company: "Zurich Insurance", logo: "assets/logos/zurich.svg", color: "#3d8bfd",
      roles: [{ role: { es: "Data Analyst", en: "Data Analyst" },
                from: "2022-04", to: "2023-07", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Automatización de procesos y enlace clave entre el departamento e IT en proyectos de software.",
              en: "Process automation and key liaison between the department and IT on software projects." },
      kpis: [
        { v: "−40%", l: { es: "carga manual", en: "manual workload" } },
        { v: "−0,5 d", vEn: "−0.5 d", l: { es: "tiempo de SLA", en: "SLA response time" } },
        { v: "+25%", l: { es: "volumen absorbido", en: "volume absorbed" } }
      ],
      award: { es: "Premio Tripulante 10 · nov 2022", en: "Tripulante 10 award · Nov 2022" },
      tags: ["Automation", "Process improvement", "IT liaison"]
    },
    {
      company: "Recipharm", logo: "assets/logos/recipharm.png", color: "#1fc2b8",
      roles: [
        { role: { es: "Global Supply Chain · Data Analyst", en: "Global Supply Chain · Data Analyst" },
          from: "2023-07", to: "2024-02", place: { es: "Remoto", en: "Remote" } },
        { role: { es: "Global IT · BI Analyst (CorpBI)", en: "Global IT · BI Analyst (CorpBI)" },
          from: "2024-02", to: "2025-11", place: { es: "Remoto", en: "Remote" } }
      ],
      text: { es: "De la cadena de suministro al BI corporativo: dos roles, una misma idea, decidir con datos.",
              en: "From supply chain to corporate BI: two roles, one idea — decisions driven by data." },
      bullets: {
        es: ["Despliegue de S&OP y optimización del SQDC", "Análisis de capacidad y demanda", "Optimización de la arquitectura de datos para procesar y almacenar con eficiencia"],
        en: ["S&OP deployment and SQDC optimisation", "Capacity and demand analysis", "Data architecture optimisation for efficient processing and storage"]
      },
      tags: ["S&OP", "SQDC", "Capacity planning", "Data architecture"]
    },
    {
      company: "Nuclio Digital School", logo: "assets/logos/nuclio.webp", color: "#ffc400", parallel: true,
      roles: [{ role: { es: "Data Science Academic Mentor", en: "Data Science Academic Mentor" },
                from: "2024-02", to: "2025-03", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Acompañando a estudiantes en análisis de datos, machine learning y modelización estadística.",
              en: "Guiding students through data analysis, machine learning and statistical modelling." },
      tags: ["Mentoring", "Machine Learning", "Statistics"]
    },
    {
      company: "Eurofragance", logo: "assets/logos/eurofragance.svg", color: "#ff4f7b", now: true,
      roles: [{ role: { es: "Global BI Analyst · BSA & Controlling", en: "Global BI Analyst · BSA & Controlling" },
                from: "2025-11", to: null, place: { es: "Área de Barcelona", en: "Greater Barcelona" } }],
      text: { es: "Soporte analítico y BI a los departamentos de FICO a nivel global, contribuyendo a la migración de SAP R/3 a S/4HANA y llevando SAP Analytics Cloud a ser la plataforma central de reporting y planificación financiera.",
              en: "Analytics and BI for FICO departments worldwide, contributing to the SAP R/3 → S/4HANA migration and making SAP Analytics Cloud the central platform for financial reporting and planning." },
      tags: ["SAP Datasphere", "SAP Analytics Cloud", "S/4HANA", "FICO"]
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
      items: ["SQL", "Python", "Machine Learning", "Statistics", "Data modelling"] },
    { title: { es: "Negocio", en: "Business" }, icon: "chart",
      items: ["FICO reporting", "Financial planning", "S&OP", "Capacity & demand", "Sales forecasting"] },
    { title: { es: "Herramientas", en: "Tooling" }, icon: "code",
      items: ["BI dashboards", "Excel", "JavaScript", "Automation"] }
  ],

  // ---------- TEXTOS DE LA INTERFAZ ----------
  ui: {
    es: {
      nav: { about: "Sobre mí", path: "Camino", stack: "Stack", edu: "Formación", contact: "Contacto" },
      hero: {
        eyebrow: "Global BI Analyst · Barcelona",
        roles: ["arquitectura de datos.", "SAP Datasphere y SAC.", "reporting financiero.", "Python e IA aplicada."],
        rolesPre: "Trabajo con",
        lead: "Convierto requisitos de negocio complejos en soluciones de datos escalables que ayudan a tomar mejores decisiones. Más de 6 años en gran consumo, óptica, seguros, farma y fragancias.",
        cta: "Recorre mi camino", cta2: "LinkedIn",
        f1: "Ahora mismo", f1b: "Global BI Analyst en Eurofragance",
        f2: "7 paradas", f2b: "2018 → hoy",
        f3: "Barcelona"
      },
      strip: "Empresas en las que he crecido",
      kpis: [
        { pre: "", value: 6, suf: "+", label: "años trabajando con datos y negocio" },
        { pre: "", value: 7, suf: "", label: "paradas en mi camino profesional" },
        { pre: "−", value: 40, suf: "%", label: "de carga manual eliminada en Zurich" },
        { pre: "", value: 4, suf: "", label: "idiomas: catalán, español, inglés y francés" }
      ],
      about: {
        eyebrow: "01 — Sobre mí",
        title: "Datos útiles, no solo bonitos.",
        text: "Ambicioso y de aprendizaje rápido. Me gusta adoptar las últimas tecnologías y mejorar cada día para resolver nuevos retos de datos con resultados que se noten. Rindo bien bajo presión y me siento cómodo liderando proyectos y equipos.",
        pillars: [
          { icon: "layers", t: "Arquitectura de datos", d: "Modelado y optimización para procesar y almacenar datos con eficiencia, a escala global.", tags: ["SAP Datasphere", "SQL"] },
          { icon: "chart", t: "Reporting y planificación", d: "SAP Analytics Cloud como plataforma central de reporting y planificación financiera para FICO.", tags: ["SAC", "S/4HANA"] },
          { icon: "spark", t: "Analítica e IA", d: "Python, machine learning y estadística aplicados a problemas de negocio reales.", tags: ["Python", "ML"] }
        ]
      },
      path: { eyebrow: "02 — Mi camino", title: "De Argal a Eurofragance.", sub: "Haz scroll: el camino se recorre contigo y cada parada se enciende al llegar.", start: "Empieza el viaje ↓", now: "Hoy", parallel: "En paralelo" },
      stack: { eyebrow: "03 — Stack", title: "Con lo que trabajo." },
      edu: { eyebrow: "04 — Formación", title: "Nunca dejo de aprender.", certs: "Certificaciones", langs: "Idiomas" },
      contact: { eyebrow: "05 — Contacto", title: "¿Hablamos de datos?", text: "SAP, BI, planificación financiera o una buena idea con datos detrás. Escríbeme.", li: "Escríbeme en LinkedIn", gh: "GitHub" },
      footer: "Hecho a mano con HTML, CSS y JavaScript · Barcelona",
      months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
      yr: ["año", "años"], mo: ["mes", "meses"], present: "Hoy"
    },
    en: {
      nav: { about: "About", path: "Journey", stack: "Stack", edu: "Education", contact: "Contact" },
      hero: {
        eyebrow: "Global BI Analyst · Barcelona",
        roles: ["data architecture.", "SAP Datasphere & SAC.", "financial reporting.", "Python & applied AI."],
        rolesPre: "I work with",
        lead: "I turn complex business requirements into scalable data solutions that drive better decisions. 6+ years across consumer goods, eyewear, insurance, pharma and fragrances.",
        cta: "Walk my journey", cta2: "LinkedIn",
        f1: "Right now", f1b: "Global BI Analyst at Eurofragance",
        f2: "7 stops", f2b: "2018 → today",
        f3: "Barcelona"
      },
      strip: "Companies where I've grown",
      kpis: [
        { pre: "", value: 6, suf: "+", label: "years working with data and business" },
        { pre: "", value: 7, suf: "", label: "stops along my career path" },
        { pre: "−", value: 40, suf: "%", label: "manual workload removed at Zurich" },
        { pre: "", value: 4, suf: "", label: "languages: Catalan, Spanish, English, French" }
      ],
      about: {
        eyebrow: "01 — About",
        title: "Useful data, not just pretty data.",
        text: "Ambitious and a fast learner. I like adopting the latest technologies and improving every day to tackle new data challenges with results you can feel. I perform well under pressure and I'm comfortable leading projects and teams.",
        pillars: [
          { icon: "layers", t: "Data architecture", d: "Modelling and optimisation to process and store data efficiently, at global scale.", tags: ["SAP Datasphere", "SQL"] },
          { icon: "chart", t: "Reporting & planning", d: "SAP Analytics Cloud as the central platform for financial reporting and planning for FICO.", tags: ["SAC", "S/4HANA"] },
          { icon: "spark", t: "Analytics & AI", d: "Python, machine learning and statistics applied to real business problems.", tags: ["Python", "ML"] }
        ]
      },
      path: { eyebrow: "02 — Journey", title: "From Argal to Eurofragance.", sub: "Scroll: the road travels with you and every stop lights up as you reach it.", start: "Start the journey ↓", now: "Today", parallel: "In parallel" },
      stack: { eyebrow: "03 — Stack", title: "What I work with." },
      edu: { eyebrow: "04 — Education", title: "Always learning.", certs: "Certifications", langs: "Languages" },
      contact: { eyebrow: "05 — Contact", title: "Let's talk data.", text: "SAP, BI, financial planning or a good idea with data behind it. Drop me a line.", li: "Message me on LinkedIn", gh: "GitHub" },
      footer: "Hand-made with HTML, CSS and JavaScript · Barcelona",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      yr: ["yr", "yrs"], mo: ["mo", "mos"], present: "Today"
    }
  }
};
