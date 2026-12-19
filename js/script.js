/* ===== Project data — EDIT / duplicate entries below =====
   images: plain strings OR { src, caption } objects (captions show under the image)
   tools:  comma-separated string, shown as tags
   highlights: optional bullet list shown in the modal
*/
const projects = [
  {
    title: "FSAE EV Suspension Redesign",
    desc: "Led a 5-person subteam through a ground-up suspension redesign for Penn Electric Racing's first 4WD car.",
    status: "ongoing",
    tools: "Lotus Shark, SolidWorks, ANSYS, In-house load solver, Instron UTM, Welding",
    full: "As Suspension Lead, I led five engineers through architecture selection, design, manufacturing and validation of the REV12 suspension for our switch from rear-wheel to four-wheel drive.",
    highlights: [
      "Compared 5 architectures and 16 adjustability configurations, then chose a pushrod layout with antiroll bars",
      "Improved bump/roll kinematics by 20% despite 40% less packaging space",
      "Cut hardpoint iteration time by 30% by linking Lotus, CAD and the load solver",
      "Took 20% off mounting-tab mass with FEA-driven redesigns",
      "Laser-cut welding fixtures hold chassis tab alignment to ±0.03 in",
      "Instron tests matched hand calculations within 2%, which let us lighten the pushrods"
    ],
    images: [
      { src: "assets/suspension-1.jpg", caption: "Full suspension SolidWorks CAD assembly" },
      { src: "assets/suspension-2.jpg", caption: "Multi-body ANSYS Mechanical FEA on the rockers" },
      { src: "assets/suspension-3.jpg", caption: "Lotus Shark suspension kinematics solver for hardpoint optimization" },
      { src: "assets/suspension-4.jpg", caption: "In-house suspension load solver" }
    ]
  }
];

/* ===== Shared state ===== */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const cap = s => s[0].toUpperCase() + s.slice(1);
const asImg = i => typeof i === "string" ? { src: i, caption: "" } : i;   // accepts old or new image format

/* ===== Render project cards ===== */
const grid = document.getElementById("projectGrid");

projects.forEach((p, i) => {
  const card = document.createElement("div");
  card.className = "card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `${p.title} — open details`);
  card.style.backgroundImage = `url('${asImg(p.images[0]).src}')`;
  card.innerHTML = `
    <div class="card__content">
      <span class="badge badge--${p.status}">${cap(p.status)}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </div>`;
  card.addEventListener("click", () => openModal(i));
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(i); }
  });
  grid.appendChild(card);
});

/* ================= HERO INTERACTIONS ================= */
const hero = document.getElementById("hero");
const spotlight = document.getElementById("spotlight");

/* --- Reveal on load: stagger the layers --- */
document.querySelectorAll(".reveal-load").forEach((el, i) => {
  el.style.animationDelay = `${0.15 + i * 0.18}s`;
});

/* --- Rotating tagline (type + delete) --- */
const phrases = [                       // EDIT: your rotating phrases
  "Mechanical Engineer",
  "Designs mechanisms.",
  "Runs simulations.",
  "Builds prototypes."
];
const rotator = document.getElementById("rotator");
let pI = 0, cI = 0, deleting = false;
function typeLoop(){
  const word = phrases[pI];
  cI += deleting ? -1 : 1;
  rotator.textContent = word.slice(0, cI);
  let delay = deleting ? 45 : 90;
  if (!deleting && cI === word.length){ delay = 1400; deleting = true; }
  else if (deleting && cI === 0){ deleting = false; pI = (pI + 1) % phrases.length; delay = 300; }
  setTimeout(typeLoop, delay);
}
if (reduceMotion) rotator.textContent = phrases[0];
else typeLoop();

/* --- Spotlight + constellation cursor --- */
const mouse = { x: null, y: null };

hero.addEventListener("mousemove", e => {
  const r = hero.getBoundingClientRect();
  spotlight.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
  spotlight.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  mouse.x = e.clientX - r.left;
  mouse.y = e.clientY - r.top;
});
hero.addEventListener("mouseleave", () => {
  mouse.x = mouse.y = null;
});

/* --- Particle constellation --- */
const canvas = document.getElementById("constellation");
const ctx = canvas.getContext("2d");
let particles = [], cw = 0, ch = 0, lastWidth = 0, particleCol = "";

function readParticleColor(){
  particleCol = getComputedStyle(document.documentElement).getPropertyValue("--particle").trim();
}
function sizeCanvas(){
  const dpr = window.devicePixelRatio || 1;
  cw = hero.offsetWidth; ch = hero.offsetHeight;
  canvas.width = cw * dpr;
  canvas.height = ch * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);     // draw in CSS pixels, render at device resolution
  const count = Math.min(90, Math.floor(cw / 16));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * cw, y: Math.random() * ch,
    vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5
  }));
  lastWidth = cw;
}
function drawParticles(){
  ctx.clearRect(0, 0, cw, ch);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > cw) p.vx *= -1;
    if (p.y < 0 || p.y > ch) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = particleCol;
    ctx.fill();
  });
  const pts = mouse.x != null ? [...particles, mouse] : particles;
  ctx.strokeStyle = particleCol;
  for (let i = 0; i < pts.length; i++){
    for (let j = i + 1; j < pts.length; j++){
      const dist = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
      if (dist < 130){
        ctx.globalAlpha = 1 - dist / 130;
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha = 1;
}

/* Animation loop runs only while the hero is on screen */
let rafId = null;
function loop(){ drawParticles(); rafId = requestAnimationFrame(loop); }
function startLoop(){ if (!rafId && !reduceMotion) loop(); }
function stopLoop(){ cancelAnimationFrame(rafId); rafId = null; }
new IntersectionObserver(([e]) => (e.isIntersecting ? startLoop() : stopLoop())).observe(hero);

/* Resize: only rebuild when width changes (mobile address bars fire resize on scroll) */
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (hero.offsetWidth !== lastWidth){ sizeCanvas(); if (reduceMotion) drawParticles(); }
  }, 150);
});

readParticleColor();
sizeCanvas();
if (reduceMotion) drawParticles();   // static constellation, no animation

/* ================= MODAL + GALLERY ================= */
const modal = document.getElementById("modal");
const modalCard = modal.querySelector(".modal__card");
const galStage = document.getElementById("galleryStage");
const galImg = document.getElementById("galleryImg");
const galCaption = document.getElementById("galleryCaption");
const galCount = document.getElementById("galleryCount");
const galThumbs = document.getElementById("galleryThumbs");
const carPrev = document.getElementById("carPrev");
const carNext = document.getElementById("carNext");
let current = 0, imgIndex = 0, lastFocus = null;

const isOpen = () => modal.classList.contains("open");
const makeLi = (cls, text) => {
  const li = document.createElement("li");
  if (cls) li.className = cls;
  li.textContent = text;
  return li;
};

function openModal(i){
  current = i; imgIndex = 0;
  lastFocus = document.activeElement;
  const p = projects[i];
  const imgs = p.images.map(asImg);
  const multi = imgs.length > 1;

  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalSummary").textContent = p.desc;
  document.getElementById("modalDesc").textContent = p.full || "";
  const status = document.getElementById("modalStatus");
  status.textContent = cap(p.status);
  status.className = `badge badge--${p.status}`;

  // Tool tags (from the comma-separated `tools` string)
  document.getElementById("modalTags").replaceChildren(
    ...p.tools.split(",").map(t => t.trim()).filter(Boolean).map(t => makeLi("tag", t))
  );

  // Optional bullet highlights
  const hl = document.getElementById("modalHighlights");
  hl.replaceChildren(...(p.highlights || []).map(h => makeLi("", h)));
  hl.hidden = !(p.highlights && p.highlights.length);

  // Thumbnails only exist for multi-image projects (keeps the focus trap clean)
  galThumbs.replaceChildren(...(multi ? imgs.map((im, k) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "thumb";
    b.setAttribute("aria-label", `Show image ${k + 1}: ${im.caption || p.title}`);
    const t = document.createElement("img");
    t.src = im.src; t.alt = ""; t.loading = "lazy";
    b.appendChild(t);
    b.addEventListener("click", () => { imgIndex = k; showImg(); });
    return b;
  }) : []));
  carPrev.hidden = carNext.hidden = galThumbs.hidden = galCount.hidden = !multi;

  showImg();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";        // lock background scroll
  modalCard.scrollTop = 0;
  galThumbs.scrollLeft = 0;
  document.getElementById("modalClose").focus();
}
function closeModal(){
  if (!isOpen()) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();               // return focus to the card
}
function showImg(){
  const p = projects[current];
  const imgs = p.images.map(asImg);
  const im = imgs[imgIndex];
  galImg.src = im.src;
  galImg.alt = im.caption || `${p.title} image ${imgIndex + 1} of ${imgs.length}`;
  galCaption.textContent = im.caption || "";
  galCount.textContent = `${imgIndex + 1} / ${imgs.length}`;
  [...galThumbs.children].forEach((b, k) => b.setAttribute("aria-current", k === imgIndex));
  const active = galThumbs.children[imgIndex];
  if (active) galThumbs.scrollLeft = active.offsetLeft - (galThumbs.clientWidth - active.offsetWidth) / 2;
}
function step(dir){
  const n = projects[current].images.length;
  if (n < 2) return;
  imgIndex = (imgIndex + dir + n) % n;
  showImg();
}
document.getElementById("modalClose").addEventListener("click", closeModal);
carNext.addEventListener("click", () => step(1));
carPrev.addEventListener("click", () => step(-1));
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

/* Swipe on touch screens */
let touchX = null;
galStage.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
galStage.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  touchX = null;
  if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
});

document.addEventListener("keydown", e => {
  if (!isOpen()) return;
  if (e.key === "Escape") closeModal();
  else if (e.key === "ArrowRight") step(1);
  else if (e.key === "ArrowLeft") step(-1);
  else if (e.key === "Tab"){                      // focus trap
    const f = [...modal.querySelectorAll("button")].filter(b => !b.hidden);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }
});

/* ===== Dark mode toggle (saved, defaults to system preference) ===== */
const root = document.documentElement;
const toggle = document.getElementById("themeToggle");

function applyTheme(t, save){
  root.setAttribute("data-theme", t);
  toggle.textContent = t === "dark" ? "☀️" : "🌙";
  toggle.setAttribute("aria-pressed", t === "dark");
  if (save){ try { localStorage.setItem("theme", t); } catch (e) {} }
  readParticleColor();                             // refresh cached particle color
}
applyTheme(root.getAttribute("data-theme") || "light", false);
toggle.addEventListener("click", () => {
  applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
});

/* ===== Fade-in on scroll ===== */
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => obs.observe(el));

/* ===== Footer year ===== */
document.getElementById("year").textContent = new Date().getFullYear();