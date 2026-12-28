// Store buttons follow the visitor's phone: on an iPhone the App Store comes
// first and fills the row, on Android Google Play does; on a computer both show.
(function () {
  var ua = navigator.userAgent || '';
  var platform = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in document) ? 'ios' : /Android/i.test(ua) ? 'android' : 'desktop';
  document.documentElement.setAttribute('data-platform', platform);
  // On a phone, the button in the bar goes straight to that phone's store.
  var store = document.querySelector('[data-store="' + platform + '"]');
  var get = document.querySelector('[data-get-app]');
  if (store && get) get.href = store.href;
  document.querySelectorAll('[data-store-buttons]').forEach(function (row) {
    if (platform === 'desktop') return;
    var mine = row.querySelector('[data-store="' + platform + '"]');
    var other = row.querySelector('[data-store="' + (platform === 'ios' ? 'android' : 'ios') + '"]');
    if (mine) { mine.classList.add('btn-primary'); mine.classList.remove('btn-ghost'); row.prepend(mine); }
    if (other) { other.classList.remove('btn-primary'); other.classList.add('btn-ghost'); }
  });
})();
