// =====================================================================
// DÉCOR QUI CASSE OU QUI BOUGE : murs fissurés, cloisons coulissantes, trampolines, lustres et boules de pétanque
// Affichage seulement : les règles sont dans sim.js
// =====================================================================
const DE = { g: null, murs: [], sauts: [], lustres: [], boules: [], t: 0 }, FILS = ['#ffd23f', '#5fd0ff', '#ff8fb8', '#8fe07a'];
const cordeGeo = new Cyl(.045, .045, 1, 6), sombre = () => new THREE.MeshBasicMaterial({ color: '#1d1230', transparent: true, opacity: .2, depthWrite: false });
function murFissure(w, d) {
  const k = new Kit(), R = seeded(Math.round(w * 90 + d * 7)), h = w > d, L = Math.max(w, d), e = Math.min(w, d), b = (l, y, p, c, u, v, t, o) => h ? k.box(l, y, p, c, u, v, t, o) : k.box(p, y, l, c, t, v, u, o);
  b(L, 1, e, '#f0e4d0', 0, .5, 0); b(L + .04, .1, e + .06, '#c9b8a0', 0, 1.03, 0);
  for (const q of [-1, 1]) for (let i = 0; i < L * 3; i++) { const u = (R() - .5) * (L - .4), y = .14 + R() * .72; b(.3, .13, .03, i % 2 ? '#c9503a' : '#d9694a', u, y, q * (e / 2 + .005)); }   // le plâtre est parti, on voit les briques
  for (const c of [-.28, .05, .33]) { let u = c * L, t = -e / 2 - .03; for (let i = 0; i < 5; i++) { const a = u + (R() - .5) * .34, n = -e / 2 + (i + 1) * e / 5, dx = a - u, dz = n - t; (h ? k.box(Math.hypot(dx, dz) + .04, .02, .075, '#2a1c2c', (u + a) / 2, 1.09, (t + n) / 2, { r: [0, Math.atan2(-dz, dx), 0] }) : k.box(Math.hypot(dx, dz) + .04, .02, .075, '#2a1c2c', (t + n) / 2, 1.09, (u + a) / 2, { r: [0, Math.atan2(-dx, dz), 0] })); u = a; t = n; } }
  for (const q of [-1, 1]) for (const c of [-.3, .02, .3]) { let u = c * L, y = 1; for (let i = 0; i < 6; i++) { const a = u + (i % 2 ? .13 : -.1) + (R() - .5) * .12, n = y - .16; const l = Math.hypot(a - u, .16) + .03, r = Math.atan2(n - y, a - u); h ? k.box(l, .055, .03, '#2a1c2c', (u + a) / 2, (y + n) / 2, q * (e / 2 + .02), { r: [0, 0, r] }) : k.box(.03, .055, l, '#2a1c2c', q * (e / 2 + .02), (y + n) / 2, (u + a) / 2, { r: [-r, 0, 0] }); u = a; y = n; } }
  return k.mesh();
}
function murCoulissant(w, d) {
  const k = new Kit(), h = w > d, L = Math.max(w, d), e = Math.min(w, d), n = Math.max(2, Math.round(L / .7)), b = (l, y, p, c, u, v, t) => h ? k.box(l, y, p, c, u, v, t) : k.box(p, y, l, c, t, v, u);
  b(L, .86, e * .5, '#fff6de', 0, .55, 0); b(L, .12, e, '#8a4a2a', 0, 1.02, 0); b(L, .12, e, '#8a4a2a', 0, .1, 0); b(L, .05, e * .7, '#a8623a', 0, .56, 0);
  for (let i = 0; i <= n; i++) b(i % n ? .06 : .13, .95, e * (i % n ? .7 : 1), i % n ? '#a8623a' : '#8a4a2a', -L / 2 + (i % n ? 0 : (i ? -.065 : .065)) + i * L / n, .55, 0);
  b(.5, .04, e + .02, '#25a7a9', 0, 1.09, 0); for (const q of [-1, 1]) h ? k.add(CONE, '#ffffff', { p: [q * .42, 1.1, 0], r: [0, 0, q * -Math.PI / 2], s: [.11, .2, .04] }) : k.add(CONE, '#ffffff', { p: [0, 1.1, q * .42], r: [q * Math.PI / 2, 0, 0], s: [.11, .2, .04] });
  return k.mesh();
}
const trampo = (() => { const k = new Kit(); k.cyl(.62, .62, .04, '#2a2450', 0, .3, 0, { seg: 34 }).add(torGeo(.74, .1, TAU, 36), '#25c7c9', { p: [0, .3, 0], r: [Math.PI / 2, 0, 0] }).cyl(.34, .34, .02, '#ffd23f', 0, .325, 0, { seg: 26 }).cyl(.2, .2, .02, '#2a2450', 0, .335, 0, { seg: 22 }); for (let i = 0; i < 6; i++) k.cyl(.045, .045, .3, INOX, Math.cos(i * 1.047) * .74, .15, Math.sin(i * 1.047) * .74); return k.geo(); })();
const lustreGeo = (() => { const k = new Kit(); k.cyl(.04, .04, .9, DORE, 0, .75, 0).ball(.2, DORE, 0, .3, 0).ball(.12, '#e8a52e', 0, .02, 0, { s: [1, 1.5, 1] }).add(torGeo(.95, .05, TAU, 40), DORE, { p: [0, .3, 0], r: [Math.PI / 2, 0, 0] }).add(torGeo(.5, .04, TAU, 30), DORE, { p: [0, .72, 0], r: [Math.PI / 2, 0, 0] });
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); k.push(0, .3, 0, -a).cyl(.03, .03, .9, DORE, .48, 0, 0, { r: [0, 0, Math.PI / 2] }).pop().cyl(.06, .05, .22, BL, c * .95, .46, s * .95, { seg: 12 }).ball(.075, '#ffe27a', c * .95, .64, s * .95, { s: [1, 1.5, 1], glow: 3 }).ball(.07, '#c8f4ff', c * .95, .1, s * .95, { s: [.8, 1.5, .8], glow: 2.4 }).ball(.06, '#c8f4ff', c * .5, .56, s * .5, { s: [.8, 1.5, .8], glow: 2.4 }); } return k.geo(); })();
const bouleGeo = (() => { const k = new Kit().ball(.42, '#b8c2d4', 0, 0, 0); for (const y of [-.14, 0, .14]) k.add(torGeo(+Math.sqrt(.176 - y * y).toFixed(3), .016, TAU, 34), '#4a5268', { p: [0, y, 0], r: [Math.PI / 2, 0, 0] }); k.add(torGeo(.42, .016, TAU, 34), '#4a5268', { p: [0, 0, 0] }); return k.geo(); })();
function monteDecor() {
  if (DE.g) { scene.remove(DE.g); DE.g.traverse((o) => { if (o.jette) o.geometry.dispose(); }); } const G = DE.g = new THREE.Group(); scene.add(G); DE.murs = []; DE.sauts = []; DE.lustres = []; DE.boules = [];
  const sol = new Kit(), pose1 = (geo, x, y, z) => { const m = new THREE.Mesh(geo, MAT); m.castShadow = m.receiveShadow = true; m.position.set(x, y, z); G.add(m); return m; }; let peint = false;
  (NIV.m || []).forEach((m, i) => { if (!m[4]) return; const g = m[4] === 'f' ? murFissure(m[2], m[3]) : murCoulissant(m[2], m[3]); g.jette = true; g.position.set(m[0], 0, m[1]); G.add(g); const E = { i, g, f: m[4] === 'f', x: m[0], z: m[1] }; DE.murs.push(E);
    if (m[4] === 'c') { peint = true; const P = places(m), h = m[2] > m[3];   // le rail au sol, et la prochaine place en pointillés
      const x0 = Math.min(...P.map((p) => p[0])) - m[2] / 2, x1 = Math.max(...P.map((p) => p[0])) + m[2] / 2, z0 = Math.min(...P.map((p) => p[1])) - m[3] / 2, z1 = Math.max(...P.map((p) => p[1])) + m[3] / 2; for (const q of [-1, 1]) if (x1 - x0 > z1 - z0) sol.box(x1 - x0, .03, .05, '#6a3a22', (x0 + x1) / 2, .02, (z0 + z1) / 2 + q * m[3] * .3); else sol.box(.05, .03, z1 - z0, '#6a3a22', (x0 + x1) / 2 + q * m[2] * .3, .02, (z0 + z1) / 2);
      const k = new Kit(), L = Math.max(m[2], m[3]), n = Math.max(3, Math.round(L / .5)); for (let j = 0; j < n; j++) { const u = -L / 2 + (j + .5) * L / n, l = L / n * .62; h ? k.box(l + .08, .02, m[3] + .1, '#2a1c52', u, 0, 0).box(l, .02, m[3], '#ffe27a', u, .012, 0, { glow: 2.4 }) : k.box(m[2] + .1, .02, l + .08, '#2a1c52', 0, 0, u).box(m[2], .02, l, '#ffe27a', 0, .012, u, { glow: 2.4 }); } E.spectre = k.mesh(); E.spectre.jette = true; E.spectre.castShadow = false; G.add(E.spectre); } });
  let l = 0; NIV.z.forEach((p, i) => { if (p[0] === 'saut') DE.sauts.push({ i, m: pose1(trampo, p[1], 0, p[2]), t: 9 }); if (p[0] === 'boule') DE.boules.push({ m: pose1(bouleGeo, p[1], .42, p[2]) });
    if (p[0] === 'lustre') { const a = NIV.o.filter((o) => o[0] === 'attache')[l], c = FILS[l % 4], R = p[3], E = { l, x: p[1], z: p[2], r: R, a, t: -1, m: pose1(lustreGeo, p[1], 3, p[2]) }; l++; E.m.scale.setScalar(R * .52); E.m.castShadow = false; peint = true;
      const n = Math.round(R * 11); for (let j = 0; j < n; j++) { const h = (j + .5) / n * TAU; sol.box(TAU * R / n * .66, .02, .17, '#2a1c52', p[1] + Math.cos(h) * R, .055, p[2] + Math.sin(h) * R, { r: [0, -h + Math.PI / 2, 0] }).box(TAU * R / n * .56, .02, .1, c, p[1] + Math.cos(h) * R, .066, p[2] + Math.sin(h) * R, { r: [0, -h + Math.PI / 2, 0], glow: 2.4 }); }
      E.o = new THREE.Mesh(haloGeo, sombre()); E.o.scale.setScalar(R); E.o.position.set(p[1], .05, p[2]); G.add(E.o);
      if (a) { sol.add(torGeo(.56, .07, TAU, 30), c, { p: [a[1], .06, a[2]], r: [Math.PI / 2, 0, 0], glow: 2.4 }); E.f = new THREE.Mesh(cordeGeo, uni(c)); E.f.castShadow = false; G.add(E.f); } DE.lustres.push(E); } });
  if (peint) { const m = sol.mesh(); m.jette = true; m.castShadow = false; G.add(m); }
}
function razDecor() { for (const E of DE.murs) { E.g.visible = true; E.x = NIV.m[E.i][0]; E.z = NIV.m[E.i][1]; } for (const E of DE.lustres) { E.t = -1; E.m.visible = true; } for (const E of DE.sauts) E.t = 9; }
const corde = (m, a, b) => { filA.set(...a); filB.set(...b); const l = filA.distanceTo(filB); m.position.copy(filA).add(filB).multiplyScalar(.5); filB.sub(filA).normalize(); m.quaternion.setFromUnitVectors(filH, filB); m.scale.set(1, l, 1); };
function animeDecor(dt) {
  DE.t += dt; const arrive = chute < .6 ? (1 - chute / .6) ** 2 * 7 : 0;
  for (const E of DE.murs) { if (E.f) { E.g.visible = S.murs.some((m) => m.i === E.i); E.g.position.y = arrive; if (S.charge && S.charge.m.i === E.i) E.g.position.x = NIV.m[E.i][0] + Math.sin(T * 60) * .03; continue; }
    const m = S.murs.find((q) => q.i === E.i), P = places(NIV.m[E.i]), s = P[(S.tirs + 1) % P.length], k = 1 - Math.exp(-7 * dt); if (!m) continue; E.x = lerp(E.x, m.x, k); E.z = lerp(E.z, m.z, k); E.g.position.set(E.x, arrive, E.z); E.spectre.visible = S.reste > (S.phase === 'vise' ? 1 : 0); E.spectre.position.set(s[0], .045 + (calme ? 0 : Math.sin(DE.t * 3) * .012), s[1]); }
  for (const E of DE.sauts) { E.t += dt; const q = E.t < .9 ? Math.sin(E.t * 22) * (1 - E.t / .9) * .5 : 0; E.m.scale.set(1 + q * .1, 1 - q * .9, 1 + q * .1); E.m.position.y = arrive; }
  DE.boules.forEach((E, i) => { const b = S.boules[i]; if (!b) return; const m = E.m, dx = b.x - m.position.x, dz = b.z - m.position.z, l = Math.hypot(dx, dz); if (l > 1e-4 && l < 2) { filA.set(dz / l, 0, -dx / l); QQ.setFromAxisAngle(filA, l / .42); m.quaternion.premultiply(QQ); if (b.e === 1 && Math.random() < .6) poussiere(b.x, b.z, 1, .13); } m.position.set(b.x, .42 + arrive, b.z); });
  for (const E of DE.lustres) { const o = S.obj.filter((q) => q.T.attache)[E.l], pend = !o || o.etat !== 2; if (pend) E.t = -1; else if (E.t < 0) E.t = 0; if (E.t >= 0) E.t += dt; const u = clamp(E.t / .55, 0, 1), y = 3 - u * u * 2.9, B = calme ? 0 : Math.sin(DE.t * 1.6 + E.l) * (pend ? .05 : 0);
    const dansAir = S.booms.some((b) => b.l === E.l); E.m.visible = pend || dansAir || E.t < .3; E.o.material.opacity = E.m.visible ? .18 + u * .3 : 0; E.m.position.set(E.x + B, y + arrive, E.z); E.m.rotation.set(0, DE.t * .15, B * .8);
    if (E.f) { E.f.visible = pend; if (pend) corde(E.f, [E.a[1], .95 + arrive, E.a[2]], [E.x + B, y + arrive + E.r * .62, E.z]); } }
}
const eclats1 = (x, z, w, d, n, C, vx, vz) => { for (let i = 0; i < n; i++) emet(essaimBoites, C[i % C.length], { x: x + (Math.random() - .5) * w, y: rnd(.2, 1), z: z + (Math.random() - .5) * d, vx: vx * rnd(.2, .8) + rnd(-3, 3), vy: rnd(2, 7), vz: vz * rnd(.2, .8) + rnd(-3, 3), sx: rnd(.12, .34), sy: rnd(.1, .2), sz: rnd(.12, .28) }); };
Object.assign(FX, {
  perce(m, vx, vz, p) { AU.brise('pot'); AU.bruit(.5, 1, 320, .7, 'lowpass', 70); AU.note(80, .4, 'sine', .6, 34); secousse = .55; gel = .09; ralentit(.45); vibre(70); eclats1(m.x, m.z, m.T.w, m.T.d, 34, ['#f0e4d0', '#c9503a', '#d9694a', '#c9b8a0'], vx, vz); poussiere(m.x, m.z, 22, .34, '#efe4d4'); onde(m.x, m.z, 3, '#ffffff'); onomato('BRAOUM !', m.x, 1.6, m.z, '#ffc93a', '+' + fmt(p)); secoue(m.x, m.z, 4); mamieDit('perce', true); poseOmbres(); majScore(); },
  boule(b) { AU.note(1250, .12, 'triangle', .4, 800); AU.note(640, .2, 'sine', .3, 420); secousse = Math.max(secousse, .2); vibre(30); onde(b.x, b.z, 1.6, '#ffffff'); onomato('TCHAC !', b.x, 1.4, b.z, '#8ff0ff'); mamieDit('boule'); },
  clong(b) { AU.brise('metal'); AU.note(210, .3, 'triangle', .3, 90); secousse = Math.max(secousse, .28); vibre(30); poussiere(b.x, b.z, 8, .2); onomato('CLONG !', b.x, 1.2, b.z, '#c3cede'); },
  decroche() { AU.note(300, .5, 'sawtooth', .12, 1500); [1800, 2100, 1700, 2300].forEach((f, i) => AU.note(f, .08, 'triangle', .14, 0, .08 + i * .1)); },
  lustre(b, p) { AU.brise('verre'); AU.brise('verre'); AU.brise('metal'); AU.note(70, .5, 'sine', .7, 30); for (let i = 0; i < 9; i++) AU.note(rnd(1400, 3000), .14, 'triangle', .13, 0, i * .05); secousse = .6; gel = .09; ralentit(.45); vibre(90); eclats1(b.x, b.z, b.r * 1.2, b.r * 1.2, 34, ['#ffd23f', '#c8f4ff', '#ffffff', '#ffe27a'], 0, 0); onde(b.x, b.z, b.r * 1.4, '#ffe27a'); onde(b.x, b.z, b.r, '#ffffff'); onomato('BADABLING !', b.x, 1.8, b.z, '#ffe27a', '+' + fmt(p)); secoue(b.x, b.z, 5); mamieDit('lustre', true); poseOmbres(); majScore(); },
  saut(p) { AU.note(170, .35, 'square', .13, 900); vibre(18); const E = DE.sauts.find((e) => NIV.z[e.i] === p); if (E) E.t = 0; },
  elan(p) { FX.saut(p); AU.note(120, .4, 'square', .16, 700); AU.ouaf(1); poussiere(p[1], p[2], 6); onomato('BOING !', p[1], 1.6, p[2], '#8ff0ff'); },
  pose(s) { AU.note(240, .1, 'triangle', .2, 130); poussiere(s.x, s.z, 4, .1, '#ffffff'); },
  impact(d, r) { AU.note(70, .4, 'sine', .8, 28); AU.bruit(.3, .9, 300, .7, 'lowpass', 70); secousse = .5; gel = .06; vibre(60); onde(d.x, d.z, r * 1.5, '#ffffff'); onde(d.x, d.z, r, '#8ff0ff'); poussiere(d.x, d.z, 16, .28); secoue(d.x, d.z, 4); onomato('SPLAF !', d.x, 1.8, d.z, '#ff8fb8'); },
  coulisse() { AU.bruit(.4, .35, 700, 1.5, 'bandpass', 1500); AU.note(260, .1, 'square', .1, 200, .34); },
});
