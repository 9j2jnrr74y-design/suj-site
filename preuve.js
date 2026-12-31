/* Contrôle anti-robot sans service extérieur ni cookie : le navigateur fait un petit calcul pour chaque numéro (empreinte SHA-256 commençant par seize bits nuls). */
(function () {
  var K = [], H0 = [];
  (function () { var n = 2, i, p; while (K.length < 64) { p = true; for (i = 2; i * i <= n; i++) if (n % i === 0) { p = false; break; } if (p) { if (H0.length < 8) H0.push((Math.pow(n, 1 / 2) % 1) * 4294967296 | 0); K.push((Math.pow(n, 1 / 3) % 1) * 4294967296 | 0); } n++; } })();
  var W = new Int32Array(64);
  /* premier mot de l'empreinte d'un texte ASCII de moins de 56 caractères */
  function mot(s) {
    var i, L = s.length; for (i = 0; i < 16; i++) W[i] = 0;
    for (i = 0; i < L; i++) W[i >> 2] |= s.charCodeAt(i) << (24 - (i % 4) * 8);
    W[L >> 2] |= 128 << (24 - (L % 4) * 8); W[15] = L * 8;
    for (i = 16; i < 64; i++) { var x = W[i - 15], y = W[i - 2]; W[i] = (W[i - 16] + W[i - 7] + ((x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ x >>> 3) + ((y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ y >>> 10)) | 0; }
    var a = H0[0], b = H0[1], c = H0[2], d = H0[3], e = H0[4], f = H0[5], g = H0[6], h = H0[7];
    for (i = 0; i < 64; i++) {
      var t = (h + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + (e & f ^ ~e & g) + K[i] + W[i]) | 0, u = (((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & b ^ a & c ^ b & c)) | 0;
      h = g; g = f; f = e; e = (d + t) | 0; d = c; c = b; b = a; a = (t + u) | 0;
    }
    return (a + H0[0]) | 0;
  }
  window.SUJ_preuve = function (n) {
    return new Promise(function (ok) {
      var t = Date.now(), base = n + ':' + t + ':', p = 0;
      (function lot() { for (var i = 0; i < 8000; i++, p++) if ((mot(base + p) >>> 16) === 0) return ok({ t: t, p: p }); setTimeout(lot, 0); })();
    });
  };
})();
