/* ============================================================================
 * FEATURE · GALERÍA
 * ----------------------------------------------------------------------------
 * La única parte realmente interactiva de la página. Tres responsabilidades:
 *   1. filtrar las tarjetas (Todo / Las razas / Videos)
 *   2. abrir el lightbox con la ficha completa de una tarjeta
 *   3. moverse entre fichas con los botones o con las flechas del teclado
 *
 * IMPORTANTE: no crea ni destruye tarjetas. Las tarjetas son HTML estático que
 * ya vino en index.html; filtrar es poner o sacar el atributo [hidden]. Por eso
 * el contenido es indexable y la página no depende de JavaScript para existir.
 * ========================================================================== */

(function (global) {
  'use strict';

  var TuLuz = global.TuLuz = global.TuLuz || {};
  var dom = TuLuz.dom;

  /**
   * @param {HTMLElement} section       La <section id="galeria">.
   * @param {HTMLElement} modalRoot     El `.hui-modal` del lightbox.
   * @param {{ onChange?: () => void }} [hooks]  `onChange` avisa cuando cambió
   *        la lista visible (lo usa el reveal para observar tarjetas nuevas).
   */
  function initGaleria(section, modalRoot, hooks) {
    if (!section || !modalRoot) return;
    hooks = hooks || {};

    var grid = dom.$('.gallery__grid', section);
    if (!grid) return;

    /** @type {MediaItem[]} */
    var catalogo = TuLuz.leerCatalogo(grid);
    if (!catalogo.length) return;

    /* --- Referencias a los huecos del lightbox ---------------------------- */
    var slots = {
      media:   dom.$('[data-lb-media]', modalRoot),
      alias:   dom.$('[data-lb-alias]', modalRoot),
      name:    dom.$('[data-lb-name]', modalRoot),
      desc:    dom.$('[data-lb-desc]', modalRoot),
      chips:   dom.$('[data-lb-chips]', modalRoot),
      counter: dom.$('[data-lb-counter]', modalRoot),
      prev:    dom.$('[data-lb-prev]', modalRoot),
      next:    dom.$('[data-lb-next]', modalRoot)
    };

    var status = dom.$('[data-gallery-status]', section);

    /** Filtro activo: 'todas' | 'foto' | 'video'. */
    var filtro = 'todas';
    /** Id de la ficha abierta, o null. */
    var abiertoId = null;

    var modal = TuLuz.createModal(modalRoot, { onClose: onModalClose });

    /* --- Estado derivado --------------------------------------------------- */

    /** Tarjetas que el filtro actual deja a la vista, en orden de grilla. */
    function visibles() {
      return filtro === 'todas'
        ? catalogo
        : catalogo.filter(function (m) { return m.kind === filtro; });
    }

    /** @returns {number} Posición de la ficha abierta dentro de `visibles()`. */
    function indiceActual() {
      var lista = visibles();
      for (var i = 0; i < lista.length; i++) if (lista[i].id === abiertoId) return i;
      return -1;
    }

    /* --- 1. Filtro --------------------------------------------------------- */

    /** @param {string} key */
    function aplicarFiltro(key) {
      filtro = key;

      catalogo.forEach(function (item) {
        item.el.hidden = !(key === 'todas' || item.kind === key);
      });

      dom.$$('[data-filter]', section).forEach(function (tab) {
        tab.setAttribute('aria-pressed', tab.getAttribute('data-filter') === key ? 'true' : 'false');
      });

      if (status) {
        var n = visibles().length;
        status.textContent = n === 1 ? 'Se muestra 1 ficha.' : 'Se muestran ' + n + ' fichas.';
      }

      // Si el filtro dejó fuera la ficha abierta, se cierra el lightbox.
      if (abiertoId && indiceActual() === -1) modal.close();

      if (hooks.onChange) hooks.onChange();
    }

    /* --- 2. Lightbox ------------------------------------------------------- */

    /**
     * Reemplaza el contenido del panel de media. Se crea un nodo nuevo cada
     * vez a propósito: así un <video> anterior queda descartado y no sigue
     * sonando por detrás.
     * @param {MediaItem} item
     */
    function pintarMedia(item) {
      if (!slots.media) return;
      slots.media.textContent = '';

      if (item.kind === 'video') {
        var video = document.createElement('video');
        video.src = item.src;
        video.poster = item.poster;
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        video.setAttribute('aria-label', item.name);
        slots.media.appendChild(video);

        // Si el navegador bloquea el autoplay no pasa nada: queda el play.
        var p = video.play();
        if (p && typeof p.catch === 'function') p.catch(function () { /* autoplay bloqueado */ });
        return;
      }

      var img = document.createElement('img');
      img.src = item.src;
      img.alt = item.name + ' — ' + item.short;
      if (item.width) img.width = item.width;
      if (item.height) img.height = item.height;
      slots.media.appendChild(img);
    }

    /** @param {MediaItem} item */
    function pintarFicha(item) {
      var lista = visibles();
      var i = lista.indexOf(item);

      if (slots.alias) slots.alias.textContent = item.alias;
      if (slots.name) slots.name.textContent = item.name;
      if (slots.desc) slots.desc.textContent = item.long || item.short;
      if (slots.counter) slots.counter.textContent = (i + 1) + ' / ' + lista.length;

      if (slots.chips) {
        slots.chips.textContent = '';
        item.tags.forEach(function (tag, idx) {
          var li = document.createElement('li');
          li.className = dom.cx('hui-chip', ['hui-chip--rosa', '', 'hui-chip--amarillo'][idx % 3]);
          li.textContent = tag;
          slots.chips.appendChild(li);
        });
      }

      pintarMedia(item);
    }

    /** @param {string} id */
    function abrir(id) {
      var item = null;
      catalogo.forEach(function (m) { if (m.id === id) item = m; });
      if (!item) return;

      abiertoId = id;
      pintarFicha(item);
      modal.open();
    }

    /** Al cerrar hay que soltar el video para que no siga reproduciéndose. */
    function onModalClose() {
      abiertoId = null;
      if (slots.media) slots.media.textContent = '';
    }

    /** @param {number} delta  -1 anterior, +1 siguiente (da la vuelta). */
    function mover(delta) {
      var lista = visibles();
      var i = indiceActual();
      if (i < 0 || !lista.length) return;
      var next = (i + delta + lista.length) % lista.length;
      abiertoId = lista[next].id;
      pintarFicha(lista[next]);
    }

    /* --- 3. Cableado ------------------------------------------------------- */

    // Botón invisible que cubre cada tarjeta.
    catalogo.forEach(function (item) {
      var trigger = dom.$('.hui-card__trigger', item.el);
      if (trigger) dom.on(trigger, 'click', function () { abrir(item.id); });
    });

    // Pestañas del filtro.
    dom.$$('[data-filter]', section).forEach(function (tab) {
      dom.on(tab, 'click', function () {
        aplicarFiltro(tab.getAttribute('data-filter') || 'todas');
      });
    });

    if (slots.prev) dom.on(slots.prev, 'click', function () { mover(-1); });
    if (slots.next) dom.on(slots.next, 'click', function () { mover(1); });

    // Flechas del teclado, sólo mientras el lightbox está abierto.
    dom.on(document, 'keydown', function (e) {
      if (!modal.isOpen()) return;
      var key = /** @type {KeyboardEvent} */ (e).key;
      if (key === 'ArrowRight') mover(1);
      if (key === 'ArrowLeft') mover(-1);
    });

    aplicarFiltro('todas');
  }

  TuLuz.initGaleria = initGaleria;
})(window);
