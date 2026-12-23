// Desktop: pointing at or tabbing to a tile shows that build in the big panel and recolours the page.
(function () {
  var colours = ['--blue', '--amber', '--green', '--cyan'];
  var stage = document.querySelector('.stage');
  var parts = document.querySelectorAll('[data-i]');

  function show(i) {
    parts.forEach(function (el) { el.classList.toggle('on', el.dataset.i === String(i)); });
    stage.style.setProperty('--accent', 'var(' + colours[i] + ')');
  }
  document.querySelectorAll('.pick').forEach(function (tile) {
    var i = Number(tile.dataset.i);
    tile.addEventListener('mouseenter', function () { show(i); });
    tile.addEventListener('focus', function () { show(i); });
  });

  // index.html?n=2 opens on the third build
  var n = new URLSearchParams(location.search).get('n');
  if (/^[0-3]$/.test(n)) show(Number(n));
})();
