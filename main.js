import './style.css';

/* ============================================================
   MOBILE NAV
   ============================================================ */
const burger = document.querySelector('.nav-burger');
const navLinks = document.querySelector('.nav-links');

burger?.addEventListener('click', () => navLinks?.classList.toggle('open'));

navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks?.classList.remove('open'));
});

/* ============================================================
   RANDOM SNAP — JAGGED BACKGROUND SHAPES
   Simulates 12 fps stop-motion random position snapping
   ============================================================ */
const cyanJag = document.querySelector('.cyan-jag');
const limeJag = document.querySelector('.lime-jag');

function snapJagged() {
  if (cyanJag) {
    const tx = (Math.random() * 30 - 15);
    const ty = (Math.random() * 30 - 15);
    const r  = (Math.random() * 14 - 7);
    cyanJag.style.transform = `translate(${tx}px, ${ty}px) rotate(${r}deg)`;
  }
  if (limeJag) {
    const tx = (Math.random() * 40 - 20);
    const ty = (Math.random() * 40 - 20);
    const r  = (Math.random() * 18 - 9);
    const s  = 1 + Math.random() * 0.08;
    limeJag.style.transform = `translate(${tx}px, ${ty}px) rotate(${r}deg) scale(${s})`;
  }
}

setInterval(snapJagged, 1000 / 12);

/* ============================================================
   FLOATERS — CONTINUOUS ROTATION + FLOAT
   Every floater gets a random duration + delay, steps-based
   ============================================================ */
document.querySelectorAll('.floater').forEach((el, i) => {
  const dur = 5 + Math.random() * 4;
  const delay = i * 0.4;
  el.style.animation = `floater-spin ${dur}s ${delay}s infinite steps(14, end)`;
});

/* Inject floater keyframes dynamically */
const floaterStyle = document.createElement('style');
floaterStyle.textContent = `
  @keyframes floater-spin {
    0%   { transform: translateY(0) rotate(0deg); }
    25%  { transform: translateY(-18px) rotate(8deg); }
    50%  { transform: translateY(0) rotate(16deg); }
    75%  { transform: translateY(18px) rotate(8deg); }
    100% { transform: translateY(0) rotate(0deg); }
  }
`;
document.head.appendChild(floaterStyle);

/* ============================================================
   STAT COUNTER — ANIMATES ON SCROLL INTO VIEW
   ============================================================ */
const statNums = document.querySelectorAll('.stat-num');
let statsDone = false;

function animateStats() {
  if (statsDone) return;
  const section = document.querySelector('.about');
  if (!section) return;
  const rect = section.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.8) {
    statsDone = true;
    statNums.forEach(el => {
      const target = +el.dataset.target;
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 30));
      const id = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(id); }
        el.textContent = current + '+';
      }, 50);
    });
  }
}

window.addEventListener('scroll', animateStats, { passive: true });

/* ============================================================
   SKILL BARS — TRIGGER FILL ON SCROLL
   ============================================================ */
const skillFills = document.querySelectorAll('.skill-fill');
let skillsDone = false;

function triggerSkills() {
  if (skillsDone) return;
  const section = document.querySelector('.skills');
  if (!section) return;
  const rect = section.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.75) {
    skillsDone = true;
    // Reset width to 0 first so animation plays
    skillFills.forEach(f => {
      f.style.width = '0';
      // Force reflow
      void f.offsetWidth;
      // Now set the CSS variable-driven width
      f.style.animation = 'none';
      void f.offsetWidth;
      f.style.animation = '';
    });
  }
}

window.addEventListener('scroll', triggerSkills, { passive: true });

/* ============================================================
   CONTACT FORM — FEEDBACK ON SUBMIT
   ============================================================ */
const form = document.getElementById('contactForm');

form?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('.submit-btn');
  if (!btn) return;

  const orig = btn.textContent;
  btn.textContent = 'SENT ✓';
  btn.style.background = 'var(--lime)';
  btn.style.color = 'var(--black)';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = orig;
    btn.style.background = '';
    btn.style.color = '';
    btn.disabled = false;
    form.reset();
  }, 2500);
});

/* ============================================================
   SMOOTH-JERKY SCROLL ON NAV LINKS
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;

    const from = window.pageYOffset;
    const to = target.offsetTop - 70;
    const dist = to - from;
    const duration = 800;
    let start = null;

    function step(ts) {
      if (!start) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      // Stepped easing — 10 frames
      const stepped = Math.floor(progress * 10) / 10;
      const ease = stepped * stepped * (3 - 2 * stepped);

      window.scrollTo(0, from + dist * ease);

      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  });
});

/* ============================================================
   PARALLAX ON BLOBS / FLOATERS — MOUSE MOVE
   ============================================================ */
let ticking = false;

document.addEventListener('mousemove', e => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const cx = (e.clientX / window.innerWidth - 0.5) * 2;
    const cy = (e.clientY / window.innerHeight - 0.5) * 2;
    document.querySelectorAll('.floater').forEach((el, i) => {
      const speed = 6 + (i % 4) * 3;
      const base = el.style.transform || '';
      // Only add translate on top of existing animation
      el.style.marginLeft = `${cx * speed}px`;
      el.style.marginTop  = `${cy * speed}px`;
    });
    ticking = false;
  });
});
