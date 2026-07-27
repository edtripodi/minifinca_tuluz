/* ============================================================================
 * CORE · MODAL
 * ----------------------------------------------------------------------------
 * Controlador accesible para un diálogo que YA existe en el HTML (no se crea
 * ni se destruye: sólo se muestra y se oculta con el atributo [hidden]).
 *
 * Se hace cargo de todo lo que un modal tiene que hacer bien:
 *   · cierra con Escape y con click en el fondo
 *   · bloquea el scroll de la página de atrás
 *   · atrapa el foco adentro mientras está abierto (Tab y Shift+Tab)
 *   · devuelve el foco al elemento que lo abrió al cerrarse
 *
 * No sabe qué contenido muestra: eso lo decide quien lo usa (features/galeria).
 * ========================================================================== */

(function (global) {
  'use strict';

  var TuLuz = global.TuLuz = global.TuLuz || {};
  var dom = TuLuz.dom;

  /** Selector de todo lo que puede recibir foco dentro del diálogo. */
  var FOCUSABLE = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'video[controls]',
    '[tabindex]:not([tabindex="-1"])'
  ].join(',');

  /**
   * @typedef {Object} ModalController
   * @property {() => void} open
   * @property {() => void} close
   * @property {() => boolean} isOpen
   */

  /**
   * @param {HTMLElement} root  El contenedor `.hui-modal` completo.
   * @param {{onOpen?: () => void, onClose?: () => void}} [hooks]
   * @returns {ModalController}
   */
  function createModal(root, hooks) {
    hooks = hooks || {};

    var content = dom.$('.hui-modal__content', root);
    /** @type {Element|null} Quién tenía el foco antes de abrir. */
    var previouslyFocused = null;
    var open = false;

    /** Elementos enfocables visibles, en orden de tabulación. */
    function focusables() {
      return dom.$$(FOCUSABLE, root).filter(function (el) {
        return el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement;
      });
    }

    /** @param {KeyboardEvent} e */
    function onKeyDown(e) {
      if (!open) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }

      if (e.key !== 'Tab') return;

      // Trampa de foco: al llegar al borde de la lista, se vuelve al otro extremo.
      var list = focusables();
      if (!list.length) { e.preventDefault(); return; }

      var first = list[0];
      var last = list[list.length - 1];
      var active = document.activeElement;

      if (!root.contains(active)) { e.preventDefault(); first.focus(); return; }
      if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    }

    function doOpen() {
      if (open) return;
      open = true;
      previouslyFocused = document.activeElement;
      root.hidden = false;
      document.body.classList.add('is-locked');
      if (content) content.focus();
      if (hooks.onOpen) hooks.onOpen();
    }

    function close() {
      if (!open) return;
      open = false;
      root.hidden = true;
      document.body.classList.remove('is-locked');
      if (hooks.onClose) hooks.onClose();
      if (previouslyFocused && typeof (/** @type {HTMLElement} */ (previouslyFocused).focus) === 'function') {
        /** @type {HTMLElement} */ (previouslyFocused).focus();
      }
      previouslyFocused = null;
    }

    // Cualquier elemento con [data-modal-close] cierra: el fondo y la cruz.
    dom.$$('[data-modal-close]', root).forEach(function (el) {
      dom.on(el, 'click', close);
    });

    // El listener vive en document para poder cerrar aunque el foco se escape.
    dom.on(document, 'keydown', /** @type {EventListener} */ (onKeyDown));

    return {
      open: doOpen,
      close: close,
      isOpen: function () { return open; }
    };
  }

  TuLuz.createModal = createModal;
})(window);
