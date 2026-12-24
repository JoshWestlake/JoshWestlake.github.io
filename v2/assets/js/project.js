// Photo panel: pointing at, focusing or tapping a thumbnail shows its photo, and it stays.
(function () {
  document.querySelectorAll('.gallery').forEach(function (gallery) {
    var photos = gallery.querySelectorAll('.gallery__photo');
    var thumbs = gallery.querySelectorAll('.gallery__thumb');
    var current = 0;

    function swap(i) {
      if (i !== current) return;
      photos.forEach(function (p, j) { p.classList.toggle('is-on', j === i); });
    }
    function show(i) {
      if (i === current) return;
      current = i;
      thumbs.forEach(function (t, j) { t.setAttribute('aria-pressed', String(j === i)); });
      var photo = photos[i];
      if (photo.complete && photo.naturalWidth) return swap(i);
      // not here yet: keep the old photo up until this one can be drawn
      photo.loading = 'eager';
      photo.addEventListener('load', function () { swap(i); }, { once: true });
    }

    thumbs.forEach(function (thumb, i) {
      thumb.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') show(i); });
      thumb.addEventListener('focus', function () { show(i); });
      thumb.addEventListener('click', function () { show(i); });
    });

    function preload() {
      photos.forEach(function (p) { p.loading = 'eager'; p.decode().catch(function () {}); });
    }
    if (document.readyState === 'complete') preload();
    else window.addEventListener('load', preload);
  });
})();
