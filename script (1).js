/* =====================================================
   SpacECE & Samidha Website — script.js
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---- 1. NAVBAR SCROLL STATE ----
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  // ---- 2. ACTIVE NAV LINK ON SCROLL ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  const activateLink = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active-link');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active-link');
      }
    });
  };
  window.addEventListener('scroll', activateLink, { passive: true });

  // ---- 3. SCROLL-TRIGGERED FADE-UP ANIMATIONS ----
  const fadeEls = document.querySelectorAll('.fade-up');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => observer.observe(el));

  // ---- 4. SMOOTH SCROLL FOR NAV LINKS ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = nav.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });

        // Close mobile menu if open
        const collapse = document.querySelector('.navbar-collapse.show');
        if (collapse) {
          const bsCollapse = bootstrap.Collapse.getInstance(collapse);
          if (bsCollapse) bsCollapse.hide();
        }
      }
    });
  });

  // ---- 5. CONTACT FORM SUBMIT ----
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.btn-submit');
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check me-2"></i> Message Sent!';
      btn.style.background = '#7DC244';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 3000);
    });
  }

  // ---- 6. NEWSLETTER FORM ----
  const newsletter = document.querySelector('.footer-newsletter');
  if (newsletter) {
    newsletter.querySelector('button').addEventListener('click', () => {
      const input = newsletter.querySelector('input');
      if (input.value && input.value.includes('@')) {
        const btn = newsletter.querySelector('button');
        btn.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
          btn.innerHTML = '<i class="fas fa-arrow-right"></i>';
          input.value = '';
        }, 2500);
      }
    });
  }

  // ---- 7. GALLERY HOVER — SUBTLE PARALLAX ----
  const galleryItems = document.querySelectorAll('.g-item');
  galleryItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      item.style.transform = `scale(1.03) rotateY(${x}deg) rotateX(${-y}deg)`;
    });
    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    });
  });

  // ---- 8. HERO ENTRY ANIMATION ----
  // Trigger first fade-ups immediately on load
  document.querySelectorAll('.hero-content .fade-up').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 150);
  });

  // ---- 9. COUNTER ANIMATION FOR STATS ----
  const statNums = document.querySelectorAll('.stat-num');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = '1';
        const rawText = entry.target.textContent;
        const end = parseInt(rawText.replace(/\D/g, ''));
        const suffix = rawText.replace(/[0-9]/g, '').trim();
        animateCount(entry.target, end, suffix);
      }
    });
  }, { threshold: 0.6 });

  statNums.forEach(el => statObserver.observe(el));

  function animateCount(el, end, suffix) {
    const duration = 1200;
    const step = 16;
    const steps = Math.floor(duration / step);
    let current = 0;
    const increment = end / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        el.textContent = end + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + suffix;
      }
    }, step);
  }

  // ---- 10. PROGRAMS CARD STAGGER ----
  const progCards = document.querySelectorAll('.prog-card');
  const progObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = (i % 3) * 0.1 + 's';
        entry.target.classList.add('visible');
        progObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  progCards.forEach(card => {
    card.classList.add('fade-up');
    progObserver.observe(card);
  });

  // ---- 11. ACTIVE NAV STYLE ----
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    .navbar-nav .active-link {
      color: var(--amber-dark) !important;
      background: var(--amber-light) !important;
    }
  `;
  document.head.appendChild(styleSheet);

});
