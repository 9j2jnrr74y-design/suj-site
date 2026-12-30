/* Société unie des journalistes : mot de passe visible ou masqué, et code de vérification à six chiffres
   (parcours calqué sur Gens de confiance). Se greffe sur l'espace membres. */
(function () {
  var lg = (document.documentElement.lang || 'fr').slice(0, 2);
  var T = {
    fr: { wCode: 'Envoi du code de vérification…', wVerif: 'Vérification du code…', wMdp: 'Enregistrement du mot de passe…', voir: 'Afficher le mot de passe', cacher: 'Masquer le mot de passe', intro: 'Saisissez l\'adresse électronique de votre compte. Nous vous envoyons un code de vérification pour nous assurer qu\'il s\'agit bien de vous.',
      envoyer: 'Envoyer le code de vérification', titre: 'Veuillez entrer ci-dessous le code de vérification envoyé à l\'adresse suivante :', modifier: 'Modifier l\'adresse e-mail', code: 'Code de vérification',
      renvoyer: 'Renvoyer le code', renvoye: 'Un nouveau code vient de partir.', aide: 'Vous n\'avez pas reçu votre code ?', a1: 'Patientez quelques instants : l\'e-mail peut mettre plusieurs minutes à arriver.',
      a2: 'Regardez dans vos courriers indésirables.', a3: 'Vérifiez que l\'adresse saisie est la bonne.', a4: 'En cas de difficulté, écrivez à contact@suj-presse.ch.', verif: 'Vérification…', reseau: 'Envoi impossible. Vérifiez votre réseau et réessayez.' },
    en: { wCode: 'Sending the verification code…', wVerif: 'Checking the code…', wMdp: 'Saving your password…', voir: 'Show password', cacher: 'Hide password', intro: 'Enter the email address of your account. We will send you a verification code to make sure it is you.',
      envoyer: 'Send the verification code', titre: 'Please enter below the verification code sent to:', modifier: 'Change email address', code: 'Verification code',
      renvoyer: 'Resend the code', renvoye: 'A new code is on its way.', aide: 'Didn\'t receive your code?', a1: 'Wait a moment: the email can take a few minutes to arrive.',
      a2: 'Check your spam folder.', a3: 'Make sure the address you entered is correct.', a4: 'If you have any difficulty, write to contact@suj-presse.ch.', verif: 'Checking…', reseau: 'Sending failed. Check your connection and try again.' },
    es: { wCode: 'Enviando el código de verificación…', wVerif: 'Comprobando el código…', wMdp: 'Guardando la contraseña…', voir: 'Mostrar la contraseña', cacher: 'Ocultar la contraseña', intro: 'Indique la dirección de correo de su cuenta. Le enviaremos un código de verificación para asegurarnos de que es usted.',
      envoyer: 'Enviar el código de verificación', titre: 'Introduzca a continuación el código de verificación enviado a:', modifier: 'Cambiar la dirección de correo', code: 'Código de verificación',
      renvoyer: 'Reenviar el código', renvoye: 'Acabamos de enviar un nuevo código.', aide: '¿No ha recibido su código?', a1: 'Espere unos instantes: el correo puede tardar varios minutos.',
      a2: 'Mire en la carpeta de correo no deseado.', a3: 'Compruebe que la dirección es correcta.', a4: 'Si tiene dificultades, escriba a contact@suj-presse.ch.', verif: 'Comprobando…', reseau: 'Envío imposible. Compruebe su conexión y vuelva a intentarlo.' },
    de: { wCode: 'Der Bestätigungscode wird gesendet…', wVerif: 'Der Code wird geprüft…', wMdp: 'Das Passwort wird gespeichert…', voir: 'Passwort anzeigen', cacher: 'Passwort verbergen', intro: 'Geben Sie die E-Mail-Adresse Ihres Kontos ein. Wir senden Ihnen einen Bestätigungscode, um sicherzugehen, dass Sie es sind.',
      envoyer: 'Bestätigungscode senden', titre: 'Bitte geben Sie unten den Bestätigungscode ein, der an folgende Adresse gesendet wurde:', modifier: 'E-Mail-Adresse ändern', code: 'Bestätigungscode',
      renvoyer: 'Code erneut senden', renvoye: 'Ein neuer Code ist unterwegs.', aide: 'Keinen Code erhalten?', a1: 'Warten Sie einen Moment: Die E-Mail kann einige Minuten brauchen.',
      a2: 'Sehen Sie im Spam-Ordner nach.', a3: 'Prüfen Sie, ob die Adresse richtig ist.', a4: 'Bei Schwierigkeiten schreiben Sie an contact@suj-presse.ch.', verif: 'Wird geprüft…', reseau: 'Senden nicht möglich. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.' }
  }[lg] || null;
  if (!T) return;
  var $ = function (i) { return document.getElementById(i); };
  var API = window.SUJ_API || 'https://script.google.com/macros/s/AKfycbzvDI6yuaWSI1uQ-XBpg7DDcE1FzAHmWC7a_gkuqNCuRkdLADzu0lrwhkWGQqsHch348g/exec';
  /* Réveil du serveur dès l'ouverture de la page : la première vraie demande répond plus vite (au plus une fois toutes les cinq minutes) */
  try { var ev = +sessionStorage.getItem('suj_eveil') || 0; if (Date.now() - ev > 300000) { sessionStorage.setItem('suj_eveil', String(Date.now())); fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: '{"action":"ping"}' }).catch(function () {}); } } catch (e) {}
  function api(o) { return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }

  var css = document.createElement('style');
  css.textContent = '.mdp-w{position:relative}.mdp-w input{padding-right:3rem!important;width:100%;box-sizing:border-box}.mdp-oeil{position:absolute;right:.4rem;top:50%;transform:translateY(-50%);width:2.4rem;height:2.4rem;border:0;background:none;cursor:pointer;color:#55627A;display:flex;align-items:center;justify-content:center;padding:0}' +
    '.code6{display:flex;gap:.55rem;margin:.4rem 0 1rem}.code6 input{width:3rem;height:3.4rem;text-align:center;font:inherit;font-size:1.5rem;border:1px solid #C9CED8;border-radius:8px;background:#fff;padding:0}.code6 input:focus{outline:none;border:2px solid #2A6FBE}' +
    '.c-mail{font-weight:700;margin:.2rem 0 .2rem}.c-renv{display:block;width:100%;padding:.85rem;border:0;border-radius:8px;background:#F1F2F4;font:inherit;font-weight:700;cursor:pointer;margin-top:.4rem}' +
    '.c-aide{background:#FBF8F4;border-radius:12px;padding:1rem 1.2rem;margin-top:1.4rem}.c-aide h3{margin:0 0 .5rem;font-size:1.1rem;text-align:center}.c-aide ul{margin:0;padding-left:1.1rem}.c-aide li{margin:.25rem 0}';
  css.textContent += '.envoi{margin:.8rem 0 0;font-weight:600;color:#1D3C6E}.roue{display:inline-block;width:1.1em;height:1.1em;border:3px solid #c9d3e3;border-top-color:#1D3C6E;border-radius:50%;animation:roue .8s linear infinite;vertical-align:-.2em;margin-right:.55em}@keyframes roue{to{transform:rotate(360deg)}}';
  document.head.appendChild(css);
  // roue d'attente, sur le modèle de carte.html (classe « envoi », span « roue »)
  function roue(apres, txt) { var p = document.createElement('p'); p.className = 'envoi'; p.setAttribute('role', 'status'); p.innerHTML = '<span class="roue" aria-hidden="true"></span>'; p.appendChild(document.createTextNode(txt)); apres.parentNode.insertBefore(p, apres.nextSibling); return function () { p.remove(); }; }

  var OEIL = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var BARRE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12s3.6-7 10-7c2 0 3.8.7 5.2 1.6M22 12s-3.6 7-10 7c-2 0-3.8-.7-5.2-1.6"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/></svg>';
  function oeil(inp) {
    if (inp.parentNode.classList.contains('mdp-w')) return;
    var w = document.createElement('div'); w.className = 'mdp-w'; inp.parentNode.insertBefore(w, inp); w.appendChild(inp);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'mdp-oeil'; b.setAttribute('aria-label', T.voir); b.innerHTML = OEIL; w.appendChild(b);
    b.onclick = function () { var v = inp.type === 'password'; inp.type = v ? 'text' : 'password'; b.innerHTML = v ? BARRE : OEIL; b.setAttribute('aria-label', v ? T.cacher : T.voir); inp.focus(); };
  }
  [].forEach.call(document.querySelectorAll('input[type="password"]'), oeil);

  // Parcours « mot de passe oublié / première connexion » : adresse, puis code à six chiffres, puis mot de passe
  var vl = $('v-lien'), fl = $('f-lien'); if (!vl || !fl) return;
  var intro = vl.querySelector('p'); if (intro) intro.textContent = T.intro;
  var bl = fl.querySelector('button'); if (bl) bl.textContent = T.envoyer;
  var etape = document.createElement('div'); etape.hidden = true;
  etape.innerHTML = '<p>' + T.titre + '</p><p class="c-mail" id="c-mail"></p><p><a href="#" id="c-modif">' + T.modifier + '</a></p>' +
    '<label style="display:block;font-weight:700;margin-top:1rem">' + T.code + '</label><div class="code6" id="c-cases"></div><p class="emsg" role="alert" hidden id="c-msg"></p>' +
    '<button type="button" class="c-renv" id="c-renv">' + T.renvoyer + '</button>' +
    '<div class="c-aide"><h3>' + T.aide + '</h3><ul><li>' + T.a1 + '</li><li>' + T.a2 + '</li><li>' + T.a3 + '</li><li>' + T.a4 + '</li></ul></div>';
  fl.parentNode.insertBefore(etape, fl.nextSibling);
  var cases = $('c-cases'), email = '', jeton = '';
  for (var i = 0; i < 6; i++) { var c = document.createElement('input'); c.inputMode = 'numeric'; c.maxLength = 6; c.placeholder = '0'; c.setAttribute('aria-label', T.code + ' ' + (i + 1)); if (!i) c.autocomplete = 'one-time-code'; cases.appendChild(c); }
  var ins = cases.querySelectorAll('input');
  function cmsg(t, ok) { var p = $('c-msg'); p.textContent = t; p.className = 'emsg' + (ok ? ' ok' : ''); p.hidden = !t; }
  function lire() { return [].map.call(ins, function (x) { return x.value; }).join(''); }
  function verifier() {
    var code = lire(); if (!/^\d{6}$/.test(code)) return;
    cmsg(''); var stop = roue(cases, T.wVerif); [].forEach.call(ins, function (x) { x.disabled = true; });
    api({ action: 'verifierCodeMembre', email: email, code: code }).then(function (r) {
      stop(); [].forEach.call(ins, function (x) { x.disabled = false; });
      if (!r.ok) { cmsg(r.message); [].forEach.call(ins, function (x) { x.value = ''; }); ins[0].focus(); return; }
      jeton = r.lien; cmsg(''); vl.hidden = true; $('v-definir').hidden = false; $('d-mdp').focus();
    }).catch(function () { stop(); [].forEach.call(ins, function (x) { x.disabled = false; }); cmsg(T.reseau); });
  }
  [].forEach.call(ins, function (x, k) {
    x.addEventListener('input', function () {
      var v = x.value.replace(/\D/g, '');
      if (v.length > 1) { v.split('').slice(0, 6 - k).forEach(function (d, j) { ins[k + j].value = d; }); var n = Math.min(5, k + v.length); ins[n].focus(); }
      else { x.value = v; if (v && k < 5) ins[k + 1].focus(); }
      verifier();
    });
    x.addEventListener('keydown', function (e) { if (e.key === 'Backspace' && !x.value && k > 0) { ins[k - 1].value = ''; ins[k - 1].focus(); } });
  });
  function envoyer(f, apres) {
    return api({ action: 'code', email: email, invitation: window.SUJ_invitation || '' }).then(function (r) { if (apres) apres(r); }).catch(function () { if (f) { var p = f.querySelector('.emsg'); p.textContent = T.reseau; p.hidden = false; } });
  }
  fl.onsubmit = function (e) {
    e.preventDefault(); var f = this, p = f.querySelector('.emsg'); p.hidden = true;
    email = $('l-email').value.trim(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { $('l-email').focus(); return; }
    bl.disabled = true; var stop = roue(bl, T.wCode);
    envoyer(f, function () { stop(); bl.disabled = false; $('c-mail').textContent = email; fl.hidden = true; if (intro) intro.hidden = true; etape.hidden = false; [].forEach.call(ins, function (x) { x.value = ''; }); ins[0].focus(); }).then(function () { stop(); bl.disabled = false; });
  };
  $('c-modif').onclick = function (e) { e.preventDefault(); etape.hidden = true; fl.hidden = false; if (intro) intro.hidden = false; $('l-email').focus(); };
  $('c-renv').onclick = function () { var b = this; b.disabled = true; var stop = roue(b, T.wCode); envoyer(null, function () { stop(); cmsg(T.renvoye, true); setTimeout(function () { b.disabled = false; }, 30000); }).then(stop); };

  // Enregistrement du mot de passe avec le jeton obtenu par le code (le lien reçu par e-mail reste accepté)
  var fd = $('f-definir'), ancien = fd && fd.onsubmit;
  if (fd) fd.onsubmit = function (e) {
    if (!jeton) return ancien ? ancien.call(this, e) : undefined;
    e.preventDefault(); var f = this, p = f.querySelector('.emsg'), b = f.querySelector('button[type="submit"]');
    function err(t) { p.textContent = t; p.className = 'emsg'; p.hidden = false; }
    p.hidden = true;
    if ($('d-mdp').value.length < 10) { var m10 = { fr: 'Le mot de passe doit compter au moins dix caractères.', en: 'The password must be at least ten characters long.', es: 'La contraseña debe tener al menos diez caracteres.', de: 'Das Passwort muss mindestens zehn Zeichen lang sein.' }; return err(m10[lg]); }
    if ($('d-mdp').value !== $('d-mdp2').value) { var mi = { fr: 'Les deux mots de passe ne sont pas identiques.', en: 'The two passwords do not match.', es: 'Las dos contraseñas no coinciden.', de: 'Die beiden Passwörter stimmen nicht überein.' }; return err(mi[lg]); }
    b.disabled = true; var stop = roue(b, T.wMdp);
    api({ action: 'definir', lien: jeton, mdp: $('d-mdp').value }).then(function (r) {
      stop(); b.disabled = false; if (!r.ok) return err(r.message);
      try { sessionStorage.setItem('suj_j', r.jeton); } catch (x) {}
      location.reload();
    }).catch(function () { stop(); b.disabled = false; err(T.reseau); });
  };
})();
