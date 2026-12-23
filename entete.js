/* En-tête complet du site, injecté sur les pages secondaires (le petit en-tête reste si JavaScript est absent) */
(function () {
  var d = document.documentElement; d.className += ' sujh-on';
  var L = {"fr": {"home": "index.html", "aria": "Accueil", "navl": "Navigation principale", "menu": "Menu", "items": [["index.html#missions", "Missions"], ["actualites.html", "Actualités"], ["la-societe.html", "Qui sommes-nous ?"], ["verif.html", "Vérifier une carte"], ["espace-membres.html", "Espace sociétaires"]], "join": ["adhesion.html", "Nous rejoindre"]}, "en": {"home": "index-en.html", "aria": "Home", "navl": "Main navigation", "menu": "Menu", "items": [["index-en.html#missions", "Missions"], ["actualites-en.html", "News"], ["la-societe-en.html", "About us"], ["verif.html", "Verify a card"], ["espace-membres-en.html", "Members' area"]], "join": ["adhesion-en.html", "Join us"]}, "de": {"home": "index-de.html", "aria": "Startseite", "navl": "Hauptnavigation", "menu": "Menü", "items": [["index-de.html#missions", "Aufgaben"], ["actualites-de.html", "Nachrichten"], ["la-societe-de.html", "Wer wir sind"], ["verif.html", "Einen Ausweis prüfen"], ["espace-membres-de.html", "Mitgliederbereich"]], "join": ["adhesion-de.html", "Werden Sie Mitglied"]}, "es": {"home": "index-es.html", "aria": "Inicio", "navl": "Navegación principal", "menu": "Menú", "items": [["index-es.html#missions", "Misiones"], ["actualites-es.html", "Actualidad"], ["la-societe-es.html", "¿Quiénes somos?"], ["verif.html", "Verificar un carné"], ["espace-membres-es.html", "Área de miembros"]], "join": ["adhesion-es.html", "Únase a nosotros"]}}, LOGO = "<circle cx=\"50\" cy=\"50\" r=\"46\" fill=\"#FFFFFF\" stroke=\"#1D3C6E\" stroke-width=\"3\"/><circle cx=\"50\" cy=\"50\" r=\"41\" fill=\"none\" stroke=\"#1D3C6E\" stroke-width=\"0.8\"/><text x=\"50\" y=\"44\" text-anchor=\"middle\" font-family=\"Newsreader, Georgia, serif\" font-weight=\"600\" font-size=\"27\" fill=\"#1D3C6E\" letter-spacing=\"1\">SUJ</text><line x1=\"24\" y1=\"63\" x2=\"36\" y2=\"63\" stroke=\"#1D3C6E\" stroke-width=\"0.9\"/><line x1=\"64\" y1=\"63\" x2=\"76\" y2=\"63\" stroke=\"#1D3C6E\" stroke-width=\"0.9\"/><rect x=\"38\" y=\"51\" width=\"24\" height=\"24\" fill=\"#DA291C\"/><rect x=\"47.75\" y=\"55.5\" width=\"4.5\" height=\"15\" fill=\"#FFFFFF\"/><rect x=\"42.5\" y=\"60.75\" width=\"15\" height=\"4.5\" fill=\"#FFFFFF\"/>";
  function go() {
    var old = document.querySelector('body > header:not(.sujh)'); if (!old || document.querySelector('.sujh')) return;
    var lg = (d.lang || 'fr').slice(0, 2); var T = L[lg] || L.fr;
    var here = location.pathname.split('/').pop() || 'index.html';
    var sec = /^actu-/.test(here) ? 1 : /^mission-/.test(here) ? 0 : -1; /* rubrique : articles → Actualités, missions → Missions */
    var h = document.createElement('div'); h.className = 'sujh'; h.setAttribute('role', 'banner');
    var lis = T.items.map(function (x) { return '<li><a href="' + x[0] + '"' + (x[0] === here ? ' aria-current="page"' : (T.items.indexOf(x) === sec ? ' aria-current="true"' : '')) + '>' + x[1] + '</a></li>'; }).join('');
    h.innerHTML = '<div class="sw"><a class="sb" href="' + T.home + '" aria-label="' + T.aria + '"><svg viewBox="0 0 100 100" aria-hidden="true">' + LOGO + '</svg><span>Société unie<br>des journalistes</span></a>' +
      '<nav class="sn" aria-label="' + T.navl + '"><ul>' + lis + '<li><a class="sj" href="' + T.join[0] + '">' + T.join[1] + '</a></li></ul></nav>' +
      '<div class="sr"><a class="sj sjm" href="' + T.join[0] + '">' + T.join[1] + '</a><button class="sbu" type="button" aria-label="' + T.menu + '" aria-expanded="false"><span></span><span></span><span></span></button></div></div>';
    var lang = old.querySelector('details.lang'); if (lang) h.querySelector('.sr').insertBefore(lang, h.querySelector('.sbu'));
    old.parentNode.replaceChild(h, old);
    var b = h.querySelector('.sbu'), w = h.querySelector('.sw');
    function over() { var c = h.classList.contains('compact'); h.classList.remove('compact'); var r = w.offsetHeight > 90; if (c) h.classList.add('compact'); return r; }
    function u() { var c = window.innerWidth < 1000 || over(); h.classList.toggle('compact', c); if (!c) { h.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } h.classList.remove('tight'); if (w.scrollWidth > w.clientWidth + 1) h.classList.add('tight'); }
    window.addEventListener('resize', u); u();
    b.addEventListener('click', function () { var o = h.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
