/* Décor de Noël : petit sapin à côté de « À la une » sur l'accueil et du titre principal ailleurs, qui fait tomber la neige.
   Actif du 1er décembre au 6 janvier (ou avec ?noel=1 pour l'essayer). Respecte « réduire les animations ». */
(function () {
  var d = new Date(), m = d.getMonth(), j = d.getDate();
  if (!((m === 11) || (m === 0 && j <= 6) || /[?&]noel=1/.test(location.search))) return;
  var lg = (document.documentElement.lang || 'fr').slice(0, 2);
  var LBL = { fr: 'Faire tomber la neige', en: 'Make it snow', es: 'Hacer nevar', de: 'Schnee fallen lassen' }[lg] || 'Faire tomber la neige';
  var calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = document.createElement('style');
  css.textContent =
    '.noel-bonnet{position:absolute;pointer-events:none;width:40%;right:-16%;top:-8%;transform:rotate(18deg);z-index:2;filter:drop-shadow(0 1px 1px rgba(0,0,0,.2))}' +
    '.noel-sapin{font-size:inherit;display:inline-flex;vertical-align:bottom;margin-left:.35em;width:1.2em;height:1.5em;padding:0;border:0;background:none;cursor:pointer;transform-origin:50% 100%}' +
    '.noel-sapin svg{width:100%;height:100%;overflow:visible}' +
    '.noel-sapin:focus-visible{outline:2px solid currentColor;outline-offset:4px;border-radius:4px}' +
    '@media (prefers-reduced-motion:no-preference){.noel-sapin{animation:noel-apparait .5s ease-out .4s both}.noel-sapin:hover{animation:noel-hoche .6s ease-in-out}}' +
    '@keyframes noel-apparait{from{opacity:0;transform:translateY(8px) scale(.8)}to{opacity:1;transform:none}}' +
    '@keyframes noel-hoche{0%,100%{transform:rotate(0)}25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}' +
    '.noel-neige{position:fixed;inset:0;pointer-events:none;z-index:9999;transition:opacity 1.2s}';
  document.head.appendChild(css);

  var BONNET = '<svg class="noel-bonnet" viewBox="0 0 48 40" aria-hidden="true"><path d="M24 22 C16 10 6 12 2 18 C6 18 8 22 6 26 C10 24 14 26 14 30 C18 26 22 26 24 22 Z" fill="#1E7B45"/><path d="M24 22 C32 10 42 12 46 18 C42 18 40 22 42 26 C38 24 34 26 34 30 C30 26 26 26 24 22 Z" fill="#2E8B57"/><circle cx="20" cy="26" r="4.2" fill="#C8102E"/><circle cx="28" cy="26" r="4.2" fill="#C8102E"/><circle cx="24" cy="31" r="4.2" fill="#E0213F"/></svg>';
  var SAPIN = '<svg viewBox="0 0 40 50" aria-hidden="true"><defs><linearGradient id="noel-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3A9A63"/><stop offset="1" stop-color="#17573A"/></linearGradient></defs><rect x="17.6" y="40" width="4.8" height="6.5" rx="1" fill="#7A4E2D"/><path d="M20 20 L35.5 38.6 Q20 43 4.5 38.6 Z" fill="url(#noel-g)"/><path d="M20 12.5 L31.5 28.6 Q20 32 8.5 28.6 Z" fill="url(#noel-g)"/><path d="M20 6 L27.5 18.4 Q20 20.6 12.5 18.4 Z" fill="url(#noel-g)"/><path d="M10.5 26.2 Q20 30.2 29.5 25.4" stroke="#E8C15A" stroke-width=".9" fill="none" stroke-linecap="round"/><path d="M7.5 36.6 Q20 41 32.6 35.6" stroke="#E8C15A" stroke-width=".9" fill="none" stroke-linecap="round"/><circle cx="16.4" cy="16.2" r="1.3" fill="#fff"/><circle cx="23.6" cy="22.6" r="1.5" fill="#DA291C"/><circle cx="14" cy="31.6" r="1.5" fill="#E8C15A"/><circle cx="26.2" cy="33.4" r="1.5" fill="#fff"/><circle cx="19.4" cy="37.2" r="1.5" fill="#DA291C"/><path d="M20 .6 L21.3 4 L24.9 4.1 L22.1 6.3 L23.1 9.8 L20 7.8 L16.9 9.8 L17.9 6.3 L15.1 4.1 L18.7 4 Z" fill="#E8C15A"/></svg>';

  function neige(leger) {
    if (calme || document.querySelector('.noel-neige')) return;
    var N = leger ? 60 : 140, REN = leger ? 3500 : 6000, FIN = leger ? 6500 : 9500; // à l'arrivée : neige plus légère et plus courte
    var c = document.createElement('canvas'); c.className = 'noel-neige'; document.body.appendChild(c);
    var x = c.getContext('2d'), W, H, F = [], t0 = performance.now();
    function taille() { W = c.width = innerWidth; H = c.height = innerHeight; }
    taille(); addEventListener('resize', taille);
    for (var i = 0; i < N; i++) F.push({ x: Math.random() * W, y: -Math.random() * H, r: 1.5 + Math.random() * 3.5, v: .6 + Math.random() * 1.6, o: Math.random() * 6.28 });
    (function pas(t) {
      x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(255,255,255,.92)'; x.shadowColor = 'rgba(29,60,110,.35)'; x.shadowBlur = 2;
      F.forEach(function (f) { f.y += f.v; f.o += .02; f.x += Math.sin(f.o) * .6; if (f.y > H + 6 && t - t0 < REN) { f.y = -6; f.x = Math.random() * W; } x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.29); x.fill(); });
      if (t - t0 < FIN) requestAnimationFrame(pas); else { c.style.opacity = 0; setTimeout(function () { c.remove(); removeEventListener('resize', taille); }, 1300); }
    })(t0);
  }

  function pose() {
    var logo = null; // décor du logo écarté : il masquait le sigle ou le drapeau
    if (logo && !logo.parentNode.querySelector('.noel-bonnet')) {
      var p = logo.parentNode; if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
      var box = document.createElement('span'); var rl = logo.getBoundingClientRect(), rp = p.getBoundingClientRect();
      box.style.cssText = 'position:absolute;left:' + (rl.left - rp.left) + 'px;top:' + (rl.top - rp.top) + 'px;width:' + rl.width + 'px;height:' + rl.height + 'px;pointer-events:none';
      box.innerHTML = BONNET; p.appendChild(box);
    }
    var h1 = document.querySelector('#une .sec-head h2') || document.querySelector('main h1, .calque h1, header h1, h1'); // accueil : à côté de « À la une » ; ailleurs : titre principal
    function surPhoto(el) { // titre posé sur une photo : pas de sapin
      for (var p = el; p && p !== document.body; p = p.parentElement) if (/url\(/.test(getComputedStyle(p).backgroundImage)) return true;
      var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      return [].some.call(document.images, function (i) { var q = i.getBoundingClientRect(); return q.width > 0 && x >= q.left && x <= q.right && y >= q.top && y <= q.bottom; });
    }
    if (h1 && !surPhoto(h1) && !h1.querySelector('.noel-sapin')) {
      if (!h1.hasAttribute('aria-label')) h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim()); // le titre reste lu sans « Faire tomber la neige »
      var b;
      if (calme) { b = document.createElement('span'); b.className = 'noel-sapin'; b.setAttribute('aria-hidden', 'true'); b.style.cursor = 'default'; } // sans animation : simple décor, pas de bouton inactif
      else { b = document.createElement('button'); b.type = 'button'; b.className = 'noel-sapin'; b.title = LBL; b.setAttribute('aria-label', LBL); b.addEventListener('click', function () { neige(); }); }
      b.innerHTML = SAPIN; h1.appendChild(b);
    }
    // neige légère à l'arrivée, une seule fois par visite
    var vu = false; try { vu = sessionStorage.getItem('suj_neige') === '1'; sessionStorage.setItem('suj_neige', '1'); } catch (e) { }
    if (!vu) setTimeout(function () { neige(true); }, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(pose, 60); }); else setTimeout(pose, 60);
})();
