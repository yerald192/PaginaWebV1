/**
 * Visión, Misión y Valores - JavaScript
 * Maneja el cambio interactivo entre pestañas (Nuestra Misión, Nuestra Visión, Valores Institucionales)
 * y la animación interactiva de disparo del botón "Sobre Nosotros".
 */

function initVisionMisionButtons() {
  const actionButtons = document.querySelectorAll('.vision-mision-wrapper .vm-action-btn');
  if (!actionButtons.length) return;

  actionButtons.forEach(btn => {
    if (btn.dataset.rocketBound === 'true') return;
    btn.dataset.rocketBound = 'true';

    // Usamos capture phase para interceptar el clic antes del router genérico de enlaces
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();

      if (btn.classList.contains('is-launching')) return;

      // Inicia la animación de impulso y disparo en dirección a la flecha
      btn.classList.add('is-launching');

      const targetHref = btn.getAttribute('href') || '#presentacion';
      const targetHash = targetHref.replace('#', '').trim();

      // Esperar a que la animación de trayectoria concluya (~400ms)
      setTimeout(() => {
        btn.classList.remove('is-launching');

        if (typeof window.navigateToView === 'function') {
          history.pushState(null, '', '#' + targetHash);
          window.navigateToView(targetHash);
        } else {
          history.pushState(null, '', '#' + targetHash);
          window.dispatchEvent(new PopStateEvent('popstate'));
        }
      }, 400);
    }, true);
  });
}

function initVisionMisionTabs() {
  const tabButtons = document.querySelectorAll('.vm-tab-btn');
  const tabPanes = document.querySelectorAll('.vm-tab-pane');

  if (tabButtons.length) {
    tabButtons.forEach(btn => {
      btn.onclick = () => {
        const targetId = btn.getAttribute('data-target');
        if (!targetId) return;

        // Actualizar estado de botones
        tabButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        // Actualizar visibilidad de paneles
        tabPanes.forEach(pane => {
          if (pane.id === targetId) {
            pane.classList.add('active');
          } else {
            pane.classList.remove('active');
          }
        });
      };
    });
  }

  // Inicializar botones con animación
  initVisionMisionButtons();
}

document.addEventListener('DOMContentLoaded', () => {
  initVisionMisionTabs();
  initVisionMisionButtons();
});

window.initVisionMisionTabs = initVisionMisionTabs;
window.initVisionMisionButtons = initVisionMisionButtons;
