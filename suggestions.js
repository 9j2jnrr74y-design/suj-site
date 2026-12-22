/* Suggestions de parrainages dans l'espace sociétaires (inspiré de Gens de confiance) */
(function () {
  var L = (document.documentElement.lang || 'fr').slice(0, 2);
  var T = {
    fr: { titre: 'Suggestions de parrainages', sous: 'Des confrères attendent un parrain pour rejoindre la Société.', demande: 'Demande votre parrainage', carnet: 'Dans votre carnet d\'adresses', bouton: 'Parrainer', ignorer: 'Ignorer cette suggestion', erreur: 'Action impossible pour le moment. Réessayez.' },
    en: { titre: 'Sponsorship suggestions', sous: 'Fellow journalists are waiting for a sponsor to join the Société.', demande: 'Asks for your sponsorship', carnet: 'In your address book', bouton: 'Sponsor', ignorer: 'Dismiss this suggestion', erreur: 'This is not possible right now. Please try again.' },
    es: { titre: 'Sugerencias de padrinazgo', sous: 'Varios colegas esperan un padrino para unirse a la Société.', demande: 'Solicita su padrinazgo', carnet: 'En su agenda de contactos', bouton: 'Apadrinar', ignorer: 'Descartar esta sugerencia', erreur: 'No es posible por el momento. Inténtelo de nuevo.' },
    de: { titre: 'Vorschläge für Patenschaften', sous: 'Kolleginnen und Kollegen warten auf einen Paten, um der Société beizutreten.', demande: 'Bittet um Ihre Patenschaft', carnet: 'In Ihrem Adressbuch', bouton: 'Pate werden', ignorer: 'Vorschlag ausblenden', erreur: 'Das ist im Moment nicht möglich. Bitte versuchen Sie es erneut.' }
  }[L] || null;
  if (!T) return;

  var css = document.createElement('style');
  css.textContent =
    '#m-sugg{margin:0 0 2rem}' +
    '#m-sugg h2{margin:0 0 .2rem}#m-sugg .s-sous{margin:0 0 1rem;color:#5B6B82}' +
    '#m-sugg .s-rang{display:flex;gap:1rem;overflow-x:auto;scroll-snap-type:x mandatory;padding:.2rem .1rem 1rem;-webkit-overflow-scrolling:touch}' +
    '#m-sugg .s-carte{position:relative;flex:0 0 13.5rem;scroll-snap-align:start;background:#fff;border-radius:16px;box-shadow:0 2px 10px rgba(22,35,58,.10);padding:1.4rem 1rem 1.1rem;text-align:center;display:flex;flex-direction:column;align-items:center}' +
    '#m-sugg .s-x{position:absolute;top:.5rem;right:.5rem;width:2rem;height:2rem;border:0;background:none;color:#5B6B82;font-size:1.3rem;line-height:1;cursor:pointer;border-radius:50%}#m-sugg .s-x:hover{background:#EEF1F6}' +
    '#m-sugg .s-ph{width:5.5rem;height:5.5rem;border-radius:50%;object-fit:cover;background:#1D3C6E;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1.6rem;margin:0 0 .8rem}' +
    '#m-sugg .s-nom{font-weight:700;font-size:1.05rem;margin:0 0 .3rem;min-height:2.6em;display:flex;align-items:center}' +
    '#m-sugg .s-etat{color:#5B6B82;font-size:.92rem;margin:0 0 1rem}' +
    '#m-sugg .s-b{margin-top:auto;width:100%;padding:.7rem;border:0;border-radius:8px;background:#1D3C6E;color:#fff;font:inherit;font-weight:700;cursor:pointer}#m-sugg .s-b:disabled{opacity:.6;cursor:wait}' +
    '#m-sugg .s-err{color:#B3261E;margin:.3rem 0 0}' +
    '.vue-actu #m-sugg{display:none}';
  document.head.appendChild(css);

  function initiales(n) { return String(n || '').split(/\s+/).filter(Boolean).slice(0, 2).map(function (x) { return x.charAt(0).toUpperCase(); }).join(''); }

  window.SUJ_sugg = function (api, jeton) {
    var vieux = document.getElementById('m-sugg'); if (vieux) vieux.remove();
    if (!jeton) return;
    api({ action: 'suggestions', jeton: jeton }).then(function (r) {
      if (!r || !r.ok || !r.liste || !r.liste.length) return;
      var c = document.getElementById('m-contenu'); if (!c) return;
      var s = document.createElement('section'); s.id = 'm-sugg';
      var h = document.createElement('h2'); h.textContent = T.titre; s.appendChild(h);
      var p = document.createElement('p'); p.className = 's-sous'; p.textContent = T.sous; s.appendChild(p);
      var rang = document.createElement('div'); rang.className = 's-rang'; s.appendChild(rang);
      var err = document.createElement('p'); err.className = 's-err'; err.hidden = true; s.appendChild(err);
      r.liste.forEach(function (x) {
        var k = document.createElement('div'); k.className = 's-carte';
        var b0 = document.createElement('button'); b0.type = 'button'; b0.className = 's-x'; b0.setAttribute('aria-label', T.ignorer); b0.textContent = '×';
        b0.onclick = function () { k.remove(); if (!rang.children.length) s.remove(); api({ action: 'ignorerSuggestion', jeton: jeton, id: x.id }); };
        k.appendChild(b0);
        var ph;
        if (x.photo) { ph = document.createElement('img'); ph.src = x.photo; ph.alt = ''; }
        else { ph = document.createElement('div'); ph.textContent = initiales(x.nom); ph.setAttribute('aria-hidden', 'true'); }
        ph.className = 's-ph'; k.appendChild(ph);
        var n = document.createElement('p'); n.className = 's-nom'; n.textContent = x.nom; k.appendChild(n);
        var e = document.createElement('p'); e.className = 's-etat'; e.textContent = x.etat === 'demande' ? T.demande : T.carnet; k.appendChild(e);
        var b = document.createElement('button'); b.type = 'button'; b.className = 's-b'; b.textContent = T.bouton;
        b.onclick = function () {
          b.disabled = true; err.hidden = true;
          api({ action: 'parrainerSuggestion', jeton: jeton, id: x.id }).then(function (z) {
            if (z && z.ok && z.url) location.href = z.url; else { b.disabled = false; err.textContent = (z && z.message) || T.erreur; err.hidden = false; }
          }).catch(function () { b.disabled = false; err.textContent = T.erreur; err.hidden = false; });
        };
        k.appendChild(b);
        rang.appendChild(k);
      });
      c.parentNode.insertBefore(s, c);
    }).catch(function () {});
  };
})();
