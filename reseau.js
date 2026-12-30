/* Société unie des journalistes : espace membres, bloc « Votre réseau » (contacts Google, compte Facebook) */
(function () {
  var API = window.SUJ_API || 'https://script.google.com/macros/s/AKfycbzvDI6yuaWSI1uQ-XBpg7DDcE1FzAHmWC7a_gkuqNCuRkdLADzu0lrwhkWGQqsHch348g/exec';
  var GID = '214757946642-k9tb3natu80id9ea61r5odsf1rcvhaie.apps.googleusercontent.com';
  var FB_APP = window.SUJ_FB_APP || '1658471575463843';
  var L = (document.documentElement.lang || 'fr').slice(0, 2);
  var TX = {
    fr: { titre: 'Votre réseau', intro: 'Aidez les confrères qui vous connaissent à vous trouver quand ils demandent leurs parrains.',
      g: 'Comparer vos contacts Google', gs: 'Vos contacts sont comparés aux membres et aux candidats inscrits, puis effacés. Recommencez de temps en temps pour retrouver les nouveaux inscrits.',
      f: 'Relier votre compte Facebook', fs: 'Vos amis Facebook qui s\'inscrivent vous verront parmi leurs suggestions.',
      fok: 'Compte Facebook relié', fdel: 'Délier', gok: function (n) { return n + (n > 1 ? ' membres ou candidats retrouvés le' : ' membre ou candidat retrouvé le'); }, g0: 'Comparaison terminée : aucun membre ni candidat parmi vos contacts. Rien n\'a été conservé.', gdel: 'Supprimer',
      lecture: 'Lecture de vos contacts…', enr: 'Comparaison en cours…', errG: 'La comparaison n\'a pas abouti. Réessayez.', errF: 'La connexion à Facebook n\'a pas abouti. Réessayez.', vide: 'Aucun contact n\'a été lu. Avez-vous coché les deux accès aux contacts dans la fenêtre Google ?',
      supprimes: 'Ces correspondances ont été supprimées.', fdelok: 'Votre compte Facebook n\'est plus relié.' },
    en: { titre: 'Your network', intro: 'Help colleagues who know you find you when they look for sponsors.',
      g: 'Compare your Google contacts', gs: 'Your contacts are compared with registered members and applicants, then deleted. Repeat from time to time to find new applicants.',
      f: 'Link your Facebook account', fs: 'Facebook friends who sign up will see you among their suggestions.',
      fok: 'Facebook account linked', fdel: 'Unlink', gok: function (n) { return n + (n > 1 ? ' members or applicants found on' : ' member or applicant found on'); }, g0: 'Comparison complete: no member or applicant among your contacts. Nothing has been kept.', gdel: 'Delete',
      lecture: 'Reading your contacts…', enr: 'Comparing…', errG: 'The comparison did not go through. Please try again.', errF: 'The connection to Facebook failed. Please try again.', vide: 'No contacts were read. Did you tick both contact permissions in the Google window?',
      supprimes: 'These matches have been deleted.', fdelok: 'Your Facebook account is no longer linked.' },
    de: { titre: 'Ihr Netzwerk', intro: 'Helfen Sie Berufskollegen, die Sie kennen, Sie bei der Suche nach Paten zu finden.',
      g: 'Google-Kontakte vergleichen', gs: 'Ihre Kontakte werden mit den angemeldeten Mitgliedern und Bewerbern verglichen und danach gelöscht. Wiederholen Sie dies ab und zu, um neue Bewerber zu finden.',
      f: 'Facebook-Konto verknüpfen', fs: 'Facebook-Freunde, die sich anmelden, sehen Sie unter ihren Vorschlägen.',
      fok: 'Facebook-Konto verknüpft', fdel: 'Trennen', gok: function (n) { return n + (n > 1 ? ' Mitglieder oder Bewerber gefunden am' : ' Mitglied oder Bewerber gefunden am'); }, g0: 'Vergleich abgeschlossen: kein Mitglied und kein Bewerber unter Ihren Kontakten. Es wurde nichts gespeichert.', gdel: 'Löschen',
      lecture: 'Kontakte werden gelesen…', enr: 'Vergleich läuft…', errG: 'Der Vergleich ist fehlgeschlagen. Bitte erneut versuchen.', errF: 'Die Verbindung mit Facebook ist fehlgeschlagen. Bitte erneut versuchen.', vide: 'Es wurden keine Kontakte gelesen. Haben Sie im Google-Fenster beide Kontaktzugriffe angekreuzt?',
      supprimes: 'Diese Übereinstimmungen wurden gelöscht.', fdelok: 'Ihr Facebook-Konto ist nicht mehr verknüpft.' },
    es: { titre: 'Su red', intro: 'Ayude a los colegas que le conocen a encontrarle cuando buscan padrinos.',
      g: 'Comparar sus contactos de Google', gs: 'Sus contactos se comparan con los miembros y los candidatos inscritos y después se borran. Repítalo de vez en cuando para encontrar a los nuevos inscritos.',
      f: 'Vincular su cuenta de Facebook', fs: 'Sus amigos de Facebook que se inscriban le verán entre sus sugerencias.',
      fok: 'Cuenta de Facebook vinculada', fdel: 'Desvincular', gok: function (n) { return n + (n > 1 ? ' miembros o candidatos encontrados el' : ' miembro o candidato encontrado el'); }, g0: 'Comparación terminada: ningún miembro ni candidato entre sus contactos. No se ha conservado nada.', gdel: 'Borrar',
      lecture: 'Leyendo sus contactos…', enr: 'Comparación en curso…', errG: 'La comparación no se ha completado. Inténtelo de nuevo.', errF: 'La conexión con Facebook no se ha completado. Inténtelo de nuevo.', vide: 'No se ha leído ningún contacto. ¿Marcó los dos accesos a los contactos en la ventana de Google?',
      supprimes: 'Estas coincidencias han sido borradas.', fdelok: 'Su cuenta de Facebook ya no está vinculada.' }
  };
  var T = TX[L] || TX.fr;
  function jeton() { try { return sessionStorage.getItem('suj_j'); } catch (e) { return null; } }
  function post(o) { o.jeton = jeton(); return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var css = document.createElement('style');
  css.textContent = '#reseau-suj{margin:2rem 0 2.5rem;padding:1.4rem 0 0;border-top:1px solid var(--line,#D9DEE7)}#reseau-suj h2{font-size:1.3rem;margin:0 0 .3rem}#reseau-suj>p{color:var(--muted,#55627A);margin:0 0 1rem}' +
    '#reseau-suj .r-b{display:flex;align-items:center;gap:.8rem;width:100%;text-align:left;min-height:48px;padding:.9rem 1.1rem;margin-top:.75rem;border:0;border-radius:8px;background:#F2F2F2;color:#16233A;font:inherit;cursor:pointer}' +
    '#reseau-suj .r-b:hover:not(:disabled){background:#E8E8E8}#reseau-suj .r-b:disabled{opacity:.6;cursor:default}#reseau-suj .r-b svg{flex:none;width:20px;height:20px}#reseau-suj .r-b b{display:block}#reseau-suj .r-b small{display:block;color:var(--muted,#55627A)}' +
    '#reseau-suj .r-etat{font-size:.9rem;color:var(--muted,#55627A);margin:.4rem 0 0 .2rem}#reseau-suj .r-etat button{background:none;border:0;padding:0;font:inherit;color:#1D3C6E;text-decoration:underline;cursor:pointer;margin-left:.4rem}#reseau-suj .r-err{color:#B00020;margin:.5rem 0 0}';
  css.textContent += '.envoi{margin:.8rem 0 0;font-weight:600;color:#1D3C6E}.roue{display:inline-block;width:1.1em;height:1.1em;border:3px solid #c9d3e3;border-top-color:#1D3C6E;border-radius:50%;animation:roue .8s linear infinite;vertical-align:-.2em;margin-right:.55em}@keyframes roue{to{transform:rotate(360deg)}}#reseau-suj .r-etat .roue{width:1em;height:1em}';
  document.head.appendChild(css);

  var G = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
  var F = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M13.4 19.5v-6.2h2.1l.3-2.5h-2.4V9.3c0-.7.2-1.2 1.2-1.2h1.3V5.9c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.8H8.7v2.5h2.1v6.2z"/></svg>';

  var bloc = null;
  function monter() {
    var v = document.getElementById('v-membre'), c = document.getElementById('m-contenu');
    if (!v || v.hidden || !c || !jeton()) { if (bloc) { bloc.remove(); bloc = null; } return; }
    if (bloc && document.body.contains(bloc)) return;
    bloc = document.createElement('section'); bloc.id = 'reseau-suj';
    bloc.innerHTML = '<h2>' + T.titre + '</h2><p>' + T.intro + '</p>' +
      '<button type="button" class="r-b" id="r-g">' + G + '<span><b>' + T.g + '</b><small>' + T.gs + '</small></span></button><p class="r-etat" id="r-ge" hidden></p><p class="r-err" id="r-gx" role="alert" hidden></p>' +
      (FB_APP ? '<button type="button" class="r-b" id="r-f">' + F + '<span><b>' + T.f + '</b><small>' + T.fs + '</small></span></button><p class="r-etat" id="r-fe" hidden></p><p class="r-err" id="r-fx" role="alert" hidden></p>' : '');
    c.parentNode.insertBefore(bloc, c.nextSibling);
    bloc.querySelector('#r-g').onclick = google;
    if (FB_APP) {
      bloc.querySelector('#r-f').onclick = facebook;
      post({ action: 'facebookMembre', etat: 1 }).then(function (r) { if (r.ok) etatFB(r.relie); }).catch(function () {});
    }
  }
  function erreur(q, m) { var e = bloc.querySelector(q === 'g' ? '#r-gx' : '#r-fx'); if (!e) return; e.textContent = m || ''; e.hidden = !m; }
  function etatFB(relie) {
    var e = bloc.querySelector('#r-fe'); if (!e) return;
    bloc.querySelector('#r-f').hidden = !!relie; // une fois relié, on ne propose plus de relier
    if (!relie) { e.hidden = true; return; }
    erreur('f', '');
    e.innerHTML = '✓ ' + T.fok + '<button type="button">' + T.fdel + '</button>'; e.hidden = false;
    e.querySelector('button').onclick = function () {
      post({ action: 'facebookMembre', supprimer: 1 }).then(function (r) { if (r.ok) { etatFB(false); erreur('f', ''); e.hidden = false; e.textContent = T.fdelok; } });
    };
  }
  function etatG(n, quand) {
    var e = bloc.querySelector('#r-ge');
    if (!n) { e.textContent = '✓ ' + T.g0; e.hidden = false; return; }
    e.innerHTML = '✓ ' + T.gok(n) + ' ' + esc(quand) + '.<button type="button">' + T.gdel + '</button>'; e.hidden = false;
    e.querySelector('button').onclick = function () {
      post({ action: 'carnetMembre', supprimer: 1 }).then(function (r) { if (r.ok) e.textContent = T.supprimes; });
    };
  }

  function google() {
    var b = bloc.querySelector('#r-g'), e = bloc.querySelector('#r-ge');
    function ko(m) { b.disabled = false; e.hidden = true; e.textContent = ''; erreur('g', m || T.errG); }
    var lus = 0;
    function go() {
      window.google.accounts.oauth2.initTokenClient({ client_id: GID,
        scope: 'https://www.googleapis.com/auth/contacts.readonly https://www.googleapis.com/auth/contacts.other.readonly',
        callback: function (tok) {
          if (!tok || !tok.access_token) return ko();
          e.innerHTML = '<span class="roue" aria-hidden="true"></span>' + esc(T.lecture); e.setAttribute('role', 'status'); e.hidden = false;
          lire(tok.access_token).then(function (contacts) {
            window.google.accounts.oauth2.revoke(tok.access_token, function () {});
            e.innerHTML = '<span class="roue" aria-hidden="true"></span>' + esc(T.enr);
            return empreintes(contacts);
          }).then(function (e2) {
            lus = e2.length;
            return lus ? post({ action: 'carnetMembre', empreintes: e2 }) : { ok: true, n: 0 };
          }).then(function (r) {
            b.disabled = false;
            if (!r.ok) return ko(r.message);
            if (!lus) return ko(T.vide);
            etatG(r.n, r.quand);
          }).catch(function () { ko(); });
        }, error_callback: function () { ko(); } }).requestAccessToken();
    }
    b.disabled = true; erreur('g', '');
    if (window.google && window.google.accounts && window.google.accounts.oauth2) return go();
    var x = document.createElement('script'); x.src = 'https://accounts.google.com/gsi/client'; x.async = true; x.onload = go; x.onerror = function () { ko(); }; document.head.appendChild(x);
  }

  function facebook() {
    var b = bloc.querySelector('#r-f');
    function ko(m) { b.disabled = false; erreur('f', m || T.errF); }
    function go() {
      FB.login(function (r) {
        if (!r || !r.authResponse) return ko();
        post({ action: 'facebookMembre', fbtoken: r.authResponse.accessToken }).then(function (x) {
          b.disabled = false;
          if (!x.ok) return ko(x.message);
          etatFB(true);
        }).catch(function () { ko(); });
      }, { scope: 'public_profile,user_friends' });
    }
    b.disabled = true; erreur('f', '');
    if (window.FB) return go();
    window.fbAsyncInit = function () { FB.init({ appId: FB_APP, version: 'v19.0' }); go(); };
    var loc = { en: 'en_GB', de: 'de_DE', es: 'es_ES' }[L] || 'fr_FR';
    var x = document.createElement('script'); x.src = 'https://connect.facebook.net/' + loc + '/sdk.js'; x.async = true; x.onerror = function () { ko(); }; document.head.appendChild(x);
  }

  /* Empreintes SHA-256 des adresses et des numéros : aucun nom, aucune adresse en clair ne quitte le navigateur */
  function empreintes(contacts) {
    var cles = {}, enc = new TextEncoder();
    contacts.forEach(function (c) {
      (c.m || []).forEach(function (m) { m = String(m).trim().toLowerCase(); if (m.indexOf('@') >= 0) cles['m:' + m] = 1; });
      (c.t || []).forEach(function (t) { t = String(t).replace(/\D/g, ''); if (t.length >= 9) cles['t:' + t.slice(-9)] = 1; });
    });
    return Promise.all(Object.keys(cles).map(function (k) {
      return crypto.subtle.digest('SHA-256', enc.encode(k)).then(function (b) {
        return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
      });
    }));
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

  var v = document.getElementById('v-membre');
  if (v) new MutationObserver(monter).observe(v, { attributes: true, attributeFilter: ['hidden'] });
  var c = document.getElementById('m-contenu');
  if (c) new MutationObserver(monter).observe(c, { childList: true });
  monter();
})();
