const $ = (s) => document.querySelector(s);
const D = DATA;
const NS = "http://www.w3.org/2000/svg";

// ---------- Contenido básico ----------
document.title = `${D.name} · Portfolio`;
$("#logo").textContent = D.name.split(" ")[0] + ".";
$("#name").textContent = D.name;
$("#tagline").textContent = D.tagline;
$("#about").textContent = D.about;
if (D.cvFile) { $("#cv-btn").href = D.cvFile; $("#cv-btn").hidden = false; }
$("#year").textContent = new Date().getFullYear();

$("#stats").innerHTML = D.stats.map(s =>
  `<div class="stat"><b data-to="${s.value}" data-suf="${s.suffix}">0</b><small>${s.label}</small></div>`).join("");
if ($("#skills-list")) $("#skills-list").innerHTML = D.skills.map(s =>
  `<div class="skill"><span>${s.name}</span><div class="bar"><i data-w="${s.level}"></i></div></div>`).join("");
$("#links").innerHTML = D.links.map(l => `<a class="btn" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("");

const TYPES = { work: "Trabajo", project: "Proyecto", edu: "Formación", now: "Hoy" };
const COLORS = { work: "--work", project: "--project", edu: "--edu", now: "--now" };
$("#legend").innerHTML = Object.keys(TYPES).map(k =>
  `<span><i style="background:var(${COLORS[k]})"></i>${TYPES[k]}</span>`).join("");

// ---------- Máquina de escribir ----------
let r = 0, c = 0, del = false;
(function type() {
  const word = D.roles[r];
  $("#typed").textContent = word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(type, 1400); }
  if (del && c === 0) { del = false; r = (r + 1) % D.roles.length; }
  c += del ? -1 : 1;
  setTimeout(type, del ? 40 : 80);
})();

// ---------- EL CAMINO ----------
const J = $("#journey"), bg = $("#road-bg"), fg = $("#road-fg"), walker = $("#walker"), halo = $("#walker-halo");
const STEP = 300, TOP = 80;
let pts = [], stops = [], L = 0;

function buildJourney() {
  const W = J.clientWidth, mobile = W < 720;
  const n = D.journey.length;
  const amp = mobile ? 0 : Math.min(W * 0.1, 110);
  const H = TOP * 2 + (n - 1) * STEP;
  J.style.height = H + "px";

  pts = D.journey.map((_, i) => ({
    x: mobile ? 26 : W / 2 + (i % 2 ? amp : -amp),
    y: TOP + i * STEP
  }));

  // Curva suave entre paradas (tangentes verticales)
  let d = `M ${pts[0].x} 0 L ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < n; i++) {
    const a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2;
    d += ` C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`;
  }
  d += ` L ${pts[n - 1].x} ${H}`;
  bg.setAttribute("d", d); fg.setAttribute("d", d);
  L = fg.getTotalLength();
  fg.style.strokeDasharray = L;

  // Paradas: nodo + tarjeta
  $("#stops").innerHTML = "";
  stops = D.journey.map((s, i) => {
    const p = pts[i], el = document.createElement("div");
    const onRight = mobile || p.x < W / 2;
    el.className = `stop t-${s.type}`;
    el.style.top = p.y + "px";
    const avail = mobile ? W - p.x - 40 : (onRight ? W - p.x - 50 : p.x - 50);
    el.style.width = Math.min(380, avail) + "px";
    if (onRight) el.style.left = p.x + 40 + "px"; else el.style.left = (p.x - 40 - Math.min(380, avail)) + "px";
    el.style.setProperty("--from", onRight ? "40px" : "-40px");
    el.innerHTML = `<div class="card">
        <div class="year">${s.year} · ${TYPES[s.type] || ""}</div>
        <h3>${s.title}</h3><div class="sub">${s.subtitle || ""}</div>
        <p>${s.text || ""}</p>
        ${s.bullets ? `<ul>${s.bullets.map(b => `<li>${b}</li>`).join("")}</ul>` : ""}
        ${s.tags ? `<div class="tags">${s.tags.map(t => `<span>${t}</span>`).join("")}</div>` : ""}
        ${s.link ? `<a class="more" href="${s.link}" target="_blank" rel="noopener">Ver proyecto →</a>` : ""}
      </div>`;
    const node = document.createElement("div");
    node.className = `node t-${s.type}`;
    node.style.left = p.x + "px"; node.style.top = p.y + "px";
    $("#stops").append(el, node);
    // inclinación 3D suave al pasar el ratón
    const card = el.firstElementChild;
    card.addEventListener("mousemove", (e) => {
      const b = card.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      if (el.classList.contains("on")) card.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    card.addEventListener("mouseleave", () => card.style.transform = "");
    return { el, node, y: p.y };
  });
  updateJourney();
}

// Longitud del trazo cuya coordenada Y coincide con targetY (el camino siempre baja)
function lengthAtY(targetY) {
  let lo = 0, hi = L;
  for (let i = 0; i < 22; i++) {
    const mid = (lo + hi) / 2;
    if (fg.getPointAtLength(mid).y < targetY) lo = mid; else hi = mid;
  }
  return hi;
}

function updateJourney() {
  const rect = J.getBoundingClientRect();
  const y = innerHeight * 0.55 - rect.top;           // punto de lectura: 55% de la pantalla
  const len = lengthAtY(Math.max(0, y));
  const pt = fg.getPointAtLength(len);
  fg.style.strokeDashoffset = L - len;
  walker.setAttribute("cx", pt.x); walker.setAttribute("cy", pt.y);
  halo.setAttribute("cx", pt.x); halo.setAttribute("cy", pt.y);
  stops.forEach(s => {
    const on = pt.y >= s.y - 4;
    s.el.classList.toggle("on", on); s.node.classList.toggle("on", on);
  });
}
buildJourney();
let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(buildJourney, 150); });

// ---------- Scroll: progreso, camino ----------
let ticking = false;
addEventListener("scroll", () => {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    const h = document.documentElement;
    $(".progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
    updateJourney(); ticking = false;
  });
}, { passive: true });

// ---------- Aparición de secciones, contadores y barras ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll?.("[data-w]").forEach(i => i.style.width = i.dataset.w + "%");
    io.unobserve(en.target);
  });
}, { threshold: .15 });
document.querySelectorAll(".reveal, .skill").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(el); });

document.querySelectorAll("[data-to]").forEach(el => {
  const to = +el.dataset.to; let n = 0;
  const t = setInterval(() => { n += Math.ceil(to / 40); if (n >= to) { n = to; clearInterval(t); } el.textContent = n + el.dataset.suf; }, 35);
});

addEventListener("mousemove", (e) => { const g = $(".cursor-glow"); g.style.left = e.clientX + "px"; g.style.top = e.clientY + "px"; });

// ---------- Tema claro/oscuro ----------
const root = document.documentElement;
root.dataset.theme = localStorage.theme || "dark";
$("#theme").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; localStorage.theme = root.dataset.theme; };

// ---------- Fondo de partículas ----------
const cv = $("#bg"), ctx = cv.getContext("2d"); let W, H, P = [];
function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; P = Array.from({ length: Math.min(80, W / 18) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 })); }
size(); addEventListener("resize", size);
(function draw() {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = root.dataset.theme === "dark" ? "rgba(255,255,255,.5)" : "rgba(0,0,0,.35)";
  P.forEach((p, i) => {
    p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
    ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill();
    for (let j = i + 1; j < P.length; j++) {
      const q = P[j], d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 120) { ctx.strokeStyle = `rgba(124,92,255,${(1 - d / 120) * .35})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
    }
  });
  requestAnimationFrame(draw);
})();
