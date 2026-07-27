/* ============================================================================
 * CORE · REVEAL
 * ----------------------------------------------------------------------------
 * Animación de aparición al hacer scroll sobre los elementos `.reveal`.
 *
 * Degrada bien por diseño: si el visitante pidió menos movimiento o el
 * navegador no tiene IntersectionObserver, todo se marca visible de una y
 * la página se ve completa igual. El estado inicial invisible sólo lo aplica
 * el CSS cuando <html> tiene la clase `js` (ver 03-layout.css), así que sin
 * JavaScript nunca queda nada en opacity: 0.
 * ========================================================================== */

(function (global) {
  'use strict';

  var TuLuz = global.TuLuz = global.TuLuz || {};
  var dom = TuLuz.dom;

  /**
   * @returns {{ scan: () => void, destroy: () => void }}
   *   `scan()` vuelve a recorrer el documento buscando `.reveal` todavía no
   *   revelados. Se llama al arrancar y cada vez que cambia el filtro de la
   *   galería, porque ahí aparecen tarjetas que antes estaban ocultas.
   */
  function createReveal() {
    var supported = 'IntersectionObserver' in global;
    var reduced = dom.prefersReducedMotion();

    /** @type {IntersectionObserver|null} */
    var observer = null;

    if (supported && !reduced) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          /** @type {IntersectionObserver} */ (observer).unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    }

    function scan() {
      var nodes = dom.$$('.reveal:not(.is-visible)');
      if (!observer) {
        nodes.forEach(function (n) { n.classList.add('is-visible'); });
        return;
      }
      nodes.forEach(function (n) { observer.observe(n); });
    }

    function destroy() {
      if (observer) observer.disconnect();
    }

    return { scan: scan, destroy: destroy };
  }

  TuLuz.createReveal = createReveal;
})(window);
