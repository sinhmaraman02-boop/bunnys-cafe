/* =========================================================
   Bunny's Cafe — Anti-Gravity Futuristic Theme
   script.js — Interactions, Particles, and Animations
   ========================================================= */

// ============================================
// 1. FLOATING PARTICLE BACKGROUND
// ============================================
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Resize canvas to fill viewport
  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Particle class
  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.radius = Math.random() * 2.2 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4 - 0.15; // slight upward drift (anti-gravity!)
      this.opacity = Math.random() * 0.5 + 0.15;
      this.hue = Math.random() > 0.5 ? 270 : 190; // purple or cyan
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap around edges
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 80%, 65%, ${this.opacity})`;
      ctx.fill();
    }
  }

  // Create particles — more on desktop, fewer on mobile
  const count = window.innerWidth < 768 ? 60 : 140;
  const particles = Array.from({ length: count }, () => new Particle());

  // Draw connecting lines between nearby particles
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(180, 74, 255, ${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  // Animation loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }

  animate();
})();


// ============================================
// 2. NAVBAR SCROLL EFFECT
// ============================================
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
})();


// ============================================
// 3. MOBILE HAMBURGER MENU
// ============================================
(function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
})();


// ============================================
// 4. SCROLL-REVEAL ANIMATION (Intersection Observer)
// ============================================
(function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animate once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));
})();


// ============================================
// 5. SMOOTH SCROLL FOR NAV LINKS
// ============================================
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


// ============================================
// 6. PARALLAX EFFECT ON HERO
// ============================================
(function initParallax() {
  const heroVisual = document.querySelector('.hero-visual');
  const orbitRing  = document.querySelector('.orbit-ring');
  if (!heroVisual) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const rate = scrolled * 0.3;

    // Move hero image slightly upward on scroll
    heroVisual.style.transform = `translateY(${-rate * 0.15}px)`;

    if (orbitRing) {
      orbitRing.style.transform = `translate(-50%, -50%) rotate(${scrolled * 0.08}deg)`;
    }
  });
})();


// ============================================
// 7. MOUSE PARALLAX ON HERO
// ============================================
(function initMouseParallax() {
  const hero = document.querySelector('.hero');
  const heroImage = document.querySelector('.hero-image-wrapper img');
  if (!hero || !heroImage) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    heroImage.style.transform = `translate(${x * 15}px, ${y * 15}px)`;
  });

  hero.addEventListener('mouseleave', () => {
    heroImage.style.transform = 'translate(0, 0)';
  });
})();


// ============================================
// 8. MENU CARD TILT EFFECT (3D)
// ============================================
(function initCardTilt() {
  const cards = document.querySelectorAll('.menu-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
  });
})();


// ============================================
// 9. ANIMATED COUNTER (Hero Stats)
// ============================================
(function initCounters() {
  const stats = document.querySelectorAll('.stat-item h3');
  if (!stats.length) return;

  let animated = false;

  function animateCounters() {
    stats.forEach(stat => {
      const text = stat.textContent;
      // Extract numeric value
      const match = text.match(/[\d.]+/);
      if (!match) return;

      const target = parseFloat(match[0]);
      const suffix = text.replace(match[0], '');
      let current = 0;
      const increment = target / 60;
      const isDecimal = text.includes('.');

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        stat.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
      }, 25);
    });
  }

  // Trigger when hero stats come into view
  const statsSection = document.querySelector('.hero-stats');
  if (!statsSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        animateCounters();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(statsSection);
})();


// ============================================
// 10. CONTACT FORM HANDLER
// ============================================
function handleFormSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const btn  = form.querySelector('.form-submit span');
  const originalText = btn.textContent;

  // Simple validation feedback
  btn.textContent = '✅ Message Sent!';
  btn.style.color = '#00ffab';

  // Reset form
  setTimeout(() => {
    form.reset();
    btn.textContent = originalText;
    btn.style.color = '';
  }, 2500);
}


// ============================================
// 11. FLOATING ELEMENTS — Additional JS Animations
// ============================================
(function initFloatingElements() {
  // Add floating animation to about cards with staggered delays
  const aboutCards = document.querySelectorAll('.about-card');
  aboutCards.forEach((card, i) => {
    card.style.animation = `floatSlow ${3 + i * 0.5}s ease-in-out infinite`;
    card.style.animationDelay = `${i * 0.3}s`;
  });

  // Add floating animation to gallery items
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach((item, i) => {
    item.style.animation = `floatSlow ${4 + i * 0.3}s ease-in-out infinite`;
    item.style.animationDelay = `${i * 0.5}s`;
  });
})();


// ============================================
// 12. CURSOR GLOW EFFECT
// ============================================
(function initCursorGlow() {
  // Only on non-touch devices
  if ('ontouchstart' in window) return;

  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(180,74,255,.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transition: transform .15s ease;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
})();


// ============================================
// 13. PAGE LOADED — Remove any loading states
// ============================================
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});
