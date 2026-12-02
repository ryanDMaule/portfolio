const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        console.log(entry)
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } 
        // UNCCOMENT THE BELOW TO REPEAT THE ANIMATIONS
        else {
            entry.target.classList.remove('show');
        }
    });
});

const hiddenElements = document.querySelectorAll('[data-reveal]');
hiddenElements.forEach((element) => {
    element.classList.add('hidden');
    observer.observe(element);
});

const usesGlobeCanvasFallback = window.location.protocol === 'file:';
const globeMaskImage = usesGlobeCanvasFallback ? new Image() : null;

function paintGlobeCanvas(layer, gradient) {
    if (!usesGlobeCanvasFallback) return;

    layer.dataset.globeStart = gradient.start;
    layer.dataset.globeEnd = gradient.end;

    let canvas = layer.querySelector('canvas');
    if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.width = 773;
        canvas.height = 773;
        canvas.setAttribute('aria-hidden', 'true');
        layer.appendChild(canvas);
    }

    if (!globeMaskImage.complete || !globeMaskImage.naturalWidth) return;

    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.globalCompositeOperation = 'source-over';
    context.drawImage(globeMaskImage, 0, 0, canvas.width, canvas.height);
    context.globalCompositeOperation = 'source-in';

    const fill = context.createLinearGradient(0, 0, canvas.width, canvas.height);
    fill.addColorStop(.15, gradient.start);
    fill.addColorStop(.85, gradient.end);
    context.fillStyle = fill;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.globalCompositeOperation = 'source-over';
}

if (usesGlobeCanvasFallback) {
    document.documentElement.classList.add('project-globe-canvas-fallback');
    globeMaskImage.addEventListener('load', () => {
        document.querySelectorAll('.project-globe-layer').forEach((layer) => {
            paintGlobeCanvas(layer, {
                start: layer.dataset.globeStart || '#28E8C5',
                end: layer.dataset.globeEnd || '#C24AC9',
            });
        });
    });
    globeMaskImage.src = 'images/wireframe-globe-mask.svg';
}

const projectConfigurations = Object.freeze({
    cornerPocket: Object.freeze({
        id: 'corner-pocket',
        name: 'Corner Pocket',
        logo: 'images/corner-pocket/CP - logo.svg',
        description: 'An Android app for pool enthusiasts, designed to track real-life games and generate detailed player statistics. The app offers a seamless experience for recording match data and viewing performance analytics.',
        screenshots: Object.freeze([
            { src: 'images/corner-pocket/cp-1.png', caption: 'Corner Pocket match setup screen' },
            { src: 'images/corner-pocket/cp-2.png', caption: 'Corner Pocket player selection screen' },
            { src: 'images/corner-pocket/cp-3.png', caption: 'Corner Pocket match tracking screen' },
            { src: 'images/corner-pocket/cp-4.png', caption: 'Corner Pocket game details screen' },
            { src: 'images/corner-pocket/cp-5.png', caption: 'Corner Pocket player statistics screen' },
            { src: 'images/corner-pocket/cp-6.png', caption: 'Corner Pocket performance chart' },
            { src: 'images/corner-pocket/cp-7.png', caption: 'Corner Pocket match history screen' },
        ]),
        technologies: Object.freeze(['ANDROID APP', 'KOTLIN', 'REALM DATABASE']),
        caseStudyUrl: 'projects/corner-pocket/index.html',
        globeGradient: Object.freeze({ start: '#28E8C5', end: '#C24AC9' }),
        accentColor: '#28E8C5',
    }),
    diurnus: Object.freeze({
        id: 'diurnus',
        name: 'Diurnus',
        logo: 'projects/diurnus/assets/diurnus_mark%206.svg',
        description: 'A word-of-the-day application designed to make discovering remarkable language a useful and memorable daily ritual.',
        screenshots: Object.freeze([
            { src: 'projects/diurnus/assets/final%20version.png', caption: 'Diurnus final word-of-the-day experience' },
            { src: 'projects/diurnus/assets/appearance.png', caption: 'Diurnus appearance settings' },
            { src: 'projects/diurnus/assets/archive.png', caption: 'Diurnus word archive' },
            { src: 'projects/diurnus/assets/recall.png', caption: 'Diurnus active recall exercise' },
            { src: 'projects/diurnus/assets/my%20lexicon.png', caption: 'Diurnus personal lexicon' },
            { src: 'projects/diurnus/assets/widgets.png', caption: 'Diurnus home-screen widgets' },
        ]),
        technologies: Object.freeze(['FLUTTER', 'DART', 'UX DESIGN']),
        caseStudyUrl: 'projects/diurnus/index.html',
        globeGradient: Object.freeze({ start: '#D08A55', end: '#71351F' }),
        accentColor: '#C6A16B',
    }),
    escapeTheDarkCastle: Object.freeze({
        id: 'escape-the-dark-castle',
        name: 'Escape the Dark Castle',
        logo: 'images/ETDC/logo.png',
        description: 'A mobile adaptation of a popular board game developed using Unity and C#. This project focuses on translating physical game play mechanics into a digital format while maintaining an engaging user experience.',
        screenshots: Object.freeze([
            { src: 'images/ETDC/ETDC-1.png', caption: 'Escape the Dark Castle screenshot 1' },
            { src: 'images/ETDC/ETDC-2.png', caption: 'Escape the Dark Castle screenshot 2' },
            { src: 'images/ETDC/ETDC-3.png', caption: 'Escape the Dark Castle screenshot 3' },
            { src: 'images/ETDC/ETDC-4.png', caption: 'Escape the Dark Castle screenshot 4' },
            { src: 'images/ETDC/ETDC-5.png', caption: 'Escape the Dark Castle screenshot 5' },
            { src: 'images/ETDC/ETDC-6.png', caption: 'Escape the Dark Castle screenshot 6' },
            { src: 'images/ETDC/ETDC-7.png', caption: 'Escape the Dark Castle screenshot 7' },
        ]),
        technologies: Object.freeze(['MOBILE GAME', 'UNITY', 'C#']),
        caseStudyUrl: 'projects/escape-dark-castle/index.html',
        globeGradient: Object.freeze({ start: '#FFFFFF', end: '#AEB6C2' }),
        accentColor: '#D8DDE3',
    }),
    antiUx: Object.freeze({
        id: 'anti-ux',
        name: 'Anti-UX',
        logo: null,
        description: 'A personal Android task manager shaped by Teletext, interaction sound and the freedom of designing for an audience of one.',
        screenshots: Object.freeze([
            { src: 'projects/anti-ux/assets/menu.png', caption: 'Anti-UX final task management screen' },
            { src: 'projects/anti-ux/assets/design%204%20(1).png', caption: 'Anti-UX status legend and task row exploration' },
            { src: 'projects/anti-ux/assets/design%203%20(1).png', caption: 'Anti-UX dedicated task status column exploration' },
            { src: 'projects/anti-ux/assets/design%202%20(1).png', caption: 'Anti-UX numbered task layout exploration' },
        ]),
        technologies: Object.freeze(['JETPACK COMPOSE', 'KOTLIN', 'INTERACTION DESIGN']),
        caseStudyUrl: 'projects/anti-ux/index.html',
        globeGradient: Object.freeze({ start: '#FF2E20', end: '#680A08' }),
        accentColor: '#FFE600',
    }),
});

const projectCardConfigurations = Object.freeze([
    Object.freeze({
        id: 'corner-pocket',
        number: '01',
        name: 'Corner Pocket',
        titleLines: Object.freeze(['Corner', 'Pocket']),
        category: 'Native Android',
        description: 'A native Android app for tracking pool matches and analysing player performance.',
        technologies: Object.freeze(['Kotlin', 'Android', 'Realm']),
        accentColor: '#28E8C5',
        selected: true,
    }),
    Object.freeze({
        id: 'diurnus',
        number: '02',
        name: 'Diurnus',
        titleLines: Object.freeze(['Diurnus']),
        category: 'Language & Learning',
        description: 'A word-of-the-day app designed to make discovering remarkable language a daily ritual.',
        technologies: Object.freeze(['Flutter', 'Dart', 'UX Design']),
        accentColor: '#C6A16B',
        secondaryColor: '#92683F',
        backgroundTint: '#21170F',
        caseStudyUrl: 'projects/diurnus/index.html',
        selected: false,
    }),
    Object.freeze({
        id: 'escape-the-dark-castle',
        number: '03',
        name: 'Escape the Dark Castle',
        titleLines: Object.freeze(['Escape the', 'Dark Castle']),
        category: 'Mobile Game',
        description: 'A mobile adaptation of a popular board game developed using Unity and C#.',
        technologies: Object.freeze(['Mobile Game', 'Unity', 'C#']),
        accentColor: '#D8DDE3',
        selected: false,
    }),
    Object.freeze({
        id: 'anti-ux',
        number: '04',
        name: 'Anti-UX',
        titleLines: Object.freeze(['Anti-UX']),
        category: 'Interaction Design',
        description: 'A personal Android task manager shaped by Teletext, interaction sound and an audience of one.',
        technologies: Object.freeze(['Jetpack Compose', 'Kotlin', 'Interaction Design']),
        accentColor: '#FFE600',
        caseStudyUrl: 'projects/anti-ux/index.html',
        selected: false,
    }),
]);

function createProjectSelectionCard(project, instance) {
    const card = document.createElement('article');
    card.className = 'project-selection-card';
    card.dataset.projectId = project.id;
    card.dataset.selected = String(project.selected);
    card.style.setProperty('--card-accent', project.accentColor);
    card.style.setProperty('--card-secondary', project.secondaryColor || project.accentColor);
    card.style.setProperty('--card-background-tint', project.backgroundTint || '#050506');
    card.setAttribute('role', 'listitem');

    const headingId = `project-card-${project.id}-${instance}`;
    card.setAttribute('aria-labelledby', headingId);

    const topRow = document.createElement('div');
    topRow.className = 'project-selection-card__top';

    const number = document.createElement('span');
    number.className = 'project-selection-card__number';
    number.textContent = project.number;

    topRow.append(number);

    const category = document.createElement('p');
    category.className = 'project-selection-card__category';
    category.textContent = project.category;

    const name = document.createElement('h2');
    name.id = headingId;
    project.titleLines.forEach((line, index) => {
        const titleLine = document.createElement('span');
        titleLine.textContent = line;
        name.appendChild(titleLine);
        if (index < project.titleLines.length - 1) name.append(' ');
    });

    const description = document.createElement('p');
    description.className = 'project-selection-card__description';
    description.textContent = project.description;

    const divider = document.createElement('div');
    divider.className = 'project-selection-card__divider';
    divider.setAttribute('aria-hidden', 'true');

    const technologies = document.createElement('ul');
    technologies.className = 'project-selection-card__technologies';
    project.technologies.forEach((technology) => {
        const item = document.createElement('li');
        item.textContent = technology;
        technologies.appendChild(item);
    });

    card.append(topRow, category, name, technologies, divider, description);

    const action = document.createElement('button');
    action.className = 'project-selection-card__action';
    action.type = 'button';
    action.setAttribute('aria-labelledby', headingId);
    action.setAttribute('aria-pressed', String(project.selected));
    action.dataset.projectSelection = project.id;
    card.appendChild(action);

    return card;
}

document.querySelectorAll('[data-project-selection-grid]').forEach((grid, gridIndex) => {
    grid.setAttribute('role', 'list');
    grid.replaceChildren(...projectCardConfigurations.map((project) => createProjectSelectionCard(project, gridIndex)));
});

function createScreenshotSlide(screenshots, isDuplicate = false) {
    const slide = document.createElement('div');
    slide.className = 'logos-slide';

    if (isDuplicate) {
        slide.setAttribute('aria-hidden', 'true');
    }

    screenshots.forEach(({ src, caption }) => {
        const image = document.createElement('img');
        image.src = src;
        image.alt = isDuplicate ? '' : caption;
        slide.appendChild(image);
    });

    return slide;
}

function updateGlobeGradient(showcase, gradient, shouldTransition) {
    const layers = [...showcase.querySelectorAll('.project-globe-layer')];

    if (!shouldTransition) {
        layers.forEach((layer, index) => {
            layer.style.setProperty('--globe-layer-start', gradient.start);
            layer.style.setProperty('--globe-layer-end', gradient.end);
            paintGlobeCanvas(layer, gradient);
            layer.classList.toggle('is-active', index === 0);
        });
        return;
    }

    const activeLayer = layers.find((layer) => layer.classList.contains('is-active')) || layers[0];
    const nextLayer = layers.find((layer) => layer !== activeLayer);
    nextLayer.style.setProperty('--globe-layer-start', gradient.start);
    nextLayer.style.setProperty('--globe-layer-end', gradient.end);
    paintGlobeCanvas(nextLayer, gradient);

    requestAnimationFrame(() => {
        activeLayer.classList.remove('is-active');
        nextLayer.classList.add('is-active');
    });
}

function applyProjectConfiguration(project, { transition = false } = {}) {
    document.querySelectorAll('[data-project-showcase]').forEach((showcase) => {
        showcase.dataset.projectId = project.id;
        showcase.setAttribute('aria-label', project.name);
        showcase.style.setProperty('--project-accent', project.accentColor);
        showcase.style.setProperty('--project-globe-start', project.globeGradient.start);
        showcase.style.setProperty('--project-globe-end', project.globeGradient.end);
        updateGlobeGradient(showcase, project.globeGradient, transition);

        const logo = showcase.querySelector('[data-project-logo]');
        const title = showcase.querySelector('[data-project-title]');
        title.textContent = project.name;
        logo.hidden = !project.logo;
        title.hidden = Boolean(project.logo);
        if (project.logo) {
            logo.src = project.logo;
            logo.alt = project.name;
        } else {
            logo.removeAttribute('src');
            logo.alt = '';
        }

        showcase.querySelector('[data-project-description]').textContent = project.description;

        const caseStudyLink = showcase.querySelector('[data-project-case-study]');
        caseStudyLink.href = project.caseStudyUrl;
        caseStudyLink.setAttribute('aria-label', `View the ${project.name} case study`);

        const tags = showcase.querySelector('[data-project-tags]');
        tags.replaceChildren(...project.technologies.map((technology) => {
            const tag = document.createElement('p');
            tag.textContent = technology;
            return tag;
        }));

        const gallery = showcase.querySelector('[data-project-gallery]');
        gallery.replaceChildren(
            createScreenshotSlide(project.screenshots),
            createScreenshotSlide(project.screenshots, true),
        );

        if (transition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const content = showcase.querySelector('[data-project-content]');
            content.getAnimations().forEach((animation) => animation.cancel());
            content.animate(
                [
                    { opacity: .38, transform: 'translateY(10px)' },
                    { opacity: 1, transform: 'translateY(0)' },
                ],
                { duration: 360, easing: 'cubic-bezier(.2,.75,.25,1)' },
            );
        }
    });
}

applyProjectConfiguration(projectConfigurations.cornerPocket);

const selectableProjects = Object.freeze({
    'corner-pocket': projectConfigurations.cornerPocket,
    'diurnus': projectConfigurations.diurnus,
    'escape-the-dark-castle': projectConfigurations.escapeTheDarkCastle,
    'anti-ux': projectConfigurations.antiUx,
});

let projectGlobeRotation = 0;

function selectProject(projectId) {
    const project = selectableProjects[projectId];
    if (!project) return;

    const alreadySelected = document.querySelector(`.project-selection-card[data-project-id="${projectId}"][data-selected="true"]`);
    if (alreadySelected) return;

    applyProjectConfiguration(project, { transition: true });

    projectGlobeRotation += 110;
    document.querySelectorAll('[data-project-showcase]').forEach((showcase) => {
        showcase.style.setProperty('--project-globe-rotation', `${projectGlobeRotation}deg`);
    });

    document.querySelectorAll('.project-selection-card').forEach((card) => {
        const selected = card.dataset.projectId === projectId;
        card.dataset.selected = String(selected);
        const action = card.querySelector('.project-selection-card__action');
        if (action) action.setAttribute('aria-pressed', String(selected));
    });

    const showcase = document.querySelector('[data-project-showcase]');
    if (showcase) {
        const headerHeight = document.querySelector('header')?.offsetHeight ?? 0;
        const targetTop = showcase.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        requestAnimationFrame(() => {
            window.scrollTo({
                top: Math.max(0, targetTop),
                behavior: reducedMotion ? 'auto' : 'smooth',
            });
        });
    }
}

document.querySelectorAll('[data-project-selection]').forEach((action) => {
    action.addEventListener('click', () => selectProject(action.dataset.projectSelection));
});

const aboutSection = document.querySelector('#ABOUT');
const aboutRevealElements = [...document.querySelectorAll('.about-reveal')];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    aboutRevealElements.forEach((element) => element.classList.add('is-visible'));
} else {
    const aboutRevealObserver = new IntersectionObserver((entries, revealObserver) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: .14, rootMargin: '0px 0px -8% 0px' });

    aboutRevealElements.forEach((element) => aboutRevealObserver.observe(element));
}

if (aboutSection && !prefersReducedMotion.matches) {
    let aboutPointerFrame = 0;
    let pointerX = 0;
    let pointerY = 0;

    aboutSection.addEventListener('pointermove', (event) => {
        const bounds = aboutSection.getBoundingClientRect();
        pointerX = ((event.clientX - bounds.left) / bounds.width - .5) * 2;
        pointerY = ((event.clientY - bounds.top) / bounds.height - .5) * 2;
        if (aboutPointerFrame) return;

        aboutPointerFrame = requestAnimationFrame(() => {
            aboutSection.style.setProperty('--about-triangle-x', `${(pointerX * 9).toFixed(2)}px`);
            aboutSection.style.setProperty('--about-triangle-y', `${(pointerY * 7).toFixed(2)}px`);
            aboutSection.style.setProperty('--about-back-x', `${(pointerX * -5).toFixed(2)}px`);
            aboutSection.style.setProperty('--about-back-y', `${(pointerY * -4).toFixed(2)}px`);
            aboutSection.style.setProperty('--about-sit-x', `${(pointerX * 8).toFixed(2)}px`);
            aboutSection.style.setProperty('--about-sit-y', `${(pointerY * 6).toFixed(2)}px`);
            aboutPointerFrame = 0;
        });
    }, { passive: true });

    aboutSection.addEventListener('pointerleave', () => {
        ['--about-triangle-x', '--about-triangle-y', '--about-back-x', '--about-back-y', '--about-sit-x', '--about-sit-y']
            .forEach((property) => aboutSection.style.setProperty(property, '0px'));
    });
}


const sectionNavigationLinks = [...document.querySelectorAll('header nav a[data-section-link]')];
const navigableSections = sectionNavigationLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

function updateActiveNavigation() {
    const headerHeight = document.querySelector('header')?.offsetHeight ?? 0;
    const viewportMarker = window.scrollY + headerHeight + Math.min(window.innerHeight * .2, 160);
    const activeSection = navigableSections.find((section) => {
        const sectionTop = section.offsetTop;
        return viewportMarker >= sectionTop && viewportMarker < sectionTop + section.offsetHeight;
    });

    sectionNavigationLinks.forEach((link) => {
        const isActive = activeSection && link.getAttribute('href') === `#${activeSection.id}`;
        link.classList.toggle('active', Boolean(isActive));

        if (isActive) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

window.addEventListener('scroll', updateActiveNavigation, { passive: true });
window.addEventListener('hashchange', () => requestAnimationFrame(updateActiveNavigation));
requestAnimationFrame(updateActiveNavigation);

(() => {
    const hero = document.querySelector('#HERO');
    const artworkImage = document.querySelector('.hero-artwork img');
    const personality = document.querySelector('.hero-personality');
    const annotation = document.querySelector('.hero-annotation');
    const annotationLineOne = document.querySelector('[data-annotation-line-one]');
    const annotationLineTwo = document.querySelector('[data-annotation-line-two]');
    const cursorOne = document.querySelector('[data-annotation-cursor-one]');
    const cursorTwo = document.querySelector('[data-annotation-cursor-two]');
    const annotationArrow = document.querySelector('.annotation-arrow');
    const arrowShaft = document.querySelector('.annotation-arrow__shaft');
    const arrowHead = document.querySelector('.annotation-arrow__head');
    const eyesContainer = document.querySelector('.hero-googly-eyes');
    const eyes = [...document.querySelectorAll('.googly-eye')];
    const pupils = [...document.querySelectorAll('.googly-eye__pupil')];

    if (!hero || !artworkImage || !personality || !annotation || !annotationArrow || !arrowShaft || !arrowHead
        || !annotationLineOne || !annotationLineTwo || !cursorOne || !cursorTwo || !eyesContainer
        || eyes.length !== 2 || pupils.length !== 2) return;
    if (!window.matchMedia('(min-width: 901px)').matches) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointerTrackingAvailable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const sourceEyePositions = [
        { x: 789, y: 339 },
        { x: 929, y: 326 },
    ];
    const pupilStates = pupils.map((element) => ({
        element,
        centerX: 0,
        centerY: 0,
        currentX: 0,
        currentY: 0,
        targetX: 0,
        targetY: 0,
        maxTravel: 6,
    }));
    let pupilFrame = null;
    let resizeFrame = null;
    let eyesAreVisible = false;

    function positionPersonalityElements() {
        const heroBounds = hero.getBoundingClientRect();
        const imageBounds = artworkImage.getBoundingClientRect();
        const naturalWidth = artworkImage.naturalWidth || 1671;
        const naturalHeight = artworkImage.naturalHeight || 941;
        const scaleX = imageBounds.width / naturalWidth;
        const scaleY = imageBounds.height / naturalHeight;
        const eyeSize = Math.max(39, Math.min(64, 81 * Math.min(scaleX, scaleY)));

        annotationArrow.setAttribute('viewBox', `0 0 ${heroBounds.width} ${heroBounds.height}`);

        sourceEyePositions.forEach((position, index) => {
            const x = imageBounds.left - heroBounds.left + position.x * scaleX;
            const y = imageBounds.top - heroBounds.top + position.y * scaleY;
            const size = index === 0 ? eyeSize : eyeSize * .94;
            const eye = eyes[index];
            const state = pupilStates[index];

            eye.style.setProperty('--eye-x', `${x}px`);
            eye.style.setProperty('--eye-y', `${y}px`);
            eye.style.setProperty('--eye-size', `${eyeSize}px`);

            state.centerX = x + heroBounds.left;
            state.centerY = y + heroBounds.top;
            state.maxTravel = Math.max(6, Math.min(9, size * .18));
        });

        const annotationBounds = annotation.getBoundingClientRect();
        const startX = annotationBounds.left - heroBounds.left + 8;
        const startY = annotationBounds.top - heroBounds.top + annotationBounds.height + 12;
        const endX = (pupilStates[0].centerX + pupilStates[1].centerX) / 2 - heroBounds.left + 8;
        const endY = (pupilStates[0].centerY + pupilStates[1].centerY) / 2 - heroBounds.top - eyeSize * 1.8;
        const controlOneX = startX - Math.max(45, (startX - endX) * .3);
        const controlOneY = startY + 10;
        const controlTwoX = endX + Math.max(55, (startX - endX) * .28);
        const controlTwoY = endY - 24;

        arrowShaft.setAttribute('d', `M ${startX} ${startY} C ${controlOneX} ${controlOneY}, ${controlTwoX} ${controlTwoY}, ${endX} ${endY}`);

        const tangentX = endX - controlTwoX;
        const tangentY = endY - controlTwoY;
        const tangentLength = Math.hypot(tangentX, tangentY) || 1;
        const unitX = tangentX / tangentLength;
        const unitY = tangentY / tangentLength;
        const perpendicularX = -unitY;
        const perpendicularY = unitX;
        const arrowLength = 12;
        const arrowWidth = 5;
        const pointOneX = endX - unitX * arrowLength + perpendicularX * arrowWidth;
        const pointOneY = endY - unitY * arrowLength + perpendicularY * arrowWidth;
        const pointTwoX = endX - unitX * arrowLength - perpendicularX * arrowWidth;
        const pointTwoY = endY - unitY * arrowLength - perpendicularY * arrowWidth;
        arrowHead.setAttribute('d', `M ${pointOneX} ${pointOneY} L ${endX} ${endY} L ${pointTwoX} ${pointTwoY}`);
    }

    function schedulePositionUpdate() {
        if (resizeFrame !== null) return;
        resizeFrame = requestAnimationFrame(() => {
            resizeFrame = null;
            positionPersonalityElements();
        });
    }

    function schedulePupilFrame() {
        if (pupilFrame !== null) return;
        pupilFrame = requestAnimationFrame(animatePupils);
    }

    function animatePupils() {
        let stillMoving = false;

        pupilStates.forEach((state) => {
            state.currentX += (state.targetX - state.currentX) * .16;
            state.currentY += (state.targetY - state.currentY) * .16;
            state.element.style.transform = `translate3d(${state.currentX}px, ${state.currentY}px, 0)`;

            if (Math.abs(state.targetX - state.currentX) > .05 || Math.abs(state.targetY - state.currentY) > .05) {
                stillMoving = true;
            }
        });

        pupilFrame = stillMoving ? requestAnimationFrame(animatePupils) : null;
    }

    function updatePupilTargets(event) {
        if (!eyesAreVisible) return;

        pupilStates.forEach((state) => {
            const deltaX = event.clientX - state.centerX;
            const deltaY = event.clientY - state.centerY;
            const distance = Math.hypot(deltaX, deltaY) || 1;
            const travel = Math.min(state.maxTravel, distance / 45);
            state.targetX = deltaX / distance * travel;
            state.targetY = deltaY / distance * travel;
        });

        schedulePupilFrame();
    }

    function centrePupils() {
        pupilStates.forEach((state) => {
            state.targetX = 0;
            state.targetY = 0;
        });
        schedulePupilFrame();
    }

    const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));

    async function typeSentence(target, cursor, sentence) {
        cursor.classList.add('is-typing');
        for (const character of sentence) {
            target.textContent += character;
            await wait(40);
        }
        cursor.classList.remove('is-typing');
    }

    async function runStageTwo() {
        await wait(4200);
        annotation.classList.add('is-visible');
        await typeSentence(annotationLineOne, cursorOne, "This is me... it's a little pretentious.");
        await wait(500);

        eyesContainer.classList.add('is-visible');
        eyesAreVisible = true;
        await wait(800);

        await typeSentence(annotationLineTwo, cursorTwo, "That's better.");
        cursorTwo.classList.add('is-typing');
        await wait(700);
        cursorTwo.classList.remove('is-typing');
    }

    hero.classList.add('stage-two-enabled');

    if (artworkImage.complete) {
        positionPersonalityElements();
    } else {
        artworkImage.addEventListener('load', positionPersonalityElements, { once: true });
    }

    window.addEventListener('resize', schedulePositionUpdate, { passive: true });

    if (reducedMotion) {
        annotationLineOne.textContent = "This is me... it's a little pretentious.";
        annotationLineTwo.textContent = "That's better.";
        annotation.classList.add('is-visible');
        eyesContainer.classList.add('is-visible');
        return;
    }

    if (pointerTrackingAvailable) {
        hero.addEventListener('mousemove', updatePupilTargets, { passive: true });
        hero.addEventListener('mouseleave', centrePupils, { passive: true });
    }

    runStageTwo();
})();
