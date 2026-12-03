/* =========================================================
   TUHIN MANDAL — PORTFOLIO  ·  main.js
   Edit the CONFIG / SKILLS / CERTS blocks below to change content.
   ========================================================= */

/* ---------- 1. YOUR DETAILS (edit these) ---------- */
const CONFIG = {
  email: "tuhintuhintuhinmandal1@gmail.com",     // TODO: put your real email
  whatsapp: "9259576387",          // TODO: country code + number, digits only (e.g. 919876543210)
  phoneDisplay: "+91 9259576387",   // TODO: how the number is shown on the page
  location: "India",                 // TODO: e.g. "Chennai, India"
  github: "https://github.com/Tuhinmandal1",
  instagram: "https://www.instagram.com/tuhin__mandal__/",
  linkedin: "https://www.linkedin.com/in/tuhin-mandal-7bab56389/",                      // optional: paste your LinkedIn URL, leave "" to hide
  defaultMessage: "Hi Tuhin, I came across your portfolio and would like to connect."
};

const SKILLS = [
  "C", "C++", "Java", "Python", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Appwrite",
  "OpenAI API", "Gemini", "Hugging Face", "Git", "GitHub", "DSA", "Machine Learning", "Generative AI", "ESP32"
];

// Certifications: add real ones here. url = credential link ("" hides the link)
const CERTS = [
  { title: "Internship Certificate Corizo", issuer: "Corizo Edutech", date: "October 2026", url: "https://credentials.corizo.in/credential/8d108cf3-1d3a-41ae-b9e1-9597c5b03529" },
  { title: "AI Data Engineering Analyst", issuer: "Skill India Digital HUB", date: "August 2026", url: "https://credentials.corizo.in/credential/8d108cf3-1d3a-41ae-b9e1-9597c5b03529" },
  { title: "HR Intern", issuer: "Edvionix", date: "August 2026", url: "https://lnkd.in/p/g9hvyRr4" }
];

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const wait = ms => new Promise(r => setTimeout(r, ms));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   2. INTRO LOADER  (dot -> bar -> name -> PORTFOLIO)
   ========================================================= */
const intro = (() => {
  const loader = $("#loader");
  const nameEl = $("#loaderName");
  const NAME = "TUHIN MANDAL";
  NAME.split("").forEach(ch => {
    const s = document.createElement("span");
    s.textContent = ch === " " ? " " : ch;
    nameEl.appendChild(s);
  });
  let skipped = false;
  let onDone = () => {};

  async function finish() {
    if (loader.classList.contains("done")) return;
    document.body.classList.remove("is-loading");
    document.body.classList.add("ready");
    loader.classList.add("done");
    onDone();
    await wait(1000);
    loader.remove();
  }

  async function play() {
    if (reduceMotion) return finish();
    const glow = $(".loader-glow"), dot = $(".loader-dot"), port = $(".loader-portfolio");
    const step = async ms => { await wait(ms); return skipped; };
    glow.classList.add("on");
    if (await step(350)) return;
    dot.classList.add("on");
    if (await step(750)) return;
    dot.classList.add("bar");
    if (await step(650)) return;
    dot.classList.add("gone");
    const letters = $$("span", nameEl);
    for (const l of letters) { l.classList.add("on"); if (await step(75)) return; }
    if (await step(1100)) return;
    nameEl.classList.add("out");
    if (await step(450)) return;
    port.classList.add("on");
    if (await step(1300)) return;
    finish();
  }

  $("#loaderSkip").addEventListener("click", () => { skipped = true; finish(); });
  window.addEventListener("load", () => setTimeout(play, 200));
  return { onDone: fn => { onDone = fn; } };
})();

/* =========================================================
   3. PARTICLE PORTRAIT (hero)
   ========================================================= */
(() => {
  const canvas = $("#portrait");
  const hero = $("#home");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, dpr = 1, parts = [], started = false, startAt = 0, visible = true;
  const mouse = { x: -9999, y: -9999 };

  // decode embedded portrait grid (0 = background, 1..255 = brightness)
  const raw = atob(PORTRAIT.data);
  const grid = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) grid[i] = raw.charCodeAt(i);

  const BUCKETS = 8;
  let buckets = [];

  function build() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const size = Math.min(H * 0.93, W * 1.05);
    const ox = (W - size) / 2;
    const oy = Math.max(H * 0.07, H * 0.8 - size); // on tall/mobile screens, tuck the bust behind the title
    const cell = size / PORTRAIT.w;
    const first = parts.length === 0;
    let n = 0;

    for (let y = 0; y < PORTRAIT.h; y++) {
      for (let x = 0; x < PORTRAIT.w; x++) {
        const v = grid[y * PORTRAIT.w + x];
        if (!v) continue;
        let p = parts[n];
        if (!p) {
          p = parts[n] = {
            x: Math.random() * W, y: Math.random() * H,
            vx: (Math.random() - .5) * .6, vy: (Math.random() - .5) * .6,
            d: Math.random(), ph: Math.random() * 6.28,
            ox: (Math.random() - .5) * 2, oy: (Math.random() - .5) * 2
          };
        }
        p.tx = ox + (x + .5) * cell + (Math.random() - .5) * cell * .35;
        p.ty = oy + (y + .5) * cell + (Math.random() - .5) * cell * .35;
        // contrast curve: dark suit stays visible, face/shirt sparkle
        p.b = clamp(.22 + .78 * Math.pow(v / 255, .95), 0, 1);
        p.s = Math.max(1.1, cell * .78);
        p.k = Math.min(BUCKETS - 1, Math.floor(p.b * BUCKETS));
        n++;
      }
    }
    parts.length = n;
    buckets = Array.from({ length: BUCKETS }, () => []);
    parts.forEach(p => buckets[p.k].push(p));
    if (first && started) parts.forEach(p => (p.start = performance.now() + p.d * 1600));
  }

  function start() {
    started = true;
    startAt = performance.now();
    parts.forEach(p => (p.start = startAt + p.d * 1600));
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const sp = clamp(window.scrollY / (H * 0.75), 0, 1); // 0 = portrait, 1 = dust
    ctx.clearRect(0, 0, W, H);
    const R = 85, R2 = R * R;

    for (const p of parts) {
      if (!started || now < p.start) {
        // loose drifting dust before the portrait forms
        p.vx += (Math.random() - .5) * .05; p.vy += (Math.random() - .5) * .05;
        p.vx = clamp(p.vx, -.8, .8); p.vy = clamp(p.vy, -.8, .8);
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; else if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; else if (p.y > H) p.y = 0;
      } else {
        const gx = p.tx + p.ox * 320 * sp + Math.sin(now * .0011 + p.ph) * .7;
        const gy = p.ty + p.oy * 240 * sp + Math.cos(now * .0009 + p.ph) * .7;
        p.vx += (gx - p.x) * .05;
        p.vy += (gy - p.y) * .05;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 5;
          p.vx += (dx / d) * f; p.vy += (dy / d) * f;
        }
        p.vx *= .84; p.vy *= .84;
        p.x += p.vx; p.y += p.vy;
      }
    }

    const fade = 1 - sp * .75;
    for (let k = 0; k < BUCKETS; k++) {
      const v = 70 + (k / (BUCKETS - 1)) * 185;
      ctx.fillStyle = `rgba(${v * .9 | 0},${v * .95 | 0},${v | 0},${(.35 + k / BUCKETS * .65) * fade})`;
      for (const p of buckets[k]) {
        if (Math.random() < .025) continue; // sparkle
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
    }
  }

  const setMouse = (cx, cy) => { const r = canvas.getBoundingClientRect(); mouse.x = cx - r.left; mouse.y = cy - r.top; };
  hero.addEventListener("mousemove", e => setMouse(e.clientX, e.clientY));
  hero.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
  hero.addEventListener("touchmove", e => setMouse(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  hero.addEventListener("touchend", () => { mouse.x = mouse.y = -9999; });
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero);

  let rt;
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 150); });
  build();
  requestAnimationFrame(frame);

  // portrait starts forming as the loader fades out (or immediately if skipped)
  intro.onDone(start);
})();

/* =========================================================
   4. NAV: mobile toggle + scroll-spy
   ========================================================= */
(() => {
  const toggle = $("#navToggle"), links = $("#navLinks");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$("a", links).forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open"); toggle.setAttribute("aria-expanded", false);
  }));

  const map = {};
  $$("[data-spy]").forEach(a => (map[a.dataset.spy] = a));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      Object.values(map).forEach(a => a.classList.remove("active"));
      const a = map[e.target.dataset.section];
      if (a) a.classList.add("active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("[data-section]").forEach(s => io.observe(s));
})();

/* =========================================================
   5. REVEAL ON SCROLL
   ========================================================= */
(() => {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$(".reveal").forEach(el => io.observe(el));
})();

/* =========================================================
   6. SKILLS MARQUEE
   ========================================================= */
(() => {
  const fill = (el, list) => {
    const html = list.map(s => `<span>${s}</span>`).join("");
    el.innerHTML = html + html; // duplicated for a seamless loop
  };
  fill($("#marqueeA"), SKILLS);
  fill($("#marqueeB"), [...SKILLS].reverse());
})();

/* =========================================================
   7. SERVICES ACCORDION
   ========================================================= */
(() => {
  const items = $$(".acc-item");
  items.forEach(item => {
    $(".acc-row", item).addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");
      items.forEach(i => { i.classList.remove("open"); $(".acc-row", i).setAttribute("aria-expanded", false); });
      if (willOpen) { item.classList.add("open"); $(".acc-row", item).setAttribute("aria-expanded", true); }
    });
  });
})();

/* =========================================================
   8. EXPERIENCE SHELF (vertical scroll -> horizontal slide)
   ========================================================= */
(() => {
  const shelf = $("#experience"), track = $("#shelfTrack"), bar = $(".shelf-bar i");
  const mobile = matchMedia("(max-width: 860px)");

  // certifications
  $("#certList").innerHTML = CERTS.map(c => `
    <li><b>${c.title}</b><span>${c.issuer} · ${c.date}</span>
    ${c.url ? `<br><a href="${c.url}" target="_blank" rel="noopener">View credential ↗</a>` : ""}</li>`).join("");

  let maxShift = 0;
  function measure() {
    if (mobile.matches) { shelf.style.height = ""; track.style.transform = ""; return; }
    const view = track.parentElement;
    maxShift = Math.max(0, track.scrollWidth - view.clientWidth);
    shelf.style.height = innerHeight + maxShift + "px";
    update();
  }
  function update() {
    if (mobile.matches) return;
    const total = shelf.offsetHeight - innerHeight;
    const p = total > 0 ? clamp(-shelf.getBoundingClientRect().top / total, 0, 1) : 0;
    track.style.transform = `translate3d(${-p * maxShift}px,0,0)`;
    bar.style.width = p * 100 + "%";
  }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);
  measure();
})();

/* =========================================================
   9. PLAYGROUND — HELLO WORLD brick-breaker
   ========================================================= */
(() => {
  const cv = $("#game"), ctx = cv.getContext("2d"), wrap = $("#playWrap");
  const btn = $("#playBtn"), msg = $("#playMsg");
  const GLYPH = {
    H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
    E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
    L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
    O: ["11111", "10001", "10001", "10001", "10001", "10001", "11111"],
    W: ["10001", "10001", "10001", "10101", "10101", "11011", "10001"],
    R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
    D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"]
  };
  const WORDS = ["HELLO", "WORLD"];
  let W = 0, H = 0, dpr = 1, cell = 0, bricks = [], alive = 0, visible = false, last = 0;
  const paddle = { x: 0, y: 0, w: 120, h: 10 };
  const ball = { x: 0, y: 0, vx: 0, vy: 0, r: 6, on: false };
  let speed = 6;

  function layout() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    const r = wrap.getBoundingClientRect();
    W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cols = 5 * 5 + 4; // 5 letters x 5 cols + 4 gaps
    cell = Math.floor(Math.min((W * .86) / cols, (H * .55) / 16));
    const gap = Math.max(1, Math.round(cell * .16));
    const x0 = (W - cols * cell) / 2, y0 = H * .02;
    bricks = [];
    WORDS.forEach((word, wi) => {
      [...word].forEach((ch, li) => {
        GLYPH[ch].forEach((row, ry) => {
          [...row].forEach((bit, rx) => {
            if (bit === "1") bricks.push({
              x: x0 + (li * 6 + rx) * cell, y: y0 + (wi * 9 + ry) * cell, s: cell - gap, alive: true
            });
          });
        });
      });
    });
    alive = bricks.length;
    paddle.w = Math.max(90, W * .16);
    paddle.y = H - 34;
    paddle.x = W / 2 - paddle.w / 2;
    ball.r = clamp(W * .007, 5, 8);
    speed = clamp(W * .0062, 4.2, 7);
    resetBall();
  }
  function resetBall() {
    ball.on = false;
    ball.x = paddle.x + paddle.w / 2;
    ball.y = paddle.y - ball.r - 1;
    btn.style.display = "";
  }
  function launch() {
    if (ball.on) return;
    const a = (Math.random() * .8 - .4);
    ball.vx = Math.sin(a) * speed; ball.vy = -Math.cos(a) * speed;
    ball.on = true;
    btn.style.display = "none";
    msg.classList.remove("show");
  }
  function flash(text, ms = 1800) {
    msg.textContent = text; msg.classList.add("show");
    setTimeout(() => msg.classList.remove("show"), ms);
  }

  function update(dt) {
    if (!ball.on) { ball.x = paddle.x + paddle.w / 2; ball.y = paddle.y - ball.r - 1; return; }
    ball.x += ball.vx * dt; ball.y += ball.vy * dt;
    if (ball.x < ball.r) { ball.x = ball.r; ball.vx = Math.abs(ball.vx); }
    if (ball.x > W - ball.r) { ball.x = W - ball.r; ball.vx = -Math.abs(ball.vx); }
    if (ball.y < ball.r) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); }

    // paddle
    if (ball.vy > 0 && ball.y + ball.r >= paddle.y && ball.y + ball.r <= paddle.y + paddle.h + 10 &&
        ball.x >= paddle.x - ball.r && ball.x <= paddle.x + paddle.w + ball.r) {
      const hit = clamp((ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2), -1, 1);
      const sp = Math.hypot(ball.vx, ball.vy);
      ball.vx = Math.sin(hit * 1.0) * sp; ball.vy = -Math.cos(hit * 1.0) * sp;
      ball.y = paddle.y - ball.r;
    }
    // bricks
    for (const b of bricks) {
      if (!b.alive) continue;
      const cx = clamp(ball.x, b.x, b.x + b.s), cy = clamp(ball.y, b.y, b.y + b.s);
      const dx = ball.x - cx, dy = ball.y - cy;
      if (dx * dx + dy * dy < ball.r * ball.r) {
        b.alive = false; alive--;
        if (Math.abs(dx) > Math.abs(dy)) ball.vx = -ball.vx; else ball.vy = -ball.vy;
        const sp = Math.min(Math.hypot(ball.vx, ball.vy) * 1.003, speed * 1.6);
        const ang = Math.atan2(ball.vy, ball.vx);
        ball.vx = Math.cos(ang) * sp; ball.vy = Math.sin(ang) * sp;
        break;
      }
    }
    if (alive <= 0) { flash("CLEARED. IT STILL SHIPS.", 2200); setTimeout(layout, 2300); ball.on = false; ball.vx = ball.vy = 0; }
    if (ball.y > H + ball.r * 2) { flash("MISSED — TRY AGAIN"); resetBall(); }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#f4f4f4";
    const rad = Math.max(1, cell * .1);
    for (const b of bricks) {
      if (!b.alive) continue;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(b.x, b.y, b.s, b.s, rad) : ctx.rect(b.x, b.y, b.s, b.s); ctx.fill();
    }
    ctx.fillStyle = "#e8e4da";
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(paddle.x, paddle.y, paddle.w, paddle.h, 5) : ctx.rect(paddle.x, paddle.y, paddle.w, paddle.h); ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, 6.2832); ctx.fill();
  }

  function loop(t) {
    requestAnimationFrame(loop);
    if (!visible) { last = t; return; }
    const dt = clamp((t - last) / 16.67, 0, 2.5); last = t;
    update(dt); draw();
  }

  const move = x => { const r = cv.getBoundingClientRect(); paddle.x = clamp(x - r.left - paddle.w / 2, 0, W - paddle.w); };
  wrap.addEventListener("pointermove", e => move(e.clientX));
  wrap.addEventListener("pointerdown", e => { move(e.clientX); if (e.target === cv) launch(); });
  btn.addEventListener("click", launch);
  window.addEventListener("keydown", e => {
    if (e.code === "Space" && visible && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); launch(); }
  });
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: .35 }).observe(wrap);

  let rt;
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(layout, 200); });
  layout();
  requestAnimationFrame(loop);
})();

/* =========================================================
   10. CONTACT — mailto + WhatsApp with pre-typed message
   ========================================================= */
(() => {
  const email = $("#cEmail"), phone = $("#cPhone"), loc = $("#cLoc");
  email.textContent = CONFIG.email; email.href = "mailto:" + CONFIG.email;
  phone.textContent = CONFIG.phoneDisplay; phone.href = "https://wa.me/" + CONFIG.whatsapp;
  loc.textContent = CONFIG.location;
  $("#year").textContent = new Date().getFullYear();

  const icons = {
    github: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.300-1.700-1.300-1.700-1-.7.1-.7.1-.7 1.200.1 1.800 1.200 1.800 1.200 1 1.800 2.800 1.300 3.400 1 .1-.8.4-1.300.8-1.600-2.600-.3-5.300-1.300-5.300-5.700 0-1.300.5-2.300 1.200-3.100-.1-.3-.5-1.500.1-3.100 0 0 1-.3 3.200 1.200a11 11 0 0 1 5.800 0c2.200-1.500 3.200-1.200 3.200-1.200.6 1.600.2 2.800.1 3.100.8.800 1.200 1.800 1.200 3.100 0 4.400-2.700 5.400-5.300 5.700.4.400.8 1.100.8 2.200v3.200c0 .3.200.7.800.6A11.500 11.500 0 0 0 12 .5Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r="1" fill="currentColor"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M4.500 8.500h3.600V20H4.500zM6.300 3a2.100 2.100 0 1 1 0 4.200 2.100 2.100 0 0 1 0-4.200ZM10.300 8.500h3.400v1.600c.5-.9 1.700-1.900 3.500-1.900 3.700 0 4.400 2.400 4.400 5.600V20h-3.600v-5.400c0-1.300 0-2.900-1.800-2.900s-2 1.400-2 2.800V20h-3.600z"/></svg>'
  };
  const s = [["GitHub", CONFIG.github, icons.github], ["Instagram", CONFIG.instagram, icons.instagram], ["LinkedIn", CONFIG.linkedin, icons.linkedin]];
  $("#socials").innerHTML = s.filter(x => x[1]).map(x =>
    `<a href="${x[1]}" target="_blank" rel="noopener" aria-label="${x[0]}" title="${x[0]}">${x[2]}</a>`).join("");

  const name = $("#cName"), text = $("#cMsg"), wa = $("#btnWa"), mail = $("#btnMail");
  function compose() {
    const n = name.value.trim(), m = text.value.trim();
    let body = CONFIG.defaultMessage;
    if (n || m) body = `Hi Tuhin, ${n ? "I'm " + n + ". " : ""}${m}`.trim();
    wa.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(body)}`;
    mail.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Portfolio enquiry" + (n ? " — " + n : ""))}&body=${encodeURIComponent(body)}`;
  }
  [name, text].forEach(el => el.addEventListener("input", compose));
  compose();
})();
