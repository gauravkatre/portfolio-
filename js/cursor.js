/* cursor.js — custom cursor + hover effects */

const cur  = document.getElementById('cur');
const curR = document.getElementById('curR');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top  = my + 'px';
});

(function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  curR.style.left = rx + 'px';
  curR.style.top  = ry + 'px';
  requestAnimationFrame(animateRing);
})();

// Enlarge cursor on interactive elements
document.querySelectorAll('a, button, .proj-card, .edu-card, .titem').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cur.classList.add('big');
    curR.classList.add('big');
  });
  el.addEventListener('mouseleave', () => {
    cur.classList.remove('big');
    curR.classList.remove('big');
  });
});
