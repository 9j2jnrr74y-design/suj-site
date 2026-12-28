/* Société unie des journalistes : attentes plus courtes et mieux expliquées.
   1. Réveille le serveur dès l'ouverture de la page (au plus une fois toutes les cinq minutes).
   2. Quand une roue tourne depuis longtemps, ajoute une ligne rassurante sous le message. */
(function () {
  var API = window.SUJ_API || 'https://script.google.com/macros/s/AKfycbzvDI6yuaWSI1uQ-XBpg7DDcE1FzAHmWC7a_gkuqNCuRkdLADzu0lrwhkWGQqsHch348g/exec';
  try {
    var ev = +sessionStorage.getItem('suj_eveil') || 0;
    if (Date.now() - ev > 300000) {
      sessionStorage.setItem('suj_eveil', String(Date.now()));
      fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: '{"action":"ping"}' }).catch(function () {});
    }
  } catch (e) {}

  var L = (document.documentElement.lang || 'fr').slice(0, 2);
  var T = {
    fr: ['Encore quelques secondes…', 'Le serveur met plus de temps que d\'habitude. Merci de ne pas fermer la page.'],
    en: ['Just a few more seconds…', 'The server is taking longer than usual. Please keep this page open.'],
    de: ['Noch einige Sekunden…', 'Der Server braucht länger als üblich. Bitte schliessen Sie die Seite nicht.'],
    es: ['Unos segundos más…', 'El servidor tarda más de lo habitual. No cierre esta página.']
  }[L] || null;
  if (!T) T = ['Encore quelques secondes…', 'Le serveur met plus de temps que d\'habitude. Merci de ne pas fermer la page.'];

  var css = document.createElement('style');
  css.textContent = '.attente-plus{display:block;margin-top:.35rem;font-weight:400;font-size:.9em;color:var(--muted,#55627A)}' +
    '@media (prefers-reduced-motion:reduce){.roue{animation-duration:2.4s!important}}';
  document.head.appendChild(css);

  function suivre() {
    var maintenant = Date.now();
    var roues = document.querySelectorAll('.roue');
    for (var i = 0; i < roues.length; i++) {
      var r = roues[i], p = r.parentNode;
      if (!p || p.id === 'envoi' || p.id === 'montant-devise') continue;
      if (!p.offsetParent) {
        if (r._t0) { r._t0 = 0; r._n = -1; var v = p.querySelector('.attente-plus'); if (v) v.remove(); }
        continue;
      }
      if (!r._t0) { r._t0 = maintenant; continue; }
      var dt = maintenant - r._t0, n = dt > 15000 ? 1 : dt > 5000 ? 0 : -1;
      if (n < 0 || r._n === n) continue;
      r._n = n;
      var s = p.querySelector('.attente-plus');
      if (!s) { s = document.createElement('span'); s.className = 'attente-plus'; p.appendChild(s); }
      s.textContent = T[n];
    }
  }
  setInterval(suivre, 1000);
})();
