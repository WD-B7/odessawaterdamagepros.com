(function () {
  var h = document.querySelector('.site');
  var b = document.querySelector('.navtoggle');
  if (!h || !b) { return; }
  b.addEventListener('click', function () {
    var open = h.classList.toggle('open');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
})();
