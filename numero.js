/* Numéro de membre, en haut de l'espace membres. Le serveur ne le donne qu'au membre connecté. */
(function () {
  var l = (document.documentElement.lang || 'fr').slice(0, 2);
  var T = {
    fr: { t: 'Mon numéro de membre', p: 'Donnez-le aux personnes que vous sollicitez pour un reportage ou un entretien. Elles le saisissent sur notre site, voient votre nom et savent que vous êtes membre. Il n\'est publié nulle part.', s: 'Pour votre signature :', x: 'Membre de la Société unie des journalistes, n° {n}, à vérifier sur suj-presse.ch/verif', c: 'Copier', k: 'Copié', i: 'Ce numéro n\'est plus actif. Écrivez à contact@suj-presse.ch.' },
    en: { t: 'My membership number', p: 'Give it to the people you approach for a report or an interview. They enter it on our site, see your name and know that you are a member. It is not published anywhere.', s: 'For your signature:', x: 'Member of the Société unie des journalistes, no. {n}, verify at suj-presse.ch/verif-en', c: 'Copy', k: 'Copied', i: 'This number is no longer active. Write to contact@suj-presse.ch.' },
    es: { t: 'Mi número de miembro', p: 'Déselo a las personas a las que se dirige para un reportaje o una entrevista. Lo introducen en nuestro sitio, ven su nombre y saben que usted es miembro. No se publica en ningún sitio.', s: 'Para su firma:', x: 'Miembro de la Société unie des journalistes, n.º {n}, verificable en suj-presse.ch/verif-es', c: 'Copiar', k: 'Copiado', i: 'Este número ya no está activo. Escriba a contact@suj-presse.ch.' },
    de: { t: 'Meine Mitgliedernummer', p: 'Geben Sie sie den Personen, die Sie für eine Reportage oder ein Interview anfragen. Sie geben sie auf unserer Website ein, sehen Ihren Namen und wissen, dass Sie Mitglied sind. Sie wird nirgends veröffentlicht.', s: 'Für Ihre Signatur:', x: 'Mitglied der Société unie des journalistes, Nr. {n}, prüfbar auf suj-presse.ch/verif-de', c: 'Kopieren', k: 'Kopiert', i: 'Diese Nummer ist nicht mehr aktiv. Schreiben Sie an contact@suj-presse.ch.' }
  }[l]; if (!T) return;
  function el(n, t, c) { var x = document.createElement(n); if (t) x.textContent = t; if (c) x.className = c; return x; }
  window.SUJ_numero = function (api, jeton) {
    var vieux = document.getElementById('m-numero'); if (vieux) vieux.remove();
    if (new URLSearchParams(location.search).get('actu')) return;
    api({ action: 'monNumero', jeton: jeton }).then(function (r) {
      if (!r || !r.ok || !r.numero || document.getElementById('m-numero')) return;
      var s = el('section', '', 'mbloc'); s.id = 'm-numero'; s.appendChild(el('h2', T.t));
      var b = el('div', '', 'esub'), n = el('p', r.numero); n.style.cssText = 'font-size:1.7rem;font-weight:800;letter-spacing:.03em;margin:0 0 .6rem'; b.appendChild(n);
      if (!r.actif) b.appendChild(el('p', T.i));
      else {
        b.appendChild(el('p', T.p)); b.appendChild(el('p', T.s, 'note'));
        var x = T.x.replace('{n}', r.numero), z = el('p', x), c = el('button', T.c, 'btn'); z.style.cssText = 'overflow-wrap:anywhere;margin:.2rem 0 .9rem'; c.type = 'button'; c.style.color = 'inherit';
        c.onclick = function () {
          function autre() { var a = document.createElement('textarea'); a.value = x; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); }
          (navigator.clipboard ? navigator.clipboard.writeText(x) : Promise.reject()).catch(autre).then(function () { c.textContent = T.k; setTimeout(function () { c.textContent = T.c; }, 2500); });
        };
        b.appendChild(z); b.appendChild(c);
      }
      s.appendChild(b); var k = document.getElementById('m-carte'); k.parentNode.insertBefore(s, k);
    }).catch(function () {});
  };
})();
