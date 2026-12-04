/* =========================================================
   TUHIN MANDAL — BUILD FOR YOU  ·  build-for-you.js
   Mobile navigation + interactive chrome & champagne flow-contour background
   ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   1. NAV: mobile toggle
   ========================================================= */
(() => {
  const toggle = $("#navToggle");
  const links = $("#navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$("a", links).forEach(a =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
})();

/* =========================================================
   2. BACKGROUND ANIMATION: Morphing Topographic Ribbons +
      Kinetic Constellation & Interactive Ripples
   ========================================================= */
(() => {
  const canvas = $("#buildCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let W = 0;
  let H = 0;
  let dpr = 1;
  let nodes = [];
  let pulses = [];
  let rafId = 0;

  const pointer = {
    x: -9999,
    y: -9999,
    tx: -9999,
    ty: -9999,
    active: false
  };

  function seedNodes() {
    const count = Math.min(48, Math.max(24, Math.floor((W * H) / 34000)));
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: 1.2 + Math.random() * 1.9,
      phase: Math.random() * Math.PI * 2,
      warm: i % 4 === 0, // champagne accent (--beige: #d6cdb9)
      diamond: i % 5 === 0
    }));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedNodes();
  }

  function addPulse(x, y) {
    pulses.push({ x, y, r: 6, maxR: Math.max(W, H) * 0.42, alpha: 0.55 });
    if (pulses.length > 6) pulses.shift();
  }

  function drawRibbons(t) {
    const lines = 15;
    const steps = 64;
    const stepX = W / steps;
    const baseSpread = H * 0.68;
    const startY = H * 0.16;

    for (let l = 0; l < lines; l++) {
      const ratio = l / (lines - 1);
      const yAnchor = startY + ratio * baseSpread;
      const isWarm = l % 3 === 1;

      ctx.beginPath();
      for (let s = 0; s <= steps; s++) {
        const x = s * stepX;
        const nx = x / W;

        // Multi-harmonic organic wave field
        const w1 = Math.sin(nx * 5.2 + t * 0.55 + l * 0.34) * 34;
        const w2 = Math.cos(nx * 9.6 - t * 0.38 + l * 0.62) * 16;
        const w3 = Math.sin(nx * 2.4 + t * 0.25 - ratio * 2.5) * 26;

        let y = yAnchor + w1 + w2 + w3;

        // Cursor gravitational lift
        if (pointer.active) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist2 = dx * dx + dy * dy;
          const radius = 210;
          if (dist2 < radius * radius) {
            const dist = Math.sqrt(dist2);
            const force = Math.pow(1 - dist / radius, 2);
            const dir = dy >= 0 ? 1 : -1;
            y += dir * force * 38 + Math.sin(dist * 0.05 - t * 3) * force * 7;
          }
        }

        // Expanding click ripple perturbation
        for (const p of pulses) {
          const dx = x - p.x;
          const dy = y - p.y;
          const dist = Math.hypot(dx, dy);
          const band = Math.abs(dist - p.r);
          if (band < 70) {
            const crest = (1 - band / 70) * p.alpha;
            y += Math.sin((dist - p.r) * 0.09) * crest * 34;
          }
        }

        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      const depthAlpha = 0.055 + Math.sin(ratio * Math.PI) * 0.11;
      ctx.strokeStyle = isWarm
        ? `rgba(214, 205, 185, ${depthAlpha.toFixed(3)})`
        : `rgba(205, 210, 220, ${(depthAlpha * 0.85).toFixed(3)})`;
      ctx.lineWidth = isWarm ? 1.15 : 0.9;
      ctx.stroke();
    }
  }

  function drawNodes(t) {
    const linkDist = Math.min(165, Math.max(105, W * 0.11));
    const linkDist2 = linkDist * linkDist;

    for (const n of nodes) {
      // Gentle flow-field drift
      const angle = Math.sin(n.x * 0.0025 + t * 0.2) + Math.cos(n.y * 0.0025 - t * 0.18);
      n.vx += Math.cos(angle) * 0.006;
      n.vy += Math.sin(angle) * 0.006;

      if (pointer.active) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 240 * 240 && d2 > 4) {
          const d = Math.sqrt(d2);
          // Subtle tangential swirl around cursor
          const swirl = (1 - d / 240) * 0.045;
          n.vx += (-dy / d) * swirl + (dx / d) * swirl * 0.25;
          n.vy += (dx / d) * swirl + (dy / d) * swirl * 0.25;
        }
      }

      n.vx *= 0.985;
      n.vy *= 0.985;
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < -20) n.x = W + 20;
      else if (n.x > W + 20) n.x = -20;
      if (n.y < -20) n.y = H + 20;
      else if (n.y > H + 20) n.y = -20;
    }

    // Constellation links
    ctx.lineWidth = 0.75;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < linkDist2) {
          const alpha = (1 - Math.sqrt(d2) / linkDist) * 0.17;
          ctx.strokeStyle = (a.warm || b.warm)
            ? `rgba(214, 205, 185, ${alpha.toFixed(3)})`
            : `rgba(237, 237, 238, ${(alpha * 0.75).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Connect nearby nodes lightly to cursor
      if (pointer.active) {
        const dx = a.x - pointer.x;
        const dy = a.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 170 * 170) {
          const alpha = (1 - Math.sqrt(d2) / 170) * 0.26;
          ctx.strokeStyle = `rgba(214, 205, 185, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
    }

    // Draw particles & orbital halos
    for (const n of nodes) {
      const twinkle = 0.45 + 0.45 * Math.sin(t * 1.6 + n.phase);
      const fill = n.warm
        ? `rgba(214, 205, 185, ${twinkle.toFixed(3)})`
        : `rgba(237, 237, 238, ${(twinkle * 0.8).toFixed(3)})`;

      ctx.fillStyle = fill;
      if (n.diamond) {
        ctx.save();
        ctx.translate(n.x, n.y);
        ctx.rotate(t * 0.4 + n.phase);
        const s = n.r * 1.45;
        ctx.fillRect(-s * 0.5, -s * 0.5, s, s);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (n.warm && twinkle > 0.78) {
        ctx.strokeStyle = `rgba(214, 205, 185, ${((twinkle - 0.78) * 1.1).toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 3.4, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  function drawPulses() {
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.r += 4.2;
      p.alpha *= 0.968;

      if (p.alpha < 0.015 || p.r > p.maxR) {
        pulses.splice(i, 1);
        continue;
      }

      ctx.strokeStyle = `rgba(214, 205, 185, ${p.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.stroke();

      if (p.r > 26) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${(p.alpha * 0.45).toFixed(3)})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r - 22, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  function drawCursorGlow() {
    if (!pointer.active) return;
    const g = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 160);
    g.addColorStop(0, "rgba(214, 205, 185, 0.08)");
    g.addColorStop(0.5, "rgba(170, 176, 189, 0.03)");
    g.addColorStop(1, "rgba(5, 5, 6, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(pointer.x, pointer.y, 160, 0, Math.PI * 2);
    ctx.fill();
  }

  function frame(now) {
    const t = now * 0.001;
    if (pointer.active) {
      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;
    }

    ctx.clearRect(0, 0, W, H);
    drawCursorGlow();
    drawRibbons(t);
    drawNodes(t);
    drawPulses();

    if (!reduceMotion) rafId = requestAnimationFrame(frame);
  }

  const updatePointer = (x, y) => {
    if (!pointer.active) {
      pointer.x = x;
      pointer.y = y;
    }
    pointer.tx = x;
    pointer.ty = y;
    pointer.active = true;
  };

  window.addEventListener("pointermove", e => updatePointer(e.clientX, e.clientY), { passive: true });
  window.addEventListener("pointerdown", e => {
    if (e.target.closest("a, button")) return;
    updatePointer(e.clientX, e.clientY);
    if (!reduceMotion) addPulse(e.clientX, e.clientY);
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => {
    pointer.active = false;
  });

  document.addEventListener("visibilitychange", () => {
    if (reduceMotion) return;
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      rafId = requestAnimationFrame(frame);
    }
  });

  let rt;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      resize();
      if (reduceMotion) frame(performance.now());
    }, 150);
  });

  resize();
  if (reduceMotion) {
    frame(performance.now());
  } else {
    rafId = requestAnimationFrame(frame);
  }
})();

/* =========================================================
   3. SECTION REVEAL & 3D PREVIEW HOVER TILT
   ========================================================= */
(() => {
  const els = $$(".bfy-anim");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  }

  if (reduceMotion) return;

  $$(".bfy-media").forEach(wrap => {
    const frame = $(".bfy-frame", wrap);
    if (!frame) return;

    wrap.addEventListener("pointerenter", e => {
      if (e.pointerType === "touch") return;
      frame.style.transition = "transform .12s ease-out, border-color .45s ease, box-shadow .55s ease";
    });

    wrap.addEventListener("pointermove", e => {
      if (e.pointerType === "touch") return;
      const r = wrap.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      const rx = (-ny * 7).toFixed(2);
      const ry = (nx * 9).toFixed(2);
      frame.style.transform = `translateY(-10px) scale(1.015) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });

    wrap.addEventListener("pointerleave", () => {
      frame.style.transition = "";
      frame.style.transform = "";
    });
  });
})();
