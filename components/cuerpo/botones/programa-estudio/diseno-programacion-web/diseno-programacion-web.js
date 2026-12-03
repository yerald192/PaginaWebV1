/**
 * Diseño y Programación Web - IESTP Huanta
 * Maneja las pestañas de competencias, acordeones del Plan de Estudios
 * y navegación por puntos de la sección Testimonios.
 */

function initDisenoProgramacionWebView() {
  const root = document.getElementById('disenoProgramacionWebSection');
  if (!root) return;

  // 1. Pestañas (Desktop + Mobile)
  const desktopTabs = root.querySelectorAll('.dpw-tab-desktop-title');
  const mobileTabs = root.querySelectorAll('.dpw-tab-mobile-title');
  const tabContents = root.querySelectorAll('.dpw-tab-content');

  function activateTab(tabId) {
    desktopTabs.forEach((btn) => {
      const isMatch = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('dpw-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      btn.setAttribute('tabindex', isMatch ? '0' : '-1');
    });

    mobileTabs.forEach((btn) => {
      const isMatch = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('dpw-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      btn.setAttribute('tabindex', isMatch ? '0' : '-1');
    });

    tabContents.forEach((panel) => {
      const isMatch = panel.getAttribute('data-tab') === tabId;
      panel.classList.toggle('dpw-active', isMatch);
      if (isMatch) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', 'hidden');
      }
    });
  }

  [...desktopTabs, ...mobileTabs].forEach((tabBtn) => {
    if (tabBtn.dataset.dpwBound === 'true') return;
    tabBtn.dataset.dpwBound = 'true';

    tabBtn.addEventListener('click', () => {
      const tabId = tabBtn.getAttribute('data-tab');
      if (tabId) activateTab(tabId);
    });

    tabBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const tabId = tabBtn.getAttribute('data-tab');
        if (tabId) activateTab(tabId);
      }
    });
  });

  // 2. Acordeones del Plan de Estudios
  const toggleItems = root.querySelectorAll('.dpw-toggle-item');
  toggleItems.forEach((item) => {
    const titleEl = item.querySelector('.dpw-toggle-title');
    if (!titleEl || titleEl.dataset.dpwBound === 'true') return;
    titleEl.dataset.dpwBound = 'true';

    const toggleHandler = () => {
      const isOpen = item.classList.toggle('dpw-open');
      titleEl.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };

    titleEl.addEventListener('click', toggleHandler);
    titleEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleHandler();
      }
    });
  });

  // 3. Puntos del carrusel de Testimonios
  const dots = root.querySelectorAll('.dpw-slick-dots li');
  const cards = root.querySelectorAll('.dpw-testimonial-card');

  function updateCarouselResponsive() {
    const width = window.innerWidth;
    if (width <= 767) {
      // En móvil mostramos solo la tarjeta del punto activo
      const activeIdx = Array.from(dots).findIndex((li) => li.classList.contains('dpw-dot-active'));
      const idx = activeIdx >= 0 ? activeIdx : 0;
      cards.forEach((card, i) => {
        card.style.display = i === idx ? 'flex' : 'none';
      });
    } else {
      cards.forEach((card) => {
        card.style.display = 'flex';
      });
    }
  }

  dots.forEach((li, index) => {
    const btn = li.querySelector('button');
    if (!btn || btn.dataset.dpwBound === 'true') return;
    btn.dataset.dpwBound = 'true';

    btn.addEventListener('click', () => {
      dots.forEach((d, i) => d.classList.toggle('dpw-dot-active', i === index));
      cards.forEach((c, i) => c.classList.toggle('is-highlighted', i === index));
      updateCarouselResponsive();
    });
  });

  if (root.dataset.dpwResizeBound !== 'true') {
    root.dataset.dpwResizeBound = 'true';
    window.addEventListener('resize', updateCarouselResponsive);
  }
  updateCarouselResponsive();
}

document.addEventListener('DOMContentLoaded', initDisenoProgramacionWebView);
window.initDisenoProgramacionWebView = initDisenoProgramacionWebView;
