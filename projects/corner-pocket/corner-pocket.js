(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll([
    '[data-challenge-reveal]',
    '[data-challenge-stage]',
    '[data-experience-reveal]',
    '[data-experience-screen]',
    '[data-data-reveal]',
    '[data-data-map]',
    '[data-data-screen]',
    '[data-identity-reveal]',
    '[data-identity-name]',
    '[data-identity-screen]',
  ].join(', '));

  if (reduceMotion || !('IntersectionObserver' in window) || !revealTargets.length) return;

  document.documentElement.classList.add('motion-ready');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }, {
    rootMargin: '0px 0px -12% 0px',
    threshold: 0.16,
  });

  revealTargets.forEach((target) => observer.observe(target));
})();
