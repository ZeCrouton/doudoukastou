
// =====================================================================
// PÉPÉ AU BOULODROME : ses petites scènes à lui, seulement dans ce monde (les autres sont dans gags.js)
// =====================================================================
const BOULODROME = 33;
function faitPepe() {
  if (SG.A.pp) return SG.A; const A = SG.A, PEAU = '#f0b98e', CH = '#7fc4f0', BR = '#2f7fd0', MOU = '#f4f0ea', sac = (g, x, y, z, f) => { const o = new THREE.Group(), k = new Kit(); o.position.set(x, y, z); f(k); o.add(k.mesh()); g.add(o); return o; };
  const pp = A.pp = new THREE.Group();
  sac(pp, 0, 0, 0, (k) => { k.cyl(.56, .6, .5, '#c9a878', 0, -.78, 0, { seg: 24, s: [1, 1, .85] }); for (const q of [-1, 1]) k.cyl(.24, .25, .3, '#c9a878', q * .27, -1, 0).cyl(.13, .13, .3, PEAU, q * .27, -1.12, 0).cyl(.15, .15, .2, '#ffffff', q * .27, -1.24, 0).ball(.2, '#e8343f', q * .28, -1.36, .12, { s: [.95, .55, 1.5] }); });
  const bu = A.pbuste = new THREE.Group(); bu.position.set(0, -.62, 0); pp.add(bu);   // il se plie à la taille
  sac(bu, 0, 0, 0, (k) => { k.ball(.62, CH, 0, .34, .02, { s: [1.05, .98, .92] }).ball(.34, PEAU, 0, .86, .06, { s: [1.05, .45, .9] }); for (const q of [-1, 1]) for (let i = 0; i < 9; i++) { const a = -.75 + i * .2; k.box(.1, .16, .05, BR, q * .27, .34 + Math.sin(a) * .56, .03 + Math.cos(a) * .53, { r: [-a, 0, 0] }); } k.cyl(.585, .585, .1, '#7a4a2a', 0, -.02, 0, { seg: 24, s: [1, 1, .87] }).rbox(.18, .14, .06, .02, '#ffd23f', 0, -.02, .52); });
  const te = A.ptete = sac(bu, 0, 1.3, .06, (k) => { k.ball(.5, PEAU, 0, 0, 0, { s: [1, 1.02, .95] }).ball(.17, '#e88f78', 0, -.02, .52, { s: [1, .95, 1] }); for (const q of [-1, 1]) k.ball(.13, PEAU, q * .5, 0, 0, { s: [.5, 1, .8] }).ball(.16, MOU, q * .42, .12, -.12, { s: [.7, 1.1, 1] }).ball(.19, MOU, q * .17, -.2, .46, { s: [1.25, .55, .6], r: [0, 0, -q * .3] }).ball(.09, '#f59c8c', q * .33, -.1, .36).ball(.1, MOU, q * .2, .3, .43, { s: [1.3, .42, .5], r: [0, 0, q * .12] }); });
  A.pberet = sac(te, 0, .42, -.03, (k) => k.ball(.56, '#2a2440', .06, .02, -.02, { s: [1.12, .36, 1.05] }).cyl(.47, .47, .1, '#2a2440', 0, -.08, .02, { seg: 26 }).cyl(.03, .045, .14, '#2a2440', .06, .24, -.02));
  A.pyeux = sac(te, 0, .12, .43, (k) => { for (const q of [-1, 1]) k.ball(.12, BL, q * .19, 0, 0, { s: [1, 1, .5] }).ball(.055, '#241a4d', q * .17, 0, .06); });
  A.pbouche = sac(te, 0, -.34, .4, (k) => k.ball(.13, '#7a1f35', 0, 0, 0, { s: [1, 1, .5] }));
  const bras = (q) => sac(bu, q * .6, .68, .05, (k) => k.ball(.19, CH, 0, 0, 0).cyl(.13, .16, .3, CH, 0, -.16, 0).cyl(.1, .1, .3, PEAU, 0, -.42, 0).ball(.15, PEAU, 0, -.62, .02)); A.pbd = bras(1); A.pbg = bras(-1);
  const boule = () => { const k = new Kit().ball(.25, '#c4cad6', 0, 0, 0); for (const h of [-.1, -.03, .1]) k.cyl(Math.sqrt(.0645 - h * h), Math.sqrt(.0645 - h * h), .02, '#6f7686', 0, h, 0, { seg: 24 }); k.cyl(.02, .02, .508, '#6f7686', 0, 0, 0, { r: [Math.PI / 2, 0, 0] }); return k.mesh(); }; A.bou = [boule(), boule()]; A.coch = new Kit().ball(.13, '#ffb52e', 0, 0, 0).mesh();
  A.metre = new Kit().box(1, .02, .12, '#ffd23f', .5, 0, 0).mesh();
  for (const o of [pp, ...A.bou, A.coch, A.metre]) { o.traverse((m) => { if (m.isMesh) { if (m.material === MAT) m.material = SG.mat; m.castShadow = m.receiveShadow = false; m.frustumCulled = false; } }); o.visible = false; SG.G.add(o); }
  return A;
}
// Position de repos, à partir de laquelle chaque scène bouge ce qu'elle veut
function calmePepe(x, y, ry, e = 1.2) {
  const A = faitPepe(); A.pp.visible = true; A.pp.position.set(x, y + 1.44 * e, 0); A.pp.scale.setScalar(e); A.pp.rotation.set(0, ry, 0); A.pbuste.rotation.set(0, 0, 0); A.ptete.rotation.set(0, 0, 0); A.pbd.rotation.set(0, 0, .3); A.pbg.rotation.set(0, 0, -.3); A.pyeux.scale.setScalar(1); A.pbouche.scale.set(.8, .4, 1); A.pberet.position.y = .42; A.pberet.rotation.set(0, 0, 0); return A;
}
const parlePepe = (A, t) => A.pbouche.scale.set(1.1, .5 + Math.abs(Math.sin(t * 16)), 1), dansSaMain = (A, o) => { SG.G.updateMatrixWorld(true); o.position.set(0, -.8, .12).applyMatrix4(A.pbd.matrixWorld); o.position.y -= SG.G.position.y; };
const PEPE = {
  // Il lance très haut, cherche sa boule partout… et la retrouve
  pepeTire: { d: 5.6, f(t) { const q = SG.q, e = bosse(t, 5.6), x = q * (SG.w - 1.35), y = SG.bas + .1 - (1 - Math.min(1, e)) * 4, A = calmePepe(x, y, -q * .35), b = A.bou[0], sol = SG.bas + .6; b.visible = true;
    const pr = clamp((t - .5) / .7, 0, 1), jet = clamp((t - 1.2) / .16, 0, 1), choc = 3.75, h = t - choc;
    if (t < 1.36) { A.pbd.rotation.x = Math.sin(pr * Math.PI / 2) * .95 - jet * 3.4; A.pbuste.rotation.x = pr * .3 - jet * .4; dansSaMain(A, b); SG.b0 = b.position.toArray(); }
    else if (h < 0) { const u = t - 1.36; if (h > -.3) b.position.set(x, SG.tb + 1 + (-h) * 22, .1); else b.position.set(SG.b0[0], SG.b0[1] + u * 21, SG.b0[2]);
      A.ptete.rotation.x = -.5; A.pbd.rotation.x = u < .5 ? -2.45 : -2.1; A.pbd.rotation.z = u < .5 ? .3 : -.75; if (u > .7) { A.ptete.rotation.y = Math.sin((u - .7) * 4.2) * .7; A.ptete.rotation.x = -.25; } A.pyeux.scale.setScalar(1.12); }
    else { const k = Math.exp(-h * 4) * Math.cos(h * 24), v = Math.min(h, .75) / .75; A.pp.scale.y *= 1 - k * .14; A.pberet.position.y = .42 - .02 * Math.min(1, h * 9); A.pberet.rotation.z = -q * .16; A.ptete.rotation.set(.1, 0, Math.sin(h * 5) * .2); A.pyeux.scale.set(1.25, .35, 1); A.pbouche.scale.set(1, 1.1, 1); A.pbd.rotation.z = .9; A.pbg.rotation.z = -.9;
      b.position.set(x - q * v * 1.35, v < 1 ? SG.tb + Math.sin(v * Math.PI) * .7 - v * v * (SG.tb - sol) : sol, .9); b.rotation.z = q * h * 4; }
    A.ptete.updateWorldMatrix(true, false); if (h < 0) SG.tb = new V3(0, .75, 0).applyMatrix4(A.ptete.matrixWorld).y - SG.G.position.y;
    A.e.forEach((m, i) => { m.visible = h > .1 && t < 5.1; const a = t * 4 + i * TAU / 4; m.position.set(x + Math.cos(a) * .9, SG.tb + .1, Math.sin(a) * .9 + .5); m.rotation.y = t * 5; });
    if (uneFois(0, 1.2)) AU.note(300, .5, 'triangle', .07, 1100); if (uneFois(1, 3.15)) AU.note(1300, .6, 'sine', .04, 420); if (uneFois(2, choc)) { AU.bruit(.1, .3, 500, 1, 'lowpass'); AU.note(880, .35, 'triangle', .12, 760); trace('dodo', x - q * 1.1, SG.tb + .7, 'BONG !'); } } },
  // Il mesure au millimètre, Doudou emporte le cochonnet
  pepeMesure: { d: 5.6, f(t, dt) { const q = SG.q, e = bosse(t, 5.6), dy = -(1 - Math.min(1, e)) * 4, y = SG.bas + .42, x = q * (SG.w - 1.3), vol = 2.7, A = calmePepe(x, y + dy, -q * .55), { d, coch, metre, bou } = A, g = x - q * 3.1, s = q, L = SG.w * 2 + 5, dx = g + s * (t - vol) * L / 1.5, pris = t > vol;
    bou[0].visible = metre.visible = coch.visible = true; bou[0].position.set(x - q * 1.15, y + .25 + dy, .9); metre.position.set(bou[0].position.x - q * .2, y + .12 + dy, 1); metre.rotation.set(.5, q > 0 ? Math.PI : 0, 0); const tire1 = Math.min(1, t / 1.1); metre.scale.x = pris ? Math.max(.01, 1.7 * (1 - (t - vol) * 7)) : 1.7 * tire1; if (metre.scale.x < .02) metre.visible = false;
    d.root.visible = t > vol - .8 && t < vol + 1.6; if (d.root.visible) { A.langue.visible = false; d.head.rotation.y = d.body.rotation.y = 0; poseDog(d, 'run', T, dt, 11); d.root.scale.setScalar(1.3); d.root.position.set(dx, y, 1.6); d.root.rotation.set(0, cap(s, .3), 0); }
    if (!pris) { coch.position.set(g, y + .13 + dy, 1); A.pbuste.rotation.x = .75; A.ptete.rotation.set(-.15, Math.sin(t * 3) * .12, 0); A.pyeux.scale.set(1.1, .45, 1); A.pbd.rotation.x = -.85; A.pbg.rotation.x = -.85; if (t > 1.2) parlePepe(A, t * .5); }
    else { const u = t - vol; coch.position.set(dx + s * 1.05, y + .75, 1.9); coch.visible = t < vol + 1.6; A.pyeux.scale.setScalar(1.3); A.pbuste.rotation.x = Math.max(-.1, .75 - u * 3); if (u > 1) { A.pbd.rotation.set(-2.5 + Math.sin(t * 17) * .3, 0, .2); A.pp.position.y += Math.abs(Math.sin(t * 11)) * .1; parlePepe(A, t); } else A.pp.rotation.y = lerp(-q * .55, q * .6, clamp(u * 2, 0, 1)); }
    if (uneFois(0, .3)) AU.bruit(.5, .05, 2400, 3, 'bandpass'); if (uneFois(1, vol)) AU.note(500, .12, 'triangle', .1, 900); if (uneFois(2, vol + 1.05)) { trace('dodo', x - q * 1.2, y + 3.4, 'HÉ !'); AU.note(210, .25, 'sawtooth', .05, 150); } if (uneFois(3, vol + 1.6)) AU.note(190, .3, 'sawtooth', .05, 130); } },
  // Il se baisse, son dos se bloque, Mémé a le remède
  pepeDos: { d: 6, f(t) { const q = SG.q, e = bosse(t, 6), dy = -(1 - Math.min(1, e)) * 4, y = SG.bas + .42, x = q * (SG.w - 1.15), coup = 4.35, crac = 1.35, A = calmePepe(x, y + dy, -q * 1), { mm, balai, bouche, yeux } = A, b = A.bou[0], h = t - coup; b.visible = true;
    const pl = clamp((t - .7) / .6, 0, 1), bl = t > crac && h < 0; A.pbuste.rotation.x = h < 0 ? pl * 1.35 : 1.35 * Math.exp(-h * 9) - .12 * Math.sin(Math.min(1, h * 2) * Math.PI); A.pbd.rotation.x = A.pbg.rotation.x = h < 0 ? -pl * 1.35 : -1.35 * Math.exp(-h * 6); b.position.set(x - q * 1.25, y + .28 + dy, .7);
    if (bl) { A.pbuste.rotation.x += Math.sin(t * 34) * .025; A.ptete.rotation.set(-.9, 0, Math.sin(t * 6) * .12); A.pyeux.scale.setScalar(1.35); parlePepe(A, t * .7); A.pbg.rotation.set(.9, 0, -.4); }
    if (h > 0) { A.pp.position.y += Math.max(0, Math.sin(Math.min(1, h / .5) * Math.PI)) * .7; A.pyeux.scale.setScalar(1.3); A.pbd.rotation.z = .3 + Math.min(1, h * 3) * 2.2; A.pbg.rotation.z = -A.pbd.rotation.z; A.pbouche.scale.set(1.3, .9, 1); if (h > .5) A.pp.rotation.y = -q * .35; }
    const va = clamp((t - 2.3) / 1.1, 0, 1), mx = lerp(-q * (SG.w + 1.4), x - q * 2.75, va), arme = clamp((t - 3.6) / .5, 0, 1), f = clamp((h + .12) / .12, 0, 1) * (1 - clamp((h - .2) / .35, 0, 1)); mm.visible = t > 2.2; mm.scale.setScalar(1.1); mm.position.set(mx, y + 1.58 + dy + (va < 1 ? Math.abs(Math.sin(t * 11)) * .12 : 0), .5); mm.rotation.set(0, q * .8, 0); balai.rotation.set(-(h > 0 ? 0 : arme * .75) + f * (h > 0 ? 1.05 : 1.8), 0, -q * f * .35); bouche.scale.set(1.1, va < 1 ? .4 : .5 + Math.abs(Math.sin(t * 13)) * .6, 1); yeux.scale.setScalar(1.05);
    if (uneFois(0, crac)) { trace('dodo', x - q * .4, y + 3.1, 'CRAC !'); AU.bruit(.06, .3, 1700, 2, 'bandpass'); } if (uneFois(1, crac + .5)) AU.note(420, .5, 'sawtooth', .035, 300); if (uneFois(2, coup)) { AU.bruit(.12, .32, 420, 1, 'lowpass'); trace('dodo', x - q * .9, y + 3.6, 'PAF !'); } if (uneFois(3, coup + .5)) [660, 830, 990].forEach((n, i) => AU.note(n, .14, 'triangle', .07, 0, i * .1)); } },
  // Bidouchon fait l'équilibriste sur la boule de Pépé
  pepeEquilibre: { d: 4.6, f(t) { const A = faitPepe(), { c } = A, b = A.bou[0], s = -SG.q, y = SG.bas + .1, L = SG.w * 2 + 7.4, x = -s * (SG.w + 1.3) + s * t * L / 4.6, r = .62, px = x - s * (2.35 + Math.sin(t * 2.4) * .3), k = t * 12; b.visible = c.corps.visible = true; b.scale.setScalar(r / .25); b.position.set(x, y + r, .5); b.rotation.z = -s * (x / r);
    c.corps.scale.setScalar(1.3); c.corps.position.set(x + Math.sin(t * 5) * .1, y + r * 2 - .05 + Math.abs(Math.sin(k)) * .06, .5); c.corps.rotation.set(0, cap(s, .5), Math.sin(t * 5) * .22); queue(c, t, 11); c.pg.rotation.x = Math.sin(k) * .6;
    calmePepe(px, y + Math.abs(Math.sin(k)) * .16, s * .95, 1.12); A.pp.rotation.z = Math.sin(k) * .07; A.pbuste.rotation.x = .3; A.pbd.rotation.x = -1.5 + Math.sin(k) * .25; A.pbg.rotation.x = -1.5 - Math.sin(k) * .25; A.ptete.rotation.x = -.2; A.pberet.position.y = .5 + Math.abs(Math.sin(k)) * .14; A.pyeux.scale.setScalar(1.2); parlePepe(A, t);
    for (let i = 0; i < 6; i++) if (uneFois(i, .3 + i * .62)) AU.note(i % 2 ? 392 : 523, .12, 'square', .025); if (uneFois(7, 1.5)) trace('dodo', 0, y + 3.5, 'MA BOULE !'); } },
};
Object.assign(GAGS, PEPE);
