/* Cookie-Einwilligung und Google-Ads-Conversion-Tracking.
   Ohne Zustimmung wird nichts von Google geladen und kein Cookie gesetzt.
   Die Entscheidung wird nur im Browser gespeichert (localStorage "ll-consent"). */
(function () {
  var AW = 'AW-18520388530';
  var LABEL = '3F27CKvtnMwdELLnmv9E'; /* Conversion "Anfrage Formular (Danke-Seite)" */
  var KEY = 'll-consent';
  var en = (document.documentElement.lang || 'de').slice(0, 2) === 'en';
  var T = en ? {
    title: 'Cookies',
    text: 'With your consent, this website uses a cookie from Google Ads to measure whether enquiries come in through our ads. Without your consent the site stays cookie-free. ',
    more: 'Privacy policy',
    no: 'Decline', yes: 'Accept', settings: 'Cookie settings'
  } : {
    title: 'Cookies',
    text: 'Mit Ihrer Einwilligung setzt diese Website ein Cookie von Google Ads, um zu messen, ob Anfragen über unsere Anzeigen zustande kommen. Ohne Einwilligung bleibt die Seite cookie-frei. ',
    more: 'Datenschutzerklärung',
    no: 'Ablehnen', yes: 'Einverstanden', settings: 'Cookie-Einstellungen'
  };

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var isThanks = /\/danke(-de)?\.html$/.test(location.pathname);

  function loadTag() {
    if (window.__llTag) return;
    window.__llTag = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      ad_storage: 'granted', ad_user_data: 'granted',
      ad_personalization: 'denied', analytics_storage: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', AW, { allow_ad_personalization_signals: false });
    if (isThanks) window.gtag('event', 'conversion', { send_to: AW + '/' + LABEL });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + AW;
    document.head.appendChild(s);
  }

  /* Wer seine Zustimmung zurückzieht: Google-Cookies dieser Website löschen */
  function clearCookies() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!/^(_gcl_|_ga|_gid|FPAU|FPGCL)/.test(n)) return;
      var host = location.hostname, parts = host.split('.');
      var doms = ['', host, '.' + host, '.' + parts.slice(-2).join('.')];
      doms.forEach(function (d) {
        document.cookie = n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  var box;
  function close() { if (box) { box.remove(); box = null; } }
  function show() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'cc';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-live', 'polite');
    box.setAttribute('aria-label', T.title);
    box.innerHTML =
      '<p class="cc-text">' + T.text + '<a href="datenschutz.html#google-ads">' + T.more + '</a>.</p>' +
      '<div class="cc-btns">' +
      '<button type="button" class="btn sm cc-no">' + T.no + '</button>' +
      '<button type="button" class="btn sm cc-yes">' + T.yes + '</button>' +
      '</div>';
    box.querySelector('.cc-no').addEventListener('click', function () {
      var before = get();
      set('denied'); clearCookies(); close();
      if (before === 'granted') location.reload();
    });
    box.querySelector('.cc-yes').addEventListener('click', function () {
      set('granted'); close(); loadTag();
    });
    document.body.appendChild(box);
  }

  function footerLink() {
    var links = document.querySelector('.foot-links');
    if (!links || links.querySelector('.cc-open')) return;
    var a = document.createElement('a');
    a.href = '#'; a.className = 'cc-open'; a.textContent = T.settings;
    a.addEventListener('click', function (e) { e.preventDefault(); show(); });
    links.appendChild(a);
  }

  function init() {
    var c = get();
    if (c === 'granted') loadTag();
    else if (c !== 'denied') show();
    footerLink();
    document.querySelectorAll('[data-cc-open]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); show(); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
