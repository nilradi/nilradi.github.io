// ✏️ CONTENIDO DE LA WEB. Es el único fichero que necesitas tocar para cambiar textos.
// Cada texto tiene versión { es, en }. Las fechas van como "AAAA-MM" (o solo "AAAA"); to: null = hoy.
// Las duraciones ("1 año 4 meses") se calculan solas.
const DATA = {
  name: "Nil Ramos Díaz",
  photo: "assets/nil-portrait.jpg",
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
      sector: { es: "Fragancias", en: "Fragrances" },
      roles: [{ role: { es: "Global BI Analyst · BSA & Controlling", en: "Global BI Analyst · BSA & Controlling" },
                from: "2025-11", to: null, place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "BI en Controlling para FI & CO de todo el grupo, en plena migración de SAP R/3 a S/4HANA.",
              en: "BI in Controlling for FI & CO across the group, in the middle of the SAP R/3 → S/4HANA migration." },
      business: {
        es: ["Reporting y planificación financiera de un grupo global", "Qué necesitan FI & CO para que los números cuadren en una migración"],
        en: ["Financial reporting and planning in a global group", "What FI & CO need for numbers to reconcile through a migration"]
      },
      impact: {
        es: ["Reporting y planificación de Controlling en una sola plataforma (SAC)", "Menos tiempo preparando datos, más analizando", "IA para automatizar procesos y acercar el dato"],
        en: ["Controlling reporting and planning on one platform (SAC)", "Less time preparing data, more time analysing", "AI to automate processes and open up data"]
      },
      parallel: [
        { kind: "training", title: { es: "Joule Studio de SAP: certificaciones y trainings", en: "SAP Joule Studio: certifications & trainings" },
          org: "SAP", logo: "assets/logos/sap.svg", from: "2025", to: null },
        { kind: "project", title: { es: "Proyectos personales con Claude Code", en: "Personal projects with Claude Code" },
          org: "Anthropic", logo: "assets/logos/claude.svg", from: "2025", to: null }
      ],
      tags: ["SAP Datasphere", "SAP Analytics Cloud", "S/4HANA", "AI"]
    },
    {
      company: "Recipharm", logo: "assets/logos/recipharm.png", color: "#1fc2b8", featured: true,
      sector: { es: "Farmacéutica", en: "Pharma" },
      roles: [
        { role: { es: "Global IT · BI Analyst (CorpBI)", en: "Global IT · BI Analyst (CorpBI)" },
          from: "2024-02", to: "2025-11", place: { es: "Remoto", en: "Remote" } },
        { role: { es: "Global Supply Chain · Data Analyst", en: "Global Supply Chain · Data Analyst" },
          from: "2023-07", to: "2024-02", place: { es: "Remoto", en: "Remote" } }
      ],
      text: { es: "Del negocio al BI corporativo: de la cadena de suministro global a la arquitectura de datos de la compañía.",
              en: "From the business to corporate BI: from global supply chain to the company's data architecture." },
      business: {
        es: ["S&OP: capacidad de planta frente a demanda", "Operaciones medidas con SQDC: seguridad, calidad, entrega y coste"],
        en: ["S&OP: plant capacity versus demand", "Operations measured with SQDC: safety, quality, delivery, cost"]
      },
      impact: {
        es: ["Arquitectura de datos más eficiente y preparada para crecer", "Decisiones basadas en datos en toda la organización"],
        en: ["A more efficient data architecture, ready to scale", "Data-driven decisions across the organisation"]
      },
      parallel: [
        { kind: "study", title: { es: "Postgrado Data Science & ML", en: "Postgrad, Data Science & ML" },
          org: "Universitat de Barcelona", logo: "assets/logos/ub.svg", from: "2023-10", to: "2024-07" },
        { kind: "side", title: { es: "Mentor de Data Science", en: "Data Science Mentor" },
          org: "Nuclio Digital School", logo: "assets/logos/nuclio.webp", from: "2024-02", to: "2025-03" }
      ],
      tags: ["Data architecture", "S&OP", "Capacity planning"]
    },
    {
      company: "Zurich Insurance", logo: "assets/logos/zurich.svg", color: "#3d8bfd",
      sector: { es: "Seguros", en: "Insurance" },
      roles: [{ role: { es: "Data Analyst", en: "Data Analyst" },
                from: "2022-04", to: "2023-07", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Automatización de procesos y enlace entre el negocio e IT.",
              en: "Process automation and the link between the business and IT." },
      business: {
        es: ["Una operación de seguros por dentro: volumen y plazos (SLA)", "Traducir el negocio a requisitos de IT"],
        en: ["An insurance operation from the inside: volume and SLAs", "Turning business needs into IT requirements"]
      },
      impact: {
        es: ["Menos trabajo manual, respuestas más rápidas", "Más volumen sin perder servicio", "Premio Tripulante 10 (2022)"],
        en: ["Less manual work, faster responses", "More volume without losing service", "Tripulante 10 award (2022)"]
      },
      parallel: [
        { kind: "study", title: { es: "Bootcamp Data Science e IA", en: "Bootcamp, Data Science & AI" },
          org: "Nuclio Digital School", logo: "assets/logos/nuclio.webp", from: "2022-09", to: "2023-05" }
      ],
      tags: ["Automation", "IT liaison"]
    },
    {
      company: "EssilorLuxottica", logo: "assets/logos/essilorluxottica.svg", color: "#5b8def",
      sector: { es: "Óptica", en: "Eyewear" },
      roles: [{ role: { es: "Business Analyst", en: "Business Analyst" },
                from: "2021-06", to: "2022-04", place: { es: "Barcelona", en: "Barcelona" } }],
      text: { es: "Reporting para el Comité de Dirección y soporte a Ventas y Marketing.",
              en: "Reporting for the Management Committee, supporting Sales & Marketing." },
      business: {
        es: ["La red comercial por canal, marca y cliente", "Promociones y rappels decididos con ROI"],
        en: ["The commercial network by channel, brand and customer", "Promotions and rebates decided on ROI"]
      },
      impact: {
        es: ["Forecast semanal de ventas y desviaciones", "KPIs a medida para Dirección"],
        en: ["Weekly sales forecast and deviations", "Custom KPIs for management"]
      },
      tags: ["BI", "Forecasting", "KPIs"]
    },
    {
      company: "Henkel", logo: "assets/logos/henkel.svg", color: "#ff3b45", compact: true,
      sector: { es: "Gran consumo", en: "Consumer goods" },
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
      sector: { es: "Alimentación", en: "Food" },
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

  stack: ["FI & CO reporting", "S&OP", "Controlling", "SAP Datasphere", "SAP Analytics Cloud", "S/4HANA", "Data modelling", "SQL", "Python", "Generative AI", "Joule Studio", "Claude Code", "Machine Learning"],

  // ---------- RECORRIDO POR ÁREAS (gráfico del perfil) ----------
  areas: [
    { from: "2018-06", to: "2019-09", co: "Argal", c: "#ff4d5e", a: { es: "Trade marketing", en: "Trade marketing" } },
    { from: "2020-01", to: "2021-01", co: "Henkel", c: "#ff3b45", a: { es: "Ventas · Key accounts", en: "Sales · Key accounts" } },
    { from: "2021-06", to: "2022-04", co: "EssilorLuxottica", c: "#5b8def", a: { es: "Comercial · Dirección", en: "Commercial · Leadership" } },
    { from: "2022-04", to: "2023-07", co: "Zurich", c: "#3d8bfd", a: { es: "Operaciones", en: "Operations" } },
    { from: "2023-07", to: "2024-02", co: "Recipharm", c: "#1fc2b8", a: { es: "Supply chain", en: "Supply chain" } },
    { from: "2024-02", to: "2025-11", co: "Recipharm", c: "#2ee6c5", a: { es: "IT · BI corporativo", en: "IT · Corporate BI" } },
    { from: "2025-11", to: null, co: "Eurofragance", c: "#ff4f7b", a: { es: "Finanzas · Controlling", en: "Finance · Controlling" } }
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
    "Eurofragance": { area: { es: "Finanzas · Controlling", en: "Finance · Controlling" },
      q: { es: "¿Qué necesita FI & CO para decidir antes, con un único dato?", en: "What do FI & CO need to decide sooner, on one trusted number?" },
      skill: { es: "Unir negocio, dato e IA en un mismo flujo", en: "Bringing business, data and AI into one flow" } },
    "Recipharm": { area: { es: "Supply chain → IT corporativo", en: "Supply chain → Corporate IT" },
      q: { es: "¿Llega la capacidad de planta a la demanda?", en: "Can plant capacity keep up with demand?" },
      skill: { es: "Diseñar el dato para toda una compañía", en: "Designing data for a whole company" } },
    "Zurich Insurance": { area: { es: "Operaciones", en: "Operations" },
      q: { es: "¿Dónde pierde tiempo el proceso?", en: "Where does the process lose time?" },
      skill: { es: "Traducir el negocio a requisitos de IT", en: "Turning business needs into IT requirements" } },
    "EssilorLuxottica": { area: { es: "Comercial · Dirección", en: "Commercial · Leadership" },
      q: { es: "¿Qué canal, marca y cliente están creciendo?", en: "Which channel, brand and customer are growing?" },
      skill: { es: "Contar el dato a Dirección", en: "Telling the data story to leadership" } },
    "Henkel": { area: { es: "Ventas · Key accounts", en: "Sales · Key accounts" },
      q: { es: "¿Cómo van las ventas en cada gran cuenta?", en: "How are sales tracking at each key account?" },
      skill: { es: "Ver el negocio desde el cliente", en: "Seeing the business through the customer" } },
    "Argal Alimentación": { area: { es: "Trade marketing", en: "Trade marketing" },
      q: { es: "¿Qué hace vender más en el punto de venta?", en: "What drives sales at the point of sale?" },
      skill: { es: "Entender el negocio desde la tienda", en: "Understanding the business from the shop floor" } }
  },

  // Color de cada etiqueta: biz = negocio, data = datos, ai = IA
  tagKind: {
    "FI & CO reporting": "biz", "S&OP": "biz", "Controlling": "biz", "Capacity planning": "biz", "Forecasting": "biz", "KPIs": "biz", "IT liaison": "biz",
    "SAP Datasphere": "data", "SAP Analytics Cloud": "data", "S/4HANA": "data", "Data modelling": "data", "SQL": "data", "Python": "data", "Data architecture": "data", "BI": "data",
    "Generative AI": "ai", "Joule Studio": "ai", "Claude Code": "ai", "Machine Learning": "ai", "AI": "ai", "Automation": "ai"
  },

  // ---------- TEXTOS DE LA INTERFAZ ----------
  ui: {
    es: {
      title: "Nil Ramos Díaz — Global BI Analyst · Datos, SAP e IA",
      nav: { profile: "Perfil", exp: "Experiencia", edu: "Formación", contact: "Contacto", cta: "Hablemos" },
      hero: {
        status: "Global BI Analyst en Eurofragance",
        title: "Convierto datos en decisiones de negocio.",
        lead: "Del punto de venta al Controlling: marketing, ventas, operaciones, supply chain, IT y finanzas, siempre con datos. Hoy, con IA aplicada sobre SAP Datasphere y SAP Analytics Cloud.",
        cta: "Ver experiencia", cta2: "Contactar",
        facts: [["Ubicación", "Barcelona"], ["Experiencia", "6+ años"], ["Especialidad", "BI · SAP · IA"], ["Idiomas", "CA · ES · EN · FR"]],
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
        sectors: "Sectores", sectorList: ["Fragancias", "Farmacéutica", "Seguros", "Óptica", "Gran consumo", "Alimentación"],
        ai: "En la IA desde 2022, antes de ChatGPT",
        aiSteps: [["sep 22", "Bootcamp IA"], ["nov 22", "Llega ChatGPT"], ["23–24", "Postgrado UB"], ["Hoy", "IA aplicada"]],
        aiNote: "Hoy la uso para automatizar procesos y acercar el dato a quien decide.",
        stack: "Stack", langs: "Idiomas",
        kinds: { biz: "Negocio", data: "Data", ai: "IA" },
        arc: { title: "Del punto de venta al Controlling.", sub: "Áreas muy distintas, un mismo hilo: el dato. Y en la IA desde septiembre de 2022, antes de ChatGPT.",
               rows: ["Área", "Dato", "IA"], data: "Siempre con datos", hint: "Desliza →" },
        pillars: [
          { k: "biz", t: "Negocio", d: "Entiendo qué decide cada área y qué necesita para hacerlo.", c: ["FI & CO", "Controlling", "S&OP", "Supply chain"] },
          { k: "data", t: "Data", d: "Arquitectura y modelos que dan un único dato fiable.", c: ["SAP Datasphere", "SAC", "S/4HANA", "SQL"] },
          { k: "ai", t: "IA", d: "Automatizo procesos y acerco el dato a quien decide.", c: ["IA generativa", "Joule Studio", "Claude Code", "ML"] }
        ]
      },
      path: { eyebrow: "02 — Experiencia", title: "De hoy hacia atrás.", sub: "Dos líneas en paralelo: lo que hacía en el trabajo y lo que estudiaba a la vez. En cada etapa, qué entendí del negocio y qué impacto tuvo.", work: "Trabajo", studies: "Formación y desarrollo",
              start: "Empieza hoy ↓", now: "Hoy", area: "Área", skill: "Skill transferible", business: "Negocio", impact: "Impacto", parallel: "A la vez", kinds: { study: "Estudios", side: "Side job", training: "Certificación · training", project: "Proyecto personal" } },
      edu: { eyebrow: "03 — Formación", title: "Formación continua.", certs: "Certificaciones" },
      contact: { eyebrow: "04 — Contacto", title: "¿Buscas BI con visión de negocio?", text: "Escríbeme un email o por LinkedIn y hablamos.", mail: "Escríbeme un email", li: "LinkedIn", gh: "GitHub", copy: "Copiar", copied: "¡Copiado!" },
      footer: "Diseñada y programada con Claude Code, la IA de Anthropic, a partir de mis ideas y mi trayectoria",
      months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
      yr: ["año", "años"], mo: ["mes", "meses"], present: "Hoy"
    },
    en: {
      title: "Nil Ramos Díaz — Global BI Analyst · Data, SAP & AI",
      nav: { profile: "Profile", exp: "Experience", edu: "Education", contact: "Contact", cta: "Let's talk" },
      hero: {
        status: "Global BI Analyst at Eurofragance",
        title: "I turn data into business decisions.",
        lead: "From the shop floor to Controlling: marketing, sales, operations, supply chain, IT and finance, always through data. Today, with applied AI on SAP Datasphere and SAP Analytics Cloud.",
        cta: "See experience", cta2: "Get in touch",
        facts: [["Location", "Barcelona"], ["Experience", "6+ years"], ["Focus", "BI · SAP · AI"], ["Languages", "CA · ES · EN · FR"]],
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
        sectors: "Industries", sectorList: ["Fragrances", "Pharma", "Insurance", "Eyewear", "Consumer goods", "Food"],
        ai: "Into AI since 2022, before ChatGPT",
        aiSteps: [["Sep 22", "AI bootcamp"], ["Nov 22", "ChatGPT arrives"], ["23–24", "UB postgrad"], ["Today", "Applied AI"]],
        aiNote: "Today I use it to automate processes and get data to decision-makers.",
        stack: "Stack", langs: "Languages",
        kinds: { biz: "Business", data: "Data", ai: "AI" },
        arc: { title: "From the shop floor to Controlling.", sub: "Very different functions, one common thread: data. And into AI since September 2022, before ChatGPT.",
               rows: ["Function", "Data", "AI"], data: "Always through data", hint: "Swipe →" },
        pillars: [
          { k: "biz", t: "Business", d: "I understand what each team decides and what it needs to do it.", c: ["FI & CO", "Controlling", "S&OP", "Supply chain"] },
          { k: "data", t: "Data", d: "Architecture and models that deliver one trusted number.", c: ["SAP Datasphere", "SAC", "S/4HANA", "SQL"] },
          { k: "ai", t: "AI", d: "I automate processes and bring data to decision-makers.", c: ["Generative AI", "Joule Studio", "Claude Code", "ML"] }
        ]
      },
      path: { eyebrow: "02 — Experience", title: "From today, backwards.", sub: "Two parallel lines: what I did at work and what I was studying at the same time. At each stage, what I learned about the business and the impact it had.", work: "Work", studies: "Learning & growth",
              start: "Starting today ↓", now: "Today", area: "Function", skill: "Transferable skill", business: "Business", impact: "Impact", parallel: "Alongside", kinds: { study: "Studies", side: "Side job", training: "Certification · training", project: "Personal project" } },
      edu: { eyebrow: "03 — Education", title: "Always learning.", certs: "Certifications" },
      contact: { eyebrow: "04 — Contact", title: "Looking for BI with a business mindset?", text: "Send me an email or a LinkedIn message and let's talk.", mail: "Email me", li: "LinkedIn", gh: "GitHub", copy: "Copy", copied: "Copied!" },
      footer: "Designed and coded with Claude Code, Anthropic's AI, from my ideas and my career",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      yr: ["yr", "yrs"], mo: ["mo", "mos"], present: "Today"
    }
  }
};
