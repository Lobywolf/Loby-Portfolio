const screens = ['inicio', 'herramientas', 'proyectos', 'trayectoria'];
const slider = document.querySelector('.slider-container');
const wrapper = document.querySelector('.slider-wrapper');
const navLinks = document.querySelector('.nav-links');
const mainLinks = [...navLinks.querySelectorAll('a')];
const screenArrows = [...document.querySelectorAll('[data-screen-step]')];
const categoryTrack = document.querySelector('.category-track');
const categoryButtons = [...document.querySelectorAll('[data-category]')];
const categoryPanels = [...document.querySelectorAll('.category')];
const projectSubtabs = [...document.querySelectorAll('.category-subtabs')];
const experienceLabels = document.querySelectorAll('[data-experience-since]');
const previousProjectRoutes = new Map([
    ['jemo', 'jemo-1'],
    ['ptj', 'ptj-1'],
    ['ppe', 'ppe-1'],
]);
const header = document.querySelector('header');
const projectGuide = document.querySelector('.project-guide');
const guideStops = [...projectGuide.querySelectorAll('.guide-stop')];
const guideSections = guideStops.map(stop => document.getElementById(stop.hash.slice(1)));
const mobileLayout = window.matchMedia('(max-width: 760px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentScreen = 'inicio';
let currentCategory = 0;
let cancelHomeScroll;

function updateToolExperience() {
    const today = new Date();
    const currentYear = today.getUTCFullYear();

    experienceLabels.forEach(label => {
        const [year, month = 1, day = 1] = label.dataset.experienceSince.split('-').map(Number);
        const anniversary = Date.UTC(currentYear, month - 1, day);
        const years = currentYear - year - (today.getTime() < anniversary ? 1 : 0);
        let duration = 'Menos de 1 año';
        if (years > 0) {
            const prefix = label.hasAttribute('data-experience-approximate') ? 'Aprox. ' : '';
            duration = `${prefix}${years} ${years === 1 ? 'año' : 'años'}`;
        }
        if (label.textContent !== duration) label.textContent = duration;
    });
}

function adjustSliderHeight() {
    categoryTrack.style.height = `${categoryPanels[currentCategory].offsetHeight}px`;
    const panel = document.getElementById(currentScreen);
    wrapper.style.height = `${panel.offsetHeight}px`;
}

function alignNavIndicator() {
    const activeLink = mainLinks.find(link => link.hash === `#${currentScreen}`);
    navLinks.style.setProperty('--indicator-x', `${activeLink.offsetLeft}px`);
    navLinks.style.setProperty('--indicator-y', `${activeLink.offsetTop + activeLink.offsetHeight - 2}px`);
    navLinks.style.setProperty('--indicator-width', `${activeLink.offsetWidth}px`);
}

// Guía de Proyectos: marca la sección visible y llena el hilo entre las paradas.
function updateProjectGuide() {
    if (currentScreen !== 'proyectos') return;
    const anchor = header.offsetHeight + window.innerHeight * .35;
    const [first, last] = guideSections.map(section => section.getBoundingClientRect().top);
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const progress = atBottom ? 1 : Math.max(0, Math.min(1, (anchor - first) / (last - first)));
    const active = progress >= 1 ? guideStops.length - 1 : 0;
    guideStops.forEach((stop, index) => {
        if (index === active) stop.setAttribute('aria-current', 'location');
        else stop.removeAttribute('aria-current');
    });
    projectGuide.style.setProperty('--guide-progress', progress.toFixed(3));
}

function countGuideItems() {
    projectGuide.querySelectorAll('[data-guide-count]').forEach(label => {
        const total = document.getElementById('proyectos').querySelectorAll(label.dataset.guideCount).length;
        const [one, many] = label.dataset.guideUnit.split('|');
        label.textContent = `${total} ${total === 1 ? one : many}`;
    });
}

function scrollToSection(target) {
    const guideHeight = mobileLayout.matches ? projectGuide.offsetHeight : 0;
    const top = window.scrollY + target.getBoundingClientRect().top - header.offsetHeight - guideHeight - 16;
    window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}

function updateLayout() {
    document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
    adjustSliderHeight();
    alignNavIndicator();
    updateProjectGuide();
}

function selectCategory(id) {
    currentCategory = categoryPanels.findIndex(panel => panel.id === id);
    categoryTrack.style.transform = `translateX(-${currentCategory * 100}%)`;
    categoryButtons.forEach(button => {
        const selected = button.dataset.category === id;
        button.setAttribute('aria-selected', String(selected));
        button.tabIndex = selected ? 0 : -1;
    });
    categoryPanels.forEach(panel => {
        const active = panel.id === id;
        panel.inert = !active;
        panel.setAttribute('aria-hidden', String(!active));
    });
}

function showScreen(id, resetScroll = true) {
    if (!screens.includes(id)) return;
    currentScreen = id;
    screens.forEach(screen => {
        const panel = document.getElementById(screen);
        const active = screen === id;
        panel.classList.toggle('active-panel', active);
        panel.inert = !active;
        panel.setAttribute('aria-hidden', String(!active));
    });
    const index = screens.indexOf(id);
    wrapper.style.transform = `translateX(calc(${index * -100}% + var(--touch-offset, 0px)))`;
    mainLinks.forEach(link => {
        if (link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
    screenArrows.forEach(button => {
        const destination = mainLinks[index + Number(button.dataset.screenStep)];
        button.disabled = !destination;
        button.title = destination?.textContent.trim() ?? '';
    });
    // La posición horizontal pertenece al slide, nunca al scroll de un ancla.
    slider.scrollLeft = 0;
    updateLayout();
    if (resetScroll) window.scrollTo({ top: 0, behavior: 'instant' });
}

function selectProjectSubpanel(tablist, id) {
    tablist.querySelectorAll('[role="tab"]').forEach(button => {
        const panelId = button.getAttribute('aria-controls');
        const selected = panelId === id;
        button.setAttribute('aria-selected', String(selected));
        button.tabIndex = selected ? 0 : -1;
        document.getElementById(panelId).hidden = !selected;
    });
}

function followRoute() {
    cancelHomeScroll?.();
    const id = window.location.hash.slice(1) || 'inicio';
    if (screens.includes(id)) return showScreen(id);
    const projectId = previousProjectRoutes.get(id) ?? id.replace(/^(jemo|ptj|ppe)-area-([1-4])$/, '$1-$2');
    const target = document.getElementById(projectId);
    const category = target?.closest('.category');
    if (category) {
        const subpanel = target.closest('.category-subpanel');
        if (subpanel) selectProjectSubpanel(category.querySelector('.category-subtabs'), subpanel.id);
        selectCategory(category.id);
        showScreen('proyectos', false);
        const top = window.scrollY + target.getBoundingClientRect().top;
        window.scrollTo({ top: top - header.offsetHeight - 16, behavior: 'instant' });
        return;
    }
    const panel = target?.closest('.tab-panel');
    if (panel) {
        showScreen(panel.id, false);
        scrollToSection(target);
        return;
    }
    showScreen(currentScreen, false);
}

function navigateTo(target, focusHeading = true) {
    const hash = `#${target.id}`;
    if (window.location.hash !== hash) history.pushState(null, '', hash);
    followRoute();
    const heading = focusHeading && target.querySelector('h1, h2, h3, h4');
    if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
    }
}

function setupTouchNavigation() {
    let start;
    let preview;

    function clearGesture() {
        start = undefined;
        wrapper.classList.remove('is-dragging');
        wrapper.style.removeProperty('--touch-offset');
        preview?.style.removeProperty('translate');
        preview = undefined;
    }

    slider.addEventListener('touchstart', event => {
        clearGesture();
        if (!mobileLayout.matches || event.touches.length !== 1) return;
        if (event.target.closest('.project-carousel')) return;
        const touch = event.touches[0];
        // Leave the edges available for the browser's back and forward gestures.
        if (touch.clientX < 24 || touch.clientX > document.documentElement.clientWidth - 24) return;
        start = {
            id: touch.identifier,
            x: touch.clientX,
            y: touch.clientY,
            index: screens.indexOf(currentScreen),
            width: slider.clientWidth,
            scrollY: Math.max(0, window.scrollY),
        };
    }, { passive: true });

    slider.addEventListener('touchmove', event => {
        if (!start) return;
        if (!mobileLayout.matches || event.touches.length !== 1 || currentScreen !== screens[start.index]) {
            return clearGesture();
        }
        const touch = event.touches[0];
        if (touch.identifier !== start.id) return clearGesture();
        const x = touch.clientX - start.x;
        const y = touch.clientY - start.y;
        if (!start.dragging) {
            if (Math.hypot(x, y) < 10) return;
            if (Math.abs(x) < Math.abs(y) * 1.35) return clearGesture();
            start.dragging = true;
            wrapper.classList.add('is-dragging');
        }

        const next = screens[start.index + (x < 0 ? 1 : -1)];
        const panel = next && document.getElementById(next);
        if (preview !== panel) {
            preview?.style.removeProperty('translate');
            preview = panel || undefined;
            if (preview && start.scrollY) preview.style.translate = `0 ${start.scrollY}px`;
        }
        const offset = next ? Math.min(Math.abs(x), start.width) : Math.min(Math.abs(x) * .18, 18);
        wrapper.style.setProperty('--touch-offset', `${Math.sign(x) * offset}px`);
    }, { passive: true });

    slider.addEventListener('touchcancel', clearGesture, { passive: true });
    slider.addEventListener('touchend', event => {
        const origin = start;
        clearGesture();
        if (!origin?.dragging || event.touches.length || currentScreen !== screens[origin.index]) return;
        const touch = Array.from(event.changedTouches).find(item => item.identifier === origin.id);
        if (!touch) return;
        const x = touch.clientX - origin.x;
        if (Math.abs(x) < Math.min(origin.width * .23, 105)) return;
        const next = screens[origin.index + (x < 0 ? 1 : -1)];
        if (next) navigateTo(document.getElementById(next));
    }, { passive: true });
}

function setupProjectCarousel(carousel) {
    const track = carousel.querySelector('.carousel-track');
    const previous = carousel.querySelector('[data-carousel-step="-1"]');
    const next = carousel.querySelector('[data-carousel-step="1"]');
    const position = carousel.querySelector('.carousel-position');
    const total = track.children.length;
    let current = 0;
    let drag;

    function showSlide(index) {
        const target = Math.max(0, Math.min(total - 1, index));
        track.scrollTo({
            left: target * track.getBoundingClientRect().width,
            behavior: reducedMotion.matches ? 'instant' : 'smooth',
        });
    }

    track.addEventListener('scroll', () => {
        if (drag?.active || !track.clientWidth) return;
        const index = Math.max(0, Math.min(total - 1, Math.round(track.scrollLeft / track.clientWidth)));
        if (index === current) return;
        current = index;
        position.textContent = `${current + 1} de ${total}`;
        previous.setAttribute('aria-disabled', String(current === 0));
        next.setAttribute('aria-disabled', String(current === total - 1));
    }, { passive: true });

    track.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0 || !event.target.matches('img')) return;
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
        track.setPointerCapture(event.pointerId);
    });
    track.addEventListener('pointermove', event => {
        if (!drag || event.pointerId !== drag.id) return;
        const delta = drag.x - event.clientX;
        if (!drag.active) {
            if (Math.abs(delta) < 8 || Math.abs(delta) <= Math.abs(drag.y - event.clientY)) return;
            drag.active = true;
            drag.width = track.getBoundingClientRect().width;
            drag.left = track.scrollLeft;
            drag.index = Math.round(drag.left / drag.width);
            track.classList.add('is-grabbing');
            track.scrollTo({ left: drag.left, behavior: 'instant' });
        }
        track.scrollLeft = drag.left + Math.max(-drag.width, Math.min(drag.width, delta));
    });

    function finishDrag(event) {
        if (!drag || event.pointerId !== drag.id) return;
        const gesture = drag;
        drag = undefined;
        if (!gesture.active) return;
        const delta = gesture.x - event.clientX;
        const advance = event.type === 'pointerup' && Math.abs(delta) >= Math.min(60, gesture.width * .18);
        track.classList.remove('is-grabbing');
        showSlide(gesture.index + (advance ? Math.sign(delta) : 0));
    }

    track.addEventListener('pointerup', finishDrag);
    track.addEventListener('pointercancel', finishDrag);
    track.addEventListener('lostpointercapture', finishDrag);
    previous.addEventListener('click', () => showSlide(current - 1));
    next.addEventListener('click', () => showSlide(current + 1));
    track.addEventListener('keydown', event => {
        const targets = {
            ArrowLeft: current - 1,
            ArrowRight: current + 1,
            Home: 0,
            End: total - 1,
        };
        if (!Object.hasOwn(targets, event.key)) return;
        event.preventDefault();
        showSlide(targets[event.key]);
    });
}

function returnHome(target) {
    if (window.scrollY <= 1 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return navigateTo(target);
    }
    cancelHomeScroll?.();

    // Conserva la altura de la pestaña actual hasta llegar arriba.
    const finish = () => navigateTo(target);
    const checkPosition = () => {
        if (window.scrollY <= 1) finish();
    };
    const fallback = window.setTimeout(finish, 1600);
    cancelHomeScroll = () => {
        window.removeEventListener('scroll', checkPosition);
        window.clearTimeout(fallback);
        cancelHomeScroll = undefined;
    };
    window.addEventListener('scroll', checkPosition, { passive: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Flechas, Inicio y Fin para recorrer las pestañas con teclado.
function setupKeyboard(tablist) {
    tablist.addEventListener('keydown', event => {
        const buttons = [...tablist.querySelectorAll('[role="tab"]')];
        const index = buttons.indexOf(document.activeElement);
        if (index < 0) return;
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % buttons.length;
        if (event.key === 'ArrowLeft') next = (index - 1 + buttons.length) % buttons.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = buttons.length - 1;
        if (next === undefined) return;
        event.preventDefault();
        buttons[next].focus();
        buttons[next].click();
    });
}

categoryButtons.forEach(button => button.addEventListener('click', () => {
    cancelHomeScroll?.();
    const id = button.dataset.category;
    selectCategory(id);
    history.replaceState(null, '', `#${id}`);
    adjustSliderHeight();
}));
setupKeyboard(document.querySelector('.category-tabs'));
projectSubtabs.forEach(tablist => {
    const activeButton = tablist.querySelector('[aria-selected="true"]');
    selectProjectSubpanel(tablist, activeButton.getAttribute('aria-controls'));
    setupKeyboard(tablist);
    tablist.querySelectorAll('[role="tab"]').forEach(button => button.addEventListener('click', () => {
        const id = button.getAttribute('aria-controls');
        selectProjectSubpanel(tablist, id);
        history.replaceState(null, '', `#${id}`);
        adjustSliderHeight();
    }));
});
setupTouchNavigation();
document.querySelectorAll('.tool-group-toggle').forEach(button => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const setExpanded = expanded => {
        button.setAttribute('aria-expanded', String(expanded));
        panel.inert = !expanded;
    };
    setExpanded(false);
    button.addEventListener('click', () => setExpanded(button.getAttribute('aria-expanded') === 'false'));
});
document.querySelectorAll('.project-carousel').forEach(setupProjectCarousel);
screenArrows.forEach(button => button.addEventListener('click', () => {
    const index = screens.indexOf(currentScreen) + Number(button.dataset.screenStep);
    const id = screens[index];
    if (!id) return;
    navigateTo(document.getElementById(id), false);
    if (button.disabled) mainLinks[index].focus({ preventScroll: true });
}));
document.querySelectorAll('a[href^="#"]').forEach(link => {
    const target = document.getElementById(link.hash.slice(1));
    if (!target || link.hash === '#contenido') return;
    link.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        // Evita que el navegador desplace el contenedor hasta la sección
        // mientras translateX ya está animando esa misma navegación.
        event.preventDefault();
        if (link.hasAttribute('data-smooth-home')) returnHome(target);
        else navigateTo(target);
    });
});
updateToolExperience();
countGuideItems();
let guideFrame;
window.addEventListener('scroll', () => {
    if (guideFrame) return;
    guideFrame = requestAnimationFrame(() => {
        guideFrame = undefined;
        updateProjectGuide();
    });
}, { passive: true });
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateToolExperience();
});
selectCategory(categoryButtons[0].dataset.category);
document.documentElement.classList.add('js');
followRoute();
window.addEventListener('hashchange', followRoute);

window.addEventListener('resize', updateLayout);
if ('ResizeObserver' in window) {
    const resizeObserver = new ResizeObserver(updateLayout);
    screens.forEach(id => resizeObserver.observe(document.getElementById(id)));
    categoryPanels.forEach(panel => resizeObserver.observe(panel));
    mainLinks.forEach(link => resizeObserver.observe(link));
}
// Las fuentes y las imágenes pueden cambiar la altura después del primer render.
window.addEventListener('load', updateLayout);
