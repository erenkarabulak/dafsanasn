// === MOBILE MENU ===
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// === NAVBAR SCROLL ===
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.background =
    window.scrollY > 40 ? 'rgba(8,15,30,0.97)' : 'rgba(15,31,61,0.92)';
});

// === REVEAL ON SCROLL ===
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// === FOOTER YEAR ===
document.getElementById('currentYear').textContent = new Date().getFullYear();

// === COOKIE CONSENT ===
document.addEventListener("DOMContentLoaded", () => {
  const cookieConsent = document.getElementById("cookieConsent");
  const acceptBtn = document.getElementById("acceptCookies");

  if (cookieConsent && acceptBtn && !localStorage.getItem("cookieConsentAccepted")) {
    setTimeout(() => {
      cookieConsent.classList.add("show");
    }, 1500);
  }

  if (acceptBtn) {
    acceptBtn.addEventListener("click", () => {
      localStorage.setItem("cookieConsentAccepted", "true");
      cookieConsent.classList.remove("show");
    });
  }
});

// =========================================
// ELEVATOR TRANSITION SYSTEM
// =========================================

const FLOOR_MAP = {
  '#hero': 'Z',
  '#hakkimizda': '1',
  '#hizmetler': '2',
  '#projeler': '3',
  '#iletisim': '4'
};

const SECTION_IDS = ['#hero', '#hakkimizda', '#hizmetler', '#projeler', '#iletisim'];

let isAnimating = false;
let currentFloor = 'Z';

// --- Elevator Door Transition ---
function elevatorTransition(targetSelector, targetFloor) {
  if (isAnimating) return;
  if (targetFloor === currentFloor) {
    // Same floor — just scroll smoothly
    document.querySelector(targetSelector)?.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  isAnimating = true;

  const overlay = document.getElementById('elevatorOverlay');
  const floorNumber = document.getElementById('floorNumber');
  const arrowUp = document.getElementById('floorArrowUp');
  const arrowDown = document.getElementById('floorArrowDown');

  // Determine direction
  const currentIdx = SECTION_IDS.indexOf('#' + getCurrentSection());
  const targetIdx = SECTION_IDS.indexOf(targetSelector);
  const goingUp = targetIdx < currentIdx;

  // Step 1: Close doors
  overlay.classList.add('active', 'closing');
  overlay.classList.remove('opening');

  setTimeout(() => {
    // Step 2: Show floor display with direction arrow
    floorNumber.textContent = targetFloor;
    arrowUp.classList.toggle('active', goingUp);
    arrowDown.classList.toggle('active', !goingUp);
    overlay.classList.add('show-floor');

    // Step 3: Scroll to target (no animation, hidden behind doors)
    const targetEl = document.querySelector(targetSelector);
    if (targetEl) {
      window.scrollTo({ top: targetEl.offsetTop, behavior: 'instant' });
    }

    setTimeout(() => {
      // Step 4: Open doors
      overlay.classList.remove('closing', 'show-floor');
      overlay.classList.add('opening');

      currentFloor = targetFloor;
      updateFloorIndicator(targetSelector);

      setTimeout(() => {
        // Cleanup
        overlay.classList.remove('active', 'opening');
        arrowUp.classList.remove('active');
        arrowDown.classList.remove('active');
        isAnimating = false;
      }, 750);
    }, 600);
  }, 700);
}

// --- Get current visible section ---
function getCurrentSection() {
  let current = 'hero';
  for (const id of SECTION_IDS) {
    const el = document.querySelector(id);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight / 2) {
        current = id.replace('#', '');
      }
    }
  }
  return current;
}

// --- Nav link click handler (elevator transition) ---
document.querySelectorAll('.nav-links a[href^="#"], .hero-btns a[href^="#"], .footer-col a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && FLOOR_MAP[href] !== undefined) {
      e.preventDefault();
      elevatorTransition(href, FLOOR_MAP[href]);
    }
  });
});

// --- Floor indicator sidebar ---
function updateFloorIndicator(activeSelector) {
  document.querySelectorAll('.floor-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.target === activeSelector);
  });
}

// Floor button click handler
document.querySelectorAll('.floor-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    const floor = btn.dataset.floor;
    if (target && floor) {
      elevatorTransition(target, floor);
    }
  });
});

// --- Auto-update floor indicator on scroll ---
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !isAnimating) {
      const id = '#' + entry.target.id;
      if (FLOOR_MAP[id] !== undefined) {
        currentFloor = FLOOR_MAP[id];
        updateFloorIndicator(id);
      }
    }
  });
}, { threshold: 0.35 });

SECTION_IDS.forEach(id => {
  const el = document.querySelector(id);
  if (el) sectionObserver.observe(el);
});
