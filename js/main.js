/* ===========================================
   GUIDEV — Portfolio Main JavaScript
=========================================== */

/* ---- Loading Screen ---- */
window.addEventListener('load', () => {
  const loader = document.getElementById('loading-screen');
  setTimeout(() => loader.classList.add('hidden'), 1800);
});

/* ---- Custom Cursor ---- */
const cursor   = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', e => {
  cursor.style.left   = e.clientX + 'px';
  cursor.style.top    = e.clientY + 'px';
  follower.style.left = e.clientX + 'px';
  follower.style.top  = e.clientY + 'px';
});

document.querySelectorAll('a, button, .skill-card, .project-card, .contact-card, .cert-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform    = 'translate(-50%,-50%) scale(1.8)';
    follower.style.width      = '50px';
    follower.style.height     = '50px';
    follower.style.borderColor = 'rgba(59,130,246,.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform    = 'translate(-50%,-50%) scale(1)';
    follower.style.width      = '36px';
    follower.style.height     = '36px';
    follower.style.borderColor = 'rgba(59,130,246,.5)';
  });
});

/* ---- Navbar scroll effect ---- */
const navbar  = document.getElementById('navbar');
const backTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  /* Glassmorphism on scroll */
  navbar.classList.toggle('scrolled', scrollY > 50);

  /* Back to top button */
  backTop.classList.toggle('visible', scrollY > 400);

  /* Active nav link */
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(sec => {
    const top    = sec.offsetTop - 100;
    const bottom = top + sec.offsetHeight;
    const link   = document.querySelector(`.nav-link[href="#${sec.id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < bottom);
  });
});

/* ---- Mobile menu ---- */
const menuBtn  = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    menuBtn.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ---- Back to top ---- */
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---- Typing effect ---- */
const typingEl  = document.getElementById('typing-text');
const phrases   = [
  'Front-End Developer',
  'Estudante de Tecnologia',
  'Futuro Full Stack Developer'
];
let phraseIdx = 0;
let charIdx   = 0;
let deleting  = false;
let pauseTime = 0;

function typeLoop() {
  const current = phrases[phraseIdx];

  if (!deleting) {
    typingEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting  = true;
      pauseTime = 1600;
    }
  } else {
    typingEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting  = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      pauseTime = 400;
    }
  }

  const speed = deleting ? 60 : 90;
  if (pauseTime > 0) {
    const p = pauseTime;
    pauseTime = 0;
    setTimeout(typeLoop, p);
  } else {
    setTimeout(typeLoop, speed);
  }
}

typeLoop();

/* ---- Scroll Reveal ---- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      /* Stagger delay for grid children */
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((el, idx) => { if (el === entry.target) delay = idx * 80; });
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---- Skill bars ---- */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar').forEach(bar => {
        const fill  = bar.querySelector('.skill-fill');
        const width = bar.getAttribute('data-width');
        setTimeout(() => { fill.style.width = width + '%'; }, 300);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.getElementById('skills');
if (skillsSection) skillObserver.observe(skillsSection);

/* ---- Particles.js ---- */
if (typeof particlesJS !== 'undefined') {
  particlesJS('particles-js', {
    particles: {
      number:    { value: 60, density: { enable: true, value_area: 900 } },
      color:     { value: '#3B82F6' },
      shape:     { type: 'circle' },
      opacity:   { value: 0.35, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1 } },
      size:      { value: 3, random: true },
      line_linked: { enable: true, distance: 130, color: '#3B82F6', opacity: 0.15, width: 1 },
      move: {
        enable: true, speed: 1.2, direction: 'none',
        random: true, straight: false, out_mode: 'out'
      }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'grab' },
        onclick: { enable: true, mode: 'push' }
      },
      modes: {
        grab:  { distance: 160, line_linked: { opacity: 0.5 } },
        push:  { particles_nb: 3 }
      }
    },
    retina_detect: true
  });
}

/* ---- Smooth anchor scroll ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ---- Stats counter animation ---- */
function animateCounter(el, end, duration = 1500) {
  let start = 0;
  const step = end / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= end) { start = end; clearInterval(timer); }
    el.textContent = Math.floor(start) + (el.dataset.suffix || '');
  }, 16);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(el => {
        const val = parseInt(el.textContent);
        const suffix = el.textContent.replace(/[0-9]/g, '');
        el.dataset.suffix = suffix;
        animateCounter(el, val);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const sobreStats = document.querySelector('.sobre-stats');
if (sobreStats) statsObserver.observe(sobreStats);
