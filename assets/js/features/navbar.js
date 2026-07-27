/* ============================================================================
 * FEATURE · NAVBAR
 * ----------------------------------------------------------------------------
 * Dos comportamientos, nada más:
 *   1. sombra en la barra apenas se scrollea
 *   2. menú hamburguesa en pantallas chicas
 *
 * Los enlaces son <a href="#seccion"> de verdad en el HTML: navegan igual sin
 * JavaScript, y los buscadores los siguen como enlaces internos.
 * ========================================================================== */

(function (global) {
  'use strict';

  var TuLuz = global.TuLuz = global.TuLuz || {};
  var dom = TuLuz.dom;

  /** A partir de este ancho el menú mobile deja de tener sentido (ver 06-responsive.css). */
  var DESKTOP_MIN_WIDTH = 861;
  /** Píxeles de scroll a partir de los cuales la barra levanta sombra. */
  var SCROLL_THRESHOLD = 12;

  /**
   * @param {HTMLElement} nav      El <nav class="nav">.
   * @param {HTMLElement} burger   El botón hamburguesa.
   * @param {HTMLElement} panel    El panel `.nav__mobile`.
   */
  function initNavbar(nav, burger, panel) {
    if (!nav) return;

    /* --- 1. Sombra al scrollear ------------------------------------------- */
    function syncScrolled() {
      nav.classList.toggle('nav--scrolled', global.scrollY > SCROLL_THRESHOLD);
    }
    syncScrolled();
    dom.on(global, 'scroll', syncScrolled, { passive: true });

    if (!burger || !panel) return;

    /* --- 2. Menú hamburguesa ---------------------------------------------- */
    /** @param {boolean} open */
    function setMenu(open) {
      panel.hidden = !open;
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }

    setMenu(false);

    dom.on(burger, 'click', function () {
      setMenu(panel.hidden);
    });

    // Elegir un destino cierra el menú.
    dom.$$('a', panel).forEach(function (a) {
      dom.on(a, 'click', function () { setMenu(false); });
    });

    // Escape cierra el menú si está abierto.
    dom.on(document, 'keydown', function (e) {
      if (/** @type {KeyboardEvent} */ (e).key === 'Escape' && !panel.hidden) {
        setMenu(false);
        burger.focus();
      }
    });

    // Si la pantalla se agranda, el panel ya no aplica.
    dom.on(global, 'resize', function () {
      if (global.innerWidth >= DESKTOP_MIN_WIDTH && !panel.hidden) setMenu(false);
    });
  }

  TuLuz.initNavbar = initNavbar;
})(window);
