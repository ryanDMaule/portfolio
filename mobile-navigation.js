document.querySelectorAll('.mobile-nav-toggle').forEach((toggle) => {
    const navigation = document.getElementById(toggle.getAttribute('aria-controls'));
    if (!navigation) return;

    const closeMenu = () => {
        toggle.setAttribute('aria-expanded', 'false');
        navigation.dataset.mobileOpen = 'false';
    };

    toggle.addEventListener('click', () => {
        const willOpen = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', String(willOpen));
        navigation.dataset.mobileOpen = String(willOpen);
    });

    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
            toggle.focus();
        }
    });
});
