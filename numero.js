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
    var av = window.SUJ_avance; window.SUJ_avance = null; function lire() { return api({ action: 'monNumero', jeton: jeton }); }
    (av ? av.then(function (r) { return r && r.ok ? r : lire(); }) : lire()).then(function (r) {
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
      if (r.actif) SUJ_avis(api, jeton, r.numero, s, r.avis);
    }).catch(function () {});
  };
})();

/* Recommandations reçues par le membre : il accepte ou refuse chaque publication. */
(function () {
  var l = (document.documentElement.lang || 'fr').slice(0, 2), P = l === 'fr' ? '' : '-' + l;
  var T = {
    fr: { t: 'Mes recommandations', v: 'Vous n\'avez pas encore reçu de recommandation.', q: 'Connaissez-vous cette personne, et acceptez-vous de publier ce texte ?', o: 'Oui, publier', n: 'Non, ne pas publier', p: 'Publiée', r: 'Retirer', i: 'Personne interviewée ou filmée', c: 'Collaborateur', d: 'Demander un avis', dp: 'Après la publication de votre reportage, envoyez ce message aux personnes que vous avez interviewées, filmées, ou qui ont travaillé avec vous. Ne l\'envoyez jamais à une source confidentielle.', m: 'Bonjour, mon reportage est publié. Votre avis m\'est utile, favorable ou non. Vous pouvez le donner ici : {u}', k: 'Copier le message', kk: 'Copié', e: 'Le service ne répond pas. Réessayez dans un instant.', co: 'Comment ça marche', w: 'Un instant…' },
    en: { t: 'My recommendations', v: 'You have not received a recommendation yet.', q: 'Do you know this person, and do you agree to publish this text?', o: 'Yes, publish', n: 'No, do not publish', p: 'Published', r: 'Withdraw', i: 'Interviewed or filmed', c: 'Worked with you', d: 'Ask for an opinion', dp: 'Once your report has been published, send this message to the people you interviewed or filmed, or who worked with you. Never send it to a confidential source.', m: 'Hello, my report has been published. Your opinion is useful to me, favourable or not. You can give it here: {u}', k: 'Copy the message', kk: 'Copied', e: 'The service is not responding. Please try again shortly.', co: 'How it works', w: 'One moment…' },
    es: { t: 'Mis recomendaciones', v: 'Todavía no ha recibido ninguna recomendación.', q: '¿Conoce a esta persona y acepta publicar este texto?', o: 'Sí, publicar', n: 'No, no publicar', p: 'Publicada', r: 'Retirar', i: 'Persona entrevistada o filmada', c: 'Colaborador', d: 'Pedir una opinión', dp: 'Después de publicar su reportaje, envíe este mensaje a las personas que ha entrevistado o filmado, o que han trabajado con usted. No lo envíe nunca a una fuente confidencial.', m: 'Buenos días: mi reportaje se ha publicado. Su opinión me resulta útil, favorable o no. Puede darla aquí: {u}', k: 'Copiar el mensaje', kk: 'Copiado', e: 'El servicio no responde. Inténtelo de nuevo en unos instantes.', co: 'Cómo funciona', w: 'Un momento…' },
    de: { t: 'Meine Empfehlungen', v: 'Sie haben noch keine Empfehlung erhalten.', q: 'Kennen Sie diese Person, und sind Sie mit der Veröffentlichung einverstanden?', o: 'Ja, veröffentlichen', n: 'Nein, nicht veröffentlichen', p: 'Veröffentlicht', r: 'Zurückziehen', i: 'Interviewt oder gefilmt', c: 'Zusammenarbeit', d: 'Um eine Rückmeldung bitten', dp: 'Senden Sie diese Nachricht nach der Veröffentlichung Ihrer Reportage an die Personen, die Sie interviewt oder gefilmt haben oder die mit Ihnen gearbeitet haben. Senden Sie sie nie an eine vertrauliche Quelle.', m: 'Guten Tag, meine Reportage ist veröffentlicht. Ihre Rückmeldung ist für mich nützlich, ob positiv oder nicht. Sie können sie hier geben: {u}', k: 'Nachricht kopieren', kk: 'Kopiert', e: 'Der Dienst antwortet nicht. Bitte versuchen Sie es gleich noch einmal.', co: 'So funktioniert es', w: 'Einen Moment…' }
  }[l]; if (!T) return;
  function el(n, t, c) { var x = document.createElement(n); if (t) x.textContent = t; if (c) x.className = c; return x; }
  function bouton(t, c) { var b = el('button', t, c); b.type = 'button'; b.style.margin = '.7rem .6rem 0 0'; if (c === 'btn') b.style.color = 'inherit'; return b; }
  window.SUJ_avis = function (api, jeton, numero, apres, deja) {
    var vieux = document.getElementById('m-avis'); if (vieux) vieux.remove();
    var s = el('section', '', 'mbloc'), z = el('div'), er = el('p', '', 'note'); s.id = 'm-avis'; s.appendChild(el('h2', T.t)); s.appendChild(z); er.setAttribute('role', 'alert'); er.style.color = '#B00F28'; er.hidden = true; s.appendChild(er);
    function dessine(r) {
      z.innerHTML = ''; if (!r.avis.length) z.appendChild(el('p', T.v));
      r.avis.forEach(function (a) {
        var b = el('div', '', 'esub'), t = el('p', a.texte), q = el('p', a.nom); b.style.overflowWrap = 'anywhere'; t.style.whiteSpace = 'pre-line'; q.style.cssText = 'font-weight:700;margin:.4rem 0 0'; b.appendChild(t); b.appendChild(q); b.appendChild(el('p', (a.role === 'collaborateur' ? T.c : T.i) + ', ' + a.sujet, 'note'));
        function rep(choix, bt) { bt.onclick = function () { er.hidden = true; var tx = bt.textContent; [].forEach.call(b.querySelectorAll('button'), function (x) { x.disabled = true; }); bt.textContent = T.w; api({ action: 'avisRepondre', jeton: jeton, ref: a.ref, choix: choix }).then(function (r) { if (!r || !r.ok) throw 0; dessine(r); }).catch(function () { bt.textContent = tx; [].forEach.call(b.querySelectorAll('button'), function (x) { x.disabled = false; }); er.textContent = T.e; er.hidden = false; }); }; b.appendChild(bt); }
        if (a.publiee) { var ok = el('p', T.p); ok.style.cssText = 'color:#1E7B45;font-weight:700;margin:.4rem 0 0'; b.appendChild(ok); rep('retirer', bouton(T.r, 'btn')); }
        else { var qq = el('p', T.q); qq.style.margin = '.8rem 0 0'; b.appendChild(qq); rep('publier', bouton(T.o, 'btn primary')); rep('retirer', bouton(T.n, 'btn')); }
        z.appendChild(b);
      });
    }
    (deja ? Promise.resolve({ ok: true, avis: deja }) : api({ action: 'avisMiens', jeton: jeton })).then(function (r) {
      if (!r || !r.ok || document.getElementById('m-avis')) return; dessine(r);
      var b = el('div', '', 'esub'), h = el('h3', T.d), m = T.m.replace('{u}', 'https://suj-presse.ch/avis' + P + '.html?n=' + numero.replace(/^SUJ-/, '')), x = el('p', m), k = bouton(T.k, 'btn'), p = el('p', '', 'note'), a = el('a', T.co);
      x.style.cssText = 'overflow-wrap:anywhere;margin:.9rem 0 0;padding-left:.9rem;border-left:3px solid #E7BFA8'; a.href = 'charte' + P + '.html#recommandations'; p.style.marginTop = '.9rem'; p.appendChild(a); h.style.marginTop = '0';
      k.onclick = function () { function autre() { var c = document.createElement('textarea'); c.value = m; c.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(c); c.select(); document.execCommand('copy'); c.remove(); } (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).catch(autre).then(function () { k.textContent = T.kk; setTimeout(function () { k.textContent = T.k; }, 2500); }); };
      [h, el('p', T.dp), x, k, p].forEach(function (e) { b.appendChild(e); }); s.appendChild(b); apres.parentNode.insertBefore(s, apres.nextSibling);
    }).catch(function () {});
  };
})();
