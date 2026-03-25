function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
});
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.background =
    window.scrollY > 40 ? 'rgba(8,15,30,0.97)' : 'rgba(15,31,61,0.92)';
});
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.getElementById('currentYear').textContent = new Date().getFullYear();

// Cookie Consent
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
