/**
 * overlay-bg.js — Shared transparent-background support for all overlays.
 * Add <script src="js/overlay-bg.js"></script> at the END of <body> in each overlay.
 * When the URL contains ?bg=transparent the container background is removed.
 */
(function () {
  const params = new URLSearchParams(location.search);
  if (params.get('bg') === 'transparent') {
    // Target the first block-level container inside body
    const targets = document.querySelectorAll(
      '.container, .container-list, .container-cards, ' +
      '.survival-bar, .grid-container, .widget, ' +
      '.card, #card'
    );
    targets.forEach(el => {
      el.style.background = 'transparent';
      el.style.backdropFilter = 'none';
      el.style.webkitBackdropFilter = 'none';
      el.style.border = 'none';
      el.style.boxShadow = 'none';
    });
  }
})();
