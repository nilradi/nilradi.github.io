(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = DATA;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Idioma ----------
  let lang = localStorage.getItem("lang") || (/^(es|ca)/i.test(navigator.language) ? "es" : "en");
  const ui = () => D.ui[lang];
  const tx = (v) => (v && typeof v === "object" && !Array.isArray(v) && ("es" in v || "en" in v)) ? (v[lang] ?? v.es) : v;
  const get = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);

  // ---------- Fechas ----------
  const parse = (s) => { if (!s) { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() + 1 }; } const [y, m] = s.split("-").map(Number); return { y, m }; };
  const fmt = (s) => { if (!s) return ui().present; const { y, m } = parse(s); return `${ui().months[m - 1]} ${y}`; };
  const months = (from, to) => { const a = parse(from), b = parse(to); return (b.y - a.y) * 12 + (b.m - a.m) + 1; };
  const dur = (from, to) => {
    const n = months(from, to), y = Math.floor(n / 12), m = n % 12, u = ui(), out = [];
    if (y) out.push(`${y} ${u.yr[y > 1 ? 1 : 0]}`);
    if (m) out.push(`${m} ${u.mo[m > 1 ? 1 : 0]}`);
    return out.join(" ");
  };
  const span = (e) => {
    const r = e.roles, from = r.map((x) => x.from).sort()[0];
    const to = r.some((x) => !x.to) ? null : r.map((x) => x.to).sort().pop();
    return { from, to };
  };
  const yearOf = (s) => (s ? s.slice(0, 4) : String(new Date().getFullYear()));

  const ICONS = {
    layers: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
    chart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    spark: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.2 6.3L20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.7L12 3Z"/></svg>',
    code: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>',
    bolt: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>',
    search: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6M11 8v6"/></svg>',
    trophy: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/></svg>'
  };
  const chips = (arr) => arr && arr.length ? `<div class="chips">${arr.map((t) => `<span class="chip">${t}</span>`).join("")}</div>` : "";

  // ---------- Render ----------
  function render() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { const v = get(ui(), el.dataset.i18n); if (typeof v === "string") el.textContent = v; });
    $$(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    $("#lang-fab-t").textContent = ui().switchTo;
    document.title = ui().title;
    $("#photo").src = D.photo;
    $("#hero-li").href = $("#c-li").href = D.links.linkedin;
    $("#c-gh").href = D.links.github;
    $("#year").textContent = new Date().getFullYear();

    // Rotador
    $("#rotator").innerHTML = ui().hero.roles.map((r, i) => `<span class="${i ? "" : "on"}">${r}</span>`).join("");
    rotIdx = 0;

    // Logos
    $("#strip").innerHTML = D.journey.map((e) =>
      `<li><a href="#stop-${slug(e.company)}" style="--c:${e.color}" title="${e.company}"><img src="${e.logo}" alt="${e.company}" loading="lazy"></a></li>`).join("");

    // KPIs
    $("#kpis").innerHTML = ui().kpis.map((k) =>
      `<div class="kpi" data-reveal><b class="grad"${k.count ? ` data-to="${k.value}" data-suf="${k.suf || ""}"` : ""}>${k.value}${k.suf || ""}</b><span>${k.label}</span></div>`).join("");

    // Enfoque
    $("#pillars").innerHTML = ui().about.pillars.map((p) =>
      `<article class="pillar" data-reveal><span class="pn">${p.n}</span><h3>${p.t}</h3><p>${p.d}</p>${chips(p.tags)}</article>`).join("");

    // IA
    $("#ai-line").innerHTML = ui().ai.steps.map((st) =>
      `<li class="${st.marker ? "marker" : ""}${st.now ? " now" : ""}" data-reveal><time>${st.date}</time><b>${st.t}</b><span>${st.s}</span></li>`).join("");
    $("#ai-uses").innerHTML = ui().ai.uses.map((u) =>
      `<article class="ai-use" data-reveal><div class="ic">${ICONS[u.icon]}</div><div><h3>${u.t}</h3><p>${u.d}</p></div></article>`).join("");

    // Camino
    const P = ui().path;
    $("#stops").innerHTML = D.journey.map((e) => {
      const s = span(e);
      const roles = e.roles.length > 1
        ? `<ol class="roles">${e.roles.map((r) => `<li><b>${tx(r.role)}</b><span>${fmt(r.from)} — ${fmt(r.to)} · ${tx(r.place)}</span></li>`).join("")}</ol>`
        : `<p class="role">${tx(e.roles[0].role)}</p><p class="place">${tx(e.roles[0].place)}</p>`;
      const list = (arr, cls) => `<ul class="${cls}">${arr.map((b) => `<li>${b}</li>`).join("")}</ul>`;
      const blk = (title, v, cls) => v ? `<div class="blk"><h4>${title}</h4>${list(tx(v), cls)}</div>` : "";
      const did = blk(e.now ? P.doing : P.did, e.bullets, "bul");
      const learned = blk(P.learned, e.learned, "learn");
      const impact = e.impact ? `<div class="impact"><h4>${P.impact}</h4>${list(tx(e.impact), "imp")}</div>` : "";
      const par = parallel(e, s, P);
      const body = e.featured
        ? `<div class="cols"><div>${did}${learned}</div><div>${impact}${par}</div></div>`
        : `${did}${learned}${impact}${par}`;
      const flags = (e.label ? `<span class="flag">${tx(e.label)}</span>` : "")
        + (e.featured && !e.now ? `<span class="flag hl">★ ${P.featured}</span>` : "")
        + (e.now ? `<span class="flag now">● ${P.now}</span>` : "");
      const cls = ["stop", e.featured ? "featured" : "", e.compact ? "compact" : ""].join(" ");
      return `<li class="${cls}" id="stop-${slug(e.company)}" style="--c:${e.color}">
        <div class="node"><span class="tile"><img src="${e.logo}" alt="${e.company}"></span></div>
        <article class="card">
          <span class="clogo"><img src="${e.logo}" alt=""></span>
          <div class="meta"><span class="dates">${fmt(s.from)} — ${fmt(s.to)}</span><span class="dur">${dur(s.from, s.to)}</span>${flags}</div>
          <h3>${e.company}</h3>${roles}
          <p class="text">${tx(e.text)}</p>${body}
          ${chips(e.tags)}
        </article></li>`;
    }).join("");

    // Stack
    $("#stack-grid").innerHTML = D.stack.map((g) =>
      `<div class="stack-card" data-reveal><div class="ic">${ICONS[g.icon]}</div><h3>${tx(g.title)}</h3>${chips(g.items)}</div>`).join("");

    // Formación
    $("#edu").innerHTML = D.education.map((e) =>
      `<li data-reveal><div class="lg"><img src="${e.logo}" alt="${e.school}" loading="lazy"></div><div><b>${tx(e.title)}</b><span>${e.school}</span></div><time>${e.years}</time></li>`).join("");
    $("#langs").innerHTML = D.languages.map((l) =>
      `<li><div><b>${tx(l.name)}</b><small>${tx(l.level)}</small></div><div class="dots" aria-label="${l.dots}/5">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= l.dots ? "f" : ""}"></i>`).join("")}</div></li>`).join("");
    $("#certs").innerHTML = D.certifications.map((c) => `<li>${c}</li>`).join("");

    lastActive = -1;
    observe();
    scheduleBuild();
  }
  // "A la vez": estudios y side jobs coetáneos, con una barra que muestra cuánto se solapan
  const ym = (s, end) => { if (!s) return parse(null); const [y, m] = s.split("-").map(Number); return { y, m: m || (end ? 12 : 1) }; };
  const idx = (o) => o.y * 12 + o.m;
  const fmtP = (s) => (s && s.length === 4 ? s : fmt(s));
  function parallel(e, s, P) {
    if (!e.parallel || !e.parallel.length) return "";
    const j0 = idx(ym(s.from)), j1 = idx(ym(s.to, true));
    return `<div class="par"><h4>${P.parallel}</h4><ul>${e.parallel.map((p) => {
      const p0 = idx(ym(p.from)), p1 = idx(ym(p.to, true)), a = Math.min(j0, p0), b = Math.max(j1, p1), w = b - a || 1;
      const bar = (x0, x1) => `left:${((x0 - a) / w * 100).toFixed(1)}%;width:${((x1 - x0) / w * 100).toFixed(1)}%`;
      return `<li class="${p.kind}"><span class="pl"><img src="${p.logo}" alt="${p.org}" loading="lazy"></span>
        <div><em class="pk">${P.kinds[p.kind]}</em><b>${tx(p.title)}</b><small>${p.org} · ${fmtP(p.from)} — ${fmtP(p.to)}</small></div>
        <div class="ov" aria-hidden="true"><i class="j" style="${bar(j0, j1)}"></i><i class="p" style="${bar(p0, p1)}"></i>
          <span>${Math.floor((a - 1) / 12)}</span><span class="lgd"><i class="j"></i>${e.company.split(" ")[0]}<i class="p"></i>${P.kinds[p.kind]}</span><span>${Math.floor((b - 1) / 12)}</span></div></li>`;
    }).join("")}</ul></div>`;
  }

  const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  // ---------- Rotador ----------
  let rotIdx = 0;
  if (!RM) setInterval(() => {
    const items = $$("#rotator span"); if (items.length < 2) return;
    const cur = items[rotIdx]; rotIdx = (rotIdx + 1) % items.length; const nxt = items[rotIdx];
    cur.classList.remove("on"); cur.classList.add("out");
    nxt.classList.remove("out"); nxt.classList.add("on");
    setTimeout(() => cur.classList.remove("out"), 520);
  }, 2600);

  // ---------- Observadores (aparición, contadores, nav activa) ----------
  let io, ioCards;
  function observe() {
    io && io.disconnect(); ioCards && ioCards.disconnect();
    io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in"); io.unobserve(en.target);
      const num = en.target.querySelector("[data-to]"); if (num) countUp(num);
    }), { threshold: 0.15 });
    $$("[data-reveal]").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + "ms"; RM ? el.classList.add("in") : io.observe(el); });

    ioCards = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("seen"); ioCards.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    $$(".stop .card").forEach((c) => RM ? c.classList.add("seen") : ioCards.observe(c));
  }
  function countUp(el) {
    if (RM) return;
    const to = +el.dataset.to, pre = "", suf = el.dataset.suf || "", t0 = performance.now(), T = 1300;
    const step = (t) => { const k = Math.min(1, (t - t0) / T), e = 1 - Math.pow(1 - k, 3); el.textContent = pre + Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  const navIO = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) $$(".links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["about", "ia", "camino", "stack", "formacion", "contacto"].forEach((id) => navIO.observe(document.getElementById(id)));
  new IntersectionObserver(([en]) => $("#hud").classList.toggle("show", en.isIntersecting), { rootMargin: "-30% 0px -30% 0px" }).observe($("#journey"));

  // ---------- EL CAMINO ----------
  // El trazo se calcula una vez (y al cambiar el tamaño). En el scroll solo se consulta
  // una tabla precalculada y se mueven propiedades baratas: nada de filtros ni layout.
  const J = $("#journey"), base = $("#road-base"), glow = $("#road-glow"), fg = $("#road-fg"), walker = $("#walker");
  let total = 0, LUT_L, LUT_X, LUT_Y, N = 0, nodeY = [], journeyTop = 0, H = 0;
  let target = 0, current = 0, raf = 0, lastActive = -1, built = false;

  function build() {
    const jr = J.getBoundingClientRect();
    H = J.offsetHeight; journeyTop = jr.top + scrollY;
    const pts = $$(".stop .node", J).map((n) => { const r = n.getBoundingClientRect(); return { x: r.left + r.width / 2 - jr.left, y: r.top + r.height / 2 - jr.top }; });
    if (!pts.length) return;
    let d = `M ${pts[0].x} 0 L ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2;
      d += ` C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`;
    }
    d += ` L ${pts[pts.length - 1].x} ${H}`;
    [base, glow, fg].forEach((p) => p.setAttribute("d", d));
    $("#roadGrad").setAttribute("y2", H);
    total = fg.getTotalLength();
    N = Math.max(200, Math.ceil(total / 3));
    LUT_L = new Float32Array(N + 1); LUT_X = new Float32Array(N + 1); LUT_Y = new Float32Array(N + 1);
    for (let i = 0; i <= N; i++) { const l = (total * i) / N, p = fg.getPointAtLength(l); LUT_L[i] = l; LUT_X[i] = p.x; LUT_Y[i] = p.y; }
    fg.style.strokeDasharray = glow.style.strokeDasharray = `${total} ${total}`;
    nodeY = pts.map((p) => p.y);
    built = true;
    target = current = targetY();
    lastActive = -1;
    draw(current);
  }
  let buildQueued = false;
  function scheduleBuild() { if (buildQueued) return; buildQueued = true; requestAnimationFrame(() => { buildQueued = false; build(); }); }

  function atY(y) { // búsqueda binaria en la tabla (el camino siempre baja)
    let lo = 0, hi = N;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (LUT_Y[mid] < y) lo = mid + 1; else hi = mid; }
    if (lo === 0) return { l: 0, x: LUT_X[0], y: LUT_Y[0] };
    const y0 = LUT_Y[lo - 1], y1 = LUT_Y[lo], k = y1 > y0 ? (y - y0) / (y1 - y0) : 1;
    return { l: LUT_L[lo - 1] + (LUT_L[lo] - LUT_L[lo - 1]) * k, x: LUT_X[lo - 1] + (LUT_X[lo] - LUT_X[lo - 1]) * k, y };
  }
  const targetY = () => Math.min(Math.max(scrollY + innerHeight * 0.55 - journeyTop, 0), H);

  function draw(y) {
    const p = atY(y), off = total - p.l;
    fg.style.strokeDashoffset = off; glow.style.strokeDashoffset = off;
    walker.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    let active = 0; while (active < nodeY.length && nodeY[active] <= y + 1) active++;
    if (active !== lastActive) { setActive(active); lastActive = active; }
  }
  function loop() {
    const d = target - current;
    current = Math.abs(d) < 0.5 || RM ? target : current + d * 0.14;
    draw(current);
    raf = current !== target ? requestAnimationFrame(loop) : 0;
  }

  function setActive(n) {
    $$(".stop", J).forEach((s, i) => s.classList.toggle("on", i < n));
    const hud = $("#hud"), count = D.journey.length;
    if (n === 0) {
      hud.innerHTML = `<b style="padding:8px 4px 8px 10px">${ui().path.start}</b>`;
      setBig(yearOf(D.journey[0].roles[0].from));
      return;
    }
    const e = D.journey[n - 1], s = span(e);
    hud.innerHTML = `<span class="hl"><img src="${e.logo}" alt=""></span><span class="y">${yearOf(s.from)}–${s.to ? yearOf(s.to) : ui().present}</span><b>${e.company}</b><i class="bar" style="--p:${n / count}"></i>`;
    setBig(yearOf(e.roles[0].from));
  }
  let bigT;
  function setBig(txt) {
    const big = $("#bigyear"); if (big.textContent === txt) return;
    clearTimeout(bigT); big.classList.add("swap");
    bigT = setTimeout(() => { big.textContent = txt; big.classList.remove("swap"); }, RM ? 0 : 220);
  }

  // ---------- Scroll (un solo listener, todo en rAF) ----------
  const nav = $("#nav"), prog = $("#progress");
  let scrollQueued = false;
  function onScroll() {
    if (scrollQueued) return; scrollQueued = true;
    requestAnimationFrame(() => {
      scrollQueued = false;
      const h = document.documentElement, max = h.scrollHeight - innerHeight;
      prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      nav.classList.toggle("solid", scrollY > 20);
      if (built) { target = targetY(); if (!raf) raf = requestAnimationFrame(loop); }
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  new ResizeObserver(scheduleBuild).observe(document.body);
  addEventListener("resize", scheduleBuild);

  // ---------- Idioma: botones ----------
  const setLang = (l) => { if (l === lang) return; lang = l; localStorage.setItem("lang", lang); render(); };
  $$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
  $("#lang-fab").addEventListener("click", () => setLang(lang === "es" ? "en" : "es"));

  // ---------- Menú móvil ----------
  const burger = $("#burger");
  const setMenu = (open) => { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  $$(".links a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  document.addEventListener("click", (e) => { if (!nav.contains(e.target)) setMenu(false); });

  render();
  onScroll();
  document.fonts && document.fonts.ready.then(scheduleBuild);
  addEventListener("load", scheduleBuild);
})();
