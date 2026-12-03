/**
 * Industrias de Alimentos y Bebidas - IESTP Huanta
 * Maneja las pestañas de competencias, acordeones del Plan de Estudios
 * y navegación por puntos de la sección Testimonios.
 */

function initIndustriasAlimentosBebidasView() {
  const root = document.getElementById('industriasAlimentosBebidasSection');
  if (!root) return;

  // 1. Pestañas (Desktop + Mobile)
  const desktopTabs = root.querySelectorAll('.iab-tab-desktop-title');
  const mobileTabs = root.querySelectorAll('.iab-tab-mobile-title');
  const tabContents = root.querySelectorAll('.iab-tab-content');

  function activateTab(tabId) {
    desktopTabs.forEach((btn) => {
      const isMatch = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('iab-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      btn.setAttribute('tabindex', isMatch ? '0' : '-1');
    });

    mobileTabs.forEach((btn) => {
      const isMatch = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('iab-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      btn.setAttribute('tabindex', isMatch ? '0' : '-1');
    });

    tabContents.forEach((panel) => {
      const isMatch = panel.getAttribute('data-tab') === tabId;
      panel.classList.toggle('iab-active', isMatch);
      if (isMatch) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', 'hidden');
      }
    });
  }

  [...desktopTabs, ...mobileTabs].forEach((tabBtn) => {
    if (tabBtn.dataset.iabBound === 'true') return;
    tabBtn.dataset.iabBound = 'true';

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
  const toggleItems = root.querySelectorAll('.iab-toggle-item');
  toggleItems.forEach((item) => {
    const titleEl = item.querySelector('.iab-toggle-title');
    if (!titleEl || titleEl.dataset.iabBound === 'true') return;
    titleEl.dataset.iabBound = 'true';

    const toggleHandler = () => {
      const isOpen = item.classList.toggle('iab-open');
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
  const dots = root.querySelectorAll('.iab-slick-dots li');
  const cards = root.querySelectorAll('.iab-testimonial-card');

  function updateCarouselResponsive() {
    const width = window.innerWidth;
    if (width <= 767) {
      const activeIdx = Array.from(dots).findIndex((li) => li.classList.contains('iab-dot-active'));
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
    if (!btn || btn.dataset.iabBound === 'true') return;
    btn.dataset.iabBound = 'true';

    btn.addEventListener('click', () => {
      dots.forEach((d, i) => d.classList.toggle('iab-dot-active', i === index));
      cards.forEach((c, i) => c.classList.toggle('is-highlighted', i === index));
      updateCarouselResponsive();
    });
  });

  if (root.dataset.iabResizeBound !== 'true') {
    root.dataset.iabResizeBound = 'true';
    window.addEventListener('resize', updateCarouselResponsive);
  }
  updateCarouselResponsive();
}

document.addEventListener('DOMContentLoaded', initIndustriasAlimentosBebidasView);
window.initIndustriasAlimentosBebidasView = initIndustriasAlimentosBebidasView;
