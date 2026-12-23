/* Société unie des journalistes : tableau du candidat (trouver ses parrains) */
(function () {
  var API = window.SUJ_API || 'https://script.google.com/macros/s/AKfycbzvDI6yuaWSI1uQ-XBpg7DDcE1FzAHmWC7a_gkuqNCuRkdLADzu0lrwhkWGQqsHch348g/exec';
  var GID = '214757946642-k9tb3natu80id9ea61r5odsf1rcvhaie.apps.googleusercontent.com';
  var FB_APP = window.SUJ_FB_APP || '1658471575463843';
  var root = document.getElementById('tableau'); if (!root) return;
  var q = new URLSearchParams(location.search), D = q.get('d') || '', C = q.get('c') || '';
  var etat = null;

  var css = document.createElement('style');
  css.textContent = '#tableau{max-width:40rem}#tableau .salut{font-weight:700;margin:0}#tableau h1{margin:.2rem 0 1.2rem}' +
    '#tableau .rech{position:relative}#tableau .rech input{width:100%;box-sizing:border-box;font:inherit;font-size:1.05rem;padding:.85rem 1rem .85rem 2.6rem;border:1px solid var(--line,#D9DEE7);border-radius:30px;background:#F1F2F4}' +
    '#tableau .rech svg{position:absolute;left:.95rem;top:50%;transform:translateY(-50%)}#tableau .astuce{font-size:.85rem;color:var(--muted,#55627A);margin:.4rem 0 0 1rem}' +
    '#tableau h2{font-size:1.25rem;margin:1.8rem 0 .8rem}#tableau .carnet{display:flex;align-items:center;justify-content:space-between;gap:1rem;width:100%;text-align:left;padding:1rem 1.1rem;border:0;border-radius:10px;background:#F4F5F7;font:inherit;cursor:pointer;color:inherit}' +
    '#tableau .carnet small{display:block;color:var(--muted,#55627A)}#tableau ul{list-style:none;padding:0;margin:.6rem 0 0}#tableau li{display:flex;align-items:center;gap:.9rem;padding:.8rem 0;border-bottom:1px solid var(--line,#D9DEE7)}' +
    '#tableau .ini{flex:none;width:46px;height:46px;border-radius:46px;background:var(--navy,#1D3C6E);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700}' +
    '#tableau .qui{flex:1;min-width:0}#tableau .qui b{display:block}#tableau .qui span{font-size:.85rem;color:var(--muted,#55627A)}#tableau .tag{display:inline-block;background:#ECEEF2;border-radius:20px;padding:.1rem .55rem;margin-right:.4rem;font-size:.8rem}' +
    '#tableau .plus{flex:none;width:46px;height:46px;border:0;border-radius:10px;background:#ECEEF2;cursor:pointer;font-size:1.4rem;color:var(--navy,#1D3C6E)}#tableau .plus:disabled{opacity:.5}' +
    '#tableau .chemin{display:flex;align-items:center;gap:.35rem;margin-top:.3rem;font-size:.8rem;color:var(--muted,#55627A)}#tableau .chemin i{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:20px;background:#C8102E;color:#fff;font-style:normal;font-size:.62rem;font-weight:700;margin-right:-.15rem;border:1.5px solid #fff}#tableau .chemin i:last-of-type{margin-right:.25rem}' +
    '#tableau .vide{color:var(--muted,#55627A)}#tableau .panneau{position:sticky;bottom:0;background:var(--surface,#fff);border-top:1px solid var(--line,#D9DEE7);box-shadow:0 -8px 20px rgba(22,35,58,.08);padding:1rem 1.1rem 1.2rem;margin-top:2rem;border-radius:14px 14px 0 0}' +
    '#tableau .jauge{position:relative;height:8px;border-radius:8px;background:#ECEEF2;margin:1rem 0 1.6rem}#tableau .jauge i{position:absolute;left:0;top:0;bottom:0;border-radius:8px;background:#C8102E}#tableau .jauge i.ok{background:#2E7D4F}' +
    '#tableau .jauge em{position:absolute;top:-3px;width:14px;height:14px;margin-left:-7px;border-radius:14px;background:#C9CED8}#tableau .jauge span{position:absolute;top:16px;transform:translateX(-50%);font-size:.8rem;color:var(--muted,#55627A);font-style:normal}' +
    '#tableau .feuille{position:fixed;inset:0;background:rgba(15,23,38,.55);display:flex;align-items:flex-end;justify-content:center;z-index:80}#tableau .feuille>div{background:var(--surface,#fff);width:100%;max-width:34rem;border-radius:16px 16px 0 0;padding:1.4rem 1.3rem 1.6rem}' +
    '#tableau textarea{width:100%;box-sizing:border-box;min-height:7rem;font:inherit;padding:.8rem;border:1px solid var(--line,#D9DEE7);border-radius:8px}#tableau .b{display:block;width:100%;margin-top:1rem;padding:.85rem;font:inherit;font-weight:700;border:0;border-radius:6px;background:var(--navy,#1D3C6E);color:#fff;cursor:pointer}' +
    '#tableau .ouvrir{display:flex;justify-content:space-between;width:100%;background:none;border:0;font:inherit;font-size:1.2rem;font-weight:700;color:inherit;cursor:pointer;padding:0;font-family:var(--display,Georgia,serif)}#tableau .dem{max-height:40vh;overflow:auto}#tableau .b:disabled{opacity:.55}#tableau .err{color:#C8102E;font-weight:600}#tableau .fermer{float:right;background:none;border:0;font-size:1.6rem;cursor:pointer;line-height:1}';
  css.textContent += '#tableau img.ini{object-fit:cover;background:#ECEEF2}#tableau .drop{position:absolute;left:0;right:0;top:calc(100% + .5rem);z-index:30;background:var(--surface,#fff);border-radius:16px;box-shadow:0 12px 32px rgba(22,35,58,.18);padding:.6rem 1.1rem}' +
    '#tableau .drop ul{margin:0}#tableau .drop li{display:block;border-bottom:1px solid var(--line,#D9DEE7);padding:.9rem 0}#tableau .drop li:last-child{border-bottom:0}#tableau .drop .qui{display:flex;align-items:center;gap:.9rem}#tableau .drop .qui>span{color:inherit;font-size:1rem}#tableau .drop .qui b{font-size:1.05rem}#tableau .drop .qui span.t{display:block;color:var(--muted,#55627A);font-size:.9rem}#tableau .drop .qui .ini{color:#fff;font-size:1rem}#tableau .drop svg{position:static;transform:none}' +
    '#tableau .env{display:flex;align-items:center;justify-content:center;gap:.5rem;width:100%;height:auto;margin-top:.7rem;padding:.8rem;border:0;border-radius:10px;background:#F1F2F4;font:inherit;font-size:1rem;font-weight:700;color:inherit;cursor:pointer}#tableau .env:disabled{opacity:.6;cursor:default}' +
    '#tableau .piste{display:flex;align-items:center;gap:.8rem;width:100%;padding:.7rem 0;border:0;background:none;font:inherit;text-align:left;color:inherit;cursor:pointer}#tableau .piste .rond{flex:none;width:40px;height:40px;border-radius:40px;background:#F1F2F4;display:flex;align-items:center;justify-content:center}#tableau .piste .rond svg{position:static;transform:none}#tableau .piste.grise{color:var(--muted,#55627A)}#tableau .piste .tourne{margin-left:auto;font-size:1.2rem}' +
    '#tableau .drop .astuce{border-top:1px solid var(--line,#D9DEE7);margin:.4rem 0 0;padding:.8rem 0 .3rem;font-size:.9rem}#tableau .etapes{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:1rem 0 1.2rem}#tableau .etapes i{height:8px;border-radius:8px;background:#ECEEF2}#tableau .etapes i.on{background:#C8102E}#tableau .etapes.ok i{background:#2E7D4F}';
  css.textContent += '.envoi{margin:.8rem 0 0;font-weight:600;color:#1D3C6E}.roue{display:inline-block;width:1.1em;height:1.1em;border:3px solid #c9d3e3;border-top-color:#1D3C6E;border-radius:50%;animation:roue .8s linear infinite;vertical-align:-.2em;margin-right:.55em}@keyframes roue{to{transform:rotate(360deg)}}';
  document.head.appendChild(css);
  // roue d'attente, sur le modèle de carte.html (classe « envoi », span « roue »)
  function roue(apres, txt) { var p = document.createElement('p'); p.className = 'envoi'; p.setAttribute('role', 'status'); p.innerHTML = '<span class="roue" aria-hidden="true"></span>'; p.appendChild(document.createTextNode(txt)); apres.parentNode.insertBefore(p, apres.nextSibling); return function () { p.remove(); }; }

  function post(o) { o.d = D; o.c = C; return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ini(n) { return esc(String(n).split(/\s+/).filter(Boolean).slice(0, 2).map(function (x) { return x[0]; }).join('').toUpperCase()); }
  function ava(m, cl) { var p = m && m.photo; if (p && /^(https:\/\/[a-z0-9.-]+\.googleusercontent\.com\/|data:image\/(jpeg|png);base64,)/.test(p)) return '<img class="' + (cl || 'ini') + '" src="' + esc(p) + '" alt="" referrerpolicy="no-referrer">'; return '<span class="' + (cl || 'ini') + '">' + ini(m.nom) + '</span>'; }
  function nbp(n) { return n + ' parrain' + (n > 1 ? 's' : ''); }
  var LOUPE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16233A" stroke-width="2.2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8"/></svg>';

  if (!D || !C) { root.innerHTML = '<p class="err">Ce lien n\'est pas valable. Utilisez celui reçu par e-mail.</p>'; return; }
  root.innerHTML = '<p class="envoi" role="status"><span class="roue" aria-hidden="true"></span>Chargement de votre tableau de parrainage…</p>';

  function ligne(m, sousTitre) {
    var ch = (m.liens && m.liens.length) ? '<span class="chemin">' + m.liens.slice(0, 2).map(function (n) { return '<i title="' + esc(n) + '">' + ini(n) + '</i>'; }).join('') +
      'Parrainage en commun avec ' + esc(m.liens[0]) + (m.liens.length > 1 ? ' et ' + (m.liens.length - 1) + ' autre' + (m.liens.length > 2 ? 's' : '') : '') + '</span>' : '';
    return '<li>' + ava(m) + '<span class="qui"><b>' + esc(m.nom) + '</b><span>' + sousTitre + '</span>' + ch + '</span>' +
      '<button type="button" class="plus" data-ref="' + esc(m.ref) + '" data-nom="' + esc(m.nom) + '" data-photo="' + esc(m.photo || '') + '"' + (m.deja ? ' disabled title="Demande déjà envoyée"' : ' aria-label="Demander le parrainage de ' + esc(m.nom) + '"') + '>' + (m.deja ? '✓' : '+') + '</button></li>';
  }

  function afficher(r) {
    etat = r;
    var sugg = (r.suggestions || []).map(function (m) {
      return ligne(m, (m.motif === 'contacts' ? '<span class="tag">Fait partie de vos contacts</span>' : m.motif === 'reseau' ? '<span class="tag">Chemin de parrainage</span>' : '<span class="tag">Suggestion</span>') + nbp(m.parrains));
    }).join('');
    root.innerHTML = '<p class="salut">Bienvenue ' + esc(r.prenom) + '</p><h1>Trouvez vos parrains parmi vos confrères et vos proches</h1>' +
      '<div class="rech">' + LOUPE + '<input id="t-rech" type="search" placeholder="Rechercher parmi vos confrères, vos amis, votre famille" autocomplete="off"><div class="drop" id="t-drop" hidden></div></div>' +
      '<h2>Suggestions</h2><button type="button" class="carnet" id="t-carnet"><span>Trouvez plus de suggestions via vos contacts Google<small id="t-sync">' + (r.sync ? 'Synchronisé le ' + esc(r.sync) : 'Vos contacts sont enregistrés par la Société pour vous proposer des parrains.') + '</small></span><span aria-hidden="true">→</span></button>' +
      (FB_APP ? '<button type="button" class="carnet" id="t-fb" style="margin-top:.6rem"><span>Connecter votre carnet d\'adresses Facebook<small id="t-fsync">' + (r.fsync ? 'Synchronisé le ' + esc(r.fsync) : 'Seuls les amis qui ont eux-mêmes relié leur compte Facebook au site sont retrouvés.') + '</small></span><span aria-hidden="true">+</span></button>' : '') +
      '<p class="err" id="t-cerr" hidden></p>' +
      (sugg ? '<ul>' + sugg + '</ul>' : '<p class="vide">Aucune suggestion pour l\'instant. Cherchez vos confrères par leur nom ou connectez vos contacts.</p>') +
      panneau(r);
    var t, inp = root.querySelector('#t-rech');
    inp.addEventListener('input', function () { clearTimeout(t); t = setTimeout(chercher, 350); });
    inp.addEventListener('focus', function () { if (inp.value.trim().length < 3) pistes(); });
    root.querySelector('#t-carnet').onclick = carnet;
    if (FB_APP) root.querySelector('#t-fb').onclick = carnetFB;
  }

  function panneau(r) {
    var n = (r.demandes || []).length, min = r.minimum || 3, rec = r.recommande || 5, max = rec + 1;
    var pct = Math.min(100, n / max * 100), manque = Math.max(0, min - n);
    var txt = (r.etat && r.etat.complet) ? 'Vos parrainages sont complets : votre inscription est validée.' : manque ? 'Envoyez encore <b>' + manque + '</b> demande' + (manque > 1 ? 's' : '') + ' de parrainage pour atteindre le minimum requis.'
      : (n < rec ? 'Minimum atteint. ' + rec + ' demandes sont recommandées pour réunir vos parrains plus vite.' : 'Toutes vos demandes sont parties.');
    var liste = (r.demandes || []).map(function (x) { return '<li><span class="ini">' + ini(x.nom) + '</span><span class="qui"><b>' + esc(x.nom) + '</b><span>' + (x.repondu ? 'A répondu' : 'Demande envoyée') + '</span></span></li>'; }).join('');
    return '<div class="panneau"><button type="button" class="ouvrir" aria-expanded="false"><span>Demandes envoyées (' + n + ')</span><span aria-hidden="true">▴</span></button>' + (function () { var fait = r.etat && r.etat.complet, k = fait ? 3 : Math.min(3, n); return '<div class="etapes' + (fait ? ' ok' : '') + '" aria-label="' + k + ' sur 3"><i class="' + (k > 0 ? 'on' : '') + '"></i><i class="' + (k > 1 ? 'on' : '') + '"></i><i class="' + (k > 2 ? 'on' : '') + '"></i></div>'; })() +
      '<p>' + txt + '</p>' + (r.etat ? '<p class="vide">Où en est votre candidature : ' + esc(r.etat.texte) + '</p>' : '') + (liste ? '<ul class="dem" hidden>' + liste + '</ul>' : '') + '</div>';
  }

  root.addEventListener('click', function (e) {
    var o = e.target.closest && e.target.closest('.ouvrir');
    if (o) { var ul = root.querySelector('.dem'), ouvert = o.getAttribute('aria-expanded') === 'true'; o.setAttribute('aria-expanded', String(!ouvert)); o.lastChild.textContent = ouvert ? '▴' : '▾'; if (ul) ul.hidden = ouvert; return; }
    var b = e.target.closest && e.target.closest('.plus'); if (!b || b.disabled) return;
    demande(b.getAttribute('data-ref'), b.getAttribute('data-nom'), b.getAttribute('data-photo'));
  });

  document.addEventListener('click', function (e) { var d = root.querySelector('#t-drop'); if (d && e.target.isConnected && !(e.target.closest && e.target.closest('.rech'))) d.hidden = true; });
  var PISTES = ['vos collègues de rédaction', 'vos camarades d\'école de journalisme', 'vos confrères de terrain', 'votre famille', 'vos amis'], ip = 0;
  function pistes() {
    var d = root.querySelector('#t-drop'), nf = String((etat && etat.nom) || '').trim();
    d.innerHTML = (nf ? '<button type="button" class="piste" id="t-nf"><span class="rond">' + LOUPE + '</span><span>Recherchez avec : <b>' + esc(nf) + '</b></span></button>' : '') +
      '<button type="button" class="piste grise" id="t-pi"><span class="rond" aria-hidden="true">💼</span><span>Suggestion : recherchez parmi ' + esc(PISTES[ip]) + '</span><span class="tourne" aria-label="Autre suggestion">↻</span></button>' +
      '<p class="astuce">Tapez le nom complet de la personne que vous recherchez pour de meilleurs résultats.</p>';
    d.hidden = false;
    var b = d.querySelector('#t-nf'); if (b) b.onclick = function () { var i = root.querySelector('#t-rech'); i.value = nf; i.focus(); chercher(); };
    d.querySelector('#t-pi').onclick = function () { ip = (ip + 1) % PISTES.length; pistes(); };
  }

  function chercher() {
    var inp = root.querySelector('#t-rech'), d = root.querySelector('#t-drop'), v = inp.value.trim();
    if (v.length < 3) { pistes(); return; }
    d.hidden = false; d.innerHTML = '<p class="envoi" role="status"><span class="roue" aria-hidden="true"></span>Recherche en cours…</p>';
    post({ action: 'rechercher', texte: v }).then(function (r) {
      if (!r.ok) { d.innerHTML = '<p class="err">' + esc(r.message) + '</p>'; return; }
      d.innerHTML = r.resultats.length ? '<ul>' + r.resultats.map(function (m) {
        return '<li><span class="qui">' + ava(m) + '<span><b>' + esc(m.nom) + '</b><span class="t">' + nbp(m.parrains) + '</span></span></span>' +
          '<button type="button" class="env plus" data-ref="' + esc(m.ref) + '" data-nom="' + esc(m.nom) + '" data-photo="' + esc(m.photo || '') + '"' + (m.deja ? ' disabled>✓ Demande envoyée' : '><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="8" r="4"/><path d="M3 20c0-3.5 3-6 7-6s7 2.5 7 6M19 8v6M16 11h6"/></svg>Envoyer une demande') + '</button></li>';
      }).join('') + '</ul>' : '<p class="vide">Aucun sociétaire ne porte ce nom.</p>';
    }).catch(function () { d.innerHTML = '<p class="err">Erreur du service. Réessayez dans un instant.</p>'; });
  }

  function demande(ref, nom, photo) {
    var p = nom.split(/\s+/)[0];
    var f = document.createElement('div'); f.className = 'feuille';
    f.innerHTML = '<div role="dialog" aria-modal="true" aria-label="Demander le parrainage"><button type="button" class="fermer" aria-label="Fermer">×</button>' +
      '<h2 style="margin:0 0 1rem">Demander le parrainage de…</h2><p style="display:flex;align-items:center;gap:.8rem">' + ava({ nom: nom, photo: photo }) + '<b>' + esc(nom) + '</b></p>' +
      '<label for="t-msg" style="display:block;font-weight:700;margin:1rem 0 .4rem">Votre message</label><textarea id="t-msg" maxlength="1000" placeholder="Un mot pour ' + esc(p) + '"></textarea>' +
      '<p class="err" hidden></p><button type="button" class="b">Envoyer une demande</button></div>';
    root.appendChild(f);
    var ta = f.querySelector('textarea'), b = f.querySelector('.b'), er = f.querySelector('.err');
    ta.focus();
    function fermer() { f.remove(); }
    f.querySelector('.fermer').onclick = fermer; f.onclick = function (e) { if (e.target === f) fermer(); };
    b.onclick = function () {
      if (ta.value.trim().length < 2) { er.textContent = 'Écrivez un mot à votre parrain.'; er.hidden = false; return; }
      b.disabled = true; b.textContent = 'Envoi…'; var stop = roue(b, 'Envoi de votre demande de parrainage…');
      post({ action: 'demander', ref: ref, message: ta.value.trim() }).then(function (r) {
        if (!r.ok) { stop(); b.disabled = false; b.textContent = 'Envoyer une demande'; er.textContent = r.message; er.hidden = false; return; }
        fermer(); var ts = document.createElement('div'); ts.className = 'toast'; ts.setAttribute('role', 'status'); ts.textContent = 'Demande envoyée à ' + nom + '.'; root.appendChild(ts); setTimeout(function () { ts.remove(); }, 4000);
        etat.demandes = r.demandes; etat.etat = r.etat; etat.suggestions = (etat.suggestions || []).filter(function (s) { return s.ref !== ref; }); afficher(etat);
      }).catch(function () { stop(); b.disabled = false; b.textContent = 'Envoyer une demande'; er.textContent = 'Erreur du service. Réessayez dans un instant.'; er.hidden = false; });
    };
  }

  function carnet() {
    var b = root.querySelector('#t-carnet'), er = root.querySelector('#t-cerr'), s = root.querySelector('#t-sync');
    function ko() { b.disabled = false; er.textContent = 'La connexion à vos contacts Google n\'a pas abouti. Réessayez.'; er.hidden = false; }
    function go() {
      window.google.accounts.oauth2.initTokenClient({ client_id: GID,
        scope: 'https://www.googleapis.com/auth/contacts.readonly https://www.googleapis.com/auth/contacts.other.readonly',
        callback: function (tok) {
          if (!tok || !tok.access_token) return ko();
          s.innerHTML = '<span class="roue" aria-hidden="true"></span>Lecture de vos contacts…'; s.setAttribute('role', 'status');
          lire(tok.access_token).then(function (contacts) {
            window.google.accounts.oauth2.revoke(tok.access_token, function () {});
            s.innerHTML = '<span class="roue" aria-hidden="true"></span>Enregistrement de ' + contacts.length + ' contacts…';
            return post({ action: 'carnetCandidat', contacts: contacts });
          }).then(function (r) {
            if (!r.ok) return ko();
            etat.suggestions = r.suggestions; etat.sync = r.n ? r.quand : ''; afficher(etat);
            if (!r.n) { var e2 = root.querySelector('#t-cerr'); e2.textContent = 'Aucun contact n\'a été lu. Avez-vous coché les deux accès aux contacts dans la fenêtre Google ?'; e2.hidden = false; }
          }).catch(ko);
        }, error_callback: ko }).requestAccessToken();
    }
    b.disabled = true; er.hidden = true;
    if (window.google && window.google.accounts && window.google.accounts.oauth2) return go();
    var x = document.createElement('script'); x.src = 'https://accounts.google.com/gsi/client'; x.async = true; x.onload = go; x.onerror = ko; document.head.appendChild(x);
  }


  function carnetFB() {
    var b = root.querySelector('#t-fb'), er = root.querySelector('#t-cerr');
    function ko(m) { b.disabled = false; er.textContent = m || 'La connexion à Facebook n\'a pas abouti. Réessayez.'; er.hidden = false; }
    function go() {
      FB.login(function (r) {
        if (!r || !r.authResponse) return ko('Vous n\'avez pas autorisé la connexion de votre carnet d\'adresses Facebook.');
        post({ action: 'carnetFacebook', fbtoken: r.authResponse.accessToken }).then(function (x) {
          if (!x.ok) return ko(x.message);
          etat.suggestions = x.suggestions; etat.fsync = x.quand; afficher(etat);
        }).catch(function () { ko(); });
      }, { scope: 'public_profile,user_friends' });
    }
    b.disabled = true; er.hidden = true;
    if (window.FB) return go();
    window.fbAsyncInit = function () { FB.init({ appId: FB_APP, version: 'v19.0' }); go(); };
    var x = document.createElement('script'); x.src = 'https://connect.facebook.net/fr_FR/sdk.js'; x.async = true; x.onerror = function () { ko(); }; document.head.appendChild(x);
  }

  function lire(token) {
    var out = [], hd = { Authorization: 'Bearer ' + token };
    function page(url, cle, pt) {
      return fetch(url + (pt ? '&pageToken=' + encodeURIComponent(pt) : ''), { headers: hd }).then(function (r) { return r.json(); }).then(function (j) {
        if (j.error) throw new Error(j.error.message || 'API');
        (j[cle] || []).forEach(function (p) {
          var n = ((p.names || [])[0] || {}).displayName || '';
          var m = (p.emailAddresses || []).map(function (e) { return e.value; }).filter(Boolean);
          var t = (p.phoneNumbers || []).map(function (e) { return e.canonicalForm || e.value; }).filter(Boolean);
          if (m.length || t.length) out.push({ n: n, m: m, t: t });
        });
        if (j.nextPageToken && out.length < 20000) return page(url, cle, j.nextPageToken);
      });
    }
    return Promise.all([
      page('https://people.googleapis.com/v1/people/me/connections?personFields=names,emailAddresses,phoneNumbers&pageSize=1000', 'connections'),
      page('https://people.googleapis.com/v1/otherContacts?readMask=names,emailAddresses,phoneNumbers&pageSize=1000', 'otherContacts')
    ]).then(function () { return out; });
  }

  function charger() {
    post({ action: 'tableau' }).then(function (r) {
      if (!r.ok) { root.innerHTML = '<p class="err">' + esc(r.message) + '</p>'; return; }
      if (etat && etat.sync) r.sync = etat.sync; if (etat && etat.fsync) r.fsync = etat.fsync;
      afficher(r);
    }).catch(function () { root.innerHTML = '<p class="err">Erreur du service. Réessayez dans un instant.</p>'; });
  }
  charger();
})();
