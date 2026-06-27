/* 
   ==========================================================================
   THE GREEN GAZEBO - CORE VANILLA JS
   Author: Senior Full-Stack Developer & Brand Designer
   Description: Core theme switches, page loader, custom cursor, scroll effects.
   ========================================================================== 
*/

document.addEventListener('DOMContentLoaded', () => {
  initPageLoader();
  initThemeManager();
  initCustomCursor();
  initStickyNavbar();
  initScrollProgressBar();
  initIntersectionObserver();
  initBackToTop();
  initRippleEffect();
});

/* --- 1. PAGE LOADER --- */
function initPageLoader() {
  const loader = document.querySelector('.page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('loaded');
        // Trigger animations once loader disappears
        document.body.classList.add('cursor-active');
      }, 600); // Gentle breathing time for assets
    });
  }
}

/* --- 2. THEME MANAGER --- */
function initThemeManager() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const currentTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);

  themeToggle.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    showToast('Theme Changed', `Switched to ${newTheme.toUpperCase()} mode`, 'info');
  });
}

/* --- 3. CUSTOM CURSOR --- */
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  const cursorDot = document.querySelector('.custom-cursor-dot');
  
  if (!cursor || !cursorDot) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Dot moves instantly
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  // Smooth lag/spring effect for the outer cursor ring
  function animateCursor() {
    const xp = 0.15; // interpolation speed
    cursorX += (mouseX - cursorX) * xp;
    cursorY += (mouseY - cursorY) * xp;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover states
  const hoverElements = 'a, button, .btn, .gallery-overlay, .faq-question-btn, .seating-table, .dish-favorite';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverElements)) {
      document.body.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (!e.target.closest(hoverElements)) {
      document.body.classList.remove('cursor-hover');
    }
  });
}

/* --- 4. STICKY NAVBAR & HAMBURGER --- */
function initStickyNavbar() {
  const header = document.querySelector('.navbar-header');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!header) return;

  // Scroll listener
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile nav toggler
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }
}

/* --- 5. SCROLL PROGRESS BAR --- */
function initScrollProgressBar() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;
    progressBar.style.width = `${scrolled}%`;
  });
}

/* --- 6. INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS --- */
function initIntersectionObserver() {
  const reveals = document.querySelectorAll('.reveal');
  
  if (reveals.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Handle stat counter trigger specifically
        if (entry.target.classList.contains('stats-counter-grid')) {
          animateStatsCounters();
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  reveals.forEach(reveal => observer.observe(reveal));
}

// Stats Counter animation helper
let countersAnimated = false;
function animateStatsCounters() {
  if (countersAnimated) return;
  countersAnimated = true;

  const counters = document.querySelectorAll('.counter-item .number');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    const suffix = counter.innerText.replace(/[0-9]/g, '');
    let count = 0;
    const duration = 2000; // 2 seconds
    const speed = duration / target;

    const updateCount = () => {
      const increment = Math.ceil(target / 100);
      if (count < target) {
        count += increment;
        if (count > target) count = target;
        counter.innerText = count + suffix;
        setTimeout(updateCount, speed);
      } else {
        counter.innerText = target + suffix;
      }
    };
    updateCount();
  });
}

/* --- 7. BACK TO TOP BUTTON --- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* --- 8. BUTTON RIPPLE EFFECT --- */
function initRippleEffect() {
  const buttons = document.querySelectorAll('.btn, .social-icon-btn, .seating-table');
  
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

/* --- 9. GLOBAL TOAST NOTIFICATION WIDGET --- */
function showToast(title, message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  // Icon select based on type
  let iconSvg = '';
  if (type === 'success') {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="${varColor('success')}" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 4L12 14.01l-3-3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  } else if (type === 'error') {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="${varColor('error')}" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
  } else if (type === 'warning') {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="${varColor('warning')}" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
  } else {
    // Info
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="${varColor('gold')}" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
  }

  toast.innerHTML = `
    <div class="toast-icon">${iconSvg}</div>
    <div class="toast-content">
      <h4>${title}</h4>
      <p>${message}</p>
    </div>
  `;

  container.appendChild(toast);

  // Trigger animations
  setTimeout(() => toast.classList.add('show'), 50);

  // Auto remove toast
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// Get the actual color representation of custom properties
function varColor(variableName) {
  const activeTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  if (activeTheme === 'light') {
    if (variableName === 'success') return '#2ec4b6';
    if (variableName === 'error') return '#e71d36';
    if (variableName === 'warning') return '#ff9f1c';
    return '#a88248'; // gold
  } else {
    if (variableName === 'success') return '#2ec4b6';
    if (variableName === 'error') return '#e71d36';
    if (variableName === 'warning') return '#ff9f1c';
    return '#c9a063'; // gold
  }
}
window.showToast = showToast; // Expose globally for other scripts
