/* skills.js — orbital skill balls with drag & physics */

(function initSkillBalls() {

  /* ── Data ── */
  const skillDefs = [
    // center
    { label: 'React',      color: '#61dafb', r: 44 },
    // ring 1 — inner
    { label: 'Node.js',    color: '#68d391', r: 38 },
    { label: 'TypeScript', color: '#3178c6', r: 38 },
    { label: 'Python',     color: '#f6ad55', r: 38 },
    { label: 'Next.js',    color: '#e2e8f0', r: 36 },
    { label: 'MongoDB',    color: '#4db33d', r: 36 },
    { label: 'Docker',     color: '#0db7ed', r: 36 },
    // ring 2 — middle
    { label: 'Express',    color: '#90cdf4', r: 33 },
    { label: 'PostgreSQL', color: '#336791', r: 33 },
    { label: 'Redis',      color: '#dc382d', r: 33 },
    { label: 'AWS',        color: '#f6ad55', r: 33 },
    { label: 'GraphQL',    color: '#e535ab', r: 33 },
    { label: 'Git',        color: '#f05032', r: 32 },
    { label: 'Tailwind',   color: '#38bdf8', r: 32 },
    { label: 'Redux',      color: '#764abc', r: 32 },
    // ring 3 — outer
    { label: 'Kubernetes', color: '#326ce5', r: 29 },
    { label: 'Firebase',   color: '#ffca28', r: 29 },
    { label: 'MySQL',      color: '#4479a1', r: 29 },
    { label: 'Linux',      color: '#fcc624', r: 29 },
    { label: 'OpenAI',     color: '#b794f4', r: 29 },
    { label: 'LangChain',  color: '#68d391', r: 28 },
    { label: 'Django',     color: '#2bbc8a', r: 28 },
    { label: 'Nginx',      color: '#009639', r: 28 },
  ];

  /* rings: idx = indexes into skillDefs */
  const rings = [
    { idx: [0],                          rad: 0,    spd: 0,     dir:  1 },
    { idx: [1, 2, 3, 4, 5, 6],           rad: null, spd: 0.008, dir:  1 },
    { idx: [7, 8, 9, 10, 11, 12, 13,14], rad: null, spd: 0.005, dir: -1 },
    { idx: [15,16,17,18,19,20,21,22],    rad: null, spd: 0.003, dir:  1 },
  ];

  /* ── Canvas setup ── */
  const wrap   = document.getElementById('skills-canvas-wrap');
  const canvas = document.getElementById('skills-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, CX, CY, time = 0;
  const balls = [];

  function resize() {
    W = wrap.offsetWidth;
    H = wrap.offsetHeight;
    canvas.width  = W * devicePixelRatio;
    canvas.height = H * devicePixelRatio;
    canvas.style.width  = W + 'px';
    canvas.style.height = H + 'px';
    ctx.scale(devicePixelRatio, devicePixelRatio);
    CX = W / 2;
    CY = H / 2;
    const m = Math.min(W, H);
    rings[1].rad = m * 0.185;
    rings[2].rad = m * 0.335;
    rings[3].rad = m * 0.475;
    balls.forEach(b => { if (!b.dragging) b.snap(); });
  }

  /* ── Colour helpers ── */
  function hexRgb(h) {
    const n = parseInt(h.replace('#',''), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function lighten(h, a) {
    const [r,g,b] = hexRgb(h);
    return `rgb(${Math.min(255,r+Math.round(255*a))},${Math.min(255,g+Math.round(255*a))},${Math.min(255,b+Math.round(255*a))})`;
  }
  function darken(h, a) {
    const [r,g,b] = hexRgb(h);
    return `rgb(${Math.max(0,r-Math.round(255*a))},${Math.max(0,g-Math.round(255*a))},${Math.max(0,b-Math.round(255*a))})`;
  }
  function rgba(h, a) {
    const [r,g,b] = hexRgb(h);
    return `rgba(${r},${g},${b},${a})`;
  }

  /* ── Ball class ── */
  class Ball {
    constructor(def, ringIdx, posInRing, total) {
      this.def       = def;
      this.r         = def.r;
      this.ringIdx   = ringIdx;
      this.angle     = (posInRing / total) * Math.PI * 2;
      this.x         = CX;
      this.y         = CY;
      this.vx        = 0;
      this.vy        = 0;
      this.dragging  = false;
      this.shimmer   = Math.random() * Math.PI * 2;
      this.scale     = 0.01;
      this.free      = false;
      this.freeTimer = 0;
      this.hovered   = false;
    }

    orbitPos() {
      const ring = rings[this.ringIdx];
      return {
        x: CX + Math.cos(this.angle) * ring.rad,
        y: CY + Math.sin(this.angle) * ring.rad,
      };
    }

    snap() {
      const p = this.orbitPos();
      this.x = p.x;
      this.y = p.y;
    }

    update() {
      // pop-in
      if (this.scale < 1) this.scale = Math.min(1, this.scale + 0.04);
      this.shimmer += 0.035;
      if (this.dragging) return;

      if (this.free) {
        // gravitational pull back to orbit position
        this.freeTimer++;
        const p    = this.orbitPos();
        const pull = 0.018;
        this.vx += (p.x - this.x) * pull;
        this.vy += (p.y - this.y) * pull;
        this.vx *= 0.92;
        this.vy *= 0.92;
        this.x  += this.vx;
        this.y  += this.vy;
        // wall bounce
        if (this.x - this.r < 0)  { this.x = this.r;   this.vx *= -0.6; }
        if (this.x + this.r > W)  { this.x = W - this.r; this.vx *= -0.6; }
        if (this.y - this.r < 0)  { this.y = this.r;   this.vy *= -0.6; }
        if (this.y + this.r > H)  { this.y = H - this.r; this.vy *= -0.6; }
        // snap when close enough
        if (Math.hypot(this.x - p.x, this.y - p.y) < 3 && this.freeTimer > 60) {
          this.free = false;
        }
        return;
      }

      // Normal circular orbit
      const ring  = rings[this.ringIdx];
      this.angle += ring.spd * ring.dir;
      const p     = this.orbitPos();
      this.x      = p.x;
      this.y      = p.y;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale, this.scale);
      const R = this.r * (this.hovered ? 1.15 : 1);

      // glow
      ctx.shadowColor = rgba(this.def.color, 0.55);
      ctx.shadowBlur  = this.hovered ? 28 : 16;

      // sphere gradient
      const g = ctx.createRadialGradient(-R*0.3, -R*0.32, R*0.04, 0, 0, R);
      g.addColorStop(0,   lighten(this.def.color, 0.45));
      g.addColorStop(0.5, this.def.color);
      g.addColorStop(1,   darken(this.def.color, 0.42));
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.fillStyle = g; ctx.fill();

      // specular shimmer
      ctx.shadowBlur = 0;
      const sa = 0.18 + 0.14 * Math.sin(this.shimmer) + 0.28;
      const sg = ctx.createRadialGradient(-R*0.3, -R*0.35, 0, -R*0.1, -R*0.1, R*0.58);
      sg.addColorStop(0, `rgba(255,255,255,${sa})`);
      sg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.fillStyle = sg; ctx.fill();

      // rim
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.strokeStyle = this.hovered ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.15)';
      ctx.lineWidth   = this.hovered ? 2 : 1;
      ctx.stroke();

      // label
      const fs = Math.max(9, Math.min(12, R * 0.33));
      ctx.font         = `bold ${fs}px "Fira Code", monospace`;
      ctx.fillStyle    = '#fff';
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor  = 'rgba(0,0,0,.8)';
      ctx.shadowBlur   = 5;
      ctx.fillText(this.def.label, 0, 0);

      ctx.restore();
    }
  }

  /* ── Draw helpers ── */
  function drawOrbits() {
    rings.forEach((ring, i) => {
      if (ring.rad === 0) return;
      ctx.save();
      ctx.beginPath(); ctx.arc(CX, CY, ring.rad, 0, Math.PI * 2);
      ctx.strokeStyle = i === 1 ? 'rgba(0,230,200,.12)'
                      : i === 2 ? 'rgba(104,211,145,.10)'
                      :           'rgba(246,173,85,.08)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    });
  }

  function drawConnectors() {
    balls.forEach(b => {
      if (b.ringIdx === 0 || b.free) return;
      ctx.save();
      ctx.beginPath(); ctx.moveTo(CX, CY); ctx.lineTo(b.x, b.y);
      const gr = ctx.createLinearGradient(CX, CY, b.x, b.y);
      gr.addColorStop(0, 'rgba(0,230,200,0)');
      gr.addColorStop(1, rgba(b.def.color, 0.18));
      ctx.strokeStyle = gr;
      ctx.lineWidth   = 0.6;
      ctx.stroke();
      ctx.restore();
    });
  }

  function drawCore() {
    const pulse = 0.5 + 0.5 * Math.sin(time * 0.05);
    ctx.save();
    ctx.beginPath(); ctx.arc(CX, CY, 24 + pulse * 8, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(0,230,200,${0.08 + pulse * 0.07})`;
    ctx.lineWidth   = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(CX, CY, 16, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0,230,200,.25)';
    ctx.lineWidth   = 1; ctx.stroke();
    ctx.restore();
  }

  /* ── Main loop ── */
  function loop() {
    ctx.clearRect(0, 0, W, H);
    time++;

    // subtle grid
    ctx.save();
    ctx.strokeStyle = 'rgba(0,230,200,.04)';
    ctx.lineWidth   = 0.5;
    for (let x = 0; x < W; x += 44) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 44) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    ctx.restore();

    drawOrbits();
    drawCore();
    drawConnectors();
    balls.forEach(b => { b.update(); b.draw(); });
    requestAnimationFrame(loop);
  }

  /* ── Drag interaction ── */
  let dragged = null, offX = 0, offY = 0;
  let lastVX = 0, lastVY = 0, lastMX = 0, lastMY = 0;

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const src  = e.touches ? e.touches[0] : e;
    return { x: src.clientX - rect.left, y: src.clientY - rect.top };
  }

  function onDown(e) {
    const { x, y } = getPos(e);
    for (let i = balls.length - 1; i >= 0; i--) {
      const b = balls[i];
      if (Math.hypot(x - b.x, y - b.y) < b.r * 1.2) {
        dragged = b;
        b.dragging = true;
        b.free     = false;
        offX   = x - b.x;
        offY   = y - b.y;
        lastMX = x; lastMY = y;
        lastVX = 0; lastVY = 0;
        e.preventDefault();
        break;
      }
    }
  }

  function onMove(e) {
    if (!dragged) {
      const { x, y } = getPos(e);
      balls.forEach(b => {
        b.hovered = Math.hypot(x - b.x, y - b.y) < b.r * 1.1;
      });
      canvas.style.cursor = balls.some(b => b.hovered) ? 'grab' : 'default';
      return;
    }
    e.preventDefault();
    const { x, y } = getPos(e);
    lastVX = x - lastMX; lastVY = y - lastMY;
    lastMX = x; lastMY = y;
    dragged.x     = x - offX;
    dragged.y     = y - offY;
    dragged.angle = Math.atan2(dragged.y - CY, dragged.x - CX);
  }

  function onUp() {
    if (!dragged) return;
    dragged.vx        = lastVX * 1.4;
    dragged.vy        = lastVY * 1.4;
    dragged.free      = true;
    dragged.freeTimer = 0;
    dragged.dragging  = false;
    dragged = null;
  }

  canvas.addEventListener('mousedown',  onDown);
  canvas.addEventListener('mousemove',  onMove);
  canvas.addEventListener('mouseup',    onUp);
  window .addEventListener('mouseup',   onUp);
  canvas.addEventListener('touchstart', onDown, { passive: false });
  canvas.addEventListener('touchmove',  onMove, { passive: false });
  canvas.addEventListener('touchend',   onUp);

  /* ── Build & init ── */
  function buildBalls() {
    balls.length = 0;
    rings.forEach((ring, ri) => {
      ring.idx.forEach((si, pi) => {
        if (si >= skillDefs.length) return;
        const b = new Ball(skillDefs[si], ri, pi, ring.idx.length);
        b.snap();
        balls.push(b);
      });
    });
  }

  resize();
  buildBalls();
  loop();
  window.addEventListener('resize', resize);

})();
