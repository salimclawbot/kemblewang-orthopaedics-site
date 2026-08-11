window.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.primary-nav a');
  links.forEach((link) => {
    if (link.dataset.section === window.__activeSection) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const revealNodes = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealNodes.forEach((node) => io.observe(node));
});
