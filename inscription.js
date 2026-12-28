/* Société unie des journalistes : inscription en étapes (adresse, code, identité) */
(function () {
  var API = window.SUJ_API || 'https://script.google.com/macros/s/AKfycbzvDI6yuaWSI1uQ-XBpg7DDcE1FzAHmWC7a_gkuqNCuRkdLADzu0lrwhkWGQqsHch348g/exec';
  /* Réveil du serveur dès l'ouverture de la page : la première vraie demande répond plus vite (au plus une fois toutes les cinq minutes) */
  try { var ev = +sessionStorage.getItem('suj_eveil') || 0; if (Date.now() - ev > 300000) { sessionStorage.setItem('suj_eveil', String(Date.now())); fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: '{"action":"ping"}' }).catch(function () {}); } } catch (e) {}
  var GID = '214757946642-k9tb3natu80id9ea61r5odsf1rcvhaie.apps.googleusercontent.com';
  var FB_APP = window.SUJ_FB_APP || '1658471575463843';
  var L = (document.documentElement.lang || 'fr').slice(0, 2);
  var P = { fr: '', en: '-en', de: '-de', es: '-es' }[L] || '';
  var TT = {
    fr: { t1: 'Inscrivez-vous à la Société unie des journalistes', deja2: 'Déjà sociétaire ?', connexion: 'Se connecter', google: 'Continuer avec Google', fb: 'Continuer avec Facebook', ou: 'ou', mail: 'Adresse électronique', suite: 'Continuer par e-mail',
      t2: 'Vérifiez votre adresse', envoye: 'Un code à six chiffres vient d\'être envoyé à', code: 'Code de vérification', valable: 'Le code est valable quatre heures.',
      renvoi: 'Renvoyer un code', renvoiDans: 'Nouveau code possible dans', modif: 'Modifier l\'adresse', verifier: 'Vérifier',
      t3: 'Votre identité', t3b: 'Ces informations peuvent être vérifiées par la Société.', prenom: 'Prénom', nom: 'Nom',
      tel: 'Téléphone mobile (facultatif)', telAide: 'Il permet aux sociétaires qui ont votre numéro de vous retrouver.', continuer: 'Continuer',
      cgu: 'En cliquant sur Continuer, j\'accepte les <a href="charte' + P + '.html" target="_blank" rel="noopener">conditions générales d\'utilisation</a>, qui comprennent la Déclaration de Munich, et la <a href="confidentialite' + P + '.html" target="_blank" rel="noopener">politique de confidentialité</a>.',
      errMail: 'Adresse électronique non valable.', errNom: 'Indiquez votre prénom et votre nom.', errCode: 'Saisissez les six chiffres du code.',
      errRes: 'Envoi impossible. Vérifiez votre réseau et réessayez.', patience: 'Un instant…', a1: 'Envoi du code de vérification…', a2: 'Vérification du code…', a3: 'Enregistrement de votre inscription…', deja: 'Une inscription existe déjà pour cette adresse. Vous allez y être conduit.' },
    en: { t1: 'Join the Société unie des journalistes', deja2: 'Already a member?', connexion: 'Sign in', google: 'Continue with Google', fb: 'Continue with Facebook', ou: 'or', mail: 'Email address', suite: 'Continue with email',
      t2: 'Verify your address', envoye: 'A six-digit code has just been sent to', code: 'Verification code', valable: 'The code is valid for four hours.',
      renvoi: 'Send a new code', renvoiDans: 'New code available in', modif: 'Change address', verifier: 'Verify',
      t3: 'About you', t3b: 'This information may be checked by the Société.', prenom: 'First name', nom: 'Last name',
      tel: 'Mobile phone (optional)', telAide: 'It lets members who have your number find you.', continuer: 'Continue',
      cgu: 'By clicking Continue, I accept the <a href="charte' + P + '.html" target="_blank" rel="noopener">terms of use</a>, which include the Munich Declaration, and the <a href="confidentialite' + P + '.html" target="_blank" rel="noopener">privacy policy</a>.',
      errMail: 'Invalid email address.', errNom: 'Enter your first and last name.', errCode: 'Enter the six digits of the code.',
      errRes: 'Could not send. Check your connection and try again.', patience: 'One moment…', a1: 'Sending the verification code…', a2: 'Checking the code…', a3: 'Saving your sign-up…', deja: 'A sign-up already exists for this address. Taking you there.' },
    de: { t1: 'Werden Sie Mitglied der Société unie des journalistes', deja2: 'Bereits Mitglied?', connexion: 'Anmelden', google: 'Weiter mit Google', fb: 'Weiter mit Facebook', ou: 'oder', mail: 'E-Mail-Adresse', suite: 'Weiter per E-Mail',
      t2: 'Bestätigen Sie Ihre Adresse', envoye: 'Ein sechsstelliger Code wurde gesendet an', code: 'Bestätigungscode', valable: 'Der Code ist vier Stunden gültig.',
      renvoi: 'Neuen Code senden', renvoiDans: 'Neuer Code möglich in', modif: 'Adresse ändern', verifier: 'Bestätigen',
      t3: 'Zu Ihrer Person', t3b: 'Diese Angaben können von der Société überprüft werden.', prenom: 'Vorname', nom: 'Nachname',
      tel: 'Mobiltelefon (freiwillig)', telAide: 'Damit können Mitglieder, die Ihre Nummer haben, Sie finden.', continuer: 'Weiter',
      cgu: 'Mit Klick auf Weiter akzeptiere ich die <a href="charte' + P + '.html" target="_blank" rel="noopener">Nutzungsbedingungen</a>, einschliesslich der Münchner Erklärung, und die <a href="confidentialite' + P + '.html" target="_blank" rel="noopener">Datenschutzerklärung</a>.',
      errMail: 'Ungültige E-Mail-Adresse.', errNom: 'Geben Sie Vor- und Nachnamen an.', errCode: 'Geben Sie die sechs Ziffern des Codes ein.',
      errRes: 'Senden nicht möglich. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.', patience: 'Einen Moment…', a1: 'Der Bestätigungscode wird gesendet…', a2: 'Der Code wird geprüft…', a3: 'Ihre Anmeldung wird gespeichert…', deja: 'Für diese Adresse besteht bereits eine Anmeldung. Sie werden weitergeleitet.' },
    es: { t1: 'Únase a la Société unie des journalistes', deja2: '¿Ya es miembro?', connexion: 'Iniciar sesión', google: 'Continuar con Google', fb: 'Continuar con Facebook', ou: 'o', mail: 'Correo electrónico', suite: 'Continuar por correo',
      t2: 'Verifique su dirección', envoye: 'Se acaba de enviar un código de seis cifras a', code: 'Código de verificación', valable: 'El código es válido durante cuatro horas.',
      renvoi: 'Enviar otro código', renvoiDans: 'Nuevo código posible en', modif: 'Cambiar la dirección', verifier: 'Verificar',
      t3: 'Sus datos', t3b: 'La Société puede verificar esta información.', prenom: 'Nombre', nom: 'Apellidos',
      tel: 'Teléfono móvil (opcional)', telAide: 'Permite que los miembros que tienen su número le encuentren.', continuer: 'Continuar',
      cgu: 'Al hacer clic en Continuar, acepto las <a href="charte' + P + '.html" target="_blank" rel="noopener">condiciones generales de uso</a>, que incluyen la Declaración de Múnich, y la <a href="confidentialite' + P + '.html" target="_blank" rel="noopener">política de privacidad</a>.',
      errMail: 'Correo electrónico no válido.', errNom: 'Indique su nombre y apellidos.', errCode: 'Introduzca las seis cifras del código.',
      errRes: 'Envío imposible. Compruebe su conexión y vuelva a intentarlo.', patience: 'Un momento…', a1: 'Enviando el código de verificación…', a2: 'Comprobando el código…', a3: 'Guardando su inscripción…', deja: 'Ya existe una inscripción con esta dirección. Le llevamos a ella.' }
  };
  var T = TT[L] || TT.fr;
  var root = document.getElementById('inscription'); if (!root) return;
  var st = { email: '', verif: '', jg: '' };

  var css = document.createElement('style');
  css.textContent = '#inscription{max-width:29rem;margin:0 auto}#inscription .t1{font-family:var(--display,Georgia,serif);font-weight:600;letter-spacing:-.01em;text-wrap:balance;text-align:center;font-size:1.9rem;line-height:1.2;margin:0 0 1.6rem}#inscription .deja{text-align:center;margin:1.4rem 0 0;color:var(--muted,#55627A)}#inscription .deja a{font-weight:700;color:inherit}#inscription .dots{display:flex;gap:6px;margin:0 0 1.2rem}#inscription .dots i{width:9px;height:9px;border-radius:9px;border:1.5px solid var(--navy,#1D3C6E)}#inscription .dots i.on{width:26px;background:var(--navy,#1D3C6E)}#inscription .dots i.fait{background:var(--navy,#1D3C6E)}' +
    '#inscription h4{font-family:var(--display,Georgia,serif);font-size:1.5rem;margin:0 0 .4rem}#inscription .sous{color:var(--muted,#55627A);margin:0 0 1rem}' +
    '#inscription label{display:block;font-weight:600;margin:.9rem 0 .35rem}#inscription input{width:100%;box-sizing:border-box;font:inherit;font-size:1.05rem;padding:.75rem .8rem;border:1px solid var(--line,#D9DEE7);border-radius:6px;background:var(--surface,#fff);color:inherit}' +
    '#inscription .code{letter-spacing:.6em;text-align:center;font-family:var(--mono,monospace);font-size:1.5rem}#inscription .b{display:block;width:100%;min-height:48px;margin-top:1rem;padding:.7rem 1rem;font:inherit;font-size:16px;font-weight:700;line-height:1.2;border-radius:8px;cursor:pointer;border:0;transition:background .15s}' +
    '#inscription .b.p{background:var(--navy,#1D3C6E);color:#fff}#inscription .b.g{height:48px;min-height:48px;padding:0 20px 0 12px;background:#F2F2F2;color:#061F18;display:flex;align-items:center;justify-content:center;gap:8px;font-family:Inter,-apple-system,system-ui,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:16px;font-weight:700;line-height:24px;letter-spacing:normal;border-radius:8px}#inscription .b.g:hover:not(:disabled){background:#E6E6E6}#inscription .b.g+.b.g{margin-top:.75rem}#inscription .b.g svg{width:20px;height:20px;flex:none}#inscription .b:disabled{opacity:.55;cursor:default}' +
    '#inscription .ou{display:flex;align-items:center;gap:.8rem;color:var(--muted,#55627A);font-size:12px;margin:1.4rem 0 .4rem}#inscription .ou:before,#inscription .ou:after{content:"";flex:1;border-top:1px solid var(--line,#D9DEE7)}' +
    '#inscription .aide{font-size:.85rem;color:var(--muted,#55627A);margin:.35rem 0 0}#inscription .lien{background:none;border:0;color:var(--navy,#1D3C6E);text-decoration:underline;cursor:pointer;font:inherit;padding:0;margin-top:.9rem}' +
    '#inscription .envoi{text-align:center}.envoi{margin:.8rem 0 0;font-weight:600;color:#1D3C6E}.roue{display:inline-block;width:1.1em;height:1.1em;border:3px solid #c9d3e3;border-top-color:#1D3C6E;border-radius:50%;animation:roue .8s linear infinite;vertical-align:-.2em;margin-right:.55em}@keyframes roue{to{transform:rotate(360deg)}}' +
    '#inscription .err{color:#C8102E;font-weight:600;margin:.8rem 0 0}#inscription .cgu{font-size:.85rem;color:var(--muted,#55627A);margin-top:.9rem}';
  document.head.appendChild(css);

  function post(o) { return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
  function h(s) { var d = document.createElement('div'); d.innerHTML = s; return d; }
  function dots(n) { var s = '<div class="dots" aria-hidden="true">'; for (var i = 1; i <= 3; i++) s += '<i class="' + (i === n ? 'on' : i < n ? 'fait' : '') + '"></i>'; return s + '</div>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function erreur(t) { var e = root.querySelector('.err'); e.textContent = t || ''; e.hidden = !t; }
  function occupe(b, oui, m) { b.disabled = oui; if (oui) { b.dataset.t = b.textContent; b.textContent = T.patience; } else if (b.dataset.t) b.textContent = b.dataset.t;
    // roue d'attente sous le bouton, sur le modèle de carte.html
    if (b._roue) { b._roue.remove(); b._roue = null; }
    if (oui) { var p = document.createElement('p'); p.className = 'envoi'; p.setAttribute('role', 'status'); p.innerHTML = '<span class="roue" aria-hidden="true"></span>'; p.appendChild(document.createTextNode(m || T.patience)); b.parentNode.insertBefore(p, b.nextSibling); b._roue = p; } }
  var G = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

  function etape1() {
    root.innerHTML = '<h1 class="t1">' + T.t1 + '</h1>' +
      '<button type="button" class="b g" id="i-g">' + G + T.google + '</button>' + (FB_APP ? '<button type="button" class="b g" id="i-f">' + FBI + T.fb + '</button>' : '') + '<div class="ou">' + T.ou + '</div>' +
      '<label for="i-mail">' + T.mail + '</label><input id="i-mail" type="email" autocomplete="email" inputmode="email" value="' + esc(st.email) + '">' +
      '<p class="err" role="alert" hidden></p><button type="button" class="b p" id="i-suite">' + T.suite + '</button>' +
      '<p class="deja">' + T.deja2 + ' <a href="espace-membres' + P + '.html">' + T.connexion + '</a></p>';
    var b = root.querySelector('#i-suite'), m = root.querySelector('#i-mail');
    m.addEventListener('keydown', function (e) { if (e.key === 'Enter') b.click(); });
    b.onclick = function () {
      var v = m.value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return erreur(T.errMail);
      erreur(''); occupe(b, true, T.a1);
      post({ action: 'envoyerCode', email: v }).then(function (r) {
        occupe(b, false); if (!r.ok) return erreur(r.message);
        st.email = v; etape2();
      }).catch(function () { occupe(b, false); erreur(T.errRes); });
    };
    root.querySelector('#i-g').onclick = viaGoogle;
    if (FB_APP) root.querySelector('#i-f').onclick = viaFacebook;
  }

  function viaGoogle() {
    var b = root.querySelector('#i-g'); b.disabled = true;
    function go() {
      try {
        window.google.accounts.oauth2.initTokenClient({ client_id: GID, scope: 'openid email profile', prompt: 'select_account',
          callback: function (t) {
            b.disabled = false; if (!t || !t.access_token) return;
            st.jg = t.access_token;
            fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: 'Bearer ' + t.access_token } }).then(function (r) { return r.json(); })
              .then(function (u) { st.email = u.email || ''; etape3(u.given_name || '', u.family_name || ''); });
          }, error_callback: function () { b.disabled = false; } }).requestAccessToken();
      } catch (e) { b.disabled = false; }
    }
    if (window.google && google.accounts && google.accounts.oauth2) return go();
    var x = document.createElement('script'); x.src = 'https://accounts.google.com/gsi/client'; x.async = true; x.onload = go; x.onerror = function () { b.disabled = false; }; document.head.appendChild(x);
  }


  var FBI = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M13.4 19.5v-6.2h2.1l.3-2.5h-2.4V9.3c0-.7.2-1.2 1.2-1.2h1.3V5.9c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.8H8.7v2.5h2.1v6.2z"/></svg>';
  function chargerFB(cb) {
    if (window.FB) return cb();
    window.fbAsyncInit = function () { FB.init({ appId: FB_APP, version: 'v19.0' }); cb(); };
    var x = document.createElement('script'); x.src = 'https://connect.facebook.net/' + ({ en: 'en_GB', de: 'de_DE', es: 'es_ES' }[L] || 'fr_FR') + '/sdk.js'; x.async = true; document.head.appendChild(x);
  }
  function viaFacebook() {
    var b = root.querySelector('#i-f'); b.disabled = true;
    chargerFB(function () {
      FB.login(function (r) {
        b.disabled = false;
        if (!r || !r.authResponse) return;
        post({ action: 'inscriptionFacebook', fbtoken: r.authResponse.accessToken }).then(function (x) {
          if (!x.ok) return erreur(x.message);
          st.verif = x.verif; st.email = x.email; etape3(x.prenom || '', x.nom || '');
        }).catch(function () { erreur(T.errRes); });
      }, { scope: 'public_profile,email' });
    });
  }

  function etape2() {
    root.innerHTML = '<h4>' + T.t2 + '</h4><p class="sous">' + T.envoye + ' <strong>' + esc(st.email) + '</strong>.</p>' +
      '<label for="i-code">' + T.code + '</label><input id="i-code" class="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*">' +
      '<p class="err" role="alert" hidden></p><button type="button" class="b p" id="i-v">' + T.verifier + '</button>' +
      '<button type="button" class="lien" id="i-r" disabled></button><br><button type="button" class="lien" id="i-m">' + T.modif + '</button>';
    var c = root.querySelector('#i-code'), b = root.querySelector('#i-v'), r = root.querySelector('#i-r');
    c.focus();
    c.addEventListener('input', function () { c.value = c.value.replace(/\D/g, '').slice(0, 6); if (c.value.length === 6) b.click(); });
    b.onclick = function () {
      if (c.value.length !== 6) return erreur(T.errCode);
      erreur(''); occupe(b, true, T.a2);
      post({ action: 'verifierCode', email: st.email, code: c.value }).then(function (x) {
        occupe(b, false); if (!x.ok) { c.value = ''; return erreur(x.message); }
        st.verif = x.verif; etape3('', '');
      }).catch(function () { occupe(b, false); erreur(T.errRes); });
    };
    var n = 30; function tic() { if (n > 0) { r.disabled = true; r.textContent = T.renvoiDans + ' ' + n + ' s'; n--; setTimeout(tic, 1000); } else { r.disabled = false; r.textContent = T.renvoi; } } tic();
    r.onclick = function () { r.disabled = true; post({ action: 'envoyerCode', email: st.email }).then(function (x) { if (!x.ok) erreur(x.message); n = 30; tic(); }); };
    root.querySelector('#i-m').onclick = etape1;
  }

  function etape3(pr, no) {
    root.innerHTML = '<h4>' + T.t3 + '</h4>' +
      '<label for="i-p">' + T.prenom + '</label><input id="i-p" autocomplete="given-name" value="' + esc(pr) + '">' +
      '<label for="i-n">' + T.nom + '</label><input id="i-n" autocomplete="family-name" value="' + esc(no) + '">' +
      '<label for="i-t">' + T.tel + '</label><input id="i-t" type="tel" autocomplete="tel" inputmode="tel">' +
      '<p class="err" role="alert" hidden></p><button type="button" class="b p" id="i-c">' + T.continuer + '</button><p class="cgu">' + T.cgu + '</p>';
    var b = root.querySelector('#i-c');
    b.onclick = function () {
      var p = root.querySelector('#i-p').value.trim(), n = root.querySelector('#i-n').value.trim();
      if (!p || !n) return erreur(T.errNom);
      erreur(''); occupe(b, true, T.a3);
      post({ action: 'inscription', prenom: p, nom: n, telephone: root.querySelector('#i-t').value.trim(), verif: st.verif || undefined, jeton_google: st.jg || undefined, parrains: [] })
        .then(function (x) {
          if (!x.ok) { occupe(b, false); return erreur(x.message); }
          if (x.deja) erreur(T.deja);
          location.href = window.SUJ_ESSAI ? x.lien.replace('https://suj-presse.ch/parrainage.html', window.SUJ_ESSAI) : (P ? String(x.lien).replace('/parrainage.html', '/parrainage' + P + '.html') : x.lien);
        }).catch(function () { occupe(b, false); erreur(T.errRes); });
    };
  }

  etape1();
})();
