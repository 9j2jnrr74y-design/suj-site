/* Société unie des journalistes : tableau du candidat (trouver ses parrains) */
(function () {
  var API = window.SUJ_API || 'https://script.google.com/macros/s/AKfycbzvDI6yuaWSI1uQ-XBpg7DDcE1FzAHmWC7a_gkuqNCuRkdLADzu0lrwhkWGQqsHch348g/exec';
  var GID = '214757946642-k9tb3natu80id9ea61r5odsf1rcvhaie.apps.googleusercontent.com';
  var FB_APP = window.SUJ_FB_APP || '1658471575463843';
  var root = document.getElementById('tableau'); if (!root) return;
  var q = new URLSearchParams(location.search), D = q.get('d') || '', C = q.get('c') || '';
  var etat = null;

  var LG = (document.documentElement.lang || 'fr').slice(0, 2);
  var TT = {
    fr: { lienKo: 'Ce lien n\'est pas valable. Utilisez celui reçu par e-mail.', charge: 'Chargement de votre tableau de parrainage…',
      commun: function (a, n) { return 'Parrainage en commun avec ' + a + (n ? ' et ' + n + ' autre' + (n > 1 ? 's' : '') : ''); },
      deja: 'Demande déjà envoyée', demP: 'Demander le parrainage de ', tagC: 'Fait partie de vos contacts', tagR: 'Chemin de parrainage', tagS: 'Suggestion',
      nbp: function (n) { return n + ' parrain' + (n > 1 ? 's' : ''); }, bienv: 'Bienvenue, ', h1: 'Trouvez vos parrains parmi vos confrères et vos proches',
      ph: 'Rechercher parmi vos confrères, vos amis, votre famille', sugg: 'Suggestions', gT: 'Trouvez plus de suggestions via vos contacts Google', sync: 'Comparaison faite le ',
      gN: 'Vos contacts sont comparés à la liste des membres, puis effacés.', fT: 'Connecter votre carnet d\'adresses Facebook',
      fN: 'Seuls les amis qui ont eux-mêmes relié leur compte Facebook au site sont retrouvés.', vide: 'Aucune suggestion pour l\'instant. Cherchez vos confrères par leur nom ou connectez vos contacts.',
      complet: 'Vos parrainages sont complets : votre inscription est validée.',
      manque: function (m) { return 'Envoyez encore <b>' + m + '</b> demande' + (m > 1 ? 's' : '') + ' de parrainage pour atteindre le minimum requis.'; },
      minOk: function (r) { return 'Minimum atteint. ' + r + ' demandes sont recommandées pour réunir vos parrains plus vite.'; }, toutes: 'Toutes vos demandes sont parties.',
      repondu: 'A répondu', envoyee: 'Demande envoyée', demEnv: 'Demandes envoyées', sur3: ' sur 3', ouEn: 'Où en est votre candidature : ',
      pistes: ['vos collègues de rédaction', 'vos camarades d\'école de journalisme', 'vos confrères de terrain', 'votre famille', 'vos amis'],
      avec: 'Recherchez avec : ', piste: 'Suggestion : recherchez parmi ', autre: 'Autre suggestion', astuce: 'Tapez le nom complet de la personne que vous recherchez pour de meilleurs résultats.',
      rech: 'Recherche en cours…', envoyer: 'Envoyer une demande', aucun: 'Aucun membre ne porte ce nom.', errServ: 'Erreur du service. Réessayez dans un instant.',
      dlg: 'Demander le parrainage', dlgT: 'Demander le parrainage de…', fermer: 'Fermer', msg: 'Votre message', unMot: 'Un mot pour ', ecrivez: 'Écrivez un mot à votre parrain.',
      envoi: 'Envoi…', envoiDem: 'Envoi de votre demande de parrainage…', envA: function (n) { return 'Demande envoyée à ' + n + '.'; },
      gKo: 'La connexion à vos contacts Google n\'a pas abouti. Réessayez.', lecture: 'Lecture de vos contacts…', enreg: function (n) { return 'Comparaison de ' + n + ' contacts…'; },
      aucunC: 'Aucun contact n\'a été lu. Avez-vous coché les deux accès aux contacts dans la fenêtre Google ?', fKo: 'La connexion à Facebook n\'a pas abouti. Réessayez.',
      fRefus: 'Vous n\'avez pas autorisé la connexion de votre carnet d\'adresses Facebook.', fbLoc: 'fr_FR' },
    en: { lienKo: 'This link is not valid. Use the one you received by email.', charge: 'Loading your sponsorship dashboard…',
      commun: function (a, n) { return 'Sponsor in common with ' + a + (n ? ' and ' + n + ' other' + (n > 1 ? 's' : '') : ''); },
      deja: 'Request already sent', demP: 'Ask for sponsorship from ', tagC: 'In your contacts', tagR: 'Sponsorship path', tagS: 'Suggestion',
      nbp: function (n) { return n + ' sponsor' + (n === 1 ? '' : 's'); }, bienv: 'Welcome, ', h1: 'Find your sponsors among your colleagues and the people close to you',
      ph: 'Search your colleagues, friends and family', sugg: 'Suggestions', gT: 'Find more suggestions through your Google contacts', sync: 'Compared on ',
      gN: 'Your contacts are compared with the list of members, then deleted.', fT: 'Connect your Facebook address book',
      fN: 'Only friends who have linked their own Facebook account to the site can be found.', vide: 'No suggestions yet. Search for your colleagues by name or connect your contacts.',
      complet: 'Your sponsorships are complete: your registration is approved.',
      manque: function (m) { return 'Send <b>' + m + '</b> more sponsorship request' + (m > 1 ? 's' : '') + ' to reach the required minimum.'; },
      minOk: function (r) { return 'Minimum reached. ' + r + ' requests are recommended to gather your sponsors faster.'; }, toutes: 'All your requests have been sent.',
      repondu: 'Has replied', envoyee: 'Request sent', demEnv: 'Requests sent', sur3: ' of 3', ouEn: 'Status of your application: ',
      pistes: ['your newsroom colleagues', 'your journalism school classmates', 'colleagues you have met in the field', 'your family', 'your friends'],
      avec: 'Search with: ', piste: 'Suggestion: search among ', autre: 'Another suggestion', astuce: 'Type the full name of the person you are looking for to get better results.',
      rech: 'Searching…', envoyer: 'Send a request', aucun: 'No member has this name.', errServ: 'Service error. Please try again shortly.',
      dlg: 'Ask for sponsorship', dlgT: 'Ask for sponsorship from…', fermer: 'Close', msg: 'Your message', unMot: 'A note for ', ecrivez: 'Write a note to your sponsor.',
      envoi: 'Sending…', envoiDem: 'Sending your sponsorship request…', envA: function (n) { return 'Request sent to ' + n + '.'; },
      gKo: 'The connection to your Google contacts did not go through. Please try again.', lecture: 'Reading your contacts…', enreg: function (n) { return 'Comparing ' + n + ' contacts…'; },
      aucunC: 'No contacts were read. Did you tick both contact permissions in the Google window?', fKo: 'The connection to Facebook did not go through. Please try again.',
      fRefus: 'You did not allow your Facebook address book to be connected.', fbLoc: 'en_GB' },
    de: { lienKo: 'Dieser Link ist ungültig. Verwenden Sie den Link aus der E-Mail.', charge: 'Ihre Patenschaftsübersicht wird geladen…',
      commun: function (a, n) { return 'Gemeinsame Patenschaft mit ' + a + (n ? ' und ' + n + ' weiteren' : ''); },
      deja: 'Anfrage bereits gesendet', demP: 'Um Patenschaft bitten: ', tagC: 'In Ihren Kontakten', tagR: 'Patenschaftsweg', tagS: 'Vorschlag',
      nbp: function (n) { return n + ' Pate' + (n === 1 ? '' : 'n'); }, bienv: 'Willkommen, ', h1: 'Finden Sie Ihre Paten unter Ihren Kolleginnen und Kollegen und Ihrem Umfeld',
      ph: 'Unter Kollegen, Freunden und Familie suchen', sugg: 'Vorschläge', gT: 'Mehr Vorschläge über Ihre Google-Kontakte', sync: 'Verglichen am ',
      gN: 'Ihre Kontakte werden mit der Mitgliederliste verglichen und danach gelöscht.', fT: 'Ihr Facebook-Adressbuch verbinden',
      fN: 'Gefunden werden nur Freunde, die ihr eigenes Facebook-Konto mit der Website verbunden haben.', vide: 'Noch keine Vorschläge. Suchen Sie Ihre Kolleginnen und Kollegen nach Namen oder verbinden Sie Ihre Kontakte.',
      complet: 'Ihre Patenschaften sind vollständig: Ihre Anmeldung ist bestätigt.',
      manque: function (m) { return 'Senden Sie noch <b>' + m + '</b> ' + (m > 1 ? 'Patenschaftsanfragen' : 'Patenschaftsanfrage') + ', um das Minimum zu erreichen.'; },
      minOk: function (r) { return 'Minimum erreicht. ' + r + ' Anfragen werden empfohlen, damit Sie Ihre Paten schneller zusammenbringen.'; }, toutes: 'Alle Ihre Anfragen sind verschickt.',
      repondu: 'Hat geantwortet', envoyee: 'Anfrage gesendet', demEnv: 'Gesendete Anfragen', sur3: ' von 3', ouEn: 'Stand Ihrer Bewerbung: ',
      pistes: ['Ihren Redaktionskolleginnen und -kollegen', 'Ihren Studienkolleginnen und -kollegen der Journalistenschule', 'Ihren Kolleginnen und Kollegen vor Ort', 'Ihrer Familie', 'Ihren Freunden'],
      avec: 'Suchen mit: ', piste: 'Vorschlag: Suchen Sie unter ', autre: 'Anderer Vorschlag', astuce: 'Geben Sie den vollständigen Namen der gesuchten Person ein, um bessere Ergebnisse zu erhalten.',
      rech: 'Suche läuft…', envoyer: 'Anfrage senden', aucun: 'Kein Mitglied trägt diesen Namen.', errServ: 'Dienstfehler. Versuchen Sie es in einem Moment erneut.',
      dlg: 'Um Patenschaft bitten', dlgT: 'Um Patenschaft bitten bei…', fermer: 'Schliessen', msg: 'Ihre Nachricht', unMot: 'Ein paar Worte für ', ecrivez: 'Schreiben Sie Ihrem Paten ein paar Worte.',
      envoi: 'Wird gesendet…', envoiDem: 'Ihre Patenschaftsanfrage wird gesendet…', envA: function (n) { return 'Anfrage an ' + n + ' gesendet.'; },
      gKo: 'Die Verbindung zu Ihren Google-Kontakten ist fehlgeschlagen. Versuchen Sie es erneut.', lecture: 'Ihre Kontakte werden gelesen…', enreg: function (n) { return n + ' Kontakte werden verglichen…'; },
      aucunC: 'Es wurden keine Kontakte gelesen. Haben Sie im Google-Fenster beide Zugriffe auf die Kontakte angekreuzt?', fKo: 'Die Verbindung zu Facebook ist fehlgeschlagen. Versuchen Sie es erneut.',
      fRefus: 'Sie haben die Verbindung Ihres Facebook-Adressbuchs nicht erlaubt.', fbLoc: 'de_DE' },
    es: { lienKo: 'Este enlace no es válido. Utilice el que recibió por correo electrónico.', charge: 'Cargando su panel de padrinazgo…',
      commun: function (a, n) { return 'Padrinazgo en común con ' + a + (n ? ' y ' + n + ' más' : ''); },
      deja: 'Solicitud ya enviada', demP: 'Pedir el padrinazgo de ', tagC: 'Está en sus contactos', tagR: 'Vía de padrinazgo', tagS: 'Sugerencia',
      nbp: function (n) { return n + ' padrino' + (n === 1 ? '' : 's'); }, bienv: 'Bienvenido/a, ', h1: 'Encuentre a sus padrinos entre sus colegas y allegados',
      ph: 'Buscar entre sus colegas, amigos y familia', sugg: 'Sugerencias', gT: 'Encuentre más sugerencias a través de sus contactos de Google', sync: 'Comparación hecha el ',
      gN: 'Sus contactos se comparan con la lista de miembros y después se borran.', fT: 'Conectar su libreta de direcciones de Facebook',
      fN: 'Solo aparecen los amigos que han vinculado su propia cuenta de Facebook al sitio.', vide: 'Todavía no hay sugerencias. Busque a sus colegas por su nombre o conecte sus contactos.',
      complet: 'Sus padrinazgos están completos: su inscripción está validada.',
      manque: function (m) { return 'Envíe <b>' + m + '</b> ' + (m > 1 ? 'solicitudes' : 'solicitud') + ' de padrinazgo más para alcanzar el mínimo requerido.'; },
      minOk: function (r) { return 'Mínimo alcanzado. Se recomiendan ' + r + ' solicitudes para reunir a sus padrinos más rápido.'; }, toutes: 'Todas sus solicitudes han sido enviadas.',
      repondu: 'Ha respondido', envoyee: 'Solicitud enviada', demEnv: 'Solicitudes enviadas', sur3: ' de 3', ouEn: 'Estado de su candidatura: ',
      pistes: ['sus compañeros de redacción', 'sus compañeros de la escuela de periodismo', 'sus colegas sobre el terreno', 'su familia', 'sus amigos'],
      avec: 'Buscar con: ', piste: 'Sugerencia: busque entre ', autre: 'Otra sugerencia', astuce: 'Escriba el nombre completo de la persona que busca para obtener mejores resultados.',
      rech: 'Buscando…', envoyer: 'Enviar una solicitud', aucun: 'Ningún miembro tiene ese nombre.', errServ: 'Error del servicio. Vuelva a intentarlo en unos instantes.',
      dlg: 'Pedir el padrinazgo', dlgT: 'Pedir el padrinazgo de…', fermer: 'Cerrar', msg: 'Su mensaje', unMot: 'Unas palabras para ', ecrivez: 'Escriba unas palabras a su padrino.',
      envoi: 'Enviando…', envoiDem: 'Enviando su solicitud de padrinazgo…', envA: function (n) { return 'Solicitud enviada a ' + n + '.'; },
      gKo: 'No se pudo conectar con sus contactos de Google. Vuelva a intentarlo.', lecture: 'Leyendo sus contactos…', enreg: function (n) { return 'Comparando ' + n + ' contactos…'; },
      aucunC: 'No se ha leído ningún contacto. ¿Marcó los dos accesos a los contactos en la ventana de Google?', fKo: 'No se pudo conectar con Facebook. Vuelva a intentarlo.',
      fRefus: 'No ha autorizado la conexión de su libreta de direcciones de Facebook.', fbLoc: 'es_ES' }
  };
  var T = TT[LG] || TT.fr;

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
    '#tableau .feuille{position:fixed;inset:0;background:rgba(15,23,38,.55);display:flex;align-items:flex-end;justify-content:center;z-index:90}#tableau .feuille>div{background:var(--surface,#fff);width:100%;max-width:34rem;border-radius:16px 16px 0 0;padding:1.4rem 1.3rem 1.6rem}' +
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
  function nbp(n) { return T.nbp(n); }
  var LOUPE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16233A" stroke-width="2.2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8"/></svg>';

  if (!D || !C) { root.innerHTML = '<p class="err">' + T.lienKo + '</p>'; return; }
  root.innerHTML = '<p class="envoi" role="status"><span class="roue" aria-hidden="true"></span>' + T.charge + '</p>';

  function ligne(m, sousTitre) {
    var ch = (m.liens && m.liens.length) ? '<span class="chemin">' + m.liens.slice(0, 2).map(function (n) { return '<i title="' + esc(n) + '">' + ini(n) + '</i>'; }).join('') +
      T.commun(esc(m.liens[0]), m.liens.length - 1) + '</span>' : '';
    return '<li>' + ava(m) + '<span class="qui"><b>' + esc(m.nom) + '</b><span>' + sousTitre + '</span>' + ch + '</span>' +
      '<button type="button" class="plus" data-ref="' + esc(m.ref) + '" data-nom="' + esc(m.nom) + '" data-photo="' + esc(m.photo || '') + '"' + (m.deja ? ' disabled title="' + T.deja + '"' : ' aria-label="' + T.demP + esc(m.nom) + '"') + '>' + (m.deja ? '✓' : '+') + '</button></li>';
  }

  function afficher(r) {
    etat = r;
    var sugg = (r.suggestions || []).map(function (m) {
      return ligne(m, (m.motif === 'contacts' ? '<span class="tag">' + T.tagC + '</span>' : m.motif === 'reseau' ? '<span class="tag">' + T.tagR + '</span>' : '<span class="tag">' + T.tagS + '</span>') + nbp(m.parrains));
    }).join('');
    root.innerHTML = '<p class="salut">' + T.bienv + esc(r.prenom) + '</p><h1>' + T.h1 + '</h1>' +
      '<div class="rech">' + LOUPE + '<input id="t-rech" type="search" placeholder="' + T.ph + '" autocomplete="off"><div class="drop" id="t-drop" hidden></div></div>' +
      '<h2>' + T.sugg + '</h2><button type="button" class="carnet" id="t-carnet"><span>' + T.gT + '<small id="t-sync">' + (r.sync ? T.sync + esc(r.sync) : T.gN) + '</small></span><span aria-hidden="true">→</span></button>' +
      (FB_APP ? '<button type="button" class="carnet" id="t-fb" style="margin-top:.6rem"><span>' + T.fT + '<small id="t-fsync">' + (r.fsync ? T.sync + esc(r.fsync) : T.fN) + '</small></span><span aria-hidden="true">+</span></button>' : '') +
      '<p class="err" id="t-cerr" hidden></p>' +
      (sugg ? '<ul>' + sugg + '</ul>' : '<p class="vide">' + T.vide + '</p>') +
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
    var txt = (r.etat && r.etat.complet) ? T.complet : manque ? T.manque(manque)
      : (n < rec ? T.minOk(rec) : T.toutes);
    var liste = (r.demandes || []).map(function (x) { return '<li><span class="ini">' + ini(x.nom) + '</span><span class="qui"><b>' + esc(x.nom) + '</b><span>' + (x.repondu ? T.repondu : T.envoyee) + '</span></span></li>'; }).join('');
    return '<div class="panneau"><button type="button" class="ouvrir" aria-expanded="false"><span>' + T.demEnv + ' (' + n + ')</span><span aria-hidden="true">▴</span></button>' + (function () { var fait = r.etat && r.etat.complet, k = fait ? 3 : Math.min(3, n); return '<div class="etapes' + (fait ? ' ok' : '') + '" aria-label="' + k + T.sur3 + '"><i class="' + (k > 0 ? 'on' : '') + '"></i><i class="' + (k > 1 ? 'on' : '') + '"></i><i class="' + (k > 2 ? 'on' : '') + '"></i></div>'; })() +
      '<p>' + txt + '</p>' + (r.etat ? '<p class="vide">' + T.ouEn + esc(r.etat.texte) + '</p>' : '') + (liste ? '<ul class="dem" hidden>' + liste + '</ul>' : '') + '</div>';
  }

  root.addEventListener('click', function (e) {
    var o = e.target.closest && e.target.closest('.ouvrir');
    if (o) { var ul = root.querySelector('.dem'), ouvert = o.getAttribute('aria-expanded') === 'true'; o.setAttribute('aria-expanded', String(!ouvert)); o.lastChild.textContent = ouvert ? '▴' : '▾'; if (ul) ul.hidden = ouvert; return; }
    var b = e.target.closest && e.target.closest('.plus'); if (!b || b.disabled) return;
    demande(b.getAttribute('data-ref'), b.getAttribute('data-nom'), b.getAttribute('data-photo'));
  });

  document.addEventListener('click', function (e) { var d = root.querySelector('#t-drop'); if (d && e.target.isConnected && !(e.target.closest && e.target.closest('.rech'))) d.hidden = true; });
  var PISTES = T.pistes, ip = 0;
  function pistes() {
    var d = root.querySelector('#t-drop'), nf = String((etat && etat.nom) || '').trim();
    d.innerHTML = (nf ? '<button type="button" class="piste" id="t-nf"><span class="rond">' + LOUPE + '</span><span>' + T.avec + '<b>' + esc(nf) + '</b></span></button>' : '') +
      '<button type="button" class="piste grise" id="t-pi"><span class="rond" aria-hidden="true">💼</span><span>' + T.piste + esc(PISTES[ip]) + '</span><span class="tourne" aria-label="' + T.autre + '">↻</span></button>' +
      '<p class="astuce">' + T.astuce + '</p>';
    d.hidden = false;
    var b = d.querySelector('#t-nf'); if (b) b.onclick = function () { var i = root.querySelector('#t-rech'); i.value = nf; i.focus(); chercher(); };
    d.querySelector('#t-pi').onclick = function () { ip = (ip + 1) % PISTES.length; pistes(); };
  }

  function chercher() {
    var inp = root.querySelector('#t-rech'), d = root.querySelector('#t-drop'), v = inp.value.trim();
    if (v.length < 3) { pistes(); return; }
    d.hidden = false; d.innerHTML = '<p class="envoi" role="status"><span class="roue" aria-hidden="true"></span>' + T.rech + '</p>';
    post({ action: 'rechercher', texte: v }).then(function (r) {
      if (!r.ok) { d.innerHTML = '<p class="err">' + esc(r.message) + '</p>'; return; }
      d.innerHTML = r.resultats.length ? '<ul>' + r.resultats.map(function (m) {
        return '<li><span class="qui">' + ava(m) + '<span><b>' + esc(m.nom) + '</b><span class="t">' + nbp(m.parrains) + '</span></span></span>' +
          '<button type="button" class="env plus" data-ref="' + esc(m.ref) + '" data-nom="' + esc(m.nom) + '" data-photo="' + esc(m.photo || '') + '"' + (m.deja ? ' disabled>✓ ' + T.envoyee : '><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="8" r="4"/><path d="M3 20c0-3.5 3-6 7-6s7 2.5 7 6M19 8v6M16 11h6"/></svg>' + T.envoyer) + '</button></li>';
      }).join('') + '</ul>' : '<p class="vide">' + T.aucun + '</p>';
    }).catch(function () { d.innerHTML = '<p class="err">' + T.errServ + '</p>'; });
  }

  function demande(ref, nom, photo) {
    var p = nom.split(/\s+/)[0];
    var f = document.createElement('div'); f.className = 'feuille';
    f.innerHTML = '<div role="dialog" aria-modal="true" aria-label="' + T.dlg + '"><button type="button" class="fermer" aria-label="' + T.fermer + '">×</button>' +
      '<h2 style="margin:0 0 1rem">' + T.dlgT + '</h2><p style="display:flex;align-items:center;gap:.8rem">' + ava({ nom: nom, photo: photo }) + '<b>' + esc(nom) + '</b></p>' +
      '<label for="t-msg" style="display:block;font-weight:700;margin:1rem 0 .4rem">' + T.msg + '</label><textarea id="t-msg" maxlength="1000" placeholder="' + T.unMot + esc(p) + '"></textarea>' +
      '<p class="err" hidden></p><button type="button" class="b">' + T.envoyer + '</button></div>';
    root.appendChild(f);
    var ta = f.querySelector('textarea'), b = f.querySelector('.b'), er = f.querySelector('.err');
    ta.focus();
    function fermer() { f.remove(); }
    f.querySelector('.fermer').onclick = fermer; f.onclick = function (e) { if (e.target === f) fermer(); };
    b.onclick = function () {
      if (ta.value.trim().length < 2) { er.textContent = T.ecrivez; er.hidden = false; return; }
      b.disabled = true; b.textContent = T.envoi; var stop = roue(b, T.envoiDem);
      post({ action: 'demander', ref: ref, message: ta.value.trim() }).then(function (r) {
        if (!r.ok) { stop(); b.disabled = false; b.textContent = T.envoyer; er.textContent = r.message; er.hidden = false; return; }
        fermer(); var ts = document.createElement('div'); ts.className = 'toast'; ts.setAttribute('role', 'status'); ts.textContent = T.envA(nom); root.appendChild(ts); setTimeout(function () { ts.remove(); }, 4000);
        etat.demandes = r.demandes; etat.etat = r.etat; etat.suggestions = (etat.suggestions || []).filter(function (s) { return s.ref !== ref; }); afficher(etat);
      }).catch(function () { stop(); b.disabled = false; b.textContent = T.envoyer; er.textContent = T.errServ; er.hidden = false; });
    };
  }

  function carnet() {
    var b = root.querySelector('#t-carnet'), er = root.querySelector('#t-cerr'), s = root.querySelector('#t-sync');
    var lus = 0;
    function ko() { b.disabled = false; er.textContent = T.gKo; er.hidden = false; }
    function go() {
      window.google.accounts.oauth2.initTokenClient({ client_id: GID,
        scope: 'https://www.googleapis.com/auth/contacts.readonly https://www.googleapis.com/auth/contacts.other.readonly',
        callback: function (tok) {
          if (!tok || !tok.access_token) return ko();
          s.innerHTML = '<span class="roue" aria-hidden="true"></span>' + T.lecture; s.setAttribute('role', 'status');
          lire(tok.access_token).then(function (contacts) {
            window.google.accounts.oauth2.revoke(tok.access_token, function () {});
            s.innerHTML = '<span class="roue" aria-hidden="true"></span>' + T.enreg(contacts.length);
            return empreintes(contacts);
          }).then(function (e2) {
            lus = e2.length;
            return lus ? post({ action: 'carnetCandidat', empreintes: e2 }) : { ok: true, vide: 1 };
          }).then(function (r) {
            if (!r.ok) return ko();
            if (!r.vide) etat.suggestions = r.suggestions; etat.sync = r.vide ? '' : r.quand; afficher(etat);
            if (r.vide) { var e2 = root.querySelector('#t-cerr'); e2.textContent = T.aucunC; e2.hidden = false; }
          }).catch(ko);
        }, error_callback: ko }).requestAccessToken();
    }
    b.disabled = true; er.hidden = true;
    if (window.google && window.google.accounts && window.google.accounts.oauth2) return go();
    var x = document.createElement('script'); x.src = 'https://accounts.google.com/gsi/client'; x.async = true; x.onload = go; x.onerror = ko; document.head.appendChild(x);
  }


  function carnetFB() {
    var b = root.querySelector('#t-fb'), er = root.querySelector('#t-cerr');
    function ko(m) { b.disabled = false; er.textContent = m || T.fKo; er.hidden = false; }
    function go() {
      FB.login(function (r) {
        if (!r || !r.authResponse) return ko(T.fRefus);
        post({ action: 'carnetFacebook', fbtoken: r.authResponse.accessToken }).then(function (x) {
          if (!x.ok) return ko(x.message);
          etat.suggestions = x.suggestions; etat.fsync = x.quand; afficher(etat);
        }).catch(function () { ko(); });
      }, { scope: 'public_profile,user_friends' });
    }
    b.disabled = true; er.hidden = true;
    if (window.FB) return go();
    window.fbAsyncInit = function () { FB.init({ appId: FB_APP, version: 'v19.0' }); go(); };
    var x = document.createElement('script'); x.src = 'https://connect.facebook.net/' + T.fbLoc + '/sdk.js'; x.async = true; x.onerror = function () { ko(); }; document.head.appendChild(x);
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

  function charger() {
    post({ action: 'tableau' }).then(function (r) {
      if (!r.ok) { root.innerHTML = '<p class="err">' + esc(r.message) + '</p>'; return; }
      if (etat && etat.sync) r.sync = etat.sync; if (etat && etat.fsync) r.fsync = etat.fsync;
      afficher(r);
    }).catch(function () { root.innerHTML = '<p class="err">' + T.errServ + '</p>'; });
  }
  charger();
})();
