/* ============================================
   RIFQI ANUGRAH — FINAL BULLETPROOF SCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  initLoading();
  initNavbar();
  initParallax();
  initScrollReveal();
  initStagger();
  initCountUp();
  initVideoEffects();
  initCustomCursor();
  initForm();
  initYear();
});

/* ------------------------------------------
   1. LOADING — GUARANTEED TO HIDE
   ------------------------------------------ */
function initLoading() {
  var screen = document.getElementById('loading-screen');
  
  setTimeout(function() {
    document.body.classList.add('loaded');
    
    if (screen) {
      screen.classList.add('hidden');
    }
  }, 2000);
}

/* ------------------------------------------
   2. NAVBAR
   ------------------------------------------ */
function initNavbar() {
  var navbar = document.getElementById('navbar');
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('navMenu');
  
  if (!navbar) return;

  var lastY = window.scrollY;
  var ticking = false;

  window.addEventListener('scroll', function() {
    if (!ticking) {
      requestAnimationFrame(function() {
        var y = window.scrollY;
        navbar.classList.toggle('scrolled', y > 50);

        if (y > lastY && y > 120) {
          navbar.classList.add('nav-hidden');
        } else {
          navbar.classList.remove('nav-hidden');
        }
        lastY = y;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  if (toggle && menu) {
    toggle.addEventListener('click', function() {
      toggle.classList.toggle('active');
      menu.classList.toggle('active');
      document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
    });

    menu.querySelectorAll('.nav-link').forEach(function(link) {
      link.addEventListener('click', function() {
        toggle.classList.remove('active');
        menu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
}

/* ------------------------------------------
   3. PARALLAX — HERO ONLY
   ------------------------------------------ */
function initParallax() {
  var isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  if (isTouch) return;

  var heroBg = document.querySelector('.hero-bg-img');
  if (!heroBg) return;

  var ticking = false;

  window.addEventListener('scroll', function() {
    if (!ticking) {
      requestAnimationFrame(function() {
        var y = window.scrollY * 0.12;
        heroBg.style.transform = 'translate3d(0, ' + y + 'px, 0) scale(1.05)';
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ------------------------------------------
   4. SCROLL REVEAL
   ------------------------------------------ */
function initScrollReveal() {
  var reveals = document.querySelectorAll('.scroll-reveal');

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        entry.target.addEventListener('transitionend', function() {
          entry.target.style.willChange = 'auto';
        }, { once: true });
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(function(el) {
    observer.observe(el);
  });
}

/* ------------------------------------------
   5. STAGGER
   ------------------------------------------ */
function initStagger() {
  var grids = [
    '.experience-grid',
    '.videos-grid',
    '.achievements-grid',
    '.certificates-grid'
  ];

  grids.forEach(function(selector) {
    var grid = document.querySelector(selector);
    if (!grid) return;
    grid.querySelectorAll('.scroll-reveal').forEach(function(item, i) {
      item.style.transitionDelay = (i * 0.1) + 's';
    });
  });

  document.querySelectorAll('.about-stats-mini .mini-stat').forEach(function(stat, i) {
    stat.style.opacity = '0';
    stat.style.transform = 'translateY(16px)';
    var delay = 0.3 + (i * 0.12);
    stat.style.transition = 'opacity 0.7s var(--ease-out) ' + delay + 's, transform 0.7s var(--ease-out) ' + delay + 's';

    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    obs.observe(stat);
  });
}

/* ------------------------------------------
   6. COUNT UP
   ------------------------------------------ */
function initCountUp() {
  var counters = document.querySelectorAll('.count-up');

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var target = parseInt(entry.target.getAttribute('data-target'));
        animateCount(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function(c) {
    observer.observe(c);
  });
}

function animateCount(el, target) {
  var start = performance.now();
  var duration = 2000;

  function tick(now) {
    var elapsed = now - start;
    var progress = Math.min(elapsed / duration, 1);
    var ease = 1 - Math.pow(1 - progress, 4);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

/* ------------------------------------------
   7. VIDEO EFFECTS
   ------------------------------------------ */
function initVideoEffects() {
  document.querySelectorAll('.video-card').forEach(function(card) {
    var video = card.querySelector('video');
    var overlay = card.querySelector('.video-play-overlay');
    if (!video || !overlay) return;

    video.addEventListener('play', function() {
      overlay.style.opacity = '0';
      overlay.style.pointerEvents = 'none';
    });
    video.addEventListener('pause', function() {
      overlay.style.opacity = '1';
      overlay.style.pointerEvents = 'auto';
    });
    overlay.addEventListener('click', function() {
      video.play();
    });
  });
}

/* ------------------------------------------
   8. CUSTOM CURSOR
   ------------------------------------------ */
function initCustomCursor() {
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  var dot = document.querySelector('.cursor-dot');
  var outline = document.querySelector('.cursor-outline');
  if (!dot || !outline) return;

  var x = 0, y = 0, ox = 0, oy = 0;

  document.addEventListener('mousemove', function(e) {
    x = e.clientX;
    y = e.clientY;
    dot.style.transform = 'translate(' + x + 'px, ' + y + 'px) translate(-50%, -50%)';
  });

  function loop() {
    ox += (x - ox) * 0.14;
    oy += (y - oy) * 0.14;
    outline.style.transform = 'translate(' + ox + 'px, ' + oy + 'px) translate(-50%, -50%)';
    requestAnimationFrame(loop);
  }
  loop();

  var interactive = document.querySelectorAll(
    'a, button, .experience-card, .certificate-item, .video-card, .collaboration-card, input, textarea'
  );
  interactive.forEach(function(el) {
    el.addEventListener('mouseenter', function() {
      outline.style.transform = 'translate(' + ox + 'px, ' + oy + 'px) translate(-50%, -50%) scale(1.25)';
      outline.style.opacity = '0.5';
    });
    el.addEventListener('mouseleave', function() {
      outline.style.transform = 'translate(' + ox + 'px, ' + oy + 'px) translate(-50%, -50%) scale(1)';
      outline.style.opacity = '0.35';
    });
  });
}

/* ------------------------------------------
   9. FLOAT TRIGGER
   ------------------------------------------ */
function triggerFloat(el) {
  el.classList.remove('floating');
  void el.offsetWidth;
  el.classList.add('floating');
  setTimeout(function() {
    el.classList.remove('floating');
  }, 700);
}

/* ------------------------------------------
   10. LIGHTBOX
   ------------------------------------------ */
function openLightbox(src, caption) {
  var lightbox = document.getElementById('lightbox');
  var img = document.getElementById('lightboxImg');
  var cap = document.getElementById('lightboxCaption');
  if (img) img.src = src;
  if (cap) cap.textContent = caption;
  if (lightbox) lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  var lightbox = document.getElementById('lightbox');
  if (lightbox) lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeLightbox();
});

/* ------------------------------------------
   11. FORM
   ------------------------------------------ */
function initForm() {
  var form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var data = Object.fromEntries(new FormData(form));
    var subject = encodeURIComponent('Form Kontak: ' + data.subject);
    var body = encodeURIComponent('Nama: ' + data.name + '\nEmail: ' + data.email + '\n\nPesan:\n' + data.message);
    window.location.href = 'mailto:rifqi.anugrah@email.com?subject=' + subject + '&body=' + body;

    var btn = form.querySelector('button[type="submit"]');
    var original = btn.textContent;
    btn.textContent = 'Pesan Terkirim!';
    btn.style.background = '#25d366';
    setTimeout(function() {
      btn.textContent = original;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}

/* ------------------------------------------
   12. YEAR
   ------------------------------------------ */
function initYear() {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ------------------------------------------
   13. LAZY LOAD FALLBACK
   ------------------------------------------ */
if (!('loading' in HTMLImageElement.prototype)) {
  document.querySelectorAll('img[loading="lazy"]').forEach(function(img) {
    img.loading = 'eager';
  });
}