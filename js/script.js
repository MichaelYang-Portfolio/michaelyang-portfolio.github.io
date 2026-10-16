/* ===== Project data — EDIT / duplicate entries below ===== */
const projects = [
  {
    title: "Robotic Gripper",
    desc: "Compliant 3-finger gripper for delicate parts.",
    status: "completed",
    tools: "SolidWorks, FEA, 3D Printing",
    full: "A compliant gripper designed for handling fragile components. Iterated through FEA and printed prototypes to tune stiffness.",
    images: ["assets/proj1-a.jpg", "assets/proj1-b.jpg", "assets/proj1-c.jpg"]
  },
  {
    title: "Thermal Test Rig",
    desc: "Automated bench for heat-sink characterization.",
    status: "ongoing",
    tools: "Arduino, MATLAB, Sheet Metal",
    full: "A test rig that logs temperature curves across heat-sink geometries. Currently expanding sensor coverage and automation.",
    images: ["assets/proj2-a.jpg", "assets/proj2-b.jpg"]
  },
  {
    title: "Foldable Drone Frame",
    desc: "Lightweight carbon frame with folding arms.",
    status: "planned",
    tools: "CATIA, Composites, CNC",
    full: "Concept for a compact, foldable quadcopter frame optimized for stiffness-to-weight. Design phase in progress.",
    images: ["assets/proj3-a.jpg", "assets/proj3-b.jpg"]
  }
];

/* ===== Render project cards ===== */
const grid = document.getElementById("projectGrid");
projects.forEach((p, i) => {
  const card = document.createElement("div");
  card.className = "card";
  card.style.backgroundImage = `url('${p.images[0]}')`;
  card.innerHTML = `
    <div class="card__content">
      <span class="badge badge--${p.status}">${p.status[0].toUpperCase() + p.status.slice(1)}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </div>`;
  card.addEventListener("click", () => openModal(i));
  grid.appendChild(card);
});

/* ================= HERO INTERACTIONS ================= */
const hero = document.getElementById("hero");
const heroName = document.getElementById("heroName");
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
typeLoop();

/* --- Parallax: name only + gradient spotlight (tagline/buttons stay put) --- */
const NAME_DEPTH = parseFloat(heroName.dataset.depth) || 45;
hero.addEventListener("mousemove", e => {
  const r = hero.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;   // 0..1
  const py = (e.clientY - r.top) / r.height;   // 0..1
  // spotlight follows cursor
  spotlight.style.setProperty("--mx", `${px * 100}%`);
  spotlight.style.setProperty("--my", `${py * 100}%`);
  // move only the name
  const tx = (px - 0.5) * NAME_DEPTH;
  const ty = (py - 0.5) * NAME_DEPTH;
  heroName.style.transform = `translate(${tx}px, ${ty}px)`;
});
hero.addEventListener("mouseleave", () => {
  heroName.style.transform = "translate(0,0)";
});

/* --- Particle constellation --- */
const canvas = document.getElementById("constellation");
const ctx = canvas.getContext("2d");
let particles = [], mouse = { x: null, y: null };

function sizeCanvas(){
  canvas.width = hero.offsetWidth;
  canvas.height = hero.offsetHeight;
  const count = Math.min(90, Math.floor(canvas.width / 16));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5
  }));
}
function particleColor(){
  return getComputedStyle(document.documentElement).getPropertyValue("--particle").trim();
}
function drawParticles(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const col = particleColor();
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });
  const pts = mouse.x != null ? [...particles, mouse] : particles;
  for (let i = 0; i < pts.length; i++){
    for (let j = i + 1; j < pts.length; j++){
      const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 130){
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.strokeStyle = col;
        ctx.globalAlpha = 1 - dist / 130;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
hero.addEventListener("mousemove", e => {
  const r = hero.getBoundingClientRect();
  mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
});
hero.addEventListener("mouseleave", () => { mouse.x = mouse.y = null; });
window.addEventListener("resize", sizeCanvas);
sizeCanvas();
drawParticles();

/* ================= MODAL + CAROUSEL ================= */
const modal = document.getElementById("modal");
const carImg = document.getElementById("carouselImg");
let current = 0, imgIndex = 0;

function openModal(i){
  current = i; imgIndex = 0;
  const p = projects[i];
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalDesc").textContent = p.full;
  document.getElementById("modalTools").textContent = p.tools;
  const status = document.getElementById("modalStatus");
  status.textContent = p.status[0].toUpperCase() + p.status.slice(1);
  status.className = `badge badge--${p.status}`;
  showImg();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
function showImg(){
  const imgs = projects[current].images;
  carImg.src = imgs[imgIndex];
  carImg.alt = `${projects[current].title} image ${imgIndex + 1}`;
}
function step(dir){
  const imgs = projects[current].images;
  imgIndex = (imgIndex + dir + imgs.length) % imgs.length;
  showImg();
}
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("carNext").addEventListener("click", () => step(1));
document.getElementById("carPrev").addEventListener("click", () => step(-1));
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ===== Dark mode toggle ===== */
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
  const dark = document.documentElement.getAttribute("data-theme") === "dark";
  document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
  toggle.textContent = dark ? "🌙" : "☀️";
});

/* ===== Fade-in on scroll ===== */
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => obs.observe(el));

/* ===== Footer year ===== */
document.getElementById("year").textContent = new Date().getFullYear();