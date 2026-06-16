// ── NAV: add a border when the user scrolls down ──
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});


// ── SCROLL ANIMATIONS ──
// IntersectionObserver watches elements and adds .visible when they enter the viewport
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // stop watching once visible
    }
  });
}, { threshold: 0.12 });

// Watch every fade-up element and every draw-divider
document.querySelectorAll('.fade-up, [data-divider]').forEach(el => observer.observe(el));


// ── STAGGER: skill and project cards animate in one by one ──
document.querySelectorAll('.skill-card, .project-card').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.08}s`;
});