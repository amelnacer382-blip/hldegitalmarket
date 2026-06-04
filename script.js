/* ===== HL MARKETING DIGITAL — MAIN SCRIPT ===== */

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

// ===== PARTICLE SYSTEM =====
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 40;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const dur = Math.random() * 15 + 10;
    const delay = Math.random() * 10;
    const opacity = Math.random() * 0.4 + 0.05;
    const isTeal = Math.random() > 0.6;
    p.style.cssText = `
      position:absolute;
      width:${size}px; height:${size}px;
      left:${x}%; top:${y}%;
      border-radius:50%;
      background:${isTeal ? '#3DBCAC' : '#1B2A6B'};
      opacity:${opacity};
      animation:particleFloat ${dur}s ${delay}s ease-in-out infinite;
    `;
    container.appendChild(p);
  }
  if (!document.getElementById('particle-style')) {
    const s = document.createElement('style');
    s.id = 'particle-style';
    s.textContent = `
      @keyframes particleFloat {
        0%,100% { transform: translateY(0) scale(1); opacity: inherit; }
        33% { transform: translateY(-20px) scale(1.1); }
        66% { transform: translateY(10px) scale(0.9); }
      }
    `;
    document.head.appendChild(s);
  }
}

// ===== REVEAL ON SCROLL =====
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const duration = 1800;
  const step = 16;
  const increment = target / (duration / step);
  let current = 0;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, step);
}

function initCounters() {
  const counterEls = document.querySelectorAll('[data-count]');
  if (!counterEls.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counterEls.forEach(el => observer.observe(el));
}

// ===== SMOOTH SCROLL FOR ANCHORS =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

// ===== ACTIVE NAV LINK ON SCROLL =====
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a:not(.nav-cta)');
  if (!sections.length || !navAnchors.length) return;

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navAnchors.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === `#${current}` || a.getAttribute('href') === `index.html#${current}`) {
        a.classList.add('active');
      }
    });
  }, { passive: true });
}

// ===== CONTACT FORM =====
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const successEl = document.getElementById('formSuccess');
    btn.disabled = true;
    btn.innerHTML = '<span>Envoi en cours...</span>';
    setTimeout(() => {
      btn.innerHTML = '<span>Envoyer le message</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
      btn.disabled = false;
      form.reset();
      if (successEl) {
        successEl.classList.add('show');
        setTimeout(() => successEl.classList.remove('show'), 5000);
      }
    }, 1500);
  });
}

// ===== CARD TILT EFFECT =====
function initTilt() {
  document.querySelectorAll('.service-card, .gaming-card, .team-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
      card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
      card.style.transition = 'transform 0.1s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s cubic-bezier(.4,0,.2,1)';
    });
  });
}

// ===== CURSOR GLOW =====
function initCursorGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed;
    width:300px;height:300px;
    border-radius:50%;
    background:radial-gradient(circle, rgba(61,188,172,0.04) 0%, transparent 70%);
    pointer-events:none;
    z-index:9999;
    transform:translate(-50%,-50%);
    transition:left 0.4s ease, top 0.4s ease;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

// ===== BAR CHART ANIMATION (HERO PHONE) =====
function animateBars() {
  const bars = document.querySelectorAll('.bar');
  if (!bars.length) return;
  const heights = [30, 60, 85, 50, 70];
  let tick = 0;
  setInterval(() => {
    bars.forEach((bar, i) => {
      const h = Math.max(20, heights[i] + Math.sin(tick * 0.3 + i) * 15);
      bar.style.height = h + '%';
    });
    tick++;
  }, 800);
}

// ===== TYPING EFFECT for HERO TITLE =====
function initTyping() {
  const titles = ['Présence Digitale', 'Identité Visuelle', 'Stratégie Gaming', 'Site Web Pro'];
  let idx = 0;
  const el = document.querySelector('.gradient-text');
  if (!el) return;
  let charIdx = 0;
  let deleting = false;

  function type() {
    const word = titles[idx];
    if (!deleting) {
      el.textContent = word.slice(0, ++charIdx);
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = word.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        idx = (idx + 1) % titles.length;
      }
    }
    setTimeout(type, deleting ? 60 : 80);
  }
  setTimeout(type, 1200);
}

// ===== WINDOW LIT RANDOMIZER =====
function animateWindows() {
  const windows = document.querySelectorAll('.ob-window');
  if (!windows.length) return;
  setInterval(() => {
    const w = windows[Math.floor(Math.random() * windows.length)];
    w.classList.toggle('lit');
  }, 1200);
}

// ===== INIT ALL =====
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initReveal();
  initCounters();
  initSmoothScroll();
  initActiveNav();
  initContactForm();
  initTilt();
  initCursorGlow();
  animateBars();
  animateWindows();

  // Only init typing on homepage (has the hero title structure)
  if (document.querySelector('.hero-title .gradient-text')) {
    initTyping();
  }

  // Stagger reveal for visible elements on load
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('visible');
      }
    });
  }, 100);
});
