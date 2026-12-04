// Concept v3 — hero background, round 3 (Olga 04.12): variant 3 «Сцепка на ткани».
// The clasp of round 1 (unchanged, function clasp) lies on a cloth woven like round-1 variant 2 (same fine weave),
// but without the copper patch: deep teal silk whose soft folds run along the clasp diagonal, as if the clasp pulls the cloth;
// the cool side (lower left) and the warm side (upper right) tint the sheen of the cloth.
// Variant 4 (clasp4): variant 3 with logo-coloured bands and strands over the whole screen.
// Built from bg-round1.js (all round-1 functions kept as they were); hero-3.html uses it. Round 2 is in bg-round2.js.
// Concept v3 — hero background concepts (Olga 04.12): static final frames, 5 variants, no maps.
// Draws into #hbg[data-v] at the real hero size; redraws on resize. Used by drafts/v3-hero-bg/hero-N.html.
(function () {
  var host = document.getElementById('hbg'); if (!host) return;
  var V = +host.dataset.v || 1;
  var TAU = Math.PI * 2, R2 = Math.SQRT1_2;
  function f(n) { return Math.round(n * 10) / 10; }
  function geo(W, H) {
    var port = W < H * 1.05;
    return { W: W, H: H, port: port, s: port ? W / 900 : Math.min(W / 1440, H / 760),
      cx: port ? W * 0.56 : W * 0.71, cy: port ? H * 0.83 : H * 0.47 };
  }
  // seeded random — the same picture on every load
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function svg(g, defs, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + g.W + '" height="' + g.H + '" viewBox="0 0 ' + g.W + ' ' + g.H + '"><defs>' + defs + '</defs>' + body + '</svg>';
  }

  /* 1 «Сцепка» — the logo's clasp: two families of strands, from the lower left and from the upper right, hook into each other */
  function clasp(g) {
    var s = g.s * (g.port ? 1 : .82), cx = g.cx + (g.port ? 0 : 20 * g.s), cy = g.cy + (g.port ? 0 : 18 * g.s), L = Math.hypot(g.W, g.H) * 1.2, defs = '', body = '';
    var Ca = [cx - 6 * s, cy + 10 * s], Cb = [cx + 6 * s, cy - 10 * s];
    defs += '<radialGradient id="glw" cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(300 * s) + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#BFF5EC" stop-opacity=".34"/><stop offset=".45" stop-color="#3FD0C0" stop-opacity=".12"/><stop offset="1" stop-color="#3FD0C0" stop-opacity="0"/></radialGradient>';
    // cool strands fade in from the lower left, warm ones from the upper right
    defs += '<linearGradient id="ga" gradientUnits="userSpaceOnUse" x1="' + f(cx - 520 * s) + '" y1="' + f(cy + 520 * s) + '" x2="' + f(cx) + '" y2="' + f(cy) + '"><stop offset="0" stop-color="#9FE7EA" stop-opacity="0"/><stop offset=".55" stop-color="#9FE7EA" stop-opacity=".5"/><stop offset="1" stop-color="#D6FBF7" stop-opacity=".85"/></linearGradient>';
    defs += '<linearGradient id="gb" gradientUnits="userSpaceOnUse" x1="' + f(cx + 520 * s) + '" y1="' + f(cy - 520 * s) + '" x2="' + f(cx) + '" y2="' + f(cy) + '"><stop offset="0" stop-color="#F2B36A" stop-opacity="0"/><stop offset=".55" stop-color="#F2B36A" stop-opacity=".55"/><stop offset="1" stop-color="#FFE0B0" stop-opacity=".9"/></linearGradient>';
    defs += '<linearGradient id="gbB" gradientUnits="userSpaceOnUse" x1="' + f(cx + 520 * s) + '" y1="' + f(cy - 520 * s) + '" x2="' + f(cx) + '" y2="' + f(cy) + '"><stop offset="0" stop-color="#3C82E6" stop-opacity="0"/><stop offset=".55" stop-color="#4C8EF0" stop-opacity=".6"/><stop offset="1" stop-color="#8FB8FF" stop-opacity=".85"/></linearGradient>';
    defs += '<linearGradient id="gbS" gradientUnits="userSpaceOnUse" x1="' + f(cx + 520 * s) + '" y1="' + f(cy - 520 * s) + '" x2="' + f(cx) + '" y2="' + f(cy) + '"><stop offset="0" stop-color="#FFB040" stop-opacity="0"/><stop offset=".5" stop-color="#FFAE3C" stop-opacity=".85"/><stop offset="1" stop-color="#FFD28A" stop-opacity="1"/></linearGradient>';
    defs += '<linearGradient id="gaB" gradientUnits="userSpaceOnUse" x1="' + f(cx - 520 * s) + '" y1="' + f(cy + 520 * s) + '" x2="' + f(cx) + '" y2="' + f(cy) + '"><stop offset="0" stop-color="#9AD6D4" stop-opacity="0"/><stop offset=".55" stop-color="#B5E9E6" stop-opacity=".55"/><stop offset="1" stop-color="#E4FBF8" stop-opacity=".8"/></linearGradient>';
    function hookA(r) { // from the lower left, up-right, over the top, ends heading down-right
      var S = [Ca[0] - r * R2, Ca[1] - r * R2], E = [Ca[0] + r * R2, Ca[1] - r * R2];
      return 'M' + f(S[0] - L * R2) + ' ' + f(S[1] + L * R2) + 'L' + f(S[0]) + ' ' + f(S[1]) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(E[0]) + ' ' + f(E[1]);
    }
    function hookB(r) { // the same turned 180°
      var S = [Cb[0] + r * R2, Cb[1] + r * R2], E = [Cb[0] - r * R2, Cb[1] + r * R2];
      return 'M' + f(S[0] + L * R2) + ' ' + f(S[1] - L * R2) + 'L' + f(S[0]) + ' ' + f(S[1]) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(E[0]) + ' ' + f(E[1]);
    }
    body += '<rect width="100%" height="100%" fill="url(#glw)"/>';
    // the two bands of the mark, thick and thin, on each side
    body += '<path d="' + hookA(205 * s) + '" fill="none" stroke="url(#gaB)" stroke-width="' + f(46 * s) + '"/>';
    body += '<path d="' + hookA(118 * s) + '" fill="none" stroke="url(#gaB)" stroke-width="' + f(22 * s) + '"/>';
    body += '<path d="' + hookB(205 * s) + '" fill="none" stroke="url(#gbS)" stroke-width="' + f(46 * s) + '" opacity=".92"/>';
    body += '<path d="' + hookB(118 * s) + '" fill="none" stroke="url(#gbB)" stroke-width="' + f(22 * s) + '" opacity=".95"/>';
    // many fine strands — many companies make the clasp
    for (var i = 0; i < 24; i++) {
      var r = (34 + i * 12) * s, w = (i % 5 === 0 ? 1.4 : 0.8) * Math.max(s, .7);
      if (Math.abs(r - 205 * s) < 26 * s || Math.abs(r - 118 * s) < 14 * s) continue;
      body += '<path d="' + hookA(r) + '" fill="none" stroke="url(#ga)" stroke-width="' + f(w) + '" opacity="' + f(.3 + .6 * (1 - i / 24)) + '"/>';
      body += '<path d="' + hookB(r) + '" fill="none" stroke="url(#gb)" stroke-width="' + f(w) + '" opacity="' + f(.3 + .6 * (1 - i / 24)) + '"/>';
    }
    return svg(g, defs, body);
  }

  /* 2 «Шёлк» — shot silk: cool warp × warm weft woven into one cloth; in the folds it turns now turquoise, now copper (keeps the approved waving flag) */
  function silk(g, cv) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = g.W, H = g.H, w = Math.round(W * dpr), h = Math.round(H * dpr);
    cv.width = w; cv.height = h; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    var x = cv.getContext('2d'), img = x.createImageData(w, h), d = img.data;
    var SH = [3, 22, 40], MID = [10, 112, 124], CO = [236, 160, 84], TQ = [150, 238, 222];
    function fold(a, b) { // a, b in 0..1; diagonal billows like a flag in the wind
      return Math.sin(a * 7.0 - b * 2.6 + .8) * .55 + Math.sin(a * 3.1 + b * 4.2 - .4) * .35 + Math.sin(a * 12.5 - b * 1.2) * .1;
    }
    var cell = Math.max(2, Math.round(1.6 * dpr));
    for (var py = 0; py < h; py++) {
      var b = py / h;
      for (var px = 0; px < w; px++) {
        var a = px / w, e = .002;
        var dx = (fold(a + e, b) - fold(a - e, b)) / (2 * e), dy = (fold(a, b + e) - fold(a, b - e)) / (2 * e);
        var l = Math.tanh((dx * .62 - dy * .5) / 3.2); // slope towards the light
        var t = g.port ? Math.min(1, Math.max(0, (b - .5) / .32)) : Math.min(1, Math.max(0, (a - .2) / .5));
        t = t * t * (3 - 2 * t); var amp = .3 + .7 * t;
        var c0 = SH, k = (l * amp + 1) / 2, r, gg, bb;
        // dark → teal in the middle; the lit slope glows turquoise, the opposite slope catches a copper sheen
        var m = Math.min(1, Math.pow(k, .8) * 1.35);
        r = SH[0] + (MID[0] - SH[0]) * m; gg = SH[1] + (MID[1] - SH[1]) * m; bb = SH[2] + (MID[2] - SH[2]) * m;
        if (l > .25) { var q = Math.min(1, (l - .25) / .75) * amp; q = q * q; r += (TQ[0] - r) * q * .85; gg += (TQ[1] - gg) * q * .85; bb += (TQ[2] - bb) * q * .85; }
        if (l < -.15) { var z = Math.min(1, (-l - .15) / .6) * amp; r += (CO[0] - r) * z * .8; gg += (CO[1] - gg) * z * .62; bb += (CO[2] - bb) * z * .4; }
        // the weave: warp and weft alternate in a fine plain weave
        var wv = (((px / cell) | 0) + ((py / cell) | 0)) & 1, mod = 1 + (wv ? .05 : -.05) * (.4 + .6 * t);
        var i = (py * w + px) * 4; d[i] = r * mod; d[i + 1] = gg * mod; d[i + 2] = bb * (wv ? mod : mod * 1.02); d[i + 3] = 255;
      }
    }
    x.putImageData(img, 0, 0);
  }

  /* 3 «Общая сетка» — the Russian rhombus ornament and the Indian jali lattice drawn on one square grid; they meet and merge in the middle */
  function lattice(g) {
    var s = g.s, u = 84 * Math.max(.75, s), W = g.W, H = g.H, defs = '', A = '', B = '', dotsA = '', dotsB = '';
    var cx = g.cx, cy = g.cy, span = (g.port ? W * .45 : W * .17);
    defs += '<linearGradient id="mA" gradientUnits="userSpaceOnUse" x1="' + f(cx - span) + '" y1="0" x2="' + f(cx + span) + '" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>';
    defs += '<linearGradient id="mB" gradientUnits="userSpaceOnUse" x1="' + f(cx - span) + '" y1="0" x2="' + f(cx + span) + '" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>';
    var RV = g.port ? W * .6 : Math.min(W * .36, H * .72);
    defs += '<radialGradient id="mV" cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(RV) + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>';
    defs += '<mask id="kA"><rect width="100%" height="100%" fill="url(#mA)"/></mask><mask id="kB"><rect width="100%" height="100%" fill="url(#mB)"/></mask><mask id="kV"><rect width="100%" height="100%" fill="url(#mV)"/></mask>';
    defs += '<radialGradient id="gl3" cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(RV * .55) + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9BF0E2" stop-opacity=".28"/><stop offset="1" stop-color="#7BE6D6" stop-opacity="0"/></radialGradient>';
    var ox = cx % u, oy = cy % u, n = Math.ceil((W + H) / u) + 2, i, j;
    for (i = -n; i <= n; i++) {
      A += 'M' + f(ox + i * u - H) + ' ' + f(oy - H) + 'L' + f(ox + i * u + 2 * H) + ' ' + f(oy + 2 * H);
      A += 'M' + f(ox + i * u + 2 * H) + ' ' + f(oy - H) + 'L' + f(ox + i * u - H) + ' ' + f(oy + 2 * H);
    }
    var cols = Math.ceil(W / u) + 2, rows = Math.ceil(H / u) + 2, dd = u * .24;
    for (j = -1; j < rows; j++) for (i = -1; i < cols; i++) {
      var mx = ox + i * u + u / 2, my = oy + j * u;
      A += 'M' + f(mx) + ' ' + f(my - dd) + 'L' + f(mx + dd) + ' ' + f(my) + 'L' + f(mx) + ' ' + f(my + dd) + 'L' + f(mx - dd) + ' ' + f(my) + 'Z';
      // the folk rhombus «with horns»: short strokes from each corner
      var hk = u * .1; A += 'M' + f(mx) + ' ' + f(my - dd) + 'l0 ' + f(-hk) + 'M' + f(mx) + ' ' + f(my + dd) + 'l0 ' + f(hk) + 'M' + f(mx - dd) + ' ' + f(my) + 'l' + f(-hk) + ' 0M' + f(mx + dd) + ' ' + f(my) + 'l' + f(hk) + ' 0';
      dotsA += '<circle cx="' + f(mx) + '" cy="' + f(my) + '" r="' + f(1.7 * Math.max(s, .8)) + '"/>';
      var nx = ox + i * u, ny = oy + j * u, a = u / 2, b = u * .3536;
      // jali: an eight-point star on every node (outline), a small one inside — crosses form between them
      var st8 = '', st8i = '';
      for (var q8 = 0; q8 < 16; q8++) { var an = q8 * Math.PI / 8 - Math.PI / 2, rr = q8 % 2 ? a * .54 : a * .98, ri = q8 % 2 ? a * .2 : a * .36;
        st8 += (q8 ? 'L' : 'M') + f(nx + rr * Math.cos(an)) + ' ' + f(ny + rr * Math.sin(an)); st8i += (q8 ? 'L' : 'M') + f(nx + ri * Math.cos(an)) + ' ' + f(ny + ri * Math.sin(an)); }
      B += st8 + 'Z' + st8i + 'Z';
      dotsB += '<circle cx="' + f(nx) + '" cy="' + f(ny) + '" r="' + f(2.2 * Math.max(s, .8)) + '"/>';
    }
    var sw = f(Math.max(.8, s * 1.05));
    return svg(g, defs, '<rect width="100%" height="100%" fill="url(#gl3)"/><g mask="url(#kV)">' +
      '<g mask="url(#kA)"><path d="' + A + '" fill="none" stroke="#CDEFFF" stroke-opacity=".55" stroke-width="' + sw + '"/><g fill="#A9CCFF">' + dotsA + '</g></g>' +
      '<g mask="url(#kB)"><path d="' + B + '" fill="none" stroke="#FFD9A8" stroke-opacity=".55" stroke-width="' + sw + '"/><g fill="#F6A94F">' + dotsB + '</g></g></g>');
  }

  /* 4 «Пересечение» — two equal circles of light, cool and warm; where they overlap the council's turquoise is born. Dot grid = precision, data */
  function overlap(g) {
    var s = g.s, W = g.W, H = g.H, r = (g.port ? W * .22 : H * .36), defs = '', body = '';
    var cx = g.cx + (g.port ? 0 : 10 * s), cy = g.cy + (g.port ? 0 : 14 * s);
    var c1 = [cx - r * .56, cy - r * .08], c2 = [cx + r * .56, cy + r * .08];
    defs += '<radialGradient id="c1" cx="' + f(c1[0]) + '" cy="' + f(c1[1]) + '" r="' + f(r) + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3D7FEA" stop-opacity=".0"/><stop offset=".55" stop-color="#3D7FEA" stop-opacity=".12"/><stop offset=".85" stop-color="#4A8CF5" stop-opacity=".42"/><stop offset="1" stop-color="#7DB0FF" stop-opacity=".55"/></radialGradient>';
    defs += '<radialGradient id="c2" cx="' + f(c2[0]) + '" cy="' + f(c2[1]) + '" r="' + f(r) + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFA634" stop-opacity="0"/><stop offset=".7" stop-color="#FF9F2E" stop-opacity=".06"/><stop offset=".9" stop-color="#FFA83A" stop-opacity=".45"/><stop offset="1" stop-color="#FFC56E" stop-opacity=".85"/></radialGradient>';
    defs += '<radialGradient id="cl" cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * .9) + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#B4FFF0"/><stop offset=".45" stop-color="#3ED8C3"/><stop offset="1" stop-color="#0E9C93"/></radialGradient>';
    defs += '<radialGradient id="halo" cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * 1.9) + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5FE6D2" stop-opacity=".25"/><stop offset="1" stop-color="#5FE6D2" stop-opacity="0"/></radialGradient>';
    defs += '<clipPath id="k1"><circle cx="' + f(c1[0]) + '" cy="' + f(c1[1]) + '" r="' + f(r) + '"/></clipPath>';
    body += '<rect width="100%" height="100%" fill="url(#halo)"/>';
    // concentric echoes — the two circles reach far beyond themselves
    for (var e = 1; e <= 4; e++) {
      body += '<circle cx="' + f(c1[0]) + '" cy="' + f(c1[1]) + '" r="' + f(r * (1 + e * .22)) + '" fill="none" stroke="#B9D2FF" stroke-opacity="' + f(.22 - e * .045) + '"/>';
      body += '<circle cx="' + f(c2[0]) + '" cy="' + f(c2[1]) + '" r="' + f(r * (1 + e * .22)) + '" fill="none" stroke="#FFD8A8" stroke-opacity="' + f(.22 - e * .045) + '"/>';
    }
    body += '<circle cx="' + f(c1[0]) + '" cy="' + f(c1[1]) + '" r="' + f(r) + '" fill="url(#c1)"/>';
    body += '<circle cx="' + f(c2[0]) + '" cy="' + f(c2[1]) + '" r="' + f(r) + '" fill="url(#c2)"/>';
    body += '<g clip-path="url(#k1)"><circle cx="' + f(c2[0]) + '" cy="' + f(c2[1]) + '" r="' + f(r) + '" fill="url(#cl)" opacity=".95"/></g>';
    var sw = f(Math.max(1, 1.2 * s));
    body += '<circle cx="' + f(c1[0]) + '" cy="' + f(c1[1]) + '" r="' + f(r) + '" fill="none" stroke="#D6E4FF" stroke-opacity=".6" stroke-width="' + sw + '"/>';
    body += '<circle cx="' + f(c2[0]) + '" cy="' + f(c2[1]) + '" r="' + f(r) + '" fill="none" stroke="#FFE4C2" stroke-opacity=".6" stroke-width="' + sw + '"/>';
    var st = 14 * Math.max(.8, s), big = '';
    for (var y = st / 2; y < H; y += st) for (var x = st / 2; x < W; x += st) {
      var d1 = Math.hypot(x - c1[0], y - c1[1]) / r, d2 = Math.hypot(x - c2[0], y - c2[1]) / r;
      if (d1 < .97 && d2 < .97) { var t = 1 - Math.max(d1, d2); big += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f((.8 + 2 * Math.min(1, t * 3.5)) * Math.max(s, .8)) + '"/>'; }
    }
    body += '<g fill="#fff" fill-opacity=".75">' + big + '</g>';
    return svg(g, defs, body);
  }

  /* 5 «Грани» — a cut gem seen from above: many facets (all-round partnership), one stone; cool and warm light in the facets */
  function facets(g) {
    var s = g.s, R = g.port ? g.W * .24 : g.H * .37, cx = g.cx + (g.port ? 0 : 20 * s), cy = g.cy + (g.port ? 0 : 16 * s), defs = '', body = '';
    function P(rad, ang) { return [cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)]; }
    function pt(q) { return f(q[0]) + ' ' + f(q[1]); }
    var t = R * .55, sr = R * .8, rot = -Math.PI / 8, polys = [], k;
    for (k = 0; k < 8; k++) {
      var a0 = rot + k * TAU / 8, a1 = a0 + TAU / 8, am = a0 + TAU / 16;
      var T0 = P(t, a0), T1 = P(t, a1), S = P(sr, am), Sp = P(sr, am - TAU / 8), G0 = P(R, a0), Gm = P(R, am), G1 = P(R, a1);
      polys.push({ p: [T0, T1, S], kind: 'star', a: am });
      polys.push({ p: [T0, Sp, G0, S], kind: 'kite', a: a0 });
      polys.push({ p: [S, G0, Gm], kind: 'ug', a: am - .2 });
      polys.push({ p: [S, Gm, G1], kind: 'ug', a: am + .2 });
    }
    var La = -2.4;
    polys.forEach(function (p, n) {
      var base = { star: .5, kite: .38, ug: .28 }[p.kind], v = Math.max(0, Math.min(1, base + .32 * Math.cos(p.a - La)));
      var c0 = [8, 62, 86], c1 = [150, 236, 224], col = c0.map(function (c, i) { return Math.round(c + (c1[i] - c) * v); });
      var id = 'f' + n, deg = ((p.a * 180 / Math.PI) % 360 + 360) % 360, tint = null;
      if (p.kind === 'ug' && deg > 25 && deg < 70) tint = '#F4A84E';
      if (p.kind === 'ug' && deg > 205 && deg < 250) tint = '#5B93F0';
      // each facet: a soft gradient from its outer edge to the centre, a little fire in a few
      var o = P(R, p.a);
      defs += '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + f(o[0]) + '" y1="' + f(o[1]) + '" x2="' + f(cx) + '" y2="' + f(cy) + '"><stop offset="0" stop-color="' + (tint || 'rgb(' + col + ')') + '" stop-opacity="' + (tint ? .55 : .7) + '"/><stop offset="1" stop-color="rgb(' + col + ')" stop-opacity=".35"/></linearGradient>';
      body += '<path d="M' + p.p.map(pt).join('L') + 'Z" fill="url(#' + id + ')"/>';
    });
    var table = []; for (k = 0; k < 8; k++) table.push(P(t, rot + k * TAU / 8));
    defs += '<linearGradient id="tb" gradientUnits="userSpaceOnUse" x1="' + f(cx - t) + '" y1="' + f(cy - t) + '" x2="' + f(cx + t) + '" y2="' + f(cy + t) + '"><stop offset="0" stop-color="#A8F4E8" stop-opacity=".6"/><stop offset=".5" stop-color="#2BB3A6" stop-opacity=".35"/><stop offset="1" stop-color="#0B5470" stop-opacity=".45"/></linearGradient>';
    defs += '<radialGradient id="g5" cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(R * 2.2) + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5FE0CF" stop-opacity=".22"/><stop offset=".5" stop-color="#5FE0CF" stop-opacity=".05"/><stop offset="1" stop-color="#5FE0CF" stop-opacity="0"/></radialGradient>';
    var rays = '';
    for (k = 0; k < 64; k++) {
      var a = k * TAU / 64 + .02, p1 = P(R * 1.06, a), p2 = P(R * (1.45 + (k % 4) * .28), a);
      var cl = k % 16 === 3 ? '#F4A84E' : k % 16 === 11 ? '#7BA8F5' : '#BDF2EA';
      rays += '<path d="M' + pt(p1) + 'L' + pt(p2) + '" stroke="' + cl + '" stroke-opacity="' + (cl === '#BDF2EA' ? .16 : .45) + '"/>';
    }
    var front = '<rect width="100%" height="100%" fill="url(#g5)"/><g stroke-width="' + f(Math.max(.7, .9 * s)) + '">' + rays + '</g>';
    front += body + '<path d="M' + table.map(pt).join('L') + 'Z" fill="url(#tb)"/>';
    var edges = polys.map(function (p) { return 'M' + p.p.map(pt).join('L') + 'Z'; }).join('');
    front += '<path d="' + edges + '" fill="none" stroke="#E6FFFB" stroke-opacity=".32" stroke-width="' + f(Math.max(.8, s)) + '" stroke-linejoin="round"/>';
    front += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(R) + '" fill="none" stroke="#E6FFFB" stroke-opacity=".6" stroke-width="' + f(Math.max(1, 1.3 * s)) + '"/>';
    front += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(R * 1.06) + '" fill="none" stroke="#E6FFFB" stroke-opacity=".18"/>';
    return svg(g, defs, front);
  }


  /* 3 «Сцепка на ткани» — the round-1 weave, folds along the clasp, the clasp of round 1 on top */
  function fabric(g, cv) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = g.W, H = g.H, w = Math.round(W * dpr), h = Math.round(H * dpr);
    cv.width = w; cv.height = h; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    var x = cv.getContext('2d'), img = x.createImageData(w, h), d = img.data;
    var SH = [3, 24, 42], MID = [10, 104, 118], TQ = [140, 232, 218], WARM = [226, 160, 96], COOL = [150, 214, 236];
    var asp = W / H, cxa = g.cx / W, cyb = g.cy / H;
    function fold(a, b) { // long soft folds parallel to the clasp diagonal (lower left → upper right)
      var u = (a * asp + b), v = (a * asp - b);
      return Math.sin(u * 4.2 + .6) * .5 + Math.sin(u * 9.5 - v * .9) * .22 + Math.sin(v * 1.6 + .3) * .18;
    }
    var cell = Math.max(2, Math.round(1.6 * dpr));
    for (var py = 0; py < h; py++) {
      var b = py / h;
      for (var px = 0; px < w; px++) {
        var a = px / w, e = .002;
        var dx = (fold(a + e, b) - fold(a - e, b)) / (2 * e), dy = (fold(a, b + e) - fold(a, b - e)) / (2 * e);
        var l = Math.tanh((dx * .45 - dy * .7) / 3.0);
        var t = g.port ? Math.min(1, Math.max(0, (b - .5) / .32)) : Math.min(1, Math.max(0, (a - .2) / .5));
        t = t * t * (3 - 2 * t); var amp = .35 + .65 * t;
        var k = (l * amp + 1) / 2, m = Math.min(1, Math.pow(k, 1.1) * 1.3);
        var r = SH[0] + (MID[0] - SH[0]) * m, gg = SH[1] + (MID[1] - SH[1]) * m, bb = SH[2] + (MID[2] - SH[2]) * m;
        if (l > .3) { var q = Math.min(1, (l - .3) / .7) * amp; q *= q; r += (TQ[0] - r) * q * .8; gg += (TQ[1] - gg) * q * .8; bb += (TQ[2] - bb) * q * .8; }
        // shot silk: the sheen leans warm towards the upper right, cool towards the lower left (the two sides of the clasp)
        var side = Math.max(-1, Math.min(1, ((a - cxa) * asp - (b - cyb)) * 1.3)), sh = Math.max(0, l) * amp * .42;
        var tint = side > 0 ? WARM : COOL, sw = Math.abs(side) * sh;
        r += (tint[0] - r) * sw; gg += (tint[1] - gg) * sw; bb += (tint[2] - bb) * sw;
        var wv = (((px / cell) | 0) + ((py / cell) | 0)) & 1, mod = 1 + (wv ? .05 : -.05) * (.4 + .6 * t);
        var i = (py * w + px) * 4; d[i] = r * mod; d[i + 1] = gg * mod; d[i + 2] = bb * (wv ? mod : mod * 1.02); d[i + 3] = 255;
      }
    }
    x.putImageData(img, 0, 0);
  }


  /* 4 «Сцепка на ткани, цвет» — variant 3 with logo-coloured bands; the strands fill the whole screen:
     the left half of the screen is one hand (strands rising from the lower left and turning over the top),
     the right half is the other (from the upper right, turning under the bottom); they interlock in the middle.
     Colour (Olga 04.12, reversed after review): bottom thick band dark blue → red, bottom thin turquoise → orange (from the arc end outwards);
     earlier: bottom thick band red → dark blue, continuing into the top thin band;
     bottom thin band orange → turquoise, continuing into the top thick band. */
  function clasp4(g) {
    var s = g.s * (g.port ? 1 : .82), cx = g.cx + (g.port ? 0 : 20 * g.s), cy = g.cy + (g.port ? 0 : 18 * g.s), D = Math.hypot(g.W, g.H), L = D * 1.6, defs = '', body = '';
    var Ca = [cx - 6 * s, cy + 10 * s], Cb = [cx + 6 * s, cy - 10 * s];
    function hookA(r) { var S = [Ca[0] - r * R2, Ca[1] - r * R2], E = [Ca[0] + r * R2, Ca[1] - r * R2];
      return 'M' + f(S[0] - L * R2) + ' ' + f(S[1] + L * R2) + 'L' + f(S[0]) + ' ' + f(S[1]) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(E[0]) + ' ' + f(E[1]); }
    function hookB(r) { var S = [Cb[0] + r * R2, Cb[1] + r * R2], E = [Cb[0] - r * R2, Cb[1] + r * R2];
      return 'M' + f(S[0] + L * R2) + ' ' + f(S[1] - L * R2) + 'L' + f(S[0]) + ' ' + f(S[1]) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(E[0]) + ' ' + f(E[1]); }
    function lg(id, x1, y1, x2, y2, st) { return '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '">' +
      st.map(function (q) { return '<stop offset="' + q[0] + '" stop-color="' + q[1] + '"' + (q[2] != null ? ' stop-opacity="' + q[2] + '"' : '') + '/>'; }).join('') + '</linearGradient>'; }
    defs += '<radialGradient id="glw" cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(300 * s) + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#BFF5EC" stop-opacity=".3"/><stop offset=".45" stop-color="#3FD0C0" stop-opacity=".1"/><stop offset="1" stop-color="#3FD0C0" stop-opacity="0"/></radialGradient>';
    // strands reach the screen edges: faint far away, brighter near the clasp
    defs += lg('ga', cx - D * .75, cy + D * .75, cx, cy, [[0, '#9FE7EA', .18], [.6, '#9FE7EA', .45], [1, '#D6FBF7', .85]]);
    defs += lg('gb', cx + D * .75, cy - D * .75, cx, cy, [[0, '#F2B36A', .18], [.6, '#F2B36A', .45], [1, '#FFE0B0', .85]]);
    // bands: each gradient runs from the arc end of the band to its far end
    var r1 = 205 * s, r2 = 118 * s;
    var Eb1 = [Cb[0] - r1 * R2, Cb[1] + r1 * R2], Fb1 = [Cb[0] + r1 * R2 + 520 * s * R2, Cb[1] + r1 * R2 - 520 * s * R2];
    var Eb2 = [Cb[0] - r2 * R2, Cb[1] + r2 * R2], Fb2 = [Cb[0] + r2 * R2 + 520 * s * R2, Cb[1] + r2 * R2 - 520 * s * R2];
    defs += lg('k4b1', Eb1[0], Eb1[1], Fb1[0], Fb1[1], [[0, '#163E7C'], [.25, '#1A4F96'], [.5, '#6B3566'], [.72, '#A32338'], [.85, '#D0202E'], [1, '#D0202E', .0]]);
    defs += lg('k4b2', Eb2[0], Eb2[1], Fb2[0], Fb2[1], [[0, '#17A096'], [.25, '#2BA08C'], [.55, '#D48F30'], [.82, '#F0962A'], [1, '#F0962A', .0]]);
    // the top bands take the colour over from below: thin from dark blue, thick from turquoise, both fading to the light glint
    var Sa = function (r) { return [Ca[0] - r * R2, Ca[1] - r * R2]; }, Ea = function (r) { return [Ca[0] + r * R2, Ca[1] - r * R2]; };
    var a2s = Sa(r2), a2e = Ea(r2), a1s = Sa(r1), a1e = Ea(r1);
    defs += lg('k4a2', a2s[0] - 420 * s * R2, a2s[1] + 420 * s * R2, a2e[0], a2e[1], [[0, '#1A4F96', .0], [.3, '#1A4F96'], [.65, '#3A9FA3'], [1, '#CFF3F0']]);
    defs += lg('k4a1', a1s[0] - 420 * s * R2, a1s[1] + 420 * s * R2, a1e[0], a1e[1], [[0, '#17A096', .0], [.3, '#17A096'], [.65, '#7CC4C4'], [1, '#E4FBF8']]);
    body += '<rect width="100%" height="100%" fill="url(#glw)"/><g>';
    // many strands: dense near the clasp, then wider and wider out to the edges of the screen
    var r = 34 * s, i = 0, R = D * 1.15;
    while (r < R) {
      var near = Math.abs(r - r1) < 26 * s || Math.abs(r - r2) < 14 * s;
      if (!near) {
        var w = (i % 5 === 0 ? 1.4 : 0.8) * Math.max(s, .7), op = f(.2 + .65 * Math.exp(-r / (300 * s)));
        body += '<path d="' + hookA(r) + '" fill="none" stroke="url(#ga)" stroke-width="' + f(w) + '" opacity="' + op + '"/>';
        body += '<path d="' + hookB(r) + '" fill="none" stroke="url(#gb)" stroke-width="' + f(w) + '" opacity="' + op + '"/>';
      }
      r += r < 330 * s ? 12 * s : Math.max(12 * s, r * .045); i++;
    }
    body += '</g>';
    body += '<path d="' + hookA(r1) + '" fill="none" stroke="url(#k4a1)" stroke-width="' + f(46 * s) + '" opacity=".95"/>';
    body += '<path d="' + hookA(r2) + '" fill="none" stroke="url(#k4a2)" stroke-width="' + f(22 * s) + '" opacity=".95"/>';
    body += '<path d="' + hookB(r1) + '" fill="none" stroke="url(#k4b1)" stroke-width="' + f(46 * s) + '" opacity=".95"/>';
    body += '<path d="' + hookB(r2) + '" fill="none" stroke="url(#k4b2)" stroke-width="' + f(22 * s) + '" opacity=".95"/>';
    return svg(g, defs, body);
  }
  // the wide bands become ribbons of the cloth: the round-1 weave runs across them
  function weaveBands(sv, re) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), cs = Math.max(2, Math.round(1.6 * dpr)) / dpr;
    sv = sv.replace('</defs>', '<pattern id="wv" patternUnits="userSpaceOnUse" width="' + 2 * cs + '" height="' + 2 * cs + '"><rect width="' + cs + '" height="' + cs + '" fill="#06222E"/><rect x="' + cs + '" y="' + cs + '" width="' + cs + '" height="' + cs + '" fill="#06222E"/></pattern></defs>');
    return sv.replace(re, function (m) { return m + m.replace(/stroke="url\(#\w+\)"/, 'stroke="url(#wv)"').replace(/ opacity="[^"]*"/, '').replace('/>', ' opacity=".13"/>'); });
  }


  /* Animation of variant 4 (Olga 04.12): colour flows upwards along the bands —
     red→blue comes in from the upper right along the bottom thick band, turns at the bend and leaves upwards along the top thin band;
     orange→turquoise does the same from the bottom thin band into the top thick band (half a cycle later).
     Now and then light runs along a few fine strands; a soft sheen drifts across the cloth. ?t=<seconds> freezes a moment. */
  var ANIM = null;
  function animate4(svgEl, g) {
    if (ANIM) ANIM.stop();
    var NS = 'http://www.w3.org/2000/svg', W = g.W, H = g.H, q = new URLSearchParams(location.search), tFix = q.has('t') ? +q.get('t') : null;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches && tFix === null;
    function band(id) { return svgEl.querySelector('path[stroke="url(#' + id + ')"]'); }
    function firstVisible(p, len) { // length at which the path enters the screen
      for (var l = 0; l < len; l += 12) { var pt = p.getPointAtLength(l); if (pt.x > -40 && pt.x < W + 40 && pt.y > -40 && pt.y < H + 40) return Math.max(0, l - 12); }
      return 0;
    }
    function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
    function colAt(st, u) { // st: colours spread evenly over 0..1
      u = Math.min(1, Math.max(0, u)) * (st.length - 1); var i = Math.min(st.length - 2, Math.floor(u)), t = u - i, a = hex(st[i]), b = hex(st[i + 1]);
      return 'rgb(' + [0, 1, 2].map(function (k) { return Math.round(a[k] + (b[k] - a[k]) * t); }) + ')';
    }
    // moving parts live in their own light layer, so the big static picture is never repainted
    var ov = document.createElementNS(NS, 'svg'); ov.setAttribute('width', W); ov.setAttribute('height', H); ov.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    ov.setAttribute('style', (svgEl.getAttribute('style') || '') + ';position:absolute;left:0;top:0;will-change:contents');
    var layer = document.createElementNS(NS, 'g'), ovDefs = document.createElementNS(NS, 'defs'); ov.appendChild(ovDefs); ov.appendChild(layer); host.appendChild(ov);
    var defs = ovDefs, pid = 0;
    function pulse(src, peak, width) { // a soft travelling glow on a copy of the path: a dash with a gradient along it
      var len = src.getTotalLength(), id = 'pg' + (pid++), gr = document.createElementNS(NS, 'linearGradient');
      gr.setAttribute('id', id); gr.setAttribute('gradientUnits', 'userSpaceOnUse');
      var stops = [0, .5, 1].map(function (o) { var st = document.createElementNS(NS, 'stop'); st.setAttribute('offset', o); st.setAttribute('stop-opacity', o === .5 ? peak : 0); gr.appendChild(st); return st; });
      defs.appendChild(gr);
      var e = document.createElementNS(NS, 'path'); e.setAttribute('d', src.getAttribute('d')); e.setAttribute('fill', 'none');
      e.setAttribute('stroke', 'url(#' + id + ')'); e.setAttribute('stroke-width', width || src.getAttribute('stroke-width')); e.setAttribute('stroke-linecap', 'butt'); layer.appendChild(e);
      return { len: len, s0: firstVisible(src, len),
        set: function (pos, seg, col) {
          if (pos < -seg || pos > len + seg) { e.setAttribute('visibility', 'hidden'); return; }
          e.setAttribute('visibility', 'visible');
          var p1 = src.getPointAtLength(Math.max(0, pos - seg / 2)), p2 = src.getPointAtLength(Math.min(len, pos + seg / 2));
          if (Math.hypot(p2.x - p1.x, p2.y - p1.y) < 1) { e.setAttribute('visibility', 'hidden'); return; }
          // the glow window: fixed in path length, the gradient between its two ends
          var a1 = pos - seg / 2, a2 = pos + seg / 2, c1 = Math.max(0, a1), c2 = Math.min(len, a2);
          gr.setAttribute('x1', f(p1.x)); gr.setAttribute('y1', f(p1.y)); gr.setAttribute('x2', f(p2.x)); gr.setAttribute('y2', f(p2.y));
          var m = (pos - c1) / Math.max(1, c2 - c1); stops[1].setAttribute('offset', clamp01(m));
          stops[0].setAttribute('stop-opacity', a1 < 0 ? peak * clamp01(-a1 / (seg / 2)) : 0); stops[2].setAttribute('stop-opacity', a2 > len ? peak * clamp01((a2 - len) / (seg / 2)) : 0);
          stops.forEach(function (st) { st.setAttribute('stop-color', col); });
          e.setAttribute('stroke-dasharray', f(c2 - c1) + ' ' + f(len + seg)); e.setAttribute('stroke-dashoffset', f(-c1));
        } };
    }
    function clamp01(v) { return Math.min(1, Math.max(0, v)); }
    var chains = [
      { a: pulse(band('k4b1'), .9), b: pulse(band('k4a2'), .9), off: 0,
        cols: ['#FF4456', '#C8406E', '#6B5CC8', '#4A86F0', '#4A86F0', '#6FC8DA', '#E8FFFB'] },
      { a: pulse(band('k4b2'), .9), b: pulse(band('k4a1'), .9), off: .5,
        cols: ['#FFB24E', '#F09A3A', '#7CC48E', '#3FD6C0', '#3FD6C0', '#9BE8DE', '#F0FFFC'] }
    ];
    // light along a few fine strands
    var strands = [].slice.call(svgEl.querySelectorAll('path[stroke="url(#ga)"],path[stroke="url(#gb)"]')).filter(function (p, i) { return i % 7 === 3 && +p.getAttribute('opacity') > .3; }).slice(0, 10);
    var sp = strands.map(function (p, i) { var o = pulse(p, .75, 1.6); o.per = 11 + (i * 3.7) % 7; o.ph = (i * .37) % 1; return o; });
    // a soft sheen drifting along the clasp diagonal
    var sheen = document.createElement('div');
    sheen.style.cssText = 'position:absolute;left:-100%;top:-100%;width:300%;height:300%;pointer-events:none;will-change:transform;background:linear-gradient(135deg,rgba(190,255,245,0) 44%,rgba(190,255,245,.06) 50%,rgba(190,255,245,0) 56%)';
    host.insertBefore(sheen, svgEl);
    var T = 9, seg = 260 * Math.max(.7, g.s), raf = 0, t0 = performance.now();
    function frame(now) {
      var t = tFix !== null ? tFix : (now - t0) / 1000;
      chains.forEach(function (c) {
        var ph = ((t / T + c.off) % 1 + 1) % 1, run = ph / .9; // 10% of the cycle: rest
        var la = c.a.len - c.a.s0 + seg / 2, lb = c.b.len - c.b.s0 + seg / 2, tot = la + lb, d = run * tot;
        if (run > 1) { c.a.set(-1e6, seg, '#000'); c.b.set(-1e6, seg, '#000'); return; }
        var col = colAt(c.cols, run);
        // the colour leaves the bottom band at its bend and enters the top band at the same time
        c.a.set(c.a.s0 - seg / 2 + d, seg, col);
        c.b.set(c.b.s0 - seg / 2 + (d - la) + seg / 2, seg, col);
      });
      sp.forEach(function (o) { var ph = ((t / o.per + o.ph) % 1), L = 140 * Math.max(.7, g.s); o.set(o.s0 + ph * (o.len - o.s0) * 1.4, L, '#EFFFFC'); });
      var sx = (((t / 22) % 1) - .5) * 66; sheen.style.transform = 'translate(' + sx + '%,' + sx + '%)';
      if (tFix === null && !still && svgEl.isConnected) raf = requestAnimationFrame(frame);
    }
    if (still) { chains.forEach(function (c) { c.a.set(-1e6, seg, '#000'); c.b.set(-1e6, seg, '#000'); }); sp.forEach(function (o) { o.set(-1e6, 10, '#000'); }); }
    else raf = requestAnimationFrame(frame);
    ANIM = { stop: function () { cancelAnimationFrame(raf); if (sheen.parentNode) sheen.remove(); if (ov.parentNode) ov.remove(); } };
  }

  var F = [null, clasp, silk, lattice, overlap, facets];
  function draw() {
    var hero = host.parentNode, g = geo(hero.clientWidth, hero.clientHeight);
    if (V === 2) { var cv = host.querySelector('canvas') || host.appendChild(document.createElement('canvas')); silk(g, cv); }
    else if (V === 3) { // the cloth below, the round-1 clasp on top
      var c3 = host.querySelector('canvas') || host.appendChild(document.createElement('canvas')); fabric(g, c3);
      var old = host.querySelector('svg'); if (old) old.remove();
      // the wide bands become ribbons of the same cloth: the weave runs across them
      var cs = Math.max(2, Math.round(1.6 * Math.min(window.devicePixelRatio || 1, 2))) / Math.min(window.devicePixelRatio || 1, 2);
      var sv = clasp(g).replace('</defs>', '<pattern id="wv" patternUnits="userSpaceOnUse" width="' + 2 * cs + '" height="' + 2 * cs + '"><rect width="' + cs + '" height="' + cs + '" fill="#06222E"/><rect x="' + cs + '" y="' + cs + '" width="' + cs + '" height="' + cs + '" fill="#06222E"/></pattern></defs>');
      sv = sv.replace(/<path d="[^"]*" fill="none" stroke="url\(#(gaB|gbS|gbB)\)"[^>]*\/>/g, function (m) { return m + m.replace(/stroke="url\(#\w+\)"/, 'stroke="url(#wv)"').replace(/ opacity="[^"]*"/, '') .replace('/>', ' opacity=".13"/>'); });
      host.insertAdjacentHTML('beforeend', sv);
    }
    else if (V === 4) { // variant 3 with coloured bands and strands across the whole screen
      var c4 = host.querySelector('canvas') || host.appendChild(document.createElement('canvas')); fabric(g, c4);
      if (ANIM) { ANIM.stop(); ANIM = null; } [].forEach.call(host.querySelectorAll('svg'), function (e) { e.remove(); });
      // the text side stays calm: a CSS mask on the whole layer (an SVG mask breaks in Chrome at 2x)
      var mk = g.port ? 'linear-gradient(180deg,rgba(0,0,0,.25) 45%,#000 72%)' : 'linear-gradient(90deg,rgba(0,0,0,.3) 10%,#000 55%)';
      host.insertAdjacentHTML('beforeend', weaveBands(clasp4(g), /<path d="[^"]*" fill="none" stroke="url\(#k4\w+\)"[^>]*\/>/g)
        .replace('<svg ', '<svg style="-webkit-mask-image:' + mk + ';mask-image:' + mk + '" '));
      // Olga 04.12: static for now (the concept first, the animation later); ?anim=1 shows the animation draft
      if (/[?&]anim=1/.test(location.search)) animate4(host.lastElementChild, g);
    }
    else host.innerHTML = F[V](g);
  }
  draw(); var tm; addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(draw, 120); });
})();
