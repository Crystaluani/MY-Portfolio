// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
menuToggle.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});
mobileNav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', false);
  });
});

// Scroll reveal
const revealTargets = document.querySelectorAll('.g-item, .reel-item, .project-card, .t-item');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('in'));
}

// Play reel clips only while on screen
const clips = document.querySelectorAll('.reel-item video');
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (still || !('IntersectionObserver' in window)) {
  clips.forEach(v => v.controls = true);
} else {
  const vio = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) e.target.play().catch(() => { e.target.controls = true; });
    else e.target.pause();
  }), { threshold: 0.25 });
  clips.forEach(v => vio.observe(v));
}
