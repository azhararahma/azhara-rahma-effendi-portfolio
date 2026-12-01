with open('script.js', 'r', encoding='utf-8') as f:
    s = f.read()

# 1. Update LOCALES.en.nav
en_nav_target = '''  "nav": {
    "skipToContent": "Skip to content",
    "brand": "ARE",
    "about": "About",
    "education": "Education",
    "experience": "Experience",
    "projects": "Projects",
    "organizations": "Organizations",
    "skills": "Skills",
    "research": "Research",
    "languages": "Languages",
    "contact": "Contact",
    "downloadCv": "Download CV",
    "mainNavAria": "Main navigation"
  },'''

en_nav_replacement = '''  "nav": {
    "skipToContent": "Skip to content",
    "brand": "ARE",
    "about": "About",
    "education": "Education",
    "experience": "Experience",
    "projects": "Projects",
    "organizations": "Organizations",
    "more": "More",
    "skills": "Skills & Toolkit",
    "research": "Research & Publication",
    "languages": "Languages & Communication",
    "contact": "Contact",
    "downloadCv": "Download CV",
    "mainNavAria": "Main navigation"
  },'''

if en_nav_target in s:
    s = s.replace(en_nav_target, en_nav_replacement, 1)
    print("LOCALES.en.nav updated successfully.")
else:
    print("Could not find en_nav_target!")

# 2. Update LOCALES.id.nav
id_nav_target = '''  "nav": {
    "skipToContent": "Loncat ke konten",
    "brand": "ARE",
    "about": "Tentang",
    "education": "Pendidikan",
    "experience": "Pengalaman",
    "projects": "Proyek",
    "organizations": "Organisasi",
    "skills": "Keahlian",
    "research": "Riset",
    "languages": "Bahasa",
    "contact": "Kontak",
    "downloadCv": "Unduh CV",
    "mainNavAria": "Navigasi utama"
  },'''

id_nav_replacement = '''  "nav": {
    "skipToContent": "Loncat ke konten",
    "brand": "ARE",
    "about": "Tentang",
    "education": "Pendidikan",
    "experience": "Pengalaman",
    "projects": "Proyek",
    "organizations": "Organisasi",
    "more": "Lainnya",
    "skills": "Keahlian & Perangkat",
    "research": "Riset & Publikasi",
    "languages": "Bahasa & Komunikasi",
    "contact": "Kontak",
    "downloadCv": "Unduh CV",
    "mainNavAria": "Navigasi utama"
  },'''

if id_nav_target in s:
    s = s.replace(id_nav_target, id_nav_replacement, 1)
    print("LOCALES.id.nav updated successfully.")
else:
    print("Could not find id_nav_target!")

# 3. Replace old navigation listener
nav_old_code = "const menuBtn=document.querySelector('.menu-toggle'),nav=document.querySelector('#site-nav');menuBtn.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(isOpen))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')}));document.querySelector('#year').textContent=new Date().getFullYear();"

nav_new_code = """// ==========================================================================
// PHASE 9A: SMART STICKY NAVIGATION, MORE DROPDOWN & ACTIVE SCROLL SPY
// ==========================================================================
(function initStickyNav() {
  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  const moreWrap = document.getElementById('nav-more-wrap');
  const moreBtn = document.getElementById('nav-more-btn');
  const moreDropdown = document.getElementById('nav-more-dropdown');

  // Sticky header shadow / height change on scroll
  function handleHeaderScroll() {
    if (!header) return;
    const isScrolled = window.scrollY > 30;
    header.classList.toggle('is-scrolled', isScrolled);
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // Mobile drawer toggle
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // MORE dropdown controls
  function openMoreDropdown() {
    if (!moreBtn || !moreDropdown || !moreWrap) return;
    moreBtn.setAttribute('aria-expanded', 'true');
    moreDropdown.hidden = false;
    moreWrap.classList.add('is-open');
  }

  function closeMoreDropdown() {
    if (!moreBtn || !moreDropdown || !moreWrap) return;
    moreBtn.setAttribute('aria-expanded', 'false');
    moreDropdown.hidden = true;
    moreWrap.classList.remove('is-open');
  }

  function toggleMoreDropdown() {
    const isExpanded = moreBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) closeMoreDropdown();
    else openMoreDropdown();
  }

  if (moreBtn && moreDropdown) {
    moreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMoreDropdown();
    });

    // Close when clicking dropdown items
    moreDropdown.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        closeMoreDropdown();
        if (nav) nav.classList.remove('open');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && moreBtn.getAttribute('aria-expanded') === 'true') {
        closeMoreDropdown();
        moreBtn.focus();
      }
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (moreWrap && !moreWrap.contains(e.target)) {
        closeMoreDropdown();
      }
    });
  }

  // Close mobile drawer on any top-level link click
  if (nav) {
    nav.querySelectorAll(':scope > a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
        closeMoreDropdown();
      });
    });
  }

  // Active Navigation Scroll Spy
  const topNavLinks = nav ? nav.querySelectorAll(':scope > a[href^="#"]') : [];
  const dropdownNavLinks = moreDropdown ? moreDropdown.querySelectorAll('a[href^="#"]') : [];
  const moreSectionIds = ['skills', 'research', 'languages', 'contact'];
  const trackedIds = ['about', 'education', 'experience', 'projects', 'organizations', 'skills', 'research', 'languages', 'contact'];
  const sections = trackedIds.map(id => document.getElementById(id)).filter(Boolean);

  function updateActiveState(activeId) {
    // Clear or set top-level links
    topNavLinks.forEach(link => {
      const isCurrent = link.getAttribute('href') === '#' + activeId;
      link.classList.toggle('is-active', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    // Clear or set dropdown links
    dropdownNavLinks.forEach(link => {
      const isCurrent = link.getAttribute('href') === '#' + activeId;
      link.classList.toggle('is-active', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    // Set MORE parent button active if activeId belongs to MORE
    if (moreBtn) {
      const isMoreActive = moreSectionIds.includes(activeId);
      moreBtn.classList.toggle('is-active', isMoreActive);
    }
  }

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      if (window.scrollY < 120) {
        updateActiveState('home');
        return;
      }
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          updateActiveState(entry.target.id);
        }
      });
    }, {
      rootMargin: '-15% 0px -65% 0px',
      threshold: 0
    });

    sections.forEach(sec => observer.observe(sec));
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY < 120) {
      updateActiveState('home');
    }
  }, { passive: true });

  const yearEl = document.querySelector('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();"""

if nav_old_code in s:
    s = s.replace(nav_old_code, nav_new_code, 1)
    print("Nav old code replaced successfully.")
else:
    print("Could not find nav_old_code exact match!")

# 4. Append window.initHomeParticles at the end of script.js
particle_code = """

// ==========================================================================
// PHASE 9A: CONNECTED PARTICLE BACKGROUND (HERO CANVAS)
// ==========================================================================
window.initHomeParticles = function() {
  const canvas = document.getElementById('home-particles');
  const heroSection = document.getElementById('home');
  if (!canvas || !heroSection) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let animationFrameId = null;
  let particles = [];
  let mouse = { x: -9999, y: -9999, active: false };
  let isHeroVisible = true;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Soft white, light rose, muted pink
  const colors = [
    { r: 255, g: 255, b: 255, a: 0.32 }, // Soft white
    { r: 255, g: 220, b: 232, a: 0.30 }, // Light rose
    { r: 255, g: 190, b: 205, a: 0.28 }  // Muted pink
  ];

  function getParticleCount(w) {
    if (w >= 1024) return 48; // 40–55 desktop
    if (w >= 640) return 30;  // 25–35 tablet
    return 16;                // 12–20 mobile
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = heroSection.clientWidth || window.innerWidth;
    height = heroSection.clientHeight || window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    ctx.scale(dpr, dpr);
    createParticles();
  }

  function createParticles() {
    const count = getParticleCount(width);
    particles = [];

    for (let i = 0; i < count; i++) {
      const colorObj = colors[Math.floor(Math.random() * colors.length)];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 1.2,
        color: colorObj
      });
    }

    if (prefersReducedMotion) {
      drawStatic();
    }
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    const pLen = particles.length;
    for (let i = 0; i < pLen; i++) {
      const p = particles[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.color.a})`;
      ctx.fill();

      for (let j = i + 1; j < pLen; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.14;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(255, 230, 235, ${alpha})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    if (!isHeroVisible || prefersReducedMotion) {
      animationFrameId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    const maxDist = 120;
    const pLen = particles.length;

    for (let i = 0; i < pLen; i++) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;

      // Bounce off edges smoothly
      if (p.x < 0) { p.x = 0; p.vx = -p.vx; }
      else if (p.x > width) { p.x = width; p.vx = -p.vx; }
      if (p.y < 0) { p.y = 0; p.vy = -p.vy; }
      else if (p.y > height) { p.y = height; p.vy = -p.vy; }

      // Mouse gentle repel
      if (mouse.active) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const mouseRadius = 100;

        if (dist < mouseRadius && dist > 0) {
          const force = (1 - dist / mouseRadius) * 0.8;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          p.x -= fx;
          p.y -= fy;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.color.a})`;
      ctx.fill();

      for (let j = i + 1; j < pLen; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.14;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(255, 230, 235, ${alpha})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  function startAnimation() {
    if (!animationFrameId && !prefersReducedMotion && isHeroVisible) {
      animationFrameId = requestAnimationFrame(animate);
    }
  }

  function stopAnimation() {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  // Desktop mouse interaction
  if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    heroSection.addEventListener('pointermove', function(e) {
      const rect = heroSection.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    }, { passive: true });

    heroSection.addEventListener('pointerleave', function() {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    }, { passive: true });
  }

  // IntersectionObserver to pause when hero is off-screen
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        isHeroVisible = entry.isIntersecting;
        if (isHeroVisible) {
          startAnimation();
        } else {
          stopAnimation();
        }
      });
    }, { threshold: 0.05 });
    observer.observe(heroSection);
  }

  // VisibilityChange to pause on background tab
  document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
      stopAnimation();
    } else if (isHeroVisible) {
      startAnimation();
    }
  });

  // Resize listener with debounce
  let resizeTimeout = null;
  window.addEventListener('resize', function() {
    if (resizeTimeout) clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
      resize();
      if (!prefersReducedMotion && isHeroVisible) {
        startAnimation();
      }
    }, 150);
  }, { passive: true });

  resize();
  startAnimation();
};

// Initialize on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    window.initHomeParticles();
  });
} else {
  window.initHomeParticles();
}
"""

s = s + particle_code

with open('script.js', 'w', encoding='utf-8') as f:
    f.write(s)
print("script.js written successfully.")
