/* Société unie des journalistes : recherche de garants parmi ses contacts Google ou ses amis Facebook */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbzvDI6yuaWSI1uQ-XBpg7DDcE1FzAHmWC7a_gkuqNCuRkdLADzu0lrwhkWGQqsHch348g/exec';
  var GOOGLE_CLIENT_ID = '214757946642-k9tb3natu80id9ea61r5odsf1rcvhaie.apps.googleusercontent.com';
  var FB_APP_ID = '';
  var L = (document.documentElement.lang || 'fr').slice(0, 2);
  var TT = {
    fr: { g: 'Chercher dans mes contacts Google', f: 'Chercher parmi mes amis Facebook', w: 'Recherche en cours…',
      none: 'Aucun membre de la Société parmi ces contacts. Ajoutez vos garants à la main ci-dessous.',
      found: function (n) { return n + (n > 1 ? ' membres de la Société figurent' : ' membre de la Société figure') + ' parmi vos contacts. Cochez ceux qui vous connaissent assez pour se porter garants.'; },
      err: 'La recherche n\'a pas abouti. Réessayez, ou ajoutez vos garants à la main.', manual: 'Ajouter un garant à la main',
      nom: 'Nom et prénom', mail: 'Adresse électronique', del: 'Retirer', count: function (n) { return n + ' garant' + (n > 1 ? 's' : '') + ' choisi' + (n > 1 ? 's' : '') + ' (3 minimum)'; },
      priv: 'Vos contacts restent dans votre navigateur : seules des empreintes chiffrées sont comparées à la liste des membres, et rien n\'est conservé.' },
    en: { g: 'Search my Google contacts', f: 'Search my Facebook friends', w: 'Searching…',
      none: 'No member of the Société among these contacts. Add your guarantors by hand below.',
      found: function (n) { return n + (n > 1 ? ' members of the Société are' : ' member of the Société is') + ' among your contacts. Tick those who know you well enough to vouch for you.'; },
      err: 'The search failed. Try again, or add your guarantors by hand.', manual: 'Add a guarantor by hand',
      nom: 'First and last name', mail: 'Email address', del: 'Remove', count: function (n) { return n + ' guarantor' + (n > 1 ? 's' : '') + ' selected (3 minimum)'; },
      priv: 'Your contacts stay in your browser: only encrypted fingerprints are compared with the list of members, and nothing is kept.' },
    de: { g: 'In meinen Google-Kontakten suchen', f: 'Unter meinen Facebook-Freunden suchen', w: 'Suche läuft…',
      none: 'Unter diesen Kontakten ist kein Mitglied der Société. Tragen Sie Ihre Bürgen unten von Hand ein.',
      found: function (n) { return n + (n > 1 ? ' Mitglieder der Société sind' : ' Mitglied der Société ist') + ' unter Ihren Kontakten. Kreuzen Sie jene an, die Sie gut genug kennen, um für Sie zu bürgen.'; },
      err: 'Die Suche ist fehlgeschlagen. Versuchen Sie es erneut oder tragen Sie Ihre Bürgen von Hand ein.', manual: 'Bürgen von Hand hinzufügen',
      nom: 'Vor- und Nachname', mail: 'E-Mail-Adresse', del: 'Entfernen', count: function (n) { return n + ' Bürge' + (n > 1 ? 'n' : '') + ' ausgewählt (mindestens 3)'; },
      priv: 'Ihre Kontakte bleiben in Ihrem Browser: Nur verschlüsselte Fingerabdrücke werden mit der Mitgliederliste verglichen, nichts wird gespeichert.' },
    es: { g: 'Buscar en mis contactos de Google', f: 'Buscar entre mis amigos de Facebook', w: 'Buscando…',
      none: 'Ningún miembro de la Société entre estos contactos. Añada sus avalistas a mano más abajo.',
      found: function (n) { return n + (n > 1 ? ' miembros de la Société figuran' : ' miembro de la Société figura') + ' entre sus contactos. Marque a quienes le conocen lo bastante para responder por usted.'; },
      err: 'La búsqueda no ha dado resultado. Vuelva a intentarlo o añada sus avalistas a mano.', manual: 'Añadir un avalista a mano',
      nom: 'Apellidos y nombre', mail: 'Correo electrónico', del: 'Quitar', count: function (n) { return n + ' avalista' + (n > 1 ? 's' : '') + ' elegido' + (n > 1 ? 's' : '') + ' (3 como mínimo)'; },
      priv: 'Sus contactos permanecen en su navegador: solo se comparan huellas cifradas con la lista de miembros, y no se conserva nada.' }
  };
  var T = TT[L] || TT.fr;

  function el(t, a, c) { var e = document.createElement(t); for (var k in (a || {})) { if (k === 'text') e.textContent = a[k]; else e.setAttribute(k, a[k]); } (c || []).forEach(function (x) { e.appendChild(x); }); return e; }
  function load(src) { return new Promise(function (ok, ko) { var s = el('script', { src: src, async: '' }); s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); }
  function post(o) { return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
  function sha(s) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }

  function Widget(root) {
    this.root = root; this.found = {}; var self = this;
    root.classList.add('pw');
    var bg = el('button', { type: 'button', class: 'pw-btn pw-g', text: T.g });
    var bf = el('button', { type: 'button', class: 'pw-btn pw-f', text: T.f });
    if (!FB_APP_ID) bf.hidden = true;
    this.msg = el('p', { class: 'pw-msg', 'aria-live': 'polite' });
    this.list = el('ul', { class: 'pw-list' });
    this.man = el('div', { class: 'pw-man' });
    var add = el('button', { type: 'button', class: 'pw-add', text: '+ ' + T.manual });
    this.cnt = el('p', { class: 'pw-count' });
    root.appendChild(el('div', { class: 'pw-search' }, [bg, bf]));
    root.appendChild(el('p', { class: 'pw-priv', text: T.priv }));
    root.appendChild(this.msg); root.appendChild(this.list); root.appendChild(this.man); root.appendChild(add); root.appendChild(this.cnt);
    bg.onclick = function () { self.google(); };
    bf.onclick = function () { self.facebook(); };
    add.onclick = function () { self.row(); };
    for (var i = 0; i < 3; i++) this.row();
    this.root.addEventListener('input', function () { self.update(); });
    this.root.addEventListener('change', function () { self.update(); });
    this.update();
  }
  Widget.prototype.row = function () {
    var self = this, n = this.man.children.length + 1;
    var a = el('input', { type: 'text', 'aria-label': T.nom + ' ' + n, placeholder: T.nom, autocomplete: 'off' });
    var b = el('input', { type: 'email', 'aria-label': T.mail + ' ' + n, placeholder: T.mail, autocomplete: 'off' });
    var d = el('button', { type: 'button', class: 'pw-del', 'aria-label': T.del, text: '×' });
    var r = el('div', { class: 'pw-row' }, [a, b, d]);
    d.onclick = function () { r.remove(); self.update(); };
    this.man.appendChild(r);
  };
  Widget.prototype.show = function (membres) {
    var self = this;
    membres.forEach(function (m) {
      if (self.found[m.ref]) return;
      self.found[m.ref] = m.nom;
      var c = el('input', { type: 'checkbox', value: m.ref, checked: '' });
      self.list.appendChild(el('li', {}, [el('label', {}, [c, document.createTextNode(' ' + m.nom)])]));
    });
    this.msg.textContent = Object.keys(this.found).length ? T.found(Object.keys(this.found).length) : T.none;
    this.update();
  };
  Widget.prototype.google = function () {
    var self = this; self.msg.textContent = T.w;
    load('https://accounts.google.com/gsi/client').then(function () {
      var client = google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: 'https://www.googleapis.com/auth/contacts.readonly https://www.googleapis.com/auth/contacts.other.readonly',
        callback: function (tok) {
          if (!tok || !tok.access_token) { self.msg.textContent = T.err; return; }
          self.contacts(tok.access_token).then(function (mails) {
            google.accounts.oauth2.revoke(tok.access_token, function () {});
            return Promise.all(mails.map(sha));
          }).then(function (emp) { return post({ action: 'correspondances', empreintes: emp }); })
            .then(function (r) { if (r && r.ok) self.show(r.membres); else self.msg.textContent = T.err; })
            .catch(function () { self.msg.textContent = T.err; });
        }
      });
      client.requestAccessToken();
    }).catch(function () { self.msg.textContent = T.err; });
  };
  Widget.prototype.contacts = function (token) {
    var mails = {}, h = { Authorization: 'Bearer ' + token };
    function page(url, key, pt) {
      return fetch(url + (pt ? '&pageToken=' + encodeURIComponent(pt) : ''), { headers: h }).then(function (r) { return r.json(); }).then(function (j) {
        (j[key] || []).forEach(function (p) { (p.emailAddresses || []).forEach(function (e) { if (e.value) mails[e.value.trim().toLowerCase()] = 1; }); });
        return j.nextPageToken ? page(url, key, j.nextPageToken) : null;
      });
    }
    return Promise.all([
      page('https://people.googleapis.com/v1/people/me/connections?personFields=emailAddresses&pageSize=1000', 'connections'),
      page('https://people.googleapis.com/v1/otherContacts?readMask=emailAddresses&pageSize=1000', 'otherContacts')
    ]).then(function () { return Object.keys(mails); });
  };
  Widget.prototype.facebook = function () {
    var self = this; self.msg.textContent = T.w;
    window.fbAsyncInit = function () {
      FB.init({ appId: FB_APP_ID, version: 'v21.0', xfbml: false });
      FB.login(function (r) {
        if (!r.authResponse) { self.msg.textContent = T.err; return; }
        post({ action: 'correspondances', fbtoken: r.authResponse.accessToken })
          .then(function (x) { if (x && x.ok) self.show(x.membres); else self.msg.textContent = T.err; })
          .catch(function () { self.msg.textContent = T.err; });
      }, { scope: 'user_friends' });
    };
    if (window.FB) window.fbAsyncInit(); else load('https://connect.facebook.net/' + (L === 'de' ? 'de_DE' : L === 'en' ? 'en_GB' : 'fr_FR') + '/sdk.js').catch(function () { self.msg.textContent = T.err; });
  };
  Widget.prototype.value = function () {
    var out = [];
    Array.prototype.forEach.call(this.list.querySelectorAll('input:checked'), function (c) { out.push({ r: c.value, n: c.parentNode.textContent.trim() }); });
    Array.prototype.forEach.call(this.man.querySelectorAll('.pw-row'), function (r) {
      var i = r.querySelectorAll('input'), n = i[0].value.trim(), e = i[1].value.trim().toLowerCase();
      if (e) out.push({ n: n, e: e });
    });
    return out;
  };
  Widget.prototype.update = function () { this.cnt.textContent = T.count(this.value().length); };

  window.SUJParrains = { create: function (root) { return new Widget(root); }, post: post };
})();
