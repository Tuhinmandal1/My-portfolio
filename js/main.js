/* =========================================================
   TUHIN MANDAL — UNIFIED PORTFOLIO & STUDIO  ·  main.js
   ========================================================= */

/* ---------- 1. YOUR DETAILS ---------- */
const CONFIG = {
  email: "tuhintuhintuhinmandal1@gmail.com",
  whatsapp: "9259576387",
  phoneDisplay: "+91 9259576387",
  location: "India",
  github: "https://github.com/Tuhinmandal1",
  instagram: "https://www.instagram.com/tuhin__mandal__/",
  linkedin: "https://www.linkedin.com/in/tuhin-mandal-7bab56389/",
  defaultMessage: "Hi Tuhin, I came across your portfolio and would like to connect."
};

const SKILLS = [
  "C", "C++", "Java", "Python", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Appwrite",
  "Supabase", "OpenAI API", "Gemini", "Hugging Face", "Git", "GitHub", "DSA", "Machine Learning", "Generative AI", "ESP32"
];

const CERTS = [
  { title: "Internship Certificate Corizo", issuer: "Corizo Edutech", date: "October 2026", url: "https://credentials.corizo.in/credential/8d108cf3-1d3a-41ae-b9e1-9597c5b03529" },
  { title: "AI Data Engineering Analyst", issuer: "Skill India Digital HUB", date: "August 2026", url: "https://credentials.corizo.in/credential/8d108cf3-1d3a-41ae-b9e1-9597c5b03529" },
  { title: "HR Intern", issuer: "Edvionix", date: "August 2026", url: "https://lnkd.in/p/g9hvyRr4" }
];

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = x => x * x * (3 - 2 * x);
const wait = ms => new Promise(r => setTimeout(r, ms));
// Always enable interactive motion, intro, pendulums, and scroll animations regardless of OS window-minimize flags
const reduceMotion = false;

const openWhatsApp = msg => {
  const text = msg || CONFIG.defaultMessage;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
};

/* ---------- click ripple ---------- */
document.addEventListener("pointerdown", e => {
  const t = e.target.closest(".ripple-target");
  if (!t) return;
  const r = t.getBoundingClientRect();
  const w = document.createElement("span");
  const size = Math.max(r.width, r.height) * 0.9;
  w.className = "ripple-wave";
  w.style.width = w.style.height = size + "px";
  w.style.left = (e.clientX - r.left) + "px";
  w.style.top = (e.clientY - r.top) + "px";
  t.appendChild(w);
  w.addEventListener("animationend", () => w.remove(), { once: true });
});

/* =========================================================
   2. INTRO LOADER (dot -> bar -> name -> PORTFOLIO)
   ========================================================= */
const intro = (() => {
  const loader = $("#loader");
  const nameEl = $("#loaderName");
  if (!loader || !nameEl) return { onDone: fn => fn() };

  const NAME = "TUHIN MANDAL";
  NAME.split("").forEach(ch => {
    const s = document.createElement("span");
    s.textContent = ch === " " ? "\u00a0" : ch;
    nameEl.appendChild(s);
  });
  let skipped = false;
  let started = false;
  let onDone = () => {};

  async function finish() {
    if (loader.classList.contains("done")) return;
    document.body.classList.remove("is-loading");
    document.body.classList.add("ready");
    loader.classList.add("done");
    onDone();
    await wait(950);
    loader.remove();
  }

  async function play() {
    if (started) return;
    started = true;
    const glow = $(".loader-glow"), dot = $(".loader-dot"), port = $(".loader-portfolio");
    const step = async ms => { await wait(ms); return skipped; };
    glow?.classList.add("on");
    if (await step(300)) return;
    dot?.classList.add("on");
    if (await step(650)) return;
    dot?.classList.add("bar");
    if (await step(580)) return;
    dot?.classList.add("gone");
    const letters = $$("span", nameEl);
    for (const l of letters) { l.classList.add("on"); if (await step(68)) return; }
    if (await step(950)) return;
    nameEl.classList.add("out");
    if (await step(420)) return;
    port?.classList.add("on");
    if (await step(1100)) return;
    finish();
  }

  $("#loaderSkip")?.addEventListener("click", () => { skipped = true; finish(); });
  if (document.readyState === "complete") {
    setTimeout(play, 120);
  } else {
    window.addEventListener("load", () => setTimeout(play, 140), { once: true });
    document.addEventListener("DOMContentLoaded", () => setTimeout(play, 260), { once: true });
  }
  return { onDone: fn => { onDone = fn; } };
})();

/* =========================================================
   3. PARTICLE PORTRAIT (hero with icy blue glacial shimmer)
   ========================================================= */
(() => {
  const canvas = $("#portrait");
  const hero = $("#home");
  if (!canvas || !hero || typeof PORTRAIT === "undefined") return;
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, dpr = 1, parts = [], started = false, startAt = 0, visible = true;
  const mouse = { x: -9999, y: -9999 };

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
    const oy = Math.max(H * 0.05, H * 0.78 - size);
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
    const sp = clamp(window.scrollY / (H * 0.75), 0, 1);
    ctx.clearRect(0, 0, W, H);
    const R = 90, R2 = R * R;

    for (const p of parts) {
      if (!started || now < p.start) {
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
      // Pure white particle portrait
      const alpha = ((0.26 + (k / (BUCKETS - 1)) * 0.74) * fade).toFixed(3);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      for (const p of buckets[k]) {
        if (Math.random() < .025) continue;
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
  intro.onDone(start);
})();

/* =========================================================
   3B. GLOBAL OBSIDIAN CHROME & EDITORIAL AMBIENT CANVAS
   ========================================================= */
(() => {
  const cv = $("#ambientCanvas");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  let W = 0, H = 0, dpr = 1, motes = [], mx = 0.5, my = 0.5, lastY = window.scrollY;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(44, Math.max(20, Math.floor((W * H) / 38000)));
    motes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 0.9 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.12 - Math.random() * 0.25,
      ph: Math.random() * 6.28,
      warm: i % 2 === 0
    }));
  }

  window.addEventListener("pointermove", e => {
    mx += (e.clientX / Math.max(1, W) - mx) * 0.12;
    my += (e.clientY / Math.max(1, H) - my) * 0.12;
  }, { passive: true });

  function draw(now) {
    requestAnimationFrame(draw);
    if (document.hidden) return;
    const t = now * 0.001;
    const y = window.scrollY;
    const dy = clamp((y - lastY) * 0.35, -12, 12);
    lastY = y;

    ctx.clearRect(0, 0, W, H);

    // Subtle champagne glow following pointer gently
    const gx = mx * W, gy = my * H;
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.min(W, H) * 0.42);
    g.addColorStop(0, "rgba(214, 205, 185, 0.05)");
    g.addColorStop(0.55, "rgba(217, 107, 67, 0.015)");
    g.addColorStop(1, "rgba(5, 5, 6, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Flowing champagne & teal contour ribbons tied to scroll
    ctx.lineWidth = 1;
    for (let r = 0; r < 2; r++) {
      ctx.beginPath();
      const base = H * (0.28 + r * 0.44);
      for (let x = 0; x <= W; x += 36) {
        const wy = base + Math.sin(x * 0.0032 + t * 0.45 + y * 0.002 + r * 1.4) * 32;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.strokeStyle = r === 0 ? "rgba(214, 205, 185, 0.055)" : "rgba(104, 184, 162, 0.04)";
      ctx.stroke();
    }

    // Drifting champagne & ivory motes
    for (const m of motes) {
      m.x += m.vx + Math.sin(t + m.ph) * 0.12;
      m.y += m.vy - dy * 0.25;
      if (m.y < -12) m.y = H + 12;
      if (m.y > H + 12) m.y = -12;
      if (m.x < -12) m.x = W + 12;
      if (m.x > W + 12) m.x = -12;

      const alpha = 0.20 + 0.34 * (0.5 + 0.5 * Math.sin(t * 1.8 + m.ph));
      ctx.fillStyle = m.warm
        ? `rgba(214, 205, 185, ${alpha.toFixed(3)})`
        : `rgba(237, 237, 238, ${(alpha * 0.72).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  let rt;
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 160); });
  resize();
  requestAnimationFrame(draw);
})();

/* =========================================================
   4. NAV: mobile toggle + floating capsule + scroll progress + scroll-spy
   ========================================================= */
(() => {
  const nav = $("#nav"), toggle = $("#navToggle"), links = $("#navLinks"), prog = $("#navProgress");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$("a", links).forEach(a => a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  const onScrollNav = () => {
    const y = window.scrollY;
    nav?.classList.toggle("is-scrolled", y > 110);
    if (prog) {
      const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      prog.style.setProperty("--sp", clamp(y / total).toFixed(4));
    }
  };
  window.addEventListener("scroll", onScrollNav, { passive: true });
  window.addEventListener("resize", onScrollNav);
  onScrollNav();

  const map = {};
  $$("[data-spy]").forEach(a => (map[a.dataset.spy] = a));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      Object.values(map).forEach(a => a.classList.remove("active"));
      const a = map[e.target.dataset.section];
      if (a) a.classList.add("active");
    });
  }, { rootMargin: "-40% 0px -48% 0px" });
  $$("[data-section]").forEach(s => io.observe(s));
})();

/* =========================================================
   5. CONTINUOUS SCROLL ANIMATIONS (Reveal, Masked Words,
      Statement Scrub, 3D Fan Cards & Metric Counters)
   ========================================================= */
(() => {
  // Split .rise-words headings into masked word spans (preserving <em>)
  $$(".rise-words").forEach(el => {
    const nodes = [...el.childNodes];
    const frag = document.createDocumentFragment();
    let idx = 0;
    const addText = (txt, isEm = false) => {
      txt.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(" "));
          return;
        }
        const mask = document.createElement("span");
        mask.className = "rise-mask";
        const word = document.createElement(isEm ? "em" : "span");
        word.className = "rise-word";
        word.style.transitionDelay = (idx * 55) + "ms";
        word.textContent = part;
        mask.appendChild(word);
        frag.appendChild(mask);
        idx++;
      });
    };
    nodes.forEach(n => {
      if (n.nodeType === 3) addText(n.textContent, false);
      else if (n.nodeName === "EM") addText(n.textContent, true);
      else frag.appendChild(n.cloneNode(true));
    });
    el.textContent = "";
    el.appendChild(frag);
  });

  // Split .stmt-scrub paragraph into word spans
  const stmtEl = $(".stmt-scrub");
  let stmtWords = [];
  if (stmtEl) {
    const text = stmtEl.textContent.trim();
    stmtEl.innerHTML = text.split(/\s+/).map(w => `<span class="stmt-word">${w}</span>`).join(" ");
    stmtWords = $$(".stmt-word", stmtEl);
  }

  // Add 3D perspective scroll-fan class to cards
  const fanEls = $$(".who-card, .skill-card, .avoid-card, .project");
  fanEls.forEach((el, i) => {
    el.classList.add("rv-fan");
    el.style.setProperty("--fx", i % 2 === 0 ? "-22px" : "22px");
  });

  const reveals = $$(".reveal, .rise-words");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  }), { threshold: 0.06, rootMargin: "0px 0px -4% 0px" });
  reveals.forEach(el => io.observe(el));

  const hero = $("#home");
  const updateScrollFx = () => {
    const vh = window.innerHeight;
    const cutoff = vh * 0.96;

    // Fallback check so nothing ever remains stuck invisible
    reveals.forEach(el => {
      if (!el.classList.contains("in") && el.getBoundingClientRect().top < cutoff) {
        el.classList.add("in");
      }
    });

    // Subtle hero depth scale as you scroll away
    if (hero) {
      const h = hero.offsetHeight || vh;
      const t = clamp(window.scrollY / h);
      hero.style.transform = t > 0 ? `scale(${(1 - 0.045 * t).toFixed(4)})` : "";
      hero.style.borderRadius = t > 0 ? `${(t * 28).toFixed(1)}px` : "";
    }

    // Continuous 3D fan progress (--q: 0 -> 1)
    fanEls.forEach(el => {
      const r = el.getBoundingClientRect();
      const q = smooth(clamp((vh * 0.96 - r.top) / (vh * 0.36)));
      el.style.setProperty("--q", q.toFixed(3));
    });

    // Word-by-word illumination on About statement
    if (stmtEl && stmtWords.length) {
      const r = stmtEl.getBoundingClientRect();
      const p = clamp((vh * 0.88 - r.top) / Math.max(160, vh * 0.45));
      const litCount = Math.round(p * stmtWords.length);
      stmtWords.forEach((w, idx) => w.classList.toggle("lit", idx <= litCount));
    }
  };

  window.addEventListener("scroll", updateScrollFx, { passive: true });
  window.addEventListener("resize", updateScrollFx);
  window.addEventListener("load", updateScrollFx);
  requestAnimationFrame(updateScrollFx);

  // Animated studio metric counters
  const metricsBox = $("#metrics");
  const metricEls = $$("[data-count]");
  let metricsDone = false;
  const runMetrics = () => {
    if (metricsDone) return;
    metricsDone = true;
    metricEls.forEach(el => {
      const target = +el.dataset.count, prefix = el.dataset.prefix || "", suffix = el.dataset.suffix || "";
      const start = performance.now(), dur = 1100;
      const tick = now => {
        const p = clamp((now - start) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + Math.round(target * e) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };
  if (metricsBox) {
    new IntersectionObserver(([e]) => { if (e.isIntersecting) runMetrics(); }, { threshold: 0.15 }).observe(metricsBox);
  }
})();

/* =========================================================
   6. TECH STACK & STUDIO PRICING MARQUEE
   ========================================================= */
(() => {
  const fill = (el, list) => {
    if (!el) return;
    const html = list.map(s => `<span>${s}</span>`).join("");
    el.innerHTML = html + html;
  };
  fill($("#marqueeA"), SKILLS);
  fill($("#marqueeB"), [...SKILLS].reverse());

  const track = $("#studioMarqueeTrack");
  if (!track) return;
  track.innerHTML += track.innerHTML;
  let mqX = 0, lastY = window.scrollY, lastT = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    const vel = Math.abs(window.scrollY - lastY);
    lastY = window.scrollY;
    const half = track.scrollWidth / 2;
    if (half > 0) {
      mqX -= dt * (52 + clamp(vel * 3, 0, 220));
      if (mqX <= -half) mqX += half;
      track.style.transform = `translate3d(${mqX.toFixed(1)}px, 0, 0)`;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* =========================================================
   7. PENDULUM DISCIPLINE STAGE & FILTERABLE PRICING
   ========================================================= */
(() => {
  const SERVICES = [
    {
      id: "landing", cat: "web", catLabel: "Websites", name: "Landing page",
      selectVal: "Landing page (₹2,999)", price: "₹2,999", unit: "starting price",
      desc: "A high-converting, fast-loading single page designed to turn visitors into WhatsApp or email inquiries.",
      items: ["Custom responsive layout", "Scroll & click micro-animations", "WhatsApp & direct lead form"],
      waMsg: "Hi Tuhin, I'm interested in a Landing page (starting at ₹2,999). Can we discuss the scope?"
    },
    {
      id: "business", cat: "web", catLabel: "Websites", name: "Business website",
      selectVal: "Business website (₹4,999)", price: "₹4,999", unit: "starting price",
      desc: "A complete multi-section company website built for credibility, local search visibility, and effortless mobile browsing.",
      items: ["Multi-page or structured layout", "Mobile-first UI & SEO basics", "Direct inquiry & WhatsApp setup"],
      waMsg: "Hi Tuhin, I'm looking to build a Business website (starting at ₹4,999). Let's connect."
    },
    {
      id: "maintenance", cat: "web", catLabel: "Websites", name: "Website maintenance",
      selectVal: "Website maintenance (₹999/month)", price: "₹999", unit: "/ month · starting",
      desc: "Reliable monthly care so your existing site stays fast, backed up, bug-free, and freshly updated.",
      items: ["Content & image updates", "Speed, uptime & link checks", "Regular backups & quick fixes"],
      waMsg: "Hi Tuhin, I'd like to inquire about monthly Website maintenance (₹999/month)."
    },
    {
      id: "chatbot", cat: "ai", catLabel: "Apps & AI", name: "AI chatbot prototype",
      selectVal: "AI chatbot prototype (₹3,999)", price: "₹3,999", unit: "starting price",
      desc: "An interactive AI assistant trained on your FAQs, services, or documents to answer customers and qualify leads 24/7.",
      items: ["Custom knowledge base setup", "Clean embeddable chat widget", "Prompt tuning & live demo"],
      waMsg: "Hi Tuhin, I'm interested in an AI chatbot prototype (starting at ₹3,999) for my business."
    },
    {
      id: "smallapp", cat: "ai", catLabel: "Apps & AI", name: "Small app development",
      selectVal: "Small app development (₹4,999)", price: "₹4,999", unit: "starting price",
      desc: "Focused utility apps, booking tools, dashboards, or MVPs built cleanly around your exact daily workflow.",
      items: ["Clean UI before development", "Core features & user flows", "Tested, launch-ready build"],
      waMsg: "Hi Tuhin, I have an idea for Small app development (starting at ₹4,999) and want to discuss details."
    },
    {
      id: "ppt", cat: "design", catLabel: "Design & Docs", name: "PPT design",
      selectVal: "PPT design (₹799)", price: "₹799", unit: "starting price",
      desc: "Sharp, boardroom-ready pitch decks, company profiles, and presentation slides with clear visual storytelling.",
      items: ["Custom slide layouts & typography", "Data charts & clean visual hierarchy", "Editable PowerPoint / PDF files"],
      waMsg: "Hi Tuhin, I need a professional PPT design (starting at ₹799). Can we talk?"
    },
    {
      id: "social", cat: "design", catLabel: "Design & Docs", name: "10 social media designs",
      selectVal: "10 social media designs (₹999)", price: "₹999", unit: "for 10 creatives",
      desc: "A cohesive pack of 10 branded Instagram, LinkedIn, or ad creatives that give your feed an unmistakable look.",
      items: ["10 cohesive custom graphics", "Brand colours & font consistency", "Exported ready-to-post formats"],
      waMsg: "Hi Tuhin, I'd like to get the 10 social media designs pack (starting at ₹999)."
    },
    {
      id: "docs", cat: "design", catLabel: "Design & Docs", name: "Technical documentation",
      selectVal: "Technical documentation (₹999)", price: "₹999", unit: "starting price",
      desc: "Clear, developer- and user-friendly documentation, API references, SOPs, or onboarding guides.",
      items: ["Structured Markdown / PDF / web docs", "Architecture & workflow diagrams", "Clear step-by-step examples"],
      waMsg: "Hi Tuhin, I'm looking for Technical documentation help (starting at ₹999)."
    }
  ];

  // Pendulum 4-discipline stage
  const stage = $("#pendulumStage");
  if (stage) {
    const ring = c => `<circle cx="46" cy="5" r="4.5" fill="none" stroke="${c}" stroke-width="2"/>`;
    const S = [
      {
        name: "Websites", cls: "web",
        bg: "#1b328a", ink: "#f6f2e9", pill: "rgba(9,16,52,.44)", on: "#f6f2e9", onfg: "#132263", cord: "rgba(246,242,233,.72)",
        hl: "Customers can't find you online?", cta: "Get a website", sel: "Business website (₹4,999)",
        sub: "Fast, intentional websites built to load instantly on mobile and turn visitors into direct inquiries.",
        chips: [{ label: "Landing page", price: "₹2,999", sel: "Landing page (₹2,999)" }, { label: "Business site", price: "₹4,999", sel: "Business website (₹4,999)" }, { label: "Maintenance", price: "₹999/mo", sel: "Website maintenance (₹999/month)" }],
        bob: `<svg width="86" height="78" viewBox="0 0 92 84" aria-hidden="true">${ring("#f6f2e9")}<rect x="4" y="12" width="84" height="68" rx="8" fill="#f6f2e9"/><path d="M4 20a8 8 0 0 1 8-8h68a8 8 0 0 1 8 8v9H4z" fill="#d9d2c4"/><circle cx="15" cy="20.5" r="2.6" fill="#1b328a"/><circle cx="24" cy="20.5" r="2.6" fill="#1b328a"/><circle cx="33" cy="20.5" r="2.6" fill="#1b328a"/><rect x="14" y="38" width="42" height="7" rx="3.5" fill="#1b328a"/><rect x="14" y="51" width="64" height="4.5" rx="2.2" fill="#1b328a" opacity=".42"/><rect x="14" y="61" width="48" height="4.5" rx="2.2" fill="#1b328a" opacity=".42"/></svg>`
      },
      {
        name: "Small apps", cls: "app",
        bg: "#c84b28", ink: "#1a0e0a", pill: "rgba(255,248,242,.34)", on: "#1a0e0a", onfg: "#fbf5ee", cord: "rgba(26,14,10,.72)",
        hl: "App idea stuck in your notes?", cta: "Plan my app", sel: "Small app development (₹4,999)",
        sub: "Focused utility apps, booking flows, and functional prototypes built cleanly from a plain brief.",
        chips: [{ label: "Small app development", price: "₹4,999", sel: "Small app development (₹4,999)" }],
        bob: `<svg width="54" height="100" viewBox="0 0 58 108" aria-hidden="true"><circle cx="29" cy="5" r="4.5" fill="none" stroke="#1a0e0a" stroke-width="2"/><rect x="2" y="12" width="54" height="94" rx="11" fill="#1a0e0a"/><rect x="7" y="19" width="44" height="80" rx="6" fill="#fbe2d6"/><rect x="13" y="28" width="14" height="14" rx="4" fill="#c84b28"/><rect x="31" y="28" width="14" height="14" rx="4" fill="#1a0e0a"/><rect x="13" y="48" width="14" height="14" rx="4" fill="#1a0e0a"/><rect x="31" y="48" width="14" height="14" rx="4" fill="#c84b28"/></svg>`
      },
      {
        name: "AI prototypes", cls: "ai",
        bg: "#16423c", ink: "#e8f5f1", pill: "rgba(7,24,21,.44)", on: "#e2b86b", onfg: "#0e2622", cord: "rgba(232,245,241,.68)",
        hl: "Answering the same questions daily?", cta: "Build a prototype", sel: "AI chatbot prototype (₹3,999)",
        sub: "Practical AI chatbot prototypes trained on your business details that greet visitors and capture leads.",
        chips: [{ label: "AI chatbot prototype", price: "₹3,999", sel: "AI chatbot prototype (₹3,999)" }],
        bob: `<svg width="84" height="94" viewBox="0 0 90 100" aria-hidden="true"><circle cx="45" cy="5" r="4.5" fill="none" stroke="#e8f5f1" stroke-width="2"/><circle cx="45" cy="55" r="34" fill="none" stroke="#e2b86b" stroke-width="13" stroke-dasharray="9 8.8"/><circle cx="45" cy="55" r="30" fill="#e8f5f1"/><circle cx="45" cy="55" r="12" fill="#16423c"/><circle cx="45" cy="55" r="4" fill="#e2b86b"/></svg>`
      },
      {
        name: "Design & docs", cls: "des",
        bg: "#e8c568", ink: "#141d4b", pill: "rgba(20,29,75,.14)", on: "#141d4b", onfg: "#f8ecc8", cord: "rgba(20,29,75,.65)",
        hl: "Strong business, forgettable slides?", cta: "Upgrade your look", sel: "PPT design (₹799)",
        sub: "Pitch-ready PPT decks, cohesive 10-post social packs, and crystal-clear technical documentation.",
        chips: [{ label: "PPT design", price: "₹799", sel: "PPT design (₹799)" }, { label: "10 social designs", price: "₹999", sel: "10 social media designs (₹999)" }, { label: "Tech docs", price: "₹999", sel: "Technical documentation (₹999)" }],
        bob: `<svg width="66" height="104" viewBox="0 0 70 112" aria-hidden="true"><circle cx="35" cy="5" r="4.5" fill="none" stroke="#141d4b" stroke-width="2"/><rect x="3" y="12" width="64" height="98" rx="6" fill="#fcf5e3"/><rect x="9" y="18" width="52" height="26" fill="#141d4b"/><rect x="9" y="46" width="52" height="26" fill="#c84b28"/><rect x="9" y="74" width="52" height="14" fill="#134e4a"/></svg>`
      }
    ];
    const vars = s => `--sbg:${s.bg};--sink:${s.ink};--spill:${s.pill};--son:${s.on};--sonfg:${s.onfg};--scord:${s.cord}`;
    const pills = i => S.map((s, j) => `<button type="button" data-go="${j}" aria-pressed="${i === j}"><i style="background:${s.bg}"></i>${s.name}</button>`).join("");

    stage.innerHTML = S.map((s, i) => `
      <div class="p-scene${i === 0 ? " is-cur" : ""}" data-i="${i}" style="${vars(s)}">
        <div class="p-rope"><div class="p-cord"><div class="p-bob">${s.bob}</div></div></div>
        <div class="p-stage-in">
          <div class="p-stage-top">
            <span class="p-stage-idx">0${i + 1} / 04 · ${s.name}</span>
            <nav class="p-pills-row" aria-label="Service disciplines">${pills(i)}</nav>
          </div>
          <div class="p-stage-mid">
            <h3 class="p-stage-hl ${s.cls}">${s.hl}</h3>
            <p class="p-stage-sub">${s.sub}</p>
          </div>
          <div class="p-stage-foot">
            <div class="p-stage-chips">${s.chips.map(c => `<a class="p-stage-chip ripple-target" href="#contact" data-pick-service="${c.sel}"><span>${c.label}</span><b>${c.price}</b></a>`).join("")}</div>
            <a class="p-stage-cta ripple-target" href="#contact" data-pick-service="${s.sel}">${s.cta} ↗</a>
          </div>
        </div>
      </div>`).join("");

    const scenes = $$(".p-scene", stage), cords = scenes.map(s => $(".p-cord", s));
    const TAU = Math.tan(12 * Math.PI / 180);
    let W = 0, H = 0, Px = 0, Py = 0, L = 0, alpha = 0.28, M = 0;
    let cur = 0, phase = "idle", tgt = null, front = null, pending = null;
    let th = -0.06, om = 0.18, T = 0, tPull = 0, th0 = 0, pEff = 0, pf = 0;
    let hover = false, visible = true, lastChange = performance.now(), last = performance.now();

    const sync = () => scenes.forEach((s, i) => { s.inert = !(s.classList.contains("is-cur") && i === cur); });
    const measure = () => {
      W = stage.clientWidth; H = stage.clientHeight;
      if (!W || !H) return;
      Px = W < 640 ? W * 0.5 : W * 0.80;
      Py = -1.15 * H;
      L = (1.15 + (W < 640 ? .32 : .42)) * H;
      alpha = Math.asin(clamp(0.46 * W / L, 0.12, 0.55));
      M = H / 2 * TAU + 30;
      cords.forEach(c => { c.style.left = Px + "px"; c.style.top = Py + "px"; c.style.height = L + "px"; });
    };
    const clip = p => {
      const e = -M + (W + 2 * M) * p, d = H / 2 * TAU;
      front.style.clipPath = `polygon(0 0,${e + d}px 0,${e - d}px ${H}px,0 ${H}px)`;
    };
    const goTo = j => {
      if (j === cur && phase === "idle") return;
      if (phase !== "idle") { pending = j; return; }
      lastChange = performance.now();
      tgt = j; front = scenes[j];
      front.style.clipPath = "polygon(0 0,0 0,0 0)";
      front.classList.add("is-front");
      phase = "pull"; tPull = performance.now(); th0 = th; pEff = 0; pf = 0;
    };
    const finish = () => {
      scenes[cur].classList.remove("is-cur");
      front.classList.remove("is-front"); front.classList.add("is-cur"); front.style.clipPath = "";
      cur = tgt; tgt = front = null; phase = "idle"; lastChange = performance.now(); sync();
      if (pending !== null && pending !== cur) { const j = pending; pending = null; goTo(j); } else pending = null;
    };
    const tick = now => {
      requestAnimationFrame(tick);
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      if (!visible || document.hidden) return;
      if (phase === "pull") {
        const k = Math.min(1, (now - tPull) / 520);
        const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        th = th0 + (-alpha - th0) * e; om = 0;
        if (k >= 1) phase = "swing";
      } else {
        const n = Math.ceil(dt / 0.008), h = dt / n;
        for (let i = 0; i < n; i++) { om += (-4.2 * Math.sin(th) - 0.24 * om + 0.095 * Math.cos(Math.sqrt(4.2) * T)) * h; th += om * h; T += h; }
        if (phase === "swing") {
          const p = clamp((th + alpha) / (1.72 * alpha));
          pEff = Math.max(pEff, p);
          if (om < 0) { pf += dt / 0.28; pEff = Math.max(pEff, pEff + (1 - pEff) * Math.min(1, pf)); }
          clip(Math.min(1, pEff));
          if (pEff >= 1) finish();
        }
      }
      cords.forEach(c => (c.style.transform = `rotate(${-th}rad)`));
      if (phase === "idle" && !hover && now - lastChange > 5200) goTo((cur + 1) % S.length);
    };

    stage.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) goTo(+b.dataset.go); });
    stage.addEventListener("pointerenter", () => (hover = true));
    stage.addEventListener("pointerleave", () => { hover = false; lastChange = performance.now(); });
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) lastChange = performance.now() - 2500;
    }, { rootMargin: "200px 0px" }).observe(stage);
    window.addEventListener("resize", measure);
    measure(); sync();
    requestAnimationFrame(tick);
  }

  // Filterable pricing grid
  const pricingGrid = $("#pricingGrid");
  const filterBar = $("#filterBar"), filterInk = $("#filterInk");
  const waSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.03 2a9.97 9.97 0 0 0-8.44 15.27L2 22l4.86-1.56A9.98 9.98 0 1 0 12.03 2zm5.82 14.12c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.73-.64-3.04-1.31-5.02-4.38-5.17-4.58-.15-.2-1.24-1.65-1.24-3.15s.78-2.23 1.06-2.54c.28-.31.61-.39.81-.39h.58c.19 0 .44-.07.69.52.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.08.13.08.73-.16 1.41z"/></svg>`;
  const moveInk = (ink, btn) => {
    if (!ink || !btn) return;
    ink.style.width = btn.offsetWidth + "px";
    ink.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
  };

  if (pricingGrid) {
    pricingGrid.innerHTML = SERVICES.map((sv, idx) => `
      <article class="p-card rv-fan" data-cat="${sv.cat}" style="--fx:${idx % 2 === 0 ? "-14px" : "14px"}">
        <div>
          <div class="p-top">
            <span class="p-idx">${String(idx + 1).padStart(2, "0")}</span>
            <span class="p-cat">${sv.catLabel}</span>
          </div>
          <h4 class="p-title">${sv.name}</h4>
          <div class="p-price-row">
            <span class="p-price">${sv.price}</span>
            <span class="p-unit">${sv.unit}</span>
          </div>
          <p class="p-desc">${sv.desc}</p>
          <ul class="p-list">${sv.items.map(it => `<li>${it}</li>`).join("")}</ul>
        </div>
        <div class="p-foot">
          <button type="button" class="p-book ripple-target" data-pick-service="${sv.selectVal}">Select &amp; Inquire →</button>
          <button type="button" class="p-wa ripple-target" data-wa-msg="${sv.waMsg.replace(/"/g, "&quot;")}" aria-label="Ask about ${sv.name} on WhatsApp" title="Ask on WhatsApp">${waSvg}</button>
        </div>
      </article>`).join("");

    const pCards = $$(".p-card", pricingGrid);
    const updatePricingScroll = () => {
      const vh = window.innerHeight;
      pCards.forEach(card => {
        if (card.classList.contains("is-hidden")) return;
        const r = card.getBoundingClientRect();
        const q = smooth(clamp((vh * 0.96 - r.top) / (vh * 0.34)));
        card.style.setProperty("--q", q.toFixed(3));
      });
    };
    window.addEventListener("scroll", updatePricingScroll, { passive: true });
    window.addEventListener("load", updatePricingScroll);
    requestAnimationFrame(updatePricingScroll);

    pCards.forEach(card => {
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });

    const btns = $$(".filter-btn", filterBar);
    btns.forEach(btn => btn.addEventListener("click", () => {
      const cat = btn.dataset.cat;
      btns.forEach(b => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", String(b === btn)); });
      moveInk(filterInk, btn);
      let visIdx = 0;
      pCards.forEach(card => {
        const show = cat === "all" || card.dataset.cat === cat;
        card.classList.toggle("is-hidden", !show);
        card.classList.remove("is-entering");
        if (show) {
          void card.offsetWidth;
          card.style.animationDelay = (visIdx * 40) + "ms";
          card.classList.add("is-entering");
          card.style.setProperty("--q", "1");
          visIdx++;
        }
      });
    }));

    window.addEventListener("resize", () => moveInk(filterInk, $(".filter-btn.is-active", filterBar)));
    window.addEventListener("load", () => moveInk(filterInk, $(".filter-btn.is-active", filterBar)));
    setTimeout(() => moveInk(filterInk, $(".filter-btn.is-active", filterBar)), 80);
  }

  // Skills filter + tool spotlight
  const skillsGrid = $("#skillsGrid"), sBar = $("#skillsFilterBar"), sInk = $("#skillsFilterInk");
  if (skillsGrid) {
    const sCards = $$(".skill-card", skillsGrid);
    const sBtns = $$(".skills-filter-btn", sBar);
    sBtns.forEach(btn => btn.addEventListener("click", () => {
      const cat = btn.dataset.scat;
      sBtns.forEach(b => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", String(b === btn)); });
      moveInk(sInk, btn);
      let vis = 0;
      sCards.forEach(card => {
        const show = cat === "all" || card.dataset.scat === cat;
        card.classList.toggle("is-hidden", !show);
        card.classList.remove("is-entering");
        if (show) {
          void card.offsetWidth;
          card.style.animationDelay = (vis * 45) + "ms";
          card.classList.add("is-entering");
          card.style.setProperty("--q", "1");
          vis++;
        }
      });
    }));
    window.addEventListener("resize", () => moveInk(sInk, $(".skills-filter-btn.is-active", sBar)));
    window.addEventListener("load", () => moveInk(sInk, $(".skills-filter-btn.is-active", sBar)));
    setTimeout(() => moveInk(sInk, $(".skills-filter-btn.is-active", sBar)), 80);

    const tsPill = $("#tsPill"), tsText = $("#tsText");
    $$(".tool-pill", skillsGrid).forEach(pill => pill.addEventListener("click", () => {
      $$(".tool-pill.is-selected", skillsGrid).forEach(p => p.classList.remove("is-selected"));
      pill.classList.add("is-selected");
      if (tsPill && tsText) {
        tsText.style.opacity = "0";
        setTimeout(() => {
          tsPill.textContent = pill.textContent.trim();
          tsText.textContent = pill.dataset.tip;
          tsText.style.opacity = "1";
        }, 120);
      }
    }));
  }
})();

/* =========================================================
   8. EXPERIENCE SHELF (vertical scroll -> horizontal slide)
   ========================================================= */
(() => {
  const shelf = $("#experience"), track = $("#shelfTrack"), bar = $(".shelf-bar i"), certList = $("#certList");
  if (!shelf || !track) return;
  const mobile = matchMedia("(max-width: 960px)");

  if (certList) {
    certList.innerHTML = CERTS.map(c => `
      <li><b>${c.title}</b><span>${c.issuer} · ${c.date}</span>
      ${c.url ? `<br><a href="${c.url}" target="_blank" rel="noopener">View credential ↗</a>` : ""}</li>`).join("");
  }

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
    if (bar) bar.style.width = p * 100 + "%";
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
  const cv = $("#game"), wrap = $("#playWrap"), btn = $("#playBtn"), msg = $("#playMsg");
  if (!cv || !wrap) return;
  const ctx = cv.getContext("2d");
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
    const cols = 29;
    cell = Math.floor(Math.min((W * .86) / cols, (H * .55) / 16));
    const gap = Math.max(1, Math.round(cell * .16));
    const x0 = (W - cols * cell) / 2, y0 = H * .02;
    bricks = [];
    WORDS.forEach((word, wi) => {
      [...word].forEach((ch, li) => {
        GLYPH[ch].forEach((row, ry) => {
          [...row].forEach((bit, rx) => {
            if (bit === "1") bricks.push({ x: x0 + (li * 6 + rx) * cell, y: y0 + (wi * 9 + ry) * cell, s: cell - gap, alive: true });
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
    if (ball.vy > 0 && ball.y + ball.r >= paddle.y && ball.y + ball.r <= paddle.y + paddle.h + 10 &&
        ball.x >= paddle.x - ball.r && ball.x <= paddle.x + paddle.w + ball.r) {
      const hit = clamp((ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2), -1, 1);
      const sp = Math.hypot(ball.vx, ball.vy);
      ball.vx = Math.sin(hit) * sp; ball.vy = -Math.cos(hit) * sp;
      ball.y = paddle.y - ball.r;
    }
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
    ctx.fillStyle = "#d6cdb9";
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
   10. PROCESS SPINE, READINESS RING, FAQ & SCROLL THREAD
   ========================================================= */
(() => {
  const stepDescs = [
    ["Stage 01", "No long forms or agency jargon — just a focused 15-minute chat on WhatsApp or email to align on what will actually move the needle for you."],
    ["Stage 02", "You get a transparent item-by-item breakdown, realistic timeline, and a fair negotiable quote before anything starts."],
    ["Stage 03", "I share live preview links at key checkpoints so you can request tweaks early and watch the work take shape."],
    ["Stage 04", "Final launch, source files, credentials, and a clear walkthrough — plus optional monthly care if you want it."]
  ];
  const stepLis = $$("#steps li"), sdBadge = $(".sd-badge"), sdText = $("#sdText");
  const activateStep = idx => {
    stepLis.forEach((li, i) => li.classList.toggle("is-active", i === idx));
    if (sdBadge && sdText) {
      sdText.style.opacity = "0";
      setTimeout(() => {
        sdBadge.textContent = stepDescs[idx][0];
        sdText.textContent = stepDescs[idx][1];
        sdText.style.opacity = "1";
      }, 120);
    }
  };
  stepLis.forEach((li, i) => {
    li.addEventListener("click", () => activateStep(i));
    li.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activateStep(i); } });
  });

  const readinessBox = $("#readinessBox");
  if (readinessBox) {
    const boxes = $$("input[type='checkbox']", readinessBox);
    const ringFg = $("#rRingFg"), pctEl = $("#rPct"), msgEl = $("#rMsg");
    const circ = 2 * Math.PI * 44;
    if (ringFg) ringFg.style.strokeDasharray = circ.toFixed(2);
    const updateReadiness = () => {
      const done = boxes.filter(b => b.checked).length;
      const pct = Math.round((done / boxes.length) * 100);
      if (ringFg) ringFg.style.strokeDashoffset = (circ * (1 - pct / 100)).toFixed(2);
      if (pctEl) pctEl.textContent = pct + "%";
      if (msgEl) {
        if (pct === 0) msgEl.textContent = "Tick any items you already have — even 1 is enough to start a conversation.";
        else if (pct < 75) msgEl.textContent = "Great start! We can shape the rest together during our initial chat.";
        else msgEl.textContent = "You're completely ready to kick off — send your brief or open WhatsApp!";
      }
    };
    boxes.forEach(b => b.addEventListener("change", updateReadiness));
    updateReadiness();
  }

  $$(".faq-item").forEach(item => {
    const qBtn = $(".faq-q", item);
    qBtn?.addEventListener("click", () => {
      const opening = !item.classList.contains("is-open");
      $$(".faq-item.is-open").forEach(other => {
        if (other !== item) { other.classList.remove("is-open"); $(".faq-q", other)?.setAttribute("aria-expanded", "false"); }
      });
      item.classList.toggle("is-open", opening);
      qBtn.setAttribute("aria-expanded", String(opening));
    });
  });

  const hiw = $("#how-i-work"), spine = $("#hiwSpineFill"), thread = $("#thread");
  let lastY = window.scrollY, ang = 0, angv = 0, lastT = performance.now();
  function scrollFx(now) {
    const dt = Math.min(0.033, (now - lastT) / 1000);
    lastT = now;
    const y = window.scrollY;
    const v = y - lastY;
    lastY = y;

    if (hiw && spine) {
      const r = hiw.getBoundingClientRect();
      const sp = clamp((window.innerHeight * 0.72 - r.top) / Math.max(260, hiw.offsetHeight * 0.5));
      spine.style.setProperty("--sp", sp.toFixed(3));
    }

    if (thread) {
      const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const prog = clamp(y / total);
      thread.style.setProperty("--p", prog.toFixed(4));
      thread.style.setProperty("--y", (prog * (window.innerHeight - 48)).toFixed(1) + "px");
      thread.style.setProperty("--to", y > window.innerHeight * 0.35 ? "1" : "0");
      const target = Math.sin(y / 150) * clamp(Math.abs(v) / 9) * 0.6;
      angv += (-60 * (ang - target) - 7 * angv) * dt;
      ang += angv * dt;
      thread.style.setProperty("--a", ang.toFixed(4) + "rad");
    }
    requestAnimationFrame(scrollFx);
  }
  requestAnimationFrame(scrollFx);
})();

/* =========================================================
   11. CONTACT, SERVICE ROUTING & WHATSAPP FAB
   ========================================================= */
(() => {
  const email = $("#cEmail"), phone = $("#cPhone"), loc = $("#cLoc"), year = $("#year");
  if (email) { email.textContent = CONFIG.email; email.href = "mailto:" + CONFIG.email; }
  if (phone) { phone.textContent = CONFIG.phoneDisplay; phone.href = "https://wa.me/" + CONFIG.whatsapp; }
  if (loc) loc.textContent = CONFIG.location;
  if (year) year.textContent = new Date().getFullYear();

  const icons = {
    github: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M4.5 8.5h3.6V20H4.5zM6.3 3a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM10.3 8.5h3.4v1.6c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.6V20h-3.6v-5.4c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20h-3.6z"/></svg>'
  };
  const s = [["GitHub", CONFIG.github, icons.github], ["Instagram", CONFIG.instagram, icons.instagram], ["LinkedIn", CONFIG.linkedin, icons.linkedin]];
  const socials = $("#socials");
  if (socials) {
    socials.innerHTML = s.filter(x => x[1]).map(x =>
      `<a href="${x[1]}" target="_blank" rel="noopener" aria-label="${x[0]}" title="${x[0]}">${x[2]}</a>`).join("");
  }

  const name = $("#cName"), reach = $("#cReach"), sel = $("#cService"), budget = $("#cBudget"), text = $("#cMsg");
  const wa = $("#btnWa"), mail = $("#btnMail"), waPreview = $("#waPreview"), form = $("#cform");
  const err = $("#cErr"), out = $("#cOut"), outTitle = $("#cOutTitle"), outNote = $("#cOutNote"), submitBtn = $("#btnSubmit");
  const qChips = $$(".qchip");

  const getBody = () => {
    const n = name?.value.trim() || "";
    const sv = sel?.value || "General inquiry / Portfolio connect";
    const bg = budget?.value.trim() || "";
    const m = text?.value.trim() || "";
    if (n || m) {
      return `Hi Tuhin, ${n ? "I'm " + n + ". " : ""}I'm interested in: ${sv}.${bg ? " Budget/Timeline: " + bg + "." : ""}${m ? "\n\n" + m : ""}`.trim();
    }
    return `Hi Tuhin, I visited your portfolio and I'm interested in ${sv}.`;
  };

  function compose() {
    const body = getBody();
    const n = name?.value.trim() || "";
    const sv = sel?.value || "Portfolio enquiry";
    if (wa) wa.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(body)}`;
    if (mail) mail.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(sv + (n ? " — " + n : ""))}&body=${encodeURIComponent(body)}`;
    if (waPreview) waPreview.textContent = `“${body}”`;
  }

  const pickService = (val, scroll = false) => {
    if (sel && val) {
      const match = [...sel.options].find(o => o.value === val);
      if (match) sel.value = val;
    }
    qChips.forEach(c => c.classList.toggle("is-picked", sel && c.dataset.pick === sel.value));
    compose();
    if (scroll && form) {
      $("#contact")?.scrollIntoView({ behavior: "smooth" });
      form.classList.remove("is-highlighted");
      void form.offsetWidth;
      form.classList.add("is-highlighted");
      setTimeout(() => form.classList.remove("is-highlighted"), 1800);
    }
  };

  qChips.forEach(c => c.addEventListener("click", () => pickService(c.dataset.pick, false)));
  [name, reach, sel, budget, text].forEach(el => el?.addEventListener("input", compose));
  sel?.addEventListener("change", () => pickService(sel.value, false));
  compose();

  document.addEventListener("click", e => {
    const pick = e.target.closest("[data-pick-service]");
    if (pick) {
      e.preventDefault();
      pickService(pick.dataset.pickService, true);
      return;
    }
    const waTrig = e.target.closest(".wa-trigger, [data-wa-msg]");
    if (waTrig) {
      openWhatsApp(waTrig.dataset.waMsg || getBody());
    }
  });

  $("#waFab")?.addEventListener("click", () => openWhatsApp(getBody()));

  form?.addEventListener("submit", async e => {
    e.preventDefault();
    const n = name?.value.trim() || "";
    const r = reach?.value.trim() || "";
    const m = text?.value.trim() || "";
    if (!n || (!r && !m)) {
      if (err) {
        err.textContent = "Please add your name and how to reach you or a quick note about your project.";
        err.hidden = false;
      }
      return;
    }
    if (err) err.hidden = true;

    const body = getBody() + (r ? `\n\nReply to: ${r}` : "");
    const subject = `New Inquiry: ${sel?.value || "Portfolio"} — from ${n}`;
    let delivered = false;
    const isHttp = location.protocol === "http:" || location.protocol === "https:";

    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending..."; }
    if (isHttp) {
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${CONFIG.email}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            _subject: subject,
            _template: "table",
            _captcha: "false",
            name: n,
            contact: r || "Not provided",
            service: sel?.value || "General",
            budget: budget?.value.trim() || "Flexible",
            message: m || "Inquiry via portfolio"
          })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && (data.success === true || data.success === "true")) delivered = true;
      } catch {
        delivered = false;
      }
    }
    if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Send to Tuhin ↗"; }

    if (out) out.hidden = false;
    if (delivered) {
      if (outTitle) outTitle.textContent = "Message sent straight to Tuhin!";
      if (outNote) outNote.textContent = "Thank you for reaching out — expect a reply within 24 hours, or tap WhatsApp to chat right away.";
    } else {
      if (outTitle) outTitle.textContent = "Ready to send directly";
      if (outNote) outNote.textContent = "Use Email App or WhatsApp below to deliver your pre-filled inquiry immediately.";
      if (!isHttp) window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  });
})();

/* =========================================================
   12. AURA SUITE INTERACTIVE PHONE MOCKUPS
   ========================================================= */
(() => {
  // Smooth 3D pointer tilt on Aura phone mockups
  if (!window.matchMedia("(pointer: coarse)").matches) {
    $$("[data-aura-phone]").forEach(phone => {
      const stage = phone.closest(".phone-stage") || phone;
      stage.addEventListener("pointermove", e => {
        const r = stage.getBoundingClientRect();
        const px = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const py = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        phone.style.animation = "none";
        phone.style.transform = `rotateY(${(px * 11).toFixed(2)}deg) rotateX(${(-py * 9).toFixed(2)}deg) translateY(-6px)`;
      });
      stage.addEventListener("pointerleave", () => {
        phone.style.transform = "";
        phone.style.animation = "";
      });
    });
  }

  // Aura Widgets theme swatch switcher + daily counter tap
  const widgetUI = $(".aura-widgets-ui");
  if (widgetUI) {
    $$(".aw-swatch", widgetUI).forEach(btn => {
      btn.addEventListener("click", () => {
        widgetUI.dataset.widgetTheme = btn.dataset.wt;
        $$(".aw-swatch", widgetUI).forEach(b => b.classList.toggle("is-on", b === btn));
      });
    });
  }
  const counterBtn = $("#awCounterBtn");
  const countVal = $("#awCountVal");
  const countBar = $("#awCountBar");
  if (counterBtn && countVal && countBar) {
    let count = 6;
    counterBtn.addEventListener("click", () => {
      count = count >= 8 ? 1 : count + 1;
      countVal.textContent = count;
      countBar.style.width = `${Math.round((count / 8) * 100)}%`;
    });
  }

  // Aura Notify inbox filter tabs
  const notifyUI = $(".aura-notify-ui");
  if (notifyUI) {
    const tabs = $$(".an-tab", notifyUI);
    const rows = $$(".an-row", notifyUI);
    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const cat = tab.dataset.nf;
        tabs.forEach(t => t.classList.toggle("is-on", t === tab));
        rows.forEach(r => r.classList.toggle("is-hidden", cat !== "all" && r.dataset.ncat !== cat));
      });
    });
  }
})();
