/* hero.js — typewriter roles · code card · 3-D tilt · resume btn */

/* ══════════════════════════════════════
   1. TYPEWRITER — role badge
══════════════════════════════════════ */
(function typewriter() {
  const roles = [
    'Full Stack Engineer 🚀',
    'React & Node.js Dev ⚛️',
    'Cloud Architect ☁️',
    'Open Source Builder 🛠',
    'Problem Solver at Heart 🧠',
    'MERN Stack Enthusiast 💚',
  ];

  const el      = document.getElementById('twText');
  let ri        = 0;   // role index
  let ci        = 0;   // char index
  let deleting  = false;

  function tick() {
    const current = roles[ri];

    if (!deleting) {
      el.textContent = current.slice(0, ++ci);
      if (ci === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 55);
    } else {
      el.textContent = current.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, 28);
    }
  }

  tick();
})();


/* ══════════════════════════════════════
   2. CODE CARD — typewriter line-by-line
══════════════════════════════════════ */
(function codeCardTyper() {
  /* Each object renders one <span class="cline"> */
  const lines = [
    { html: `<span class="s-kw">const</span> <span class="s-fn">profile</span> <span class="s-op">=</span> <span class="s-op">{</span>` },
    { html: `  <span class="s-key">name</span><span class="s-op">:</span> <span class="s-str">'Gaurav Katre'</span><span class="s-op">,</span>` },
    { html: `  <span class="s-key">title</span><span class="s-op">:</span> <span class="s-str">'Full-Stack Engineer  | Problem Solver'</span><span class="s-op">,</span>` },
    { html: `  <span class="s-key">location</span><span class="s-op">:</span> <span class="s-str">'Nagpur, India 🇮🇳'</span><span class="s-op">,</span>` },
    { html: `  <span class="s-key">skills</span><span class="s-op">: [</span>` },
    { html: `    <span class="s-str">'React'</span><span class="s-op">,</span> <span class="s-str">'Express.js'</span><span class="s-op">,</span> <span class="s-str">'JavaScript'</span><span class="s-op">,</span>` },
    { html: `    <span class="s-str">'Node.js'</span><span class="s-op">,</span> <span class="s-str">'MongoDB'</span><span class="s-op">,</span> <span class="s-str">'MySQL'</span><span class="s-op">,</span>` },
    { html: `    <span class="s-str">'Docker'</span><span class="s-op">,</span> <span class="s-str">'AWS'</span><span class="s-op">,</span> <span class="s-str">'Flask'</span><span class="s-op">,</span> <span class="s-str">'Redis'</span>` },
    { html: `  <span class="s-op">],</span>` },
    { html: `  <span class="s-key">hardWorker</span><span class="s-op">:</ span> <span class="s-bool">true</span><span class="s-op">,</span> ` },
    { html: `  <span class="s-key">QuickLearner</span><span class="s-op">:</ span> <span class="s-bool">true</span><span class="s-op">,</span> ` },
    { html: `  <span class="s-key">problemSolver</span><span class="s-op">:</span> <span class="s-bool">true</span><span class="s-op">,</span>` },
    
    { html: `  <span class="s-key">hireable</span><span class="s-op">:</span> <span class="s-kw">function</span><span class="s-op">() {</span>` },
    { html: `    <span class="s-kw">return</span> <span class="s-op">(</span>` },
    { html: `      <span class="s-this">this</span><span class="s-op">.</span><span class="s-prop">hardWorker</span> <span class="s-op">&&</span>` },
    { html: `      <span class="s-this">this</span><span class="s-op">.</span><span class="s-prop">problemSolver</span> <span class="s-op">&&</span>` },
    { html: `      <span class="s-this">this</span><span class="s-op">.</span><span class="s-prop">skills</span><span class="s-op">.</span><span class="s-fn">length</span> <span class="s-op">>=</span> <span class="s-num">8</span> <span class="s-op">&&</span>` },
   
    { html: `    <span class="s-op">);</span>` },
    { html: `  <span class="s-op">}</span>` },
    { html: `<span class="s-op">};</span>` },
  ];

  const body = document.getElementById('codeBody');
  const nums = document.getElementById('lineNums');
  let i = 0;

  function addLine() {
    if (i >= lines.length) return;

    // code line
    const span = document.createElement('span');
    span.className  = 'cline';
    span.innerHTML  = lines[i].html;
    body.appendChild(span);

    // line number
    const num = document.createElement('div');
    num.textContent = i + 1;
    nums.appendChild(num);

    i++;
    setTimeout(addLine, 60 + Math.random() * 80);
  }

  setTimeout(addLine, 600);
})();


/* ══════════════════════════════════════
   3. CODE CARD — 3-D mouse tilt
══════════════════════════════════════ */
const codeCard = document.getElementById('codeCard');
if (codeCard) {
  codeCard.addEventListener('mousemove', e => {
    const r  = codeCard.getBoundingClientRect();
    const cx = r.left + r.width  / 2;
    const cy = r.top  + r.height / 2;
    const rotX = ((e.clientY - cy) / r.height) * -10;
    const rotY = ((e.clientX - cx) / r.width)  *  10;
    codeCard.style.transform =
      `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY - 2}deg) scale(1.02)`;
  });

  codeCard.addEventListener('mouseleave', () => {
    codeCard.style.transform =
      'perspective(1000px) rotateY(-4deg) rotateX(1.5deg)';
  });
}


/* ══════════════════════════════════════
   4. RESUME BUTTON
══════════════════════════════════════ */
const resumeBtn = document.getElementById('resumeBtn');
if (resumeBtn) {
  resumeBtn.addEventListener('click', e => {
    const resumeAvailable =true;
    if (!resumeAvailable) {
       e.preventDefault();
    // TODO: Replace with actual resume PDF path → window.open('assets/gaurav_katre_resume.pdf')
       alert('📄 Resume is not available at the moment!');
  }});
}
