/* reveal.js — scroll reveal + contact form */

/* ── Scroll reveal ── */
const revObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in'), i * 80);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.rev').forEach(el => revObserver.observe(el));

/* ── Contact form ── */
(function(){
  emailjs.init("ctXQKv1X7v-QH79Zj"); // 
})();

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const btn = document.querySelector('.btn-send');
  const originalText = btn.textContent;

  emailjs.sendForm(
    "service_90xzimo",   
    "template_2p2we0c",  
    this
  ).then(() => {
    btn.textContent = "✓ Sent!";
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      contactForm.reset();
    }, 3000);

  }).catch((error) => {
    alert("Error ❌");
    console.log(error);
  });
});
