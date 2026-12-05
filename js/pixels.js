/* =====================================================================
   GREEN PIXEL EFFECT
   - Mouse over blank space -> lime pixels light up and fade (trail).
   - Over text, buttons, cards, images and video it stays off.
   - Touch: a tap spawns a short pixel ripple.
   - Also drives the "pixel wall" dividers between sections.
   ===================================================================== */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CELL = 26;            // pixel size in CSS px — change for bigger/smaller pixels
  const RADIUS = 3;           // how many cells around the cursor light up
  const FADE = 0.0016;        // fade speed (per ms)
  const canvas = document.getElementById('pixels');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, cols, rows, dpr, cells;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / CELL); rows = Math.ceil(h / CELL);
    cells = new Float32Array(cols * rows);
  }
  resize(); window.addEventListener('resize', resize);

  // anything matching this is "content": no pixels over it
  const SOLID = 'a, button, img, video, input, textarea, h1, h2, h3, h4, p, li, .card, .course, .ccard, .glass, .chip, .clapper, .strip__film, .about__portrait, .contact__blob, .lightbox, .nav, .menu, .preloader, [data-solid]';
  const isBlank = (x, y) => {
    const el = document.elementFromPoint(x, y);
    if (!el) return true;
    return !el.closest(SOLID);
  };

  let last = 0;
  function light(x, y, strength, radius) {
    const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
    for (let j = -radius; j <= radius; j++) for (let i = -radius; i <= radius; i++) {
      const gx = cx + i, gy = cy + j;
      if (gx < 0 || gy < 0 || gx >= cols || gy >= rows) continue;
      const d = Math.hypot(i, j); if (d > radius + 0.3) continue;
      if (Math.random() > 0.78 - d * 0.08) continue;
      const v = strength * (1 - d / (radius + 1)) * (0.35 + Math.random() * 0.65);
      const k = gy * cols + gx; cells[k] = Math.max(cells[k], v);
    }
  }

  if (!reduce) {
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now(); if (now - last < 16) return; last = now;
      if (document.body.classList.contains('is-loading')) return;
      if (isBlank(e.clientX, e.clientY)) light(e.clientX, e.clientY, 0.75, RADIUS);
    }, { passive: true });
    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch') return;
      if (!isBlank(e.clientX, e.clientY)) return;
      let r = 0; const x = e.clientX, y = e.clientY;
      const ripple = () => { light(x, y, 0.7, r); r++; if (r < 6) setTimeout(ripple, 40); };
      ripple();
    }, { passive: true });
  }

  let prev = performance.now();
  function draw(now) {
    requestAnimationFrame(draw);
    const dt = now - prev; prev = now;
    ctx.clearRect(0, 0, w, h);
    let any = false;
    for (let k = 0; k < cells.length; k++) {
      let v = cells[k]; if (v <= 0) continue;
      any = true;
      v -= FADE * dt * (0.6 + Math.random() * 0.8); cells[k] = v;
      if (v <= 0) continue;
      const flick = Math.random() < 0.06 ? 0.4 : 1;
      ctx.fillStyle = 'rgba(242,251,18,' + Math.min(0.7, v * flick).toFixed(3) + ')';
      ctx.fillRect((k % cols) * CELL + 1, Math.floor(k / cols) * CELL + 1, CELL - 2, CELL - 2);
    }
    void any;
  }
  requestAnimationFrame(draw);

  /* ---------- pixel wall dividers (dissolve tied to scroll) ---------- */
  const walls = Array.from(document.querySelectorAll('.pixel-wall')).map((c) => ({ c, ctx: c.getContext('2d'), seed: [] }));
  function sizeWalls() {
    walls.forEach((wl) => {
      const r = wl.c.getBoundingClientRect(); const d = Math.min(window.devicePixelRatio || 1, 2);
      wl.c.width = r.width * d; wl.c.height = r.height * d; wl.ctx.setTransform(d, 0, 0, d, 0, 0);
      wl.W = r.width; wl.H = r.height; wl.cs = Math.max(18, Math.round(r.width / 60));
      wl.cols = Math.ceil(wl.W / wl.cs); wl.rows = Math.ceil(wl.H / wl.cs);
      wl.seed = Array.from({ length: wl.cols * wl.rows }, () => Math.random());
    });
  }
  sizeWalls(); window.addEventListener('resize', sizeWalls);
  function drawWalls() {
    requestAnimationFrame(drawWalls);
    walls.forEach((wl) => {
      const r = wl.c.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      // p: 0 when divider enters bottom, 1 when it leaves top
      const p = 1 - (r.top + r.height) / (window.innerHeight + r.height);
      const ctx2 = wl.ctx; ctx2.clearRect(0, 0, wl.W, wl.H);
      for (let k = 0; k < wl.seed.length; k++) {
        const x = k % wl.cols, y = Math.floor(k / wl.cols);
        const s = wl.seed[k];
        // band that sweeps from top to bottom as you scroll
        const band = 1 - Math.abs((y / wl.rows) - (p * 1.6 - 0.3)) * 3.2;
        const a = Math.max(0, band) * (s > 0.35 ? 1 : 0.25);
        if (a <= 0.02) continue;
        ctx2.fillStyle = 'rgba(242,251,18,' + (a * (0.35 + s * 0.65)).toFixed(3) + ')';
        ctx2.fillRect(x * wl.cs + 1, y * wl.cs + 1, wl.cs - 2, wl.cs - 2);
      }
    });
  }
  if (walls.length) requestAnimationFrame(drawWalls);
})();
