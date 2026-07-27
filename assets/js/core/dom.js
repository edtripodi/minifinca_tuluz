/* ============================================================================
 * CORE · DOM
 * ----------------------------------------------------------------------------
 * Helpers mínimos sobre el DOM. Es la capa más baja: no conoce ninguna
 * sección de la página ni el dominio (gallinas, razas, videos).
 *
 * PATRÓN DE MÓDULOS
 * No se usan ES modules a propósito: `<script type="module">` no funciona con
 * el protocolo file://, y el requisito del proyecto es que index.html se pueda
 * abrir con doble clic, sin servidor ni paso de build. En su lugar, cada
 * archivo es un IIFE que cuelga lo que exporta de un único namespace global
 * (`window.TuLuz`) y los <script> se cargan en orden de dependencia.
 *
 * TIPADO
 * Se mantiene el criterio del proyecto: TypeScript vía anotaciones JSDoc.
 * `tsc --checkJs --noEmit` verifica estos archivos y los editores dan
 * autocompletado, pero el navegador los ejecuta tal cual, sin transpilar.
 * ========================================================================== */

(function (global) {
  'use strict';

  /** @type {Record<string, any>} */
  var TuLuz = global.TuLuz = global.TuLuz || {};

  /**
   * Primer elemento que coincide con el selector.
   * @param {string} selector
   * @param {ParentNode} [root]
   * @returns {HTMLElement|null}
   */
  function $(selector, root) {
    return /** @type {HTMLElement|null} */ ((root || document).querySelector(selector));
  }

  /**
   * Todos los elementos que coinciden, ya como Array (no NodeList).
   * @param {string} selector
   * @param {ParentNode} [root]
   * @returns {HTMLElement[]}
   */
  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  /**
   * Suscribe un listener y devuelve la función para darlo de baja.
   * @param {EventTarget} target
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} handler
   * @param {boolean|AddEventListenerOptions} [options]
   * @returns {() => void}
   */
  function on(target, type, handler, options) {
    target.addEventListener(type, handler, options);
    return function off() { target.removeEventListener(type, handler, options); };
  }

  /**
   * Texto de un elemento, sin espacios sobrantes ni saltos de línea del HTML.
   * @param {Element|null|undefined} el
   * @returns {string}
   */
  function text(el) {
    return el && el.textContent ? el.textContent.replace(/\s+/g, ' ').trim() : '';
  }

  /**
   * Une clases descartando valores vacíos.
   * @param {...(string|false|null|undefined)} parts
   * @returns {string}
   */
  function cx() {
    return Array.prototype.slice.call(arguments).filter(Boolean).join(' ');
  }

  /**
   * ¿El visitante pidió menos movimiento en su sistema operativo?
   * @returns {boolean}
   */
  function prefersReducedMotion() {
    return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /**
   * Scroll suave hasta un elemento, respetando `prefers-reduced-motion`.
   * @param {string} id
   */
  function scrollToId(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }

  TuLuz.dom = {
    $: $,
    $$: $$,
    on: on,
    text: text,
    cx: cx,
    prefersReducedMotion: prefersReducedMotion,
    scrollToId: scrollToId
  };
})(window);
