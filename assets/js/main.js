/* ============================================================================
 * MAIN · COMPOSITION ROOT
 * ----------------------------------------------------------------------------
 * Único lugar del proyecto donde se buscan elementos concretos del documento y
 * se conectan entre sí. Los módulos de core/, data/ y features/ no conocen
 * selectores de la página: los reciben desde acá.
 *
 * Todo lo de este archivo es MEJORA sobre una página que ya funciona: si falla,
 * si el visitante tiene JavaScript bloqueado o si un buscador no lo ejecuta, el
 * contenido completo sigue estando en index.html.
 *
 * Orden de carga de los <script> (ver el final de index.html):
 *   core/dom → core/modal → core/reveal → data/catalogo → features/* → main
 * ========================================================================== */

(function (global) {
  'use strict';

  var TuLuz = global.TuLuz;
  var dom = TuLuz.dom;

  /* --- 1. Navbar ---------------------------------------------------------- */
  TuLuz.initNavbar(
    dom.$('.nav'),
    dom.$('[data-nav-burger]'),
    dom.$('[data-nav-panel]')
  );

  /* --- 2. Aparición al scrollear ------------------------------------------ */
  var reveal = TuLuz.createReveal();

  /* --- 3. Galería (filtros + lightbox) ------------------------------------ */
  TuLuz.initGaleria(
    dom.$('#galeria'),
    dom.$('[data-lightbox]'),
    // Al cambiar el filtro aparecen tarjetas que nunca se observaron.
    { onChange: function () { reveal.scan(); } }
  );

  /* --- 4. Año del copyright ----------------------------------------------- */
  // El HTML trae un año fijo (así se ve bien sin JavaScript); acá se pone al día.
  dom.$$('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* --- 5. Primera pasada -------------------------------------------------- */
  reveal.scan();
})(window);
