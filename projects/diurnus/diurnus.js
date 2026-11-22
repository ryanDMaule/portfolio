(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    document.documentElement.classList.add('motion-reduced');
    return;
  }

  const revealOnce = (element, className = 'is-revealed') => {
    element.classList.add(className);
  };

  const observeOnce = (elements, options = {}) => {
    const targets = [...elements];
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealOnce(entry.target);
        observer.unobserve(entry.target);
      });
    }, {
      rootMargin: '0px 0px -12% 0px',
      threshold: 0.16,
      ...options,
    });

    targets.forEach((target) => {
      target.classList.add('motion-pending');
      observer.observe(target);
    });
  };

  const hero = document.querySelector('.case-study-hero');
  if (hero) {
    hero.classList.add('motion-pending');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      hero.classList.add('is-revealed');
    }));
  }

  observeOnce(document.querySelectorAll('[data-motion-quote]'), {
    rootMargin: '0px 0px -16% 0px',
    threshold: 0.22,
  });

  const workflow = document.querySelector('.development-workflow');
  if (workflow) {
    [...workflow.querySelectorAll('.development-cycle > li')].forEach((step, index) => {
      step.style.setProperty('--motion-index', index);
    });
    observeOnce([workflow], { threshold: 0.18 });
  }

  const imageGroups = [
    '.product-feature__visual--personalisation',
    '.game-mechanics',
    '.product-today__gallery',
  ];

  imageGroups.forEach((selector) => {
    const group = document.querySelector(selector);
    if (!group) return;

    const images = [...group.querySelectorAll('figure')];
    images.forEach((image, index) => {
      image.classList.add('motion-image');
      image.style.setProperty('--motion-index', index);
    });
    observeOnce([group], { threshold: 0.12 });
  });

  observeOnce(document.querySelectorAll('[data-motion-closing]'), {
    rootMargin: '0px 0px -8% 0px',
    threshold: 0.3,
  });
})();
