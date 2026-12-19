// Clock in the header (as on the original site)
(function () {
  var el = document.getElementById('doc_time');
  if (!el) return;
  var months = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня',
    'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
  function pad(n) { return n <= 9 ? '0' + n : String(n); }
  function tick() {
    var d = new Date();
    el.innerHTML = pad(d.getDate()) + ' ' + months[d.getMonth()] + ' ' + d.getFullYear() +
      ' &nbsp;&nbsp;&nbsp;' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }
  tick();
  setInterval(tick, 1000);
})();

// "Back to top" button
(function () {
  var btn = document.getElementById('myBtn');
  if (!btn) return;
  function toggle() {
    var y = document.body.scrollTop || document.documentElement.scrollTop;
    btn.style.display = y > 500 ? 'block' : 'none';
  }
  window.addEventListener('scroll', toggle, { passive: true });
  btn.addEventListener('click', function () { window.scrollTo(0, 0); });
})();

// Bootstrap tooltips
$(function () {
  $('[data-toggle="tooltip"]').tooltip();
});

// Hide the small (mobile) header while scrolling down
(function () {
  var header = $('.header');
  var scrollPrev = 0;
  $(window).on('scroll', function () {
    var scrolled = $(window).scrollTop();
    if (scrolled > 50 && scrolled > scrollPrev) header.addClass('out');
    else header.removeClass('out');
    scrollPrev = scrolled;
  });
})();

// Smooth scroll to in-page anchors (menu "Моделі").
// Links that open a modal or move a carousel are left to Bootstrap.
(function () {
  var V = 0.1; // smaller = faster
  var links = document.querySelectorAll('a[href^="#"]:not([data-toggle]):not([data-slide])');
  Array.prototype.forEach.call(links, function (link) {
    link.addEventListener('click', function (e) {
      var hash = link.getAttribute('href');
      var target = hash.length > 1 && document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      var w = window.pageYOffset;
      var t = target.getBoundingClientRect().top;
      var start = null;
      function step(time) {
        if (start === null) start = time;
        var progress = time - start;
        var r = t < 0 ? Math.max(w - progress / V, w + t) : Math.min(w + progress / V, w + t);
        window.scrollTo(0, r);
        if (r !== w + t) requestAnimationFrame(step);
        else location.hash = hash;
      }
      requestAnimationFrame(step);
    });
  });
})();
