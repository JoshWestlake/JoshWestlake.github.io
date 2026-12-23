// Phone menu: the button toggles it; Escape, a tap outside or following a link closes it.
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;

  function set(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }
  function isOpen() { return nav.classList.contains('open'); }

  btn.addEventListener('click', function () { set(!isOpen()); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) { set(false); btn.focus(); }
  });
  // the tap that closes the menu must not also open the link underneath it
  var swallow = false;
  document.addEventListener('pointerdown', function (e) {
    swallow = isOpen() && !nav.contains(e.target) && !btn.contains(e.target);
    if (swallow) set(false);
  });
  document.addEventListener('click', function (e) {
    if (swallow && e.detail > 0) { e.preventDefault(); e.stopPropagation(); }
    swallow = false;
  }, true);
  window.matchMedia('(min-width:1024px)').addEventListener('change', function () { set(false); });
})();
