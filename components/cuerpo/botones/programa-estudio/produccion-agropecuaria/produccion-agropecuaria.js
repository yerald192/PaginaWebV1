/**
 * Producción Agropecuaria - IESTP Huanta
 * Maneja las pestañas de competencias, acordeones del Plan de Estudios
 * y navegación por puntos de la sección Testimonios.
 */

function initProduccionAgropecuariaView() {
  const root = document.getElementById('produccionAgropecuariaSection');
  if (!root) return;

  // 1. Pestañas (Desktop + Mobile)
  const desktopTabs = root.querySelectorAll('.pa-tab-desktop-title');
  const mobileTabs = root.querySelectorAll('.pa-tab-mobile-title');
  const tabContents = root.querySelectorAll('.pa-tab-content');

  function activateTab(tabId) {
    desktopTabs.forEach((btn) => {
      const isMatch = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('pa-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      btn.setAttribute('tabindex', isMatch ? '0' : '-1');
    });

    mobileTabs.forEach((btn) => {
      const isMatch = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('pa-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      btn.setAttribute('tabindex', isMatch ? '0' : '-1');
    });

    tabContents.forEach((panel) => {
      const isMatch = panel.getAttribute('data-tab') === tabId;
      panel.classList.toggle('pa-active', isMatch);
      if (isMatch) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', 'hidden');
      }
    });
  }

  [...desktopTabs, ...mobileTabs].forEach((tabBtn) => {
    if (tabBtn.dataset.paBound === 'true') return;
    tabBtn.dataset.paBound = 'true';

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
  const toggleItems = root.querySelectorAll('.pa-toggle-item');
  toggleItems.forEach((item) => {
    const titleEl = item.querySelector('.pa-toggle-title');
    if (!titleEl || titleEl.dataset.paBound === 'true') return;
    titleEl.dataset.paBound = 'true';

    const toggleHandler = () => {
      const isOpen = item.classList.toggle('pa-open');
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
  const dots = root.querySelectorAll('.pa-slick-dots li');
  const cards = root.querySelectorAll('.pa-testimonial-card');

  function updateCarouselResponsive() {
    const width = window.innerWidth;
    if (width <= 767) {
      const activeIdx = Array.from(dots).findIndex((li) => li.classList.contains('pa-dot-active'));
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
    if (!btn || btn.dataset.paBound === 'true') return;
    btn.dataset.paBound = 'true';

    btn.addEventListener('click', () => {
      dots.forEach((d, i) => d.classList.toggle('pa-dot-active', i === index));
      cards.forEach((c, i) => c.classList.toggle('is-highlighted', i === index));
      updateCarouselResponsive();
    });
  });

  if (root.dataset.paResizeBound !== 'true') {
    root.dataset.paResizeBound = 'true';
    window.addEventListener('resize', updateCarouselResponsive);
  }
  updateCarouselResponsive();
}

document.addEventListener('DOMContentLoaded', initProduccionAgropecuariaView);
window.initProduccionAgropecuariaView = initProduccionAgropecuariaView;
