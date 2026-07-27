/* ============================================================================
 * DATA · CATÁLOGO
 * ----------------------------------------------------------------------------
 * PATRÓN: Repository sobre el DOM (fuente única de verdad = el HTML).
 *
 * El catálogo de razas y videos NO se declara en JavaScript. Vive en
 * index.html como <article> semánticos, y este módulo los lee para armar la
 * lista que consume la galería.
 *
 * ¿Por qué así? Antes el catálogo estaba en un array de JS y la página se
 * pintaba entera en el navegador: Google, Bing y los scrapers de WhatsApp y
 * Facebook recibían un <div> vacío. Al mover el contenido al HTML se indexa
 * todo sin ejecutar una línea de JavaScript, y al leerlo desde el DOM el texto
 * queda escrito UNA sola vez, sin copia paralela que se desincronice.
 *
 * CONTRATO DE MARCADO (index.html)
 *   <article class="g-card" data-item
 *            data-id     ...  identificador estable, también es el id del <article>
 *            data-kind   ...  'foto' | 'video'
 *            data-src    ...  ruta al archivo grande que abre el lightbox
 *            data-width  ...  ancho intrínseco  (evita saltos de layout)
 *            data-height ...  alto intrínseco
 *            data-poster ...  sólo videos: fotograma de portada
 *     <h3 class="g-card__name">   … nombre
 *     <p  class="g-card__alias">  … subtítulo
 *     <p  class="g-card__desc">   … descripción corta
 *     <p  class="g-card__long">   … descripción completa
 *     <ul class="hui-chips"><li>  … rasgos
 * ========================================================================== */

(function (global) {
  'use strict';

  var TuLuz = global.TuLuz = global.TuLuz || {};
  var dom = TuLuz.dom;

  /**
   * @typedef {Object} MediaItem
   * @property {string} id
   * @property {'foto'|'video'} kind
   * @property {string} src        Ruta al archivo grande.
   * @property {string} poster     Fotograma de portada ('' si es una foto).
   * @property {number} width      Ancho intrínseco en px (0 si no se declaró).
   * @property {number} height     Alto intrínseco en px (0 si no se declaró).
   * @property {string} name       Nombre de la raza / del clip.
   * @property {string} alias      Nombre alternativo o subtítulo.
   * @property {string} short      Descripción breve (la de la tarjeta).
   * @property {string} long       Descripción completa (la del lightbox).
   * @property {string[]} tags     Rasgos cortos que se muestran como chips.
   * @property {HTMLElement} el    El <article> del que salió, para filtrarlo.
   */

  /**
   * @param {HTMLElement} el
   * @param {string} attr
   * @returns {number}
   */
  function num(el, attr) {
    var raw = el.getAttribute(attr);
    var n = raw ? parseInt(raw, 10) : 0;
    return isNaN(n) ? 0 : n;
  }

  /**
   * Lee todas las tarjetas de una grilla y devuelve el catálogo.
   * @param {ParentNode} root  La grilla `.gallery__grid`.
   * @returns {MediaItem[]}
   */
  function leerCatalogo(root) {
    return dom.$$('[data-item]', root).map(function (el) {
      var kind = el.getAttribute('data-kind') === 'video' ? 'video' : 'foto';
      return /** @type {MediaItem} */ ({
        id: el.getAttribute('data-id') || el.id,
        kind: kind,
        src: el.getAttribute('data-src') || '',
        poster: el.getAttribute('data-poster') || '',
        width: num(el, 'data-width'),
        height: num(el, 'data-height'),
        name: dom.text(dom.$('.g-card__name', el)),
        alias: dom.text(dom.$('.g-card__alias', el)),
        short: dom.text(dom.$('.g-card__desc', el)),
        long: dom.text(dom.$('.g-card__long', el)),
        tags: dom.$$('.g-card__chips li', el).map(dom.text),
        el: el
      });
    });
  }

  TuLuz.leerCatalogo = leerCatalogo;
})(window);
