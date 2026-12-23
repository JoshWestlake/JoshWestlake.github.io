// Experience page. Desktop: hover, focus or click a tile to show its panel, one is
// always selected. Phone: tap opens an entry in place, tapping the open one closes it.
(() => {
  const desktop = matchMedia('(min-width:1024px)');
  const entries = [...document.querySelectorAll('.entry')];
  let last = entries[0];

  const show = (entry) => {
    for (const e of entries) {
      e.classList.toggle('is-on', e === entry);
      e.querySelector('.tile').setAttribute('aria-expanded', e === entry);
    }
    if (entry) last = entry;
  };

  for (const entry of entries) {
    const tile = entry.querySelector('.tile');
    const preview = () => { if (desktop.matches) show(entry); };
    tile.addEventListener('mouseenter', preview);
    tile.addEventListener('focus', preview);
    tile.addEventListener('click', () => {
      if (desktop.matches) return show(entry);
      const before = tile.getBoundingClientRect().top;
      show(entry.classList.contains('is-on') ? null : entry);
      // An open entry above may have just closed: keep the tapped tile where it was.
      const moved = tile.getBoundingClientRect().top - before;
      if (moved) scrollBy({ top: moved, behavior: 'instant' });
    });
  }

  // Everything can be closed on a phone, but the desktop layout needs one selected.
  desktop.addEventListener('change', () => {
    if (desktop.matches && !document.querySelector('.entry.is-on')) show(last);
  });
})();
