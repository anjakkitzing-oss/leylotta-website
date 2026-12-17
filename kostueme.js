/* Kostüm-Unterseiten: Fotos in groß ansehen (Lightbox mit Pfeiltasten und Wischen) */
(function () {
  var lb = document.querySelector('.lb'); if (!lb) return;
  var img = lb.querySelector('.lb-img'), cnt = lb.querySelector('.lb-count');
  var links = [].slice.call(document.querySelectorAll('.pgal .pg'));
  var cover = document.querySelector('.prod-cover');
  var i = 0, last = null;
  function show(n) {
    i = (n + links.length) % links.length;
    img.src = links[i].getAttribute('href');
    var t = links[i].querySelector('img'); img.alt = t ? t.alt : '';
    cnt.textContent = (i + 1) + ' / ' + links.length;
  }
  function open(n, from) {
    last = from; show(n); lb.hidden = false; document.body.classList.add('lb-open');
    lb.querySelector('.lb-x').focus();
  }
  function close() { lb.hidden = true; document.body.classList.remove('lb-open'); img.src = ''; if (last) last.focus(); }
  links.forEach(function (a, n) { a.addEventListener('click', function (e) { e.preventDefault(); open(n, a); }); });
  if (cover) cover.addEventListener('click', function (e) { e.preventDefault(); open(0, cover); });
  lb.querySelector('.lb-x').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(i - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(i + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(i - 1);
    else if (e.key === 'ArrowRight') show(i + 1);
  });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 45) show(dx < 0 ? i + 1 : i - 1);
  });
})();

/* Kostüm-Videos: bei „Bewegung reduzieren“ anhalten und Steuerung zeigen */
(function () {
  if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  [].forEach.call(document.querySelectorAll('.pvid video'), function (v) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; });
})();
