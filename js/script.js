/* ===== Project data — EDIT / duplicate entries below =====
   images: plain strings, { src, caption } objects, or videos:
           { video: "assets/clip.mp4", caption: "..." }
           (videos autoplay muted on loop; click to pause/play; cards and thumbnails show the first frame)
   tools:  comma-separated string, shown as tags
   highlights: optional bullet list shown in the modal
*/
const projects = [
  {
    title: "FSAE EV Suspension Redesign",
    desc: "Led a 5-person subteam through a ground-up suspension and steering redesign for Penn Electric Racing's first 4WD car.",
    status: "ongoing",
    tools: "Lotus Shark, SolidWorks, ANSYS, In-house load solver, Instron UTM, Welding",
    full: "As Suspension Lead, I led five engineers through architecture selection, design, manufacturing and validation of the REV12 suspension and steering systems for our switch from rear-wheel to four-wheel drive.",
    highlights: [
      "Compared 5 architectures and 16 adjustability configurations, then chose a pushrod layout with antiroll bars",
      "Improved bump/roll kinematics by 20% despite 40% less packaging space",
      "Reduced costs by $600+ and saved 5+ hours/week through creation of team-wide stock and fabrication tracker",
      "Cut hardpoint iteration time by 30% by linking Lotus, CAD and the load solver, enabling 30 additional iterations",
      "Took 30% off rocker mass with FEA-driven redesigns",
      "Laser-cut welding fixtures hold chassis tab alignment to ±0.03 in",
      "Instron tests matched hand calculations within 2%, which let us lighten the pushrods"
    ],
    images: [
      { src: "assets/suspension-1.jpg", caption: "Full suspension SolidWorks CAD assembly" },
      { src: "assets/suspension-2.jpg", caption: "Multi-body ANSYS Mechanical FEA on the rockers" },
      { src: "assets/suspension-3.jpg", caption: "Lotus Shark suspension kinematics solver for hardpoint optimization" },
      { src: "assets/suspension-4.jpg", caption: "In-house suspension load solver" },
      { src: "assets/suspension-instron.jpg", caption: "Proof-loading linkage and calibrating strain gauges in Instron UTM " },
      { src: "assets/suspension-runout.jpg", caption: "Runout measurement rig after a rim was dropped" }
    ]
  },
  {
    title: "Dynamics of Flapping Wings",
    desc: "Designing flexible wings and the robotic rig that measures how stiffness changes flapping forces in a water flume.",
    status: "ongoing",
    tools: "Python, NI DAQ, ATI Mini40 load cell, UFactory xArm 6, Arduino, 3D printing, Servo motors",
    full: "In Penn's AWARE lab I study how wing flexibility changes the forces on a flapping wing. I design the wings and the test rig, and I wrote the software that runs the experiments. PIV is planned next, to connect the force data to the flow around the wing.",
    highlights: [
      "Printed NACA 0012 wings in TPU of different hardnesses (68D, 90A, 95A) with internal spars to set and even out stiffness",
      "Built an active version where two servos pull antagonistic cables to change stiffness in real time (the cable mechanism is still being tested and calibrated)",
      "Wrote Python that drives a 6-DoF robot arm through flapping motions while logging force and torque from the load cell, starting and stopping with the arm and converting readings to flume coordinates",
      "Designed underwater load-cell mounts that avoid galvanic corrosion between the stainless sensor and other metals",
      "Set up the lab's first GitHub repository for instrument control and trained other researchers on the arm and DAQ setup",
      "First result: at 1 Hz and ±30° in flow, net flapping loads were about 15–25% lower for a flexible TPU 95A wing than for a rigid PLA one",
      "Side project: a 9-plate acrylic array on a 9-servo Arduino controller (frequency, amplitude and phase offset per plate) to study large-scale resonant flow generation"
    ],
    images: [
      { src: "assets/aware-activecad.jpg", caption: "Assembly for actively controlling airfoil stiffness" },
      { src: "assets/aware-active.jpg", caption: "Manufactured assembly for actively controlling airfoil stiffness" },
      { src: "assets/aware-passivecad.jpg", caption: "Assembly for passively testing airfoil" },
      { video: "assets/aware-flume.mp4", caption: "Flapping run with the flume on" },
      { video: "assets/aware-ventilation.mp4", caption: "Ventilation effects studied at the free surface" }
    ]
  },
  {
    title: "Stirling Heat Engine",
    desc: "Designed, machined and assembled a Stirling engine.",
    status: "completed",
    tools: "SolidWorks, SolidWorks Visualize, Manual mill, CNC mill, Lathe, Bandsaw",
    full: "A class project to design, machine and assemble a working Stirling heat engine, from the CAD model to a running engine.",
    highlights: [
      "Designed the full assembly in SolidWorks",
      "Machined 16 parts using a manual mill, a CNC mill and a lathe",
      "Reached 850+ RPM in testing",
      "Most stable and consistent engine out of 30+ engines in the class"
    ],
    images: [
      { src: "assets/stirling-photo.jpg", caption: "The finished engine" },
      { video: "assets/stirling-run.mp4", caption: "The engine running (click to pause)" },
      { src: "assets/stirling-render.jpg", caption: "Render of the engine" },
      { src: "assets/stirling-run.jpg", caption: "The engine running during the testing session" }
    ]
  },
  {
    title: "EV Battery Vibration Table",
    desc: "Designed a Scotch yoke shaker table to test whether the bolts in a 50 kg EV battery pack loosen.",
    status: "designed",
    tools: "FFT / PSD analysis, Structural analysis, Hand calculations",
    full: "Penn Electric Racing needed to know whether the bolts on its battery cell connections hold their torque under the vibration of a real car. I designed a shaker table for a 50 kg battery pack that turns the rotation of an electric motor into fast linear motion. The rig was designed and analyzed, but not built.",
    highlights: [
      "Derived representative test profiles from raw track accelerometer data using FFT and PSD analysis, targeting up to 8 g at frequencies up to 100 Hz",
      "Designed a Scotch yoke that converts the rotation of an Emrax 228 motor into high-frequency linear motion, modeled as a kinematic assembly in CAD",
      "Specified linear bearings to keep the table stable and constrain its motion during testing",
      "Hand-calculated the motor torque and angular velocity the mechanism requires",
      "Checked the structure for fatigue and yield under peak dynamic loads of 4000 N",
      "Designed to double the testing range of the previous rig"
    ],
    images: [
      { src: "assets/vibration-cad.jpg", caption: "Scotch yoke shaker table CAD assembly" }
    ]
  }
];

/* ===== Skills data — same format as projects, but `status` is optional (no badge if omitted) ===== */
const skills = [
  {
    title: "TIG Welding",
    desc: "TIG welding steel for Formula SAE suspension parts and chassis mounting tabs.",
    tools: "TIG welding, Butt welds, Fillet welds, Socket Welds, Welded inserts, Tabs, Laser-cut fixtures",
    full: "Welding is how my suspension designs become real parts. I TIG weld steel, mostly for Penn Electric Racing, where I also design the fixtures that hold parts in position while they are welded.",
    highlights: [
      "TIG welding in steel: butt welds, fillet welds, welded inserts and tabs",
      "Welded suspension linkages for the car, including pushrods and rear tie rods",
      "Designed and fabricated 5 laser-cut welding fixtures that hold suspension parts to a ±0.03 in tolerance"
    ],
    images: [
      { src: "assets/welding-buttfront.jpg", caption: "Butt weld, front side" },
      { src: "assets/welding-bentfillet.jpg", caption: "Fillet weld after being bent repeatedly" },
      { src: "assets/welding-aerotab.jpg", caption: "Aero tab welded to the chassis" },
      { src: "assets/welding-insert.jpg", caption: "Welded insert" },
      { src: "assets/welding-socket.jpg", caption: "Rod end welded to a tube" },
      { src: "assets/welding-cookie.jpg", caption: "Welding, but make it dessert" }
    ]
  },
  {
    title: "Machining & CAM",
    desc: "Manual and CNC machining on mills and lathes, with CAM in Mastercam and conversational PT4 programming.",
    tools: "Manual mill, CNC mill, Lathe, Mastercam, Conversational PT4 programming, Manufacturing drawings, DFM",
    full: "I machine parts on manual and CNC mills and lathes, writing CNC programs in Mastercam and conversationally at the machine and machine fixtures as needed.",
    highlights: [
    ],
    images: [
      "assets/machining-flywheel.jpg",
      "assets/machining-cam.jpg",
      "assets/machining-dbt.jpg"
    ]
  },
  {
    title: "Finite Element Analysis",
    desc: "FEA in ANSYS Mechanical and SolidWorks Simulation to lighten parts without losing safety factor.",
    tools: "ANSYS Mechanical, SolidWorks Simulation, Multi-body FEA",
    full: "I use FEA to make parts lighter and cheaper without losing the margin they need.",
    highlights: [
    ],
    images: [
      { src: "assets/fea-rockerstress.jpg", caption: "ANSYS stress result of the rockers" },
      { src: "assets/fea-cadeformation.jpg", caption: "ANSYS deformation result on control arms in slight bending" },
      { src: "assets/fea-tensionstrap.jpg", caption: "SolidWorks Simulation stress result of a tension strap project" }
    ]
  }
];

/* ===== Shared state ===== */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const cap = s => s[0].toUpperCase() + s.slice(1);
const asImg = i => typeof i === "string" ? { src: i, caption: "" } : i;   // accepts old or new image format
/* A muted <video> that only shows its first frame (used on cards and thumbnails) */
const frameOf = (src, cls) => {
  const v = document.createElement("video");
  v.className = cls;
  v.src = src + "#t=0.001";
  v.muted = true; v.playsInline = true; v.preload = "metadata";
  v.setAttribute("aria-hidden", "true"); v.tabIndex = -1;
  return v;
};

/* ===== Render project cards ===== */
/* Lazy loading: a card's image/video only starts downloading when it is about to scroll into view */
const cardObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target._loadMedia();
    obs.unobserve(e.target);
  });
}, { rootMargin: "300px" });

function renderCards(list, gridEl){
list.forEach(p => {
  const card = document.createElement("div");
  card.className = "card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `${p.title} — open details`);
  const first = asImg(p.images[0]);
  card.innerHTML = `
    <div class="card__content">
      ${p.status ? `<span class="badge badge--${p.status}">${cap(p.status)}</span>` : ""}
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </div>`;
  card._loadMedia = () => {
    if (first.video) card.prepend(frameOf(first.video, "card__media"));   // first frame of the video
    else card.style.backgroundImage = `url('${first.src}')`;
  };
  cardObserver.observe(card);
  card.addEventListener("click", () => openModal(p));
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(p); }
  });
  gridEl.appendChild(card);
});
}
renderCards(projects, document.getElementById("projectGrid"));
renderCards(skills, document.getElementById("skillGrid"));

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
const galVideo = document.getElementById("galleryVideo");
const galCaption = document.getElementById("galleryCaption");
const galCount = document.getElementById("galleryCount");
const galThumbs = document.getElementById("galleryThumbs");
const carPrev = document.getElementById("carPrev");
const carNext = document.getElementById("carNext");
let current = null, imgIndex = 0, lastFocus = null;   // current = the project/skill being shown

const isOpen = () => modal.classList.contains("open");
const makeLi = (cls, text) => {
  const li = document.createElement("li");
  if (cls) li.className = cls;
  li.textContent = text;
  return li;
};

function openModal(p){
  current = p; imgIndex = 0;
  lastFocus = document.activeElement;
  const imgs = p.images.map(asImg);
  const multi = imgs.length > 1;

  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalSummary").textContent = p.desc;
  document.getElementById("modalDesc").textContent = p.full || "";
  const status = document.getElementById("modalStatus");
  status.hidden = !p.status;                      // skills have no status badge
  if (p.status){ status.textContent = cap(p.status); status.className = `badge badge--${p.status}`; }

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
    b.className = "thumb" + (im.video ? " thumb--video" : "");
    b.setAttribute("aria-label", `Show image ${k + 1}: ${im.caption || p.title}`);
    if (im.video) b.appendChild(frameOf(im.video, ""));
    else {
      const t = document.createElement("img");
      t.src = im.src; t.alt = ""; t.loading = "lazy";
      b.appendChild(t);
    }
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
function stopVideo(){
  galVideo.pause();
  galVideo.removeAttribute("src");
  galVideo.load();                                // stops the download too
}
function closeModal(){
  if (!isOpen()) return;
  stopVideo();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();               // return focus to the card
}
function showImg(){
  const p = current;
  const imgs = p.images.map(asImg);
  const im = imgs[imgIndex];
  if (im.video){
    galImg.hidden = true;
    galVideo.hidden = false;
    // Autoplays on loop; click (or Enter/Space) pauses and plays. Reduced-motion visitors start paused on the first frame.
    galVideo.src = im.video + (reduceMotion ? "#t=0.001" : "");
    galVideo.setAttribute("aria-label", `${im.caption || p.title + " video"} (click to pause or play)`);
    galStage.classList.toggle("is-paused", reduceMotion);
    if (!reduceMotion) galVideo.play().catch(() => {});
  } else {
    stopVideo();
    galStage.classList.remove("is-paused");
    galVideo.hidden = true;
    galImg.hidden = false;
    galImg.src = im.src;
    galImg.alt = im.caption || `${p.title} image ${imgIndex + 1} of ${imgs.length}`;
  }
  galCaption.textContent = im.caption || "";
  galCount.textContent = `${imgIndex + 1} / ${imgs.length}`;
  [...galThumbs.children].forEach((b, k) => b.setAttribute("aria-current", k === imgIndex));
  const active = galThumbs.children[imgIndex];
  if (active) galThumbs.scrollLeft = active.offsetLeft - (galThumbs.clientWidth - active.offsetWidth) / 2;
}
function step(dir){
  const n = current.images.length;
  if (n < 2) return;
  imgIndex = (imgIndex + dir + n) % n;
  showImg();
}
const toggleVideo = () => { galVideo.paused ? galVideo.play().catch(() => {}) : galVideo.pause(); };
galVideo.addEventListener("click", toggleVideo);
galVideo.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); toggleVideo(); } });
galVideo.addEventListener("pause", () => galStage.classList.toggle("is-paused", galVideo.paused && !galVideo.hidden));
galVideo.addEventListener("play", () => galStage.classList.remove("is-paused"));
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