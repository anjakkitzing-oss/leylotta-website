/* Herkunft von Google-Ads-Klicks ohne Cookies: liest Parameter aus der Adresse
   und gibt sie ans Anfrageformular weiter. Es wird nichts gespeichert. */
(function () {
  var p = new URLSearchParams(location.search);
  var clickIds = ['gclid', 'gbraid', 'wbraid'];
  var hasClickId = clickIds.some(function (k) { return p.get(k); });
  if (p.get('src') !== 'gads' && !hasClickId) return;
  var kampagnen = { '24367951634': 'Weihnachten 2026', '24362910684': 'Silvester & Neujahr', '24531481600': 'Buchungen 2027' };
  var typen = { p: 'passende Wortgruppe', e: 'genau passend', b: 'weitgehend passend' };
  var felder = {
    'Herkunft': 'Google Ads',
    'Google Ads Kampagne': kampagnen[p.get('cmp')] || p.get('cmp') || '',
    'Google Ads Suchbegriff': p.get('kw') || '',
    'Google Ads Keyword-Option': typen[p.get('mt')] || p.get('mt') || ''
  };
  /* Die Klick-ID von Google wandert mit, damit eine Anfrage auch dann der Anzeige
     zugeordnet werden kann, wenn jemand erst später den Cookies zustimmt. */
  var keep = ['src', 'cmp', 'kw', 'mt'].concat(clickIds);
  var qs = keep.filter(function (k) { return p.get(k); })
    .map(function (k) { return k + '=' + encodeURIComponent(p.get(k)); }).join('&');
  function withQs(h) {
    var parts = h.split('#');
    return parts[0] + (parts[0].indexOf('?') > -1 ? '&' : '?') + qs + (parts[1] ? '#' + parts[1] : '');
  }
  function fill() {
    document.querySelectorAll('form').forEach(function (f) {
      Object.keys(felder).forEach(function (name) {
        if (!felder[name]) return;
        var i = f.querySelector('input[name="' + name + '"]');
        if (!i) { i = document.createElement('input'); i.type = 'hidden'; i.name = name; f.appendChild(i); }
        i.value = felder[name];
      });
      var r = f.querySelector('input[name="redirect"]');
      if (r && r.value.indexOf('?') === -1) r.value = withQs(r.value);
    });
    /* Die Angaben wandern beim Klick auf andere Seiten dieser Website in der Adresse mit,
       damit sie auch dann im Formular ankommen, wenn man sich erst umschaut. */
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (!/^[a-z0-9\-]+\.html(\?|#|$)/i.test(h)) return;
      if (h.indexOf('src=gads') > -1 || h.indexOf('gclid=') > -1) return;
      a.setAttribute('href', withQs(h));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();
