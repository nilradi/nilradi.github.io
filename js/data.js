// ✏️ CONTENIDO DE LA WEB. Es el único fichero que necesitas tocar para cambiar textos.
// Cada texto tiene versión { es, en }. Las fechas van como "AAAA-MM" (o solo "AAAA"); to: null = hoy.
// Las duraciones ("1 año 4 meses") se calculan solas.
const DATA = {
  name: "Nil Ramos Díaz",
  // Inicio de la carrera (para "X+ años de experiencia"). Se recalcula solo cada año.
  careerStart: "2020-01",
  site: "nilradi.github.io",
  // Última actualización del contenido (sale en el pie de la web y en el CV). Si cambias datos, cámbiala
  // y regenera los PDF del CV con:  python tools/cv_pdf.py
  updated: "2026-12",
  links: {
    linkedin: "https://www.linkedin.com/in/nilramosdiaz/",
    github: "https://github.com/nilradi",
    email: ["hire.nilramos", "gmail.com"] // se une en la página (usuario @ dominio) para que los robots de spam no lo lean tal cual
  },

  // ---------- EXPERIENCIA (de lo más reciente a lo más antiguo) ----------
  //   featured: tarjeta grande · compact: prácticas
  //   business: qué me enseñó del negocio · impact: impacto · parallel: lo que hacía a la vez
  journey: [
    {
      company: "Eurofragance", logo: "assets/logos/eurofragance.svg", color: "#ff4f7b", now: true, featured: true,
      roles: [{ role: { es: "Global BI Analyst · BSA & Controlling", en: "Global BI Analyst · BSA & Controlling" },
                from: "2025-11", to: null, place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Diseño y valido los modelos de datos FI/CO del grupo en la migración de SAP R/3 a S/4HANA, con SAP Analytics Cloud como plataforma única de reporting y planificación financiera.",
              en: "I design and validate the group's FI/CO data models through the SAP R/3 → S/4HANA migration, with SAP Analytics Cloud as the single platform for financial reporting and planning." },
      business: {
        es: ["Cómo leen el negocio FI & CO: cierre, reporting y planificación de un grupo global", "Qué hace falta para que los números cuadren al cambiar de sistema"],
        en: ["How FI & CO read the business: close, reporting and planning in a global group", "What it takes for the numbers to reconcile when the system changes"]
      },
      impact: {
        es: ["Modelos de datos FI/CO para S/4HANA, diseñados y validados", "Reconciliación R/3 ↔ S/4HANA: un único dato fiable para Finanzas", "De un reporting reactivo a decisiones proactivas con dato, apoyadas en IA"],
        en: ["FI/CO data models for S/4HANA, designed and validated", "R/3 ↔ S/4HANA reconciliation: one trusted number for Finance", "From reactive reporting to proactive, data-driven decisions backed by AI"]
      },
      parallel: [
        { kind: "training", title: { es: "Joule Studio de SAP: certificaciones y trainings", en: "SAP Joule Studio: certifications & trainings" },
          org: "SAP", logo: "assets/logos/sap.svg", from: "2025", to: null },
        { kind: "project", title: { es: "Proyectos personales con Claude Code", en: "Personal projects with Claude Code" },
          org: "Anthropic", logo: "assets/logos/claude.svg", from: "2025", to: null }
      ],
      tags: ["FI/CO data models", "S/4HANA migration", "Data validation", "SAP Analytics Cloud", "SAP Datasphere", "AI"]
    },
    {
      company: "Recipharm", logo: "assets/logos/recipharm.png", color: "#1fc2b8", featured: true,
      roles: [
        { role: { es: "Global IT · BI Analyst (CorpBI)", en: "Global IT · BI Analyst (CorpBI)" },
          from: "2024-02", to: "2025-11", place: { es: "Remoto", en: "Remote" } },
        { role: { es: "Global Supply Chain · Data Analyst", en: "Global Supply Chain · Data Analyst" },
          from: "2023-07", to: "2024-02", place: { es: "Remoto", en: "Remote" } }
      ],
      text: { es: "Del negocio al BI corporativo: primero en Supply Chain global; después en CorpBI, dentro de IT global, dando servicio a Supply Chain, Procurement y Operations.",
              en: "From the business into corporate BI: first in global Supply Chain, then in CorpBI within global IT, serving Supply Chain, Procurement and Operations." },
      business: {
        es: ["S&OP: capacidad de planta frente a demanda", "Qué dato necesita cada área (SC, Procurement, Operations) para decidir"],
        en: ["S&OP: plant capacity versus demand", "What data each function (SC, Procurement, Operations) needs to decide"]
      },
      impact: {
        es: ["Despliegue de S&OP y seguimiento SQDC (seguridad, calidad, entrega, coste)", "Arquitectura de datos corporativa optimizada: más eficiente y lista para escalar", "Un BI común para Supply Chain, Procurement y Operations"],
        en: ["S&OP rollout and SQDC tracking (safety, quality, delivery, cost)", "Optimised corporate data architecture: more efficient and ready to scale", "One shared BI for Supply Chain, Procurement and Operations"]
      },
      parallel: [
        { kind: "study", title: { es: "Postgrado Data Science & ML", en: "Postgrad, Data Science & ML" },
          org: "Universitat de Barcelona", logo: "assets/logos/ub.webp", from: "2023-10", to: "2024-07" },
        { kind: "side", title: { es: "Mentor de Data Science", en: "Data Science Mentor" },
          org: "Nuclio Digital School", logo: "assets/logos/nuclio.webp", from: "2024-02", to: "2025-03" }
      ],
      tags: ["CorpBI", "Data architecture", "S&OP", "Procurement", "SQDC"]
    },
    {
      company: "Zurich Insurance", logo: "assets/logos/zurich.svg", color: "#3d8bfd",
      roles: [{ role: { es: "Data Analyst", en: "Data Analyst" },
                from: "2022-04", to: "2023-07", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Enlace entre el departamento e IT en los proyectos de desarrollo de software, automatizando el trabajo manual.",
              en: "Key liaison between the department and IT on software development projects, automating manual work." },
      business: {
        es: ["Volumen y plazos de servicio (SLA) en un área de seguros", "Traducir necesidades de negocio a requisitos de IT"],
        en: ["Volume and service levels (SLA) in an insurance team", "Turning business needs into IT requirements"]
      },
      impact: {
        es: ["Menos trabajo manual y respuestas más rápidas", "Más volumen absorbido sin perder servicio", "Premio Tripulante 10 (2022)"],
        en: ["Less manual work, faster responses", "Higher volume absorbed without losing service", "Tripulante 10 award (2022)"]
      },
      parallel: [
        { kind: "study", title: { es: "Bootcamp Data Science e IA", en: "Bootcamp, Data Science & AI" },
          org: "Nuclio Digital School", logo: "assets/logos/nuclio.webp", from: "2022-09", to: "2023-05" }
      ],
      tags: ["Process automation", "Business ↔ IT", "Requirements"]
    },
    {
      company: "EssilorLuxottica", logo: "assets/logos/essilorluxottica.svg", color: "#5b8def",
      roles: [{ role: { es: "Business Analyst", en: "Business Analyst" },
                from: "2021-06", to: "2022-04", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Análisis y reporting para el Comité de Dirección y para Ventas y Marketing.",
              en: "Analysis and reporting for the Management Committee and for Sales & Marketing." },
      business: {
        es: ["La red comercial por canal, marca y cliente", "Promociones y rappels: ROI, simulaciones y provisiones"],
        en: ["The commercial network by channel, brand and customer", "Promotions and rebates: ROI, simulations and provisions"]
      },
      impact: {
        es: ["Forecast semanal de ventas con análisis de desviaciones", "Dashboards y KPIs a medida para el Comité de Dirección"],
        en: ["Weekly sales forecast with deviation analysis", "Dashboards and custom KPIs for the Management Committee"]
      },
      tags: ["Executive reporting", "Forecasting", "Promo ROI", "KPIs"]
    },
    {
      company: "Henkel", logo: "assets/logos/henkel.svg", color: "#ff3b45", compact: true,
      label: { es: "Prácticas · máster", en: "Internship · master's" },
      roles: [{ role: { es: "Sales Analyst Intern", en: "Sales Analyst Intern" },
                from: "2020-01", to: "2021-01", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Soporte directo a key accounts en la venta a perfumerías y grandes superficies.",
              en: "Direct support to key accounts selling into perfumeries and large retailers." },
      business: {
        es: ["Cómo se gestiona la venta con grandes cuentas"],
        en: ["How sales are managed with key accounts"]
      },
      parallel: [
        { kind: "study", title: { es: "Máster Marketing Digital y e-Commerce", en: "Master's, Digital Marketing & e-Commerce" },
          org: "EAE Business School", logo: "assets/logos/eae.png", from: "2020", to: "2021" }
      ]
    },
    {
      company: "Argal Alimentación", logo: "assets/logos/argal.png", color: "#ff4d5e", compact: true,
      label: { es: "Prácticas · universidad", en: "Internship · university" },
      roles: [{ role: { es: "Trade Marketing & Outlet Management Assistant", en: "Trade Marketing & Outlet Management Assistant" },
                from: "2018-06", to: "2019-09", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Trade marketing: gestión y optimización del punto de venta.",
              en: "Trade marketing: managing and optimising the point of sale." },
      business: {
        es: ["Cómo la ejecución en tienda se convierte en ventas"],
        en: ["How in-store execution turns into sales"]
      },
      parallel: [
        { kind: "study", title: { es: "Grado en ADE, Marketing", en: "BBA, Marketing" },
          org: "Universitat de Barcelona", logo: "assets/logos/ub.webp", from: "2015", to: "2019" }
      ]
    }
  ],

  // ---------- FORMACIÓN ----------
  education: [
    { school: "Universitat de Barcelona", logo: "assets/logos/ub.webp", years: "2023 – 2024",
      title: { es: "Postgrado en Data Science & Machine Learning con Python", en: "Postgraduate Degree, Data Science & Machine Learning with Python" } },
    { school: "Nuclio Digital School", logo: "assets/logos/nuclio.webp", years: "2022 – 2023",
      title: { es: "Bootcamp en Data Science e IA", en: "Bootcamp, Data Science & AI" } },
    { school: "EAE Business School", logo: "assets/logos/eae.png", years: "2020 – 2021",
      title: { es: "Máster en Marketing Digital y e-Commerce", en: "Master's Degree, Digital Marketing & e-Commerce" } },
    { school: "Universitat de Barcelona", logo: "assets/logos/ub.webp", years: "2015 – 2019",
      title: { es: "Grado en Administración y Dirección de Empresas, Marketing", en: "Degree in Business Administration & Management, Marketing" } }
  ],

  certifications: [
    "Leverage Data Science for a More Agile Supply Chain",
    "The Ultimate MySQL Bootcamp",
    "English C1–C2",
    "DELF A2"
  ],

  // dots: 5 = nativo. Basado en los niveles de LinkedIn.
  languages: [
    { name: { es: "Catalán", en: "Catalan" }, level: { es: "Nativo", en: "Native" }, dots: 5 },
    { name: { es: "Español", en: "Spanish" }, level: { es: "Nativo", en: "Native" }, dots: 5 },
    { name: { es: "Inglés", en: "English" }, level: { es: "C1–C2", en: "C1–C2" }, dots: 4 },
    { name: { es: "Francés", en: "French" }, level: { es: "A2", en: "A2" }, dots: 2 }
  ],

  stack: ["FI/CO data models", "Controlling", "S&OP", "SAP Datasphere", "SAP Analytics Cloud", "S/4HANA", "Data validation", "Data modelling", "SQL", "Python", "Generative AI", "Joule Studio", "Claude Code", "Machine Learning"],

  // ---------- RECORRIDO POR ÁREAS (gráfico del perfil) ----------
  areas: [
    { from: "2018-06", to: "2019-09", co: "Argal", c: "#ff4d5e", a: { es: "Trade marketing", en: "Trade marketing" } },
    { from: "2020-01", to: "2021-01", co: "Henkel", c: "#ff3b45", a: { es: "Ventas · Key accounts", en: "Sales · Key accounts" } },
    { from: "2021-06", to: "2022-04", co: "EssilorLuxottica", c: "#5b8def", a: { es: "Comercial · Dirección", en: "Commercial · Leadership" } },
    { from: "2022-04", to: "2023-07", co: "Zurich", c: "#3d8bfd", a: { es: "Negocio ↔ IT", en: "Business ↔ IT" } },
    { from: "2023-07", to: "2024-02", co: "Recipharm", c: "#1fc2b8", a: { es: "Supply chain global", en: "Global supply chain" } },
    { from: "2024-02", to: "2025-11", co: "Recipharm · SC, Procurement, Ops", c: "#2ee6c5", a: { es: "IT global · CorpBI", en: "Global IT · CorpBI" } },
    { from: "2025-11", to: null, co: "Eurofragance", c: "#ff4f7b", a: { es: "Finanzas · FI/CO", en: "Finance · FI/CO" } }
  ],
  // Hitos de IA: [fecha, texto, posición (up/dn) y anclaje (r = el texto va a la izquierda del punto)]
  aiMarks: [
    ["2022-09", { es: "Bootcamp IA", en: "AI bootcamp" }, "up r"],
    ["2022-11", { es: "Llega ChatGPT", en: "ChatGPT arrives" }, "dn r gpt"],
    ["2023-10", { es: "Postgrado ML", en: "ML postgrad" }, "up"],
    ["2025-01", { es: "Joule · Claude Code", en: "Joule · Claude Code" }, "dn r"]
  ],

  // ---------- POPUP DE LA TRAYECTORIA (sale al pararte en cada etapa) ----------
  insights: {
    "Eurofragance": { area: { es: "Finanzas · FI/CO · S/4HANA", en: "Finance · FI/CO · S/4HANA" },
      q: { es: "¿Podemos confiar en cada número de FI/CO después de migrar a S/4HANA?", en: "Can we trust every FI/CO number after moving to S/4HANA?" },
      skill: { es: "Llevar el dato financiero de punta a punta: modelo, validación y decisión", en: "Owning financial data end to end: model, validation and decision" } },
    "Recipharm": { area: { es: "Supply chain → IT global · CorpBI", en: "Supply chain → Global IT · CorpBI" },
      q: { es: "¿Qué necesitan Supply Chain, Procurement y Operations para decidir con el mismo dato?", en: "What do Supply Chain, Procurement and Operations need to decide on the same data?" },
      skill: { es: "Diseñar arquitectura de datos al servicio de varias áreas a la vez", en: "Designing data architecture that serves several functions at once" } },
    "Zurich Insurance": { area: { es: "Negocio ↔ IT · automatización", en: "Business ↔ IT · automation" },
      q: { es: "¿Qué parte del proceso puede hacer la máquina, y cómo se lo explico a IT?", en: "Which part of the process can a machine do, and how do I spec it for IT?" },
      skill: { es: "Convertir necesidades de negocio en soluciones de IT", en: "Turning business needs into IT solutions" } },
    "EssilorLuxottica": { area: { es: "Comercial · Comité de Dirección", en: "Commercial · Management Committee" },
      q: { es: "¿Qué promoción, canal y marca dan retorno de verdad?", en: "Which promotion, channel and brand really pay back?" },
      skill: { es: "Llevar el análisis a la mesa de Dirección", en: "Bringing analysis to the leadership table" } },
    "Henkel": { area: { es: "Ventas · Key accounts", en: "Sales · Key accounts" },
      q: { es: "¿Cómo va cada gran cuenta frente a su objetivo?", en: "How is each key account tracking against target?" },
      skill: { es: "Visión de cliente y de key account", en: "Customer and key-account mindset" } },
    "Argal Alimentación": { area: { es: "Trade marketing", en: "Trade marketing" },
      q: { es: "¿Qué hace vender más en el punto de venta?", en: "What drives sales at the point of sale?" },
      skill: { es: "Entender el negocio desde el lineal", en: "Understanding the business from the shelf" } }
  },

  // Color de cada etiqueta: biz = negocio, data = datos, ai = IA
  tagKind: {
    "FI & CO reporting": "biz", "S&OP": "biz", "Controlling": "biz", "Capacity planning": "biz", "Forecasting": "biz", "KPIs": "biz", "IT liaison": "biz",
    "Procurement": "biz", "SQDC": "biz", "Requirements": "biz", "Business ↔ IT": "biz", "Executive reporting": "biz", "Promo ROI": "biz",
    "SAP Datasphere": "data", "SAP Analytics Cloud": "data", "S/4HANA": "data", "S/4HANA migration": "data", "FI/CO data models": "data", "Data validation": "data",
    "Data modelling": "data", "SQL": "data", "Python": "data", "Data architecture": "data", "BI": "data", "CorpBI": "data",
    "Generative AI": "ai", "Joule Studio": "ai", "Claude Code": "ai", "Machine Learning": "ai", "AI": "ai", "Automation": "ai", "Process automation": "ai"
  },

  // ---------- TEXTOS DE LA INTERFAZ ----------
  ui: {
    es: {
      title: "Nil Ramos Díaz — Global BI Analyst · Datos, SAP e IA",
      desc: "Nil Ramos Díaz, Global BI Analyst en Barcelona. BI y arquitectura de datos con visión de negocio: SAP FI/CO, S/4HANA, SAP Datasphere, SAP Analytics Cloud e IA aplicada.",
      skip: "Saltar al contenido", cv: "Descargar CV", close: "Cerrar", updated: "Actualizado",
      share: "Compartir perfil", shared: "¡Enlace copiado!", vcard: "Guardar contacto",
      // CV en PDF (cv.html), en el formato Eurofragance
      cvdoc: {
        ct: "CURRICULUM VITAE", kick: "GLOBAL BI ANALYST · SAP FI/CO · DATOS E IA", updated: "Actualizado",
        cards: { years: "años entre datos y negocio", companies: "empresas, del punto de venta a Controlling", ai: "en la IA, antes de ChatGPT", langs: "idiomas · CA · ES · EN · FR" },
        summary: "Perfil", roles: "Roles en los que encajo",
        p1: ["PARTE 1 · QUÉ APORTO", "Negocio, datos e IA"],
        p2: ["PARTE 2 · EXPERIENCIA", "De hoy hacia atrás"],
        p3: ["PARTE 3 · FORMACIÓN Y HERRAMIENTAS", "Formación, idiomas y stack"],
        th: { kind: "Eje", what: "Qué hago", proof: "Prueba", period: "Periodo", co: "Empresa y rol", did: "Qué hice e impacto", years: "Años", title: "Título", school: "Centro" },
        alongside: "A la vez", now: "Actual", certs: "Certificaciones", langs: "Idiomas", stack: "Stack",
        foot: "Nil Ramos Díaz · Curriculum Vitae", page: "Pág.",
        bar: { pdf: "Descargar PDF", print: "Imprimir", back: "← Volver a la web" }
      },
      nav: { profile: "Perfil", exp: "Experiencia", edu: "Formación", contact: "Contacto", cta: "Hablemos" },
      hero: {
        status: "Global BI Analyst en Eurofragance",
        title: "Del dato de SAP a la decisión de negocio.",
        lead: "Diseño y valido los modelos de datos FI/CO en la migración a S/4HANA de un grupo global. Antes, BI para supply chain, procurement, operations, ventas y Dirección. Siempre con datos; hoy, con IA.",
        cta: "Ver experiencia", cta2: "Contactar",
        facts: [["Ubicación", "Barcelona"], ["Experiencia", "{years}+ años"], ["Foco", "SAP FI/CO · Data & IA"], ["Idiomas", "CA · ES · EN · FR"]],
        badge: "Negocio · Datos · IA",
        console: { tag: "copiloto de datos", q: "¿Dónde se desvía el margen frente al plan?", foot: "Del dato a la decisión" }
      },
      marquee: "Empresas en las que he trabajado",
      profile: {
        eyebrow: "01 — Perfil", title: "Negocio primero. Tecnología después.",
        pitch: "Entiendo el proceso, modelo el dato y lo llevo a quien decide.",
        pitch2: "La tecnología es el medio; el impacto en el negocio, el objetivo.",
        flow: ["Proceso", "Dato", "Decisión"],
        years: "años entre datos y negocio",
        stack: "Stack", langs: "Idiomas",
        kinds: { biz: "Negocio", data: "Data", ai: "IA" },
        expertise: {
          title: "Qué aporto", lead: "Perfil híbrido negocio–datos: entiendo cómo decide cada área y tengo la base técnica en SAP para que el dato llegue, cuadre y se use.",
          proof: "Prueba", roles: "Roles en los que encajo",
          items: [
            { k: "data", t: "Datos financieros en SAP", d: "Modelos de datos FI/CO sobre S/4HANA, Datasphere y SAC para reporting y planificación.", p: "Migración R/3 → S/4HANA de un grupo global" },
            { k: "data", t: "Calidad y reconciliación del dato", d: "Validar que cada número cuadra entre sistemas antes de que llegue a quien decide.", p: "Validación FI/CO en la migración" },
            { k: "biz", t: "Business partnering multifunción", d: "Finanzas, supply chain, procurement, operations, ventas y Dirección: hablo el idioma de cada área.", p: "Del punto de venta a Controlling" },
            { k: "ai", t: "IA aplicada a la decisión", d: "Automatizo procesos y acerco el dato con IA generativa, Joule Studio y machine learning.", p: "En la IA desde 2022, antes de ChatGPT" }
          ],
          roleList: ["BI / Analytics Lead", "Finance Data & Analytics", "SAP Data & Analytics", "Data & AI Business Partner", "Analytics Translator"]
        },
        arc: { title: "Del punto de venta a Controlling.", sub: "Áreas muy distintas, un mismo hilo: el dato. Y en la IA desde septiembre de 2022, antes de ChatGPT.",
               rows: ["Área", "Dato", "IA"], data: "Siempre con datos", hint: "Desliza →" }
      },
      path: { eyebrow: "02 — Experiencia", title: "De hoy hacia atrás.", sub: "Dos líneas en paralelo: lo que hacía en el trabajo y lo que estudiaba a la vez. En cada etapa, qué entendí del negocio y qué impacto tuvo.", work: "Trabajo", studies: "Formación y desarrollo",
              start: "Empieza hoy ↓", skill: "Skill transferible", question: "La pregunta de negocio", business: "Negocio", impact: "Impacto", kinds: { study: "Estudios", side: "Side job", training: "Certificación · training", project: "Proyecto personal" } },
      edu: { eyebrow: "03 — Formación", title: "Formación continua.", certs: "Certificaciones" },
      contact: { eyebrow: "04 — Contacto", title: "¿Buscas BI con visión de negocio?", text: "Escríbeme un email o por LinkedIn y hablamos.", mail: "Escríbeme un email", li: "LinkedIn", gh: "GitHub", copy: "Copiar", copied: "¡Copiado!" },
      footer: "Diseñada y programada con Claude Code, la IA de Anthropic, a partir de mis ideas y mi trayectoria",
      months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
      yr: ["año", "años"], mo: ["mes", "meses"], present: "Hoy"
    },
    en: {
      title: "Nil Ramos Díaz — Global BI Analyst · Data, SAP & AI",
      desc: "Nil Ramos Díaz, Global BI Analyst in Barcelona. BI and data architecture with a business mindset: SAP FI/CO, S/4HANA, SAP Datasphere, SAP Analytics Cloud and applied AI.",
      skip: "Skip to content", cv: "Download CV", close: "Close", updated: "Updated",
      share: "Share profile", shared: "Link copied!", vcard: "Save contact",
      cvdoc: {
        ct: "CURRICULUM VITAE", kick: "GLOBAL BI ANALYST · SAP FI/CO · DATA & AI", updated: "Updated",
        cards: { years: "years between data and business", companies: "companies, from the shop floor to Controlling", ai: "into AI, before ChatGPT", langs: "languages · CA · ES · EN · FR" },
        summary: "Profile", roles: "Roles I fit",
        p1: ["PART 1 · WHAT I BRING", "Business, data and AI"],
        p2: ["PART 2 · EXPERIENCE", "From today, backwards"],
        p3: ["PART 3 · EDUCATION & TOOLS", "Education, languages and stack"],
        th: { kind: "Axis", what: "What I do", proof: "Proof", period: "Period", co: "Company & role", did: "What I did & impact", years: "Years", title: "Degree", school: "School" },
        alongside: "Alongside", now: "Current", certs: "Certifications", langs: "Languages", stack: "Stack",
        foot: "Nil Ramos Díaz · Curriculum Vitae", page: "Page",
        bar: { pdf: "Download PDF", print: "Print", back: "← Back to the site" }
      },
      nav: { profile: "Profile", exp: "Experience", edu: "Education", contact: "Contact", cta: "Let's talk" },
      hero: {
        status: "Global BI Analyst at Eurofragance",
        title: "From SAP data to business decisions.",
        lead: "I design and validate FI/CO data models for a global group's move to S/4HANA. Before that, BI for supply chain, procurement, operations, sales and leadership. Always through data; now, with AI.",
        cta: "See experience", cta2: "Get in touch",
        facts: [["Location", "Barcelona"], ["Experience", "{years}+ years"], ["Focus", "SAP FI/CO · Data & AI"], ["Languages", "CA · ES · EN · FR"]],
        badge: "Business · Data · AI",
        console: { tag: "data copilot", q: "Where is margin drifting from plan?", foot: "From data to decision" }
      },
      marquee: "Companies I've worked with",
      profile: {
        eyebrow: "01 — Profile", title: "Business first. Technology second.",
        pitch: "I understand the process, model the data and get it to whoever decides.",
        pitch2: "Technology is the means; business impact is the goal.",
        flow: ["Process", "Data", "Decision"],
        years: "years between data and business",
        stack: "Stack", langs: "Languages",
        kinds: { biz: "Business", data: "Data", ai: "AI" },
        expertise: {
          title: "What I bring", lead: "A hybrid business–data profile: I understand how each function decides, and I have the SAP depth to make data arrive, reconcile and get used.",
          proof: "Proof", roles: "Roles I fit",
          items: [
            { k: "data", t: "Financial data in SAP", d: "FI/CO data models on S/4HANA, Datasphere and SAC for reporting and planning.", p: "A global group's R/3 → S/4HANA migration" },
            { k: "data", t: "Data quality & reconciliation", d: "Making sure every number reconciles across systems before it reaches decision-makers.", p: "FI/CO validation during the migration" },
            { k: "biz", t: "Cross-functional business partnering", d: "Finance, supply chain, procurement, operations, sales and leadership: I speak each function's language.", p: "From the shop floor to Controlling" },
            { k: "ai", t: "AI applied to decisions", d: "I automate processes and open up data with generative AI, Joule Studio and machine learning.", p: "Into AI since 2022, before ChatGPT" }
          ],
          roleList: ["BI / Analytics Lead", "Finance Data & Analytics", "SAP Data & Analytics", "Data & AI Business Partner", "Analytics Translator"]
        },
        arc: { title: "From the shop floor to Controlling.", sub: "Very different functions, one common thread: data. And into AI since September 2022, before ChatGPT.",
               rows: ["Function", "Data", "AI"], data: "Always through data", hint: "Swipe →" }
      },
      path: { eyebrow: "02 — Experience", title: "From today, backwards.", sub: "Two parallel lines: what I did at work and what I was studying at the same time. At each stage, what I learned about the business and the impact it had.", work: "Work", studies: "Learning & growth",
              start: "Starting today ↓", skill: "Transferable skill", question: "The business question", business: "Business", impact: "Impact", kinds: { study: "Studies", side: "Side job", training: "Certification · training", project: "Personal project" } },
      edu: { eyebrow: "03 — Education", title: "Always learning.", certs: "Certifications" },
      contact: { eyebrow: "04 — Contact", title: "Looking for BI with a business mindset?", text: "Send me an email or a LinkedIn message and let's talk.", mail: "Email me", li: "LinkedIn", gh: "GitHub", copy: "Copy", copied: "Copied!" },
      footer: "Designed and coded with Claude Code, Anthropic's AI, from my ideas and my career",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      yr: ["yr", "yrs"], mo: ["mo", "mos"], present: "Today"
    }
  }
};
