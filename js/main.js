(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = DATA;
  const BUILD = ($('meta[name="build"]') || {}).content || "";
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Idioma ----------
  // ?lang=en en el enlace manda (para compartir la versión en inglés); si no, la última elegida o la del navegador
  const urlLang = (location.search.match(/[?&]lang=(es|en)\b/) || [])[1];
  const store = (k, v) => { try { v === undefined ? 0 : localStorage.setItem(k, v); return localStorage.getItem(k); } catch (e) { return null; } };
  let lang = urlLang || store("lang") || (/^(es|ca)/i.test(navigator.language) ? "es" : "en");
  const ui = () => D.ui[lang];
  const tx = (v) => (v && typeof v === "object" && !Array.isArray(v) && ("es" in v || "en" in v)) ? (v[lang] ?? v.es) : v;
  const get = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);

  // ---------- Fechas ----------
  const ym = (s, end) => {
    if (!s) { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() + 1 }; }
    const [y, m] = s.split("-").map(Number); return { y, m: m || (end ? 12 : 1) };
  };
  const idx = (o) => o.y * 12 + o.m;
  const fmt = (s) => { if (!s) return ui().present; if (s.length === 4) return s; const { y, m } = ym(s); return `${ui().months[m - 1]} ${y}`; };
  const dur = (from, to) => {
    const n = idx(ym(to, true)) - idx(ym(from)) + 1, y = Math.floor(n / 12), m = n % 12, u = ui(), out = [];
    if (y) out.push(`${y} ${u.yr[y > 1 ? 1 : 0]}`);
    if (m) out.push(`${m} ${u.mo[m > 1 ? 1 : 0]}`);
    return out.join(" ");
  };
  const span = (e) => {
    const r = e.roles, from = r.map((x) => x.from).sort()[0];
    const to = r.some((x) => !x.to) ? null : r.map((x) => x.to).sort().pop();
    return { from, to };
  };
  const years = () => Math.floor((idx(ym(null)) - idx(ym(D.careerStart))) / 12); // años completos desde el inicio
  const yearOf = (s) => (s ? s.slice(0, 4) : String(new Date().getFullYear()));
  const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const chip = (t) => `<span class="chip${D.tagKind && D.tagKind[t] ? " k-" + D.tagKind[t] : ""}">${t}</span>`;
  const chips = (arr) => arr && arr.length ? `<div class="chips">${arr.map(chip).join("")}</div>` : "";
  const ICON = {"biz": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h18\"/><path d=\"M6 16v-4M11 16V8M16 16v-6M21 4l-5 5-4-3-6 6\"/></svg>", "data": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"12\" cy=\"5.5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6\"/><path d=\"M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6\"/></svg>", "ai": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z\"/><path d=\"M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z\"/></svg>"};
  const list = (arr, cls) => `<ul class="${cls}">${arr.map((b) => `<li>${b}</li>`).join("")}</ul>`;

  // Línea paralela: estudios y side jobs de cada etapa
  const studies = (e, P) => e.parallel && e.parallel.length
    ? `<div class="snode" aria-hidden="true"><i></i></div><ul class="studies">${e.parallel.map((p) =>
        `<li class="${p.kind}"><span class="pl"><img src="${p.logo}" alt="${p.org}" loading="lazy"></span><div><em class="pk">${P.kinds[p.kind]}</em><b>${tx(p.title)}</b><small>${p.org} · ${fmt(p.from)} — ${fmt(p.to)}</small></div></li>`).join("")}</ul>`
    : "";
  const mail = () => D.links.email.join("@");

  // ---------- Consola del hero: escribe la pregunta y luego sube el gráfico ----------
  let typeT = 0;
  function typeConsole(q) {
    const el = $("#c-q"), box = $("#console"); if (!el) return;
    clearTimeout(typeT); box.classList.remove("go");
    if (RM) { el.textContent = q; box.classList.add("go"); return; }
    let n = 0; el.textContent = "";
    const step = () => { el.textContent = q.slice(0, ++n); typeT = n < q.length ? setTimeout(step, 38) : setTimeout(() => box.classList.add("go"), 250); };
    typeT = setTimeout(step, 700);
  }

  // ---------- Gráfico "Del punto de venta a Controlling": áreas, dato e IA en el tiempo ----------
  function renderArc(U) {
    const A = U.profile.arc, t0 = idx(ym("2018-01")), t1 = idx(ym(null)) + 3;
    const X = (s) => (idx(ym(s)) - t0) / (t1 - t0) * 100, pc = (v) => v.toFixed(2) + "%";
    const row = (cls, lab, inner) => `<div class="arow ${cls}"><span class="alab">${lab}</span><div class="atrack">${inner}</div></div>`;
    const areas = D.areas.map((a, i) => {
      const l = X(a.from), w = X(a.to) - l, side = i % 2 ? "dn" : "up", r = l > 72;
      return `<i class="abar" style="left:${pc(l)};width:${pc(w)};--c:${a.c};transition-delay:${i * 90}ms"></i>` +
        `<span class="alabel ${side}${r ? " r" : ""}" style="${r ? "right:" + pc(100 - l - w) : "left:" + pc(l)}"><b>${tx(a.a)}</b><small>${a.co}</small></span>`;
    }).join("");
    const first = X(D.areas[0].from), aiFrom = X(D.aiMarks[0][0]);
    const data = `<i class="dbar" style="left:${pc(first)};width:${pc(100 - first - 2.8)}"></i><em class="dtext" style="left:${pc(first)}">${A.data}</em>`;
    const ai = `<i class="ibar" style="left:${pc(aiFrom)};width:${pc(100 - aiFrom - 2.8)}"></i>` + D.aiMarks.map(([d, t, cls]) =>
      `<span class="amark ${cls}" style="left:${pc(X(d))}"><i></i><em>${tx(t)}</em></span>`).join("");
    let ticks = ""; for (let y = 2018; y <= new Date().getFullYear(); y++) ticks += `<span style="left:${pc(X(y + "-01"))}">${y}</span>`;
    $("#arc").innerHTML = row("r-area", A.rows[0], areas) + row("r-data", A.rows[1], data) + row("r-ai", A.rows[2], ai) + row("r-axis", "", ticks) +
      `<div class="aover" aria-hidden="true"><i class="gpt" style="left:${pc(X("2022-11"))}"></i><i class="now" style="left:${pc(100 - 2.8)}"><em>${ui().present}</em></i></div>`;
  }

  // ---------- Popup de la trayectoria: sale cuando te paras en una etapa y se va al hacer scroll ----------
  const ins = $("#insight");
  let insT = 0, insShown = -1, insType = 0, insClosed = -1; // insClosed: etapa cuyo popup has cerrado
  const insightHide = () => { ins.classList.remove("show"); w1.classList.remove("ping"); };
  function insightWake() {
    if (ins.classList.contains("show")) insightHide();
    clearTimeout(insT); insT = setTimeout(insightShow, 450);
  }
  // Se cierra con un toque, con la × o con Esc, y no vuelve a salir en esa etapa
  ins.addEventListener("click", () => { insClosed = insShown; insightHide(); });
  const mobileQ = matchMedia("(max-width: 900px)");
  function insightShow() {
    if (!built) return;
    const r = J.getBoundingClientRect(), mid = innerHeight * 0.55;
    if (r.top > mid || r.bottom < mid + 120) return;
    const t = targetY(); let n = 0; while (n < nodeY.length && nodeY[n] <= t + 1) n++;
    if (n < 1) return;
    const i = n - 1, e = D.journey[i], m = D.insights[e.company]; if (!m || i === insClosed) return;
    insClosed = -1;
    if (i !== insShown) {
      const P = ui().path, s = span(e), biz = e.business ? tx(e.business)[0] : "";
      ins.style.setProperty("--c", e.color);
      ins.innerHTML = `<div class="ins-in">
        <button class="ins-x" type="button" aria-label="${ui().close}">×</button>
        <div class="ins-h"><span class="ins-logo"><img src="${e.logo}" alt=""></span><div><b>${e.company}</b><small>${yearOf(s.from)}–${s.to ? yearOf(s.to) : ui().present} · ${tx(m.area)}</small></div></div>
        <p class="ins-k">${P.question}</p>
        <p class="ins-q"><span class="sr-only">${tx(m.q)}</span><span class="iq" aria-hidden="true"></span><b class="caret" aria-hidden="true"></b></p>
        <dl class="ikv">${biz ? `<div><dt>${P.business}</dt><dd>${biz}</dd></div>` : ""}<div><dt>${P.skill}</dt><dd>${tx(m.skill)}</dd></div></dl>
        ${chips(e.tags)}</div>`;
      insShown = i;
      const q = tx(m.q), el = $(".iq", ins); clearTimeout(insType);
      if (RM) el.textContent = q;
      else { let k = 0; const step = () => { el.textContent = q.slice(0, ++k); if (k < q.length) insType = setTimeout(step, 22); }; insType = setTimeout(step, 260); }
    }
    if (!mobileQ.matches) { // junto al punto que recorre el camino
      const cut = Math.min(Math.max(t, rTop), end1), w = ins.offsetWidth || 420, h = Math.max(ins.offsetHeight, 300);
      const x = r.left + xAt(T2, cut) + 40, y = r.top + cut;
      ins.style.left = Math.round(Math.min(x, innerWidth - w - 16)) + "px";
      ins.style.top = Math.round(Math.min(Math.max(y - h * 0.3, 90), innerHeight - h - 16)) + "px";
    } else { ins.style.left = ins.style.top = ""; }
    ins.classList.add("show"); w1.classList.add("ping");
  }

  // ---------- Render ----------
  function render() {
    const U = ui();
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { const v = get(U, el.dataset.i18n); if (typeof v === "string") el.textContent = v; });
    $$(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    document.title = U.title;
    $('meta[name="description"]').content = U.desc;
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $("#hero-li").href = $("#c-li").href = D.links.linkedin;
    $("#c-gh").href = D.links.github;
    $$(".mailto").forEach((a) => { a.href = "mailto:" + mail(); });
    $("#mail-text").textContent = mail();
    $("#print-contact").textContent = [mail(), D.links.linkedin.replace(/^https?:\/\/(www\.)?|\/$/g, ""), D.site].join("  ·  ");
    $("#year").textContent = new Date().getFullYear();
    $("#updated").textContent = `${U.updated} ${fmt(D.updated)}`;
    // CV en PDF del idioma activo (formato Eurofragance, generado desde cv.html)
    const cvName = `Nil-Ramos-Diaz-CV-${lang.toUpperCase()}.pdf`;
    $$(".cv").forEach((a) => { a.href = `assets/cv/${cvName}?v=${BUILD}`; a.setAttribute("download", cvName); });

    // Datos rápidos
    const Y = years();
    $("#facts").innerHTML = U.hero.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v.replace("{years}", Y)}</dd></div>`).join("");
    const yn = $("#years-n"); yn.dataset.to = Y; if (!yn.textContent || RM) yn.textContent = Y + "+";

    // Carrusel de logos (se repite para que el bucle no tenga huecos)
    const one = D.journey.map((e) => `<li><a href="#stop-${slug(e.company)}" title="${e.company}"><img src="${e.logo}" alt="${e.company}" loading="lazy"></a></li>`).join("");
    $("#mq").innerHTML = one;

    // Perfil (bento)
    renderArc(U);
    $("#flow").innerHTML = U.profile.flow.map((f) => `<li>${f}</li>`).join(`<li class="ar" aria-hidden="true">→</li>`);
    $("#stack").innerHTML = D.stack.map(chip).join("");
    $("#legend").innerHTML = ["biz", "data", "ai"].map((k) => `<i class="k-${k}">${U.profile.kinds[k]}</i>`).join("");
    const X = U.profile.expertise;
    $("#exp").innerHTML = X.items.map((it) =>
      `<li class="k-${it.k}"><span class="pi">${ICON[it.k]}</span><b>${it.t}</b><p>${it.d}</p><small><i>✓</i>${X.proof}: ${it.p}</small></li>`).join("");
    $("#fit").innerHTML = X.roleList.map((r) => `<span>${r}</span>`).join("");
    typeConsole(U.hero.console.q);
    $("#langs").innerHTML = D.languages.map((l) =>
      `<li><b>${tx(l.name)}</b><small>${tx(l.level)}</small><span class="dots" aria-label="${l.dots}/5">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= l.dots ? "f" : ""}"></i>`).join("")}</span></li>`).join("");

    // Experiencia
    const P = U.path;
    $("#stops").innerHTML = D.journey.map((e) => {
      const s = span(e);
      const roles = e.roles.length > 1
        ? `<ol class="roles">${e.roles.map((r) => `<li><b>${tx(r.role)}</b><span>${fmt(r.from)} — ${fmt(r.to)}</span></li>`).join("")}</ol>`
        : `<p class="role">${tx(e.roles[0].role)}</p>`;
      const imp = e.impact ? `<div class="blk impact"><h4>${P.impact}</h4>${list(tx(e.impact), "imp")}</div>` : "";
      const flags = e.label ? `<span class="flag">${tx(e.label)}</span>` : "";
      const cls = ["stop", e.featured ? "featured" : "", e.compact ? "compact" : ""].join(" ");
      return `<li class="${cls}" id="stop-${slug(e.company)}" style="--c:${e.color}">
        <article class="card">
          <div class="ch"><span class="clogo"><img src="${e.logo}" alt=""></span>
            <div class="meta"><span class="dates">${fmt(s.from)} — ${fmt(s.to)}</span><span class="dur">${dur(s.from, s.to)}</span></div></div>
          <h3>${e.company}</h3>${roles}
          ${flags ? `<div class="flags">${flags}</div>` : ""}
          <p class="text">${tx(e.text)}</p>
          ${imp}
        </article>
        <div class="node"><span class="tile"><img src="${e.logo}" alt="${e.company}"></span></div>
        ${studies(e, P)}</li>`;
    }).join("");

    // Formación
    $("#edu").innerHTML = D.education.map((e) =>
      `<li data-reveal><div class="lg"><img src="${e.logo}" alt="${e.school}" loading="lazy"></div><div><b>${tx(e.title)}</b><span>${e.school}</span></div><time>${e.years}</time></li>`).join("");
    $("#certs").innerHTML = D.certifications.map((c) => `<li>${c}</li>`).join("");

    lastActive = -1; insShown = insClosed = -1; ins.classList.remove("show");
    observe();
    scheduleBuild();
  }

  // ---------- Observadores (aparición, contadores, nav activa) ----------
  let io, ioCards;
  function observe() {
    io && io.disconnect(); ioCards && ioCards.disconnect();
    io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in"); io.unobserve(en.target);
      const num = en.target.querySelector("[data-to]"); if (num) countUp(num);
    }), { threshold: 0.15 });
    $$("[data-reveal]").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 70 + "ms"; RM ? el.classList.add("in") : io.observe(el); });

    ioCards = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("seen"); ioCards.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    $$(".stop .card").forEach((c) => RM ? c.classList.add("seen") : ioCards.observe(c));
  }
  function countUp(el) {
    if (RM) return;
    const to = +el.dataset.to, suf = el.dataset.suf || "", t0 = performance.now(), T = 1300;
    const step = (t) => { const k = Math.min(1, (t - t0) / T), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  const navIO = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) $$(".links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["perfil", "experiencia", "formacion", "contacto"].forEach((id) => navIO.observe(document.getElementById(id)));
  new IntersectionObserver(([en]) => $("#hud").classList.toggle("show", en.isIntersecting), { rootMargin: "-30% 0px -30% 0px" }).observe($("#journey"));

  // Brillo que sigue al ratón en las tarjetas
  if (!RM) addEventListener("pointermove", (e) => {
    const t = e.target.closest && e.target.closest(".spot"); if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty("--mx", `${e.clientX - r.left}px`); t.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });

  // ---------- EL CAMINO: dos líneas curvas en paralelo (trabajo y formación) ----------
  // Las curvas se dibujan una vez, troceadas por etapas. Al hacer scroll solo cambia el recorte
  // del trozo que estás recorriendo (un SVG pequeño) y se mueven los dos puntos: poco trabajo y
  // poca memoria, para que no se trabe ni se cierre en el móvil.
  const J = $("#journey"), segsEl = $("#segs"), w1 = $("#w1"), w2 = $("#w2");
  let nodeY = [], journeyTop = 0, H = 1, rTop = 0, end1 = 0, end2 = 0, T1 = null, T2 = null, SEGS = [];
  let target = 0, current = 0, raf = 0, lastActive = -1, built = false;

  const cub = (a, b) => { const my = (a.y + b.y) / 2; return ` C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`; };
  const table = (P) => { // muestras (y, x) de la curva para colocar los puntos sin cálculos caros
    const ys = [rTop, P[0].y], xs = [P[0].x, P[0].x];
    for (let i = 1; i < P.length; i++) {
      const a = P[i - 1], b = P[i], my = (a.y + b.y) / 2;
      for (let k = 1; k <= 40; k++) {
        const t = k / 40, u = 1 - t, A = u * u * u, B = 3 * u * u * t, C = 3 * u * t * t, E = t * t * t;
        xs.push(A * a.x + B * a.x + C * b.x + E * b.x); ys.push(A * a.y + (B + C) * my + E * b.y);
      }
    }
    return { ys: Float32Array.from(ys), xs: Float32Array.from(xs) };
  };
  const xAt = (T, y) => {
    let lo = 0, hi = T.ys.length - 1;
    if (y <= T.ys[0]) return T.xs[0]; if (y >= T.ys[hi]) return T.xs[hi];
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T.ys[m] <= y) lo = m; else hi = m; }
    const k = (y - T.ys[lo]) / ((T.ys[hi] - T.ys[lo]) || 1); return T.xs[lo] + (T.xs[hi] - T.xs[lo]) * k;
  };

  function build() {
    const jr = J.getBoundingClientRect();
    H = Math.max(1, J.offsetHeight); journeyTop = jr.top + scrollY;
    const stops = $$(".stop", J); if (!stops.length) return;
    const c = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2 - jr.left, y: r.top + r.height / 2 - jr.top }; };
    const W = Math.round(jr.width);
    let dx = null;
    const P1 = stops.map((st) => c($(".tile", st)));
    stops.forEach((st, i) => { const sn = $(".snode i", st); if (sn && dx === null) dx = c(sn).x - P1[i].x; });
    if (dx === null) dx = 76;
    const P2 = stops.map((st, i) => { const sn = $(".snode i", st); return sn ? { x: c(sn).x, y: P1[i].y } : { x: P1[i].x + dx, y: P1[i].y }; });
    rTop = $(".lanes-head", J).getBoundingClientRect().bottom - jr.top + 10;
    // En escritorio las paradas ya van alternadas (CSS), así que las dos líneas serpentean juntas.
    // En móvil no hay sitio para alternar: se añade una onda suave entre parada y parada.
    const amp = matchMedia("(max-width: 900px)").matches ? 12 : 0;
    const segPts = (P) => P.slice(1).map((b, i) => { // puntos de cada tramo, de una parada a la siguiente
      const a = P[i], pts = [a]; if (amp) { const n = Math.max(1, Math.round((b.y - a.y) / 300));
        for (let k = 1; k <= n; k++) { const t = (k - .5) / n; pts.push({ x: a.x + (b.x - a.x) * t + (k % 2 ? amp : -amp), y: a.y + (b.y - a.y) * t }); } }
      pts.push(b); return pts; });
    const S1 = segPts(P1), S2 = segPts(P2);
    const flat = (S, P) => S.length ? S.reduce((acc, s) => acc.concat(s.slice(1)), [S[0][0]]) : [P[0]];
    T1 = table(flat(S1, P1)); T2 = table(flat(S2, P2));
    nodeY = P1.map((p) => p.y);
    end1 = end2 = nodeY[nodeY.length - 1];
    $("#g1").setAttribute("y2", H); $("#g2").setAttribute("y2", H);

    // un SVG pequeño por tramo (de una parada a la siguiente)
    const ranges = [[rTop, nodeY[0], -1]].concat(nodeY.slice(1).map((y, i) => [nodeY[i], y, i]));
    let html = "";
    ranges.forEach(([y0, y1, i], k) => {
      let d1, d2;
      if (i < 0) { d1 = `M ${P1[0].x} ${y0} L ${P1[0].x} ${y1}`; d2 = `M ${P2[0].x} ${y0} L ${P2[0].x} ${y1}`; }
      else {
        const s1 = S1[i], s2 = S2[i]; d1 = `M ${s1[0].x} ${s1[0].y}`; d2 = `M ${s2[0].x} ${s2[0].y}`;
        for (let q = 1; q < s1.length; q++) d1 += cub(s1[q - 1], s1[q]);
        for (let q = 1; q < s2.length; q++) d2 += cub(s2[q - 1], s2[q]);
      }
      const h = Math.max(1, y1 - y0);
      html += `<svg style="top:${y0}px;height:${h}px" viewBox="0 ${y0} ${W} ${h}" preserveAspectRatio="none">
        <clipPath id="cp${k}" clipPathUnits="userSpaceOnUse"><rect x="-40" y="${y0 - 20}" width="${W + 80}" height="0"/></clipPath>
        <path class="b" d="${d1}"/><path class="b" d="${d2}"/>
        <g clip-path="url(#cp${k})"><path class="l1g" d="${d1}"/><path class="l2g" d="${d2}"/><path class="l1" d="${d1}"/><path class="l2" d="${d2}"/></g></svg>`;
    });
    segsEl.innerHTML = html;
    SEGS = $$("svg", segsEl).map((el, k) => ({ y0: ranges[k][0], h: Math.max(1, ranges[k][1] - ranges[k][0]), rect: $("rect", el), last: -1 }));
    built = true;
    target = current = targetY();
    lastActive = -1;
    draw(current);
  }
  let buildQueued = false;
  function scheduleBuild() { if (buildQueued) return; buildQueued = true; requestAnimationFrame(() => { buildQueued = false; build(); }); }
  const targetY = () => Math.min(Math.max(scrollY + innerHeight * 0.55 - journeyTop, 0), H);

  function draw(y) {
    const cut = Math.min(Math.max(y, rTop), end1);
    for (const sg of SEGS) { // solo se toca el tramo que cambia
      const v = Math.round(Math.min(Math.max(cut - sg.y0, 0), sg.h) * 2) / 2;
      if (v !== sg.last) { sg.rect.setAttribute("height", v <= 0 ? 0 : v >= sg.h ? sg.h + 40 : v + 20); sg.last = v; }
    }
    w1.style.transform = `translate3d(${xAt(T1, cut).toFixed(1)}px,${cut.toFixed(1)}px,0)`;
    w2.style.transform = `translate3d(${xAt(T2, cut).toFixed(1)}px,${cut.toFixed(1)}px,0)`;
    let active = 0; while (active < nodeY.length && nodeY[active] <= y + 1) active++;
    if (active !== lastActive) { setActive(active); lastActive = active; }
  }
  function loop() {
    const d = target - current;
    current = Math.abs(d) < 0.5 || RM ? target : current + d * 0.16;
    draw(current);
    raf = current !== target ? requestAnimationFrame(loop) : 0;
  }

  function setActive(n) {
    $$(".stop", J).forEach((s, i) => s.classList.toggle("on", i < n));
    const hud = $("#hud"), count = D.journey.length;
    if (n === 0) {
      hud.innerHTML = `<b style="padding:8px 4px 8px 10px">${ui().path.start}</b>`;
      setBig(yearOf(span(D.journey[0]).to));
      return;
    }
    const e = D.journey[n - 1], s = span(e);
    hud.innerHTML = `<span class="hl"><img src="${e.logo}" alt=""></span><span class="y">${yearOf(s.from)}–${s.to ? yearOf(s.to) : ui().present}</span><b>${e.company}</b><i class="bar" style="--p:${n / count}"></i>`;
    setBig(yearOf(s.from));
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
    insightWake();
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
  new ResizeObserver(scheduleBuild).observe(J);
  let lastW = innerWidth;
  addEventListener("resize", () => {
    if (innerWidth !== lastW) { lastW = innerWidth; scheduleBuild(); }
    else if (built) { target = targetY(); if (!raf) raf = requestAnimationFrame(loop); }
  });

  // ---------- Copiar email ----------
  $("#copy").addEventListener("click", () => {
    const b = $("#copy em");
    (navigator.clipboard ? navigator.clipboard.writeText(mail()) : Promise.reject()).then(() => {
      b.textContent = ui().contact.copied; setTimeout(() => { b.textContent = ui().contact.copy; }, 1800);
    }).catch(() => { location.href = "mailto:" + mail(); });
  });

  // ---------- Idioma ----------
  const setLang = (l) => {
    if (l === lang) return; lang = l; store("lang", lang); render();
    if (history.replaceState) history.replaceState(null, "", location.pathname + "?lang=" + lang + location.hash); // el enlace copiado abre en este idioma
  };
  if (urlLang) store("lang", urlLang);

  // ---------- Guardar contacto (vCard) y compartir perfil ----------
  const flash = (btn, txt) => { const sp = $("span", btn), old = sp.textContent; sp.textContent = txt; setTimeout(() => { sp.textContent = old; }, 1800); };
  $("#vcard").addEventListener("click", () => {
    const [first, ...rest] = D.name.split(" "), U = ui();
    const card = ["BEGIN:VCARD", "VERSION:3.0", `N:${rest.join(" ")};${first};;;`, `FN:${D.name}`, `TITLE:${U.hero.status.replace(/ (en|at) .*/, "")}`,
      `EMAIL;TYPE=INTERNET:${mail()}`, `URL:https://${D.site}/`, `X-SOCIALPROFILE;TYPE=linkedin:${D.links.linkedin}`, "ADR;TYPE=WORK:;;;Barcelona;;;Spain", "END:VCARD"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([card], { type: "text/vcard;charset=utf-8" }));
    a.download = "Nil-Ramos-Diaz.vcf"; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $("#share").addEventListener("click", async (ev) => {
    const btn = ev.currentTarget, url = `https://${D.site}/?lang=${lang}`, U = ui();
    if (navigator.share) { try { await navigator.share({ title: U.title, text: U.hero.title, url }); } catch (e) { /* cancelado */ } return; }
    try { await navigator.clipboard.writeText(url); flash(btn, U.shared); } catch (e) { prompt(U.share, url); }
  });
  $$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

  // ---------- Menú móvil ----------
  const burger = $("#burger");
  const setMenu = (open) => { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  $$(".links a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape") { setMenu(false); if (ins.classList.contains("show")) { insClosed = insShown; insightHide(); } } });
  document.addEventListener("click", (e) => { if (!nav.contains(e.target)) setMenu(false); });

  render();
  onScroll();
  document.fonts && document.fonts.ready.then(scheduleBuild);
  addEventListener("load", scheduleBuild);
})();
