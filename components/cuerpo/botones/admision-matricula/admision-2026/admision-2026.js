/**
 * Admisión 2026 - IESTP Huanta
 * Maneja la interactividad del acordeón de Preguntas Frecuentes
 * y el aviso informativo del botón de resultados.
 */
function initAdmision2026View() {
  const accordion = document.getElementById('admFaqAccordion');
  if (accordion && accordion.dataset.bound !== 'true') {
    accordion.dataset.bound = 'true';

    const items = accordion.querySelectorAll('.adm-accordion-item');
    items.forEach((item) => {
      const btn = item.querySelector('.adm-ac-title');
      const content = item.querySelector('.adm-ac-content');
      if (!btn || !content) return;

      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Cerrar todos los ítems antes de abrir el seleccionado
        items.forEach((other) => {
          other.classList.remove('active');
          const otherBtn = other.querySelector('.adm-ac-title');
          const otherContent = other.querySelector('.adm-ac-content');
          if (otherBtn) {
            otherBtn.classList.remove('active');
            otherBtn.setAttribute('aria-expanded', 'false');
          }
          if (otherContent) {
            otherContent.style.display = 'none';
          }
        });

        if (!isActive) {
          item.classList.add('active');
          btn.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
          content.style.display = 'block';
        }
      });
    });
  }

  const resultsBtn = document.getElementById('admResultsBtn');
  const resultsNotice = document.getElementById('admResultsNotice');
  if (resultsBtn && resultsNotice && resultsBtn.dataset.bound !== 'true') {
    resultsBtn.dataset.bound = 'true';
    resultsBtn.addEventListener('click', () => {
      resultsNotice.hidden = !resultsNotice.hidden;
    });
  }
}

document.addEventListener('DOMContentLoaded', initAdmision2026View);
window.initAdmision2026View = initAdmision2026View;
