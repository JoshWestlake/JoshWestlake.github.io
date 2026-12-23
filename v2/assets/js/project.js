// Photo panel: a thumbnail shows its photo.
(function () {
  document.querySelectorAll('.gallery').forEach(function (gallery) {
    var photos = gallery.querySelectorAll('.gallery__photo');
    var thumbs = gallery.querySelectorAll('.gallery__thumb');
    thumbs.forEach(function (thumb, i) {
      thumb.addEventListener('click', function () {
        photos.forEach(function (p, j) { p.classList.toggle('is-on', j === i); });
        thumbs.forEach(function (t, j) { t.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
      });
    });
  });
})();
