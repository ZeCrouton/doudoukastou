// Rayures bringées : bandes sombres irrégulières, serrées, en léger chevron
const bringe = (x, y, z) => {
  const w = z * 63 + Math.abs(x) * 10 + Math.sin(y * 13 + z * 6) * 1.7 + Math.sin(x * 17 - z * 11) * 1.1;
  const casse = .5 * Math.sin(y * 21 + z * 17 + x * 9) + .35 * Math.sin(x * 27 - y * 15);   // interrompt les bandes
  return smooth((Math.sin(w) + .4 * Math.sin(w * .47 + y * 8) + casse * .9 + .05) / .75);
};
// Membre arrondi avec assez d'anneaux pour porter les rayures
const limb = (r, l) => _gc[`l${r},${l}`] ||= (() => {
  const h = l + 2 * r, g = new Cyl(1, 1, h, 18, 26, true), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) { const e = Math.max(0, Math.abs(a.getY(i)) - l / 2) / r, k = r * Math.sqrt(Math.max(0, 1 - e * e)); a.setX(i, a.getX(i) * k); a.setZ(i, a.getZ(i) * k); }
  g.computeVertexNormals(); return g;
})();

// Boule de poils bouclés : sphère couverte de petites touffes rondes (bichon)
const TOUFFE = .13;
const houppe = (n, w, h) => _gc[`h${n}`] ||= (() => {
  const g = new Sph(1, w, h), a = g.attributes.position, P = [], R = 2.15 / Math.sqrt(n);
  for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), t = i * 2.39996; P.push([Math.cos(t) * r, y, Math.sin(t) * r]); }
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i); let m = 9; for (const p of P) m = Math.min(m, Math.hypot(x - p[0], y - p[1], z - p[2])); const k = 1 + TOUFFE * Math.sqrt(Math.max(0, 1 - (m / R) ** 2)); a.setXYZ(i, x * k, y * k, z * k); }
  g.computeVertexNormals(); return g;
})();
// Pose une houppe blanche, plus sombre dans les creux entre les boucles
const poils = (k, p, s, n = 26, w = 30, h = 22) => k.add(houppe(n, w, h), (x, y, z) => mixc('#dad1e0', '#ffffff', smooth((Math.hypot((x - p[0]) / s[0], (y - p[1]) / s[1], (z - p[2]) / s[2]) - 1) / TOUFFE * 1.25)), { p, s });

// ---------- Doudou ----------
// Torse d'une seule pièce : poitrail large, taille fine, croupe ronde
function torso(boxer, fin = boxer) {
  const g = new Sph(1, fin ? 56 : 30, fin ? 84 : 30); g.rotateX(Math.PI / 2); const a = g.attributes.position;
  for (let i = 0; i < a.count; i++) {
    const x = a.getX(i), y = a.getY(i), z = a.getZ(i), r = Math.hypot(x, y) || 1, e = Math.pow(Math.max(0, 1 - Math.abs(z) ** 3.2), .5);
    const w = boxer ? .285 + .095 * Math.exp(-((z + .5) ** 2) * 6) + .045 * Math.exp(-((z - .62) ** 2) * 9) - (y < 0 ? .05 * Math.exp(-((z - .3) ** 2) * 9) : 0) : .3 + .055 * Math.exp(-((z + .5) ** 2) * 7) + .035 * Math.exp(-((z - .6) ** 2) * 8);
    a.setXYZ(i, x / r * w * e, y / r * w * e * 1.04 + .03 - .025 * Math.exp(-((z - .1) ** 2) * 6) * (y < 0 ? -1 : 0), z * .68 + .03);
  }
  g.computeVertexNormals(); return g;
}
// Le corps (tout sauf la tenue) des derniers pelages montrés est gardé : essayer une tenue ne le refabrique pas
const CORPS = new Map(), GARDES = 3;
function corpsDe(id) {
  const c = CORPS.get(id) || {}; CORPS.delete(id); CORPS.set(id, c);
  if (CORPS.size > GARDES) { const [k, v] = CORPS.entries().next().value; CORPS.delete(k); for (const g of Object.values(v)) g?.dispose(); }
  return c;
}
const jeteChien = (d) => d.root.traverse((o) => { if (o.geometry && !o.geometry.userData.garde) o.geometry.dispose(); });
function makeDog(coatId = 'boxer', hatId = 'rien') {
  let corps = corpsDe(coatId), np = 0;
  const S = coatId === 'micky' ? MICKY : COATS[coatId] || COATS.boxer, A = col(S.a), B = col(S.b), D = col(S.c), gl = S.glow || 0;
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body); body.position.y = .74; let collier = -1;
  const part = (parent, x, y, z, fn) => {
    const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
    const cle = corps && np++ + (np === collier ? hatId === 'noeud' ? 'n' : '' : '');
    let geo = corps ? corps[cle] : undefined;
    if (geo === undefined) { const k = new Kit(); k.pur = true; fn(k); geo = k.P.length ? k.geo(.5) : null; if (corps) { corps[cle] = geo; if (geo) geo.userData.garde = true; } }
    if (geo) { const m = new THREE.Mesh(geo, MAT); m.castShadow = m.receiveShadow = true; g.add(m); } return g;
  };
  const spots = [[.2, .25, -.2, .13], [-.22, .2, .1, .15], [.05, .32, .35, .13], [.25, .05, .4, .12], [-.27, .02, .5, .1], [-.15, .3, -.35, .1], [.3, -.02, .05, .1]];
  const E = S.race === 'epagneul', F = S.race === 'bichon', T = S.race === 'teckel';
  const ZC = T ? -.68 : -.42;                                 // position du cou : corps allongé du teckel
  // Épagneul breton : grandes taches orange à bord irrégulier sur fond blanc, et mouchetures
  const TACHES = [[.05, .26, .42, .3], [.3, .16, -.06, .19], [.32, .04, .1, .15], [-.3, .12, .02, .2], [-.3, -.02, -.12, .13], [-.12, .32, -.2, .17]];
  const pie = (x, y, z) => {
    const f = Math.sin(x * 23 + z * 11) * .018 + Math.sin(y * 27 - z * 19) * .016; let m = 0;
    for (const [a, b, c, r] of TACHES) m = Math.max(m, smooth((r + f - Math.hypot(x - a, y - b, z - c)) / .03));
    return B.clone().lerp(A, Math.max(m, mouche(x, y, z) * .7));
  };
  const mouche = (x, y, z) => smooth((Math.sin(x * 61 + y * 23 + Math.sin(z * 19) * 2) * Math.sin(y * 57 - z * 27 + Math.sin(x * 23) * 2) * Math.sin(z * 53 + x * 31 + Math.sin(y * 17) * 2) - .74) / .1);
  const X = !!S.boxer, N = col('#241816'), rob = (x, y, z) => S.uni ? A.clone().lerp(D, smooth((y - .16) / .2) * smooth((z + .3) / .2) * .4) : A.clone().lerp(D, bringe(x, y, z) * .78);
  const coat = (x, y, z) => {
    if (X) return rob(x, y, z).lerp(B, Math.max(smooth((-z - .5 - Math.max(0, y) * .75 - Math.abs(x) * .3) / .05), smooth((-y - .2) / .05) * smooth((.02 - z) / .1)));
    if (E) return pie(x, y, z);
    if (S.taches) { for (const [a, b, c, r] of spots) if (Math.hypot(x - a, y - b, z - c) < r) return D; return A; }
    const m = smooth((-y - .06 + Math.abs(z + .4) * -.05) / .1);        // ventre clair
    const t = smooth((y - .2) / .12) * smooth((.42 - Math.abs(z - .1)) / .2); // selle foncée
    return A.clone().lerp(D, t * .75).lerp(B, m);
  };
  const O = { glow: gl };
  // Corps : torse, dos et croupe
  part(body, 0, 0, 0, (k) => {
    if (T) { // Teckel : long corps bas, noir, deux marques feu sur le poitrail
      k.add(_gc.torseE ||= torso(false, true), (x, y, z) => A.clone().lerp(B, Math.max(smooth((.105 - Math.hypot(Math.abs(x) - .12, (y + .06) * .9)) / .03) * smooth((-z - .6) / .06), smooth((-y - .2) / .04) * smooth((z - .55) / .08))), { s: [.86, .84, 1.34] });
      return;
    }
    if (F) { poils(k, [0, .02, .06], [.335, .325, .55], 110, 60, 46); poils(k, [0, .1, -.4], [.215, .3, .2], 40, 34, 26); return; }
    if (E) { // Franges du poitrail et du ventre
      for (let i = 0; i < 9; i++) k.ball(.08, B, 0, -.265 + i * .006, -.36 + i * .075, { s: [.4, .95, 1.05], r: [.6, 0, 0] });
      for (let i = 0; i < 3; i++) k.ball(.15 - i * .025, B, 0, -.03 - i * .085, -.5 + i * .015, { s: [1.05, 1.1, .75], r: [-.3, 0, 0] });
    }
    k.add(E ? _gc.torseE ||= torso(false, true) : X ? _gc.torseB ||= torso(true) : _gc.torse ||= torso(), coat, O);
    k.ball(.17, B, 0, -.02, -.5, { s: X ? [1.25, 1.35, .8] : [1.1, 1.3, .7] });
  });
  // Tête
  const head = part(body, 0, .3, ZC, (k) => {
    if (T) { // Teckel : tête fine, long museau noir dessus et feu sur les côtés, pastilles au-dessus des yeux
      k.add(limb(.155, .26), A, { p: [0, -.02, .03], r: [.62, 0, 0] });
      k.add(new Sph(1, 48, 40), (x, y, z) => A.clone().lerp(B, smooth((.25 - y) / .03) * smooth((-z - .2) / .07)), { p: [0, .3, -.15], s: [.27, .265, .29] });
      k.add(new Sph(1, 56, 44), (x, y, z) => A.clone().lerp(B, smooth((.245 + Math.max(0, -z - .55) * .06 - y + Math.max(0, Math.abs(x) - .07) * .5) / .025)), { p: [0, .215, -.5], s: [.135, .11, .32] });
      k.ball(.062, '#0f0c12', 0, .25, -.81, { s: [1.1, .9, .85] }).ball(.016, '#ffffff', -.024, .278, -.85).ball(.07, '#5c2330', 0, .115, -.6, { s: [.8, .45, 1.3] });
      for (const q of [-1, 1]) {
        k.ball(.066, '#ffffff', q * .135, .355, -.365, { s: [.85, 1.02, .6] }).ball(.052, S.yeux, q * .135, .355, -.386, { s: [.88, 1.06, .6] }).ball(.032, '#120d10', q * .135, .355, -.41, { s: [1, 1.12, .5] }).ball(.017, '#ffffff', q * .135 + .018, .382, -.418);
        k.ball(.045, B, q * .115, .455, -.33, { s: [1.15, .62, .55], r: [0, 0, q * -.2] });
      }
      return;
    }
    if (F) { // Bichon : grosse boule de poils, deux billes noires et une truffe
      poils(k, [0, .34, -.16], [.385, .37, .36], 90, 56, 44); poils(k, [0, .2, -.55], [.185, .135, .15], 24, 28, 20);
      k.ball(.07, '#17131c', 0, .285, -.7, { s: [1.2, .9, .8] }).ball(.02, '#ffffff', -.028, .32, -.75).ball(.05, '#5c2330', 0, .1, -.63, { s: [1.3, .6, .8] });
      for (const q of [-1, 1]) k.ball(.068, '#17131c', q * .15, .39, -.525, { s: [.95, 1.08, .6] }).ball(.022, '#ffffff', q * .15 + .022, .422, -.565);
      return;
    }
    if (E) { // Épagneul : joues orange, large liste blanche, museau blanc moucheté, truffe brune
      k.add(limb(.195, .22), pie, { p: [0, .02, -.02], r: [.5, 0, 0] });
      k.add(new Sph(1, 52, 44), (x, y, z) => A.clone().lerp(B, smooth((.06 + Math.max(0, .36 - y) * .75 + Math.sin(y * 30) * .006 - Math.abs(x)) / .025) * smooth((-z - .16) / .08)), { p: [0, .32, -.18], s: [.35, .335, .335] });
      const mus = (x, y, z) => B.clone().lerp(A, mouche(x * 1.3, y * 1.3, z * 1.3) * .8);
      k.add(new Sph(1, 48, 40), mus, { p: [0, .215, -.53], s: [.17, .135, .25] });
      for (const q of [-1, 1]) k.add(new Sph(1, 34, 28), mus, { p: [q * .075, .175, -.62], s: [.105, .1, .125] });
      k.ball(.07, '#7a3f30', 0, .3, -.755, { s: [1.2, .9, .85] }).ball(.018, '#ffffff', -.028, .332, -.8).ball(.085, '#5c2330', 0, .1, -.6, { s: [.95, .5, 1] });
      for (const q of [-1, 1]) {
        k.ball(.075, '#ffffff', q * .165, .385, -.452, { s: [.85, 1.02, .6] }).ball(.058, S.yeux, q * .165, .385, -.476, { s: [.88, 1.08, .6] }).ball(.034, '#1c1210', q * .165, .385, -.503, { s: [1, 1.15, .5] }).ball(.02, '#ffffff', q * .165 + .022, .415, -.512);
        k.ball(.06, D, q * .165, .49, -.41, { s: [1.15, .4, .55], r: [0, 0, q * -.1] });
      }
      return;
    }
    if (X) { // Boxer : crâne carré, museau court et large, babines, masque noir et liste blanche
      k.add(limb(.215, .2), (x, y, z) => z < -.13 ? B : rob(x, y, z + y), { p: [0, .02, -.02], r: [.5, 0, 0] });
      k.add(new Sph(1, 56, 48), (x, y, z) => {
        const liste = smooth((.045 + Math.max(0, y - .5) * .12 - Math.abs(x)) / .02) * smooth((-z - .22) / .06);
        const masque = smooth((.37 - y + Math.max(0, .2 - Math.abs(x)) * .1) / .07) * smooth((-z - .3) / .08);
        return rob(x * .8, y, z * .75 + y * .35).lerp(N, masque).lerp(B, liste);
      }, { p: [0, .32, -.18], s: [.365, .345, .33] });
      k.add(rboxGeo(.4, .25, .27, .1), (x) => N.clone().lerp(B, smooth((.05 - Math.abs(x)) / .02)), { p: [0, .235, -.5] });
      // Babines : noires en haut, blanches autour de la bouche
      const babines = (x, y, z) => N.clone().lerp(B, smooth((-z - .5) / .05) * smooth((.22 + Math.sin(x * 38 + y * 20) * .005 - y - Math.max(0, Math.abs(x) - .09) * .9) / .034));
      for (const q of [-1, 1]) k.add(_gc.babine ||= new Sph(1, 72, 56), babines, { p: [q * .115, .165, -.545], s: [.135, .142, .1215], r: [0, 0, q * .15] });
      k.ball(.1, B, 0, .085, -.535, { s: [1.25, .62, .95] }).ball(.09, '#0d0a0d', 0, .325, -.635, { s: [1.3, .85, .8] }).ball(.02, '#ffffff', -.035, .36, -.695);
      k.ball(.05, '#5c2330', 0, .125, -.625, { s: [1.6, .5, .6] });
      for (const q of [-1, 1]) {
        k.ball(.08, '#ffffff', q * .175, .405, -.44, { s: [.9, 1, .6] }).ball(.06, S.yeux, q * .172, .405, -.468, { s: [.9, 1.05, .6] }).ball(.037, '#120d10', q * .17, .405, -.494, { s: [1, 1.1, .5] }).ball(.018, '#ffffff', q * .17 + .022, .435, -.508);
        k.ball(.085, D, q * .175, .492, -.425, { s: [1.15, .38, .55], r: [0, 0, q * -.16] });
      }
      return;
    }
    k.add(capGeo(.2, .2), A, { p: [0, .02, -.02], r: [.5, 0, 0], ...O });
    const face = (x, y, z) => {
      if (S.taches) { if (Math.hypot(x - .2, y - .42, z + .3) < .15) return D; return A; }
      const blaze = smooth((.07 + Math.max(0, .3 - y) * .5 - Math.abs(x)) / .04) * smooth((-z - .3) / .08);
      return A.clone().lerp(B, blaze);
    };
    k.add(new Sph(1, 28, 22), face, { p: [0, .32, -.18], s: [.37, .34, .34], ...O });
    k.ball(.2, B, 0, .2, -.5, { s: [.95, .72, 1.05] }).ball(.12, B, -.1, .17, -.56).ball(.12, B, .1, .17, -.56);
    k.ball(.075, '#1c1924', 0, .29, -.69, { s: [1.25, .9, .9] }).ball(.02, '#ffffff', -.03, .325, -.74);
    k.ball(.1, '#5c2330', 0, .1, -.55, { s: [.9, .5, 1] });
    for (const q of [-1, 1]) {
      if (S.yeux) k.ball(.075, '#ffffff', q * .165, .38, -.455, { s: [.85, 1.05, .6] });
      k.ball(S.yeux ? .056 : .072, S.yeux || '#1c1924', q * .165, .38, S.yeux ? -.478 : -.462, { s: [.85, 1.1, .6] });
      if (S.yeux) k.ball(.03, '#1c1924', q * .165, .38, -.506, { s: [1, 1.2, .5] });
      k.ball(.022, '#ffffff', q * .165 + .022, .415, -.51);
      k.ball(.06, B, q * .16, .51, -.4, { s: [1.1, .5, .6] });
    }
  });
  const tongue = part(head, X ? .03 : 0, X ? .12 : .1, E || T ? -.68 : F ? -.64 : -.6, (k) => k.rbox(.12, .035, .22, .015, '#ff7f96', 0, 0, -.06));
  const ears = [-1, 1].map((q) => part(head, q * (F ? .31 : T ? .205 : .27), X || F ? .58 : T ? .46 : .54, -.1, (k) => {
    if (T) { k.ball(.165, D, q * .045, -.17, 0, { s: [.3, 1.35, .95], r: [0, 0, q * .14] }).ball(.13, '#6b3a2a', q * .012, -.18, -.005, { s: [.28, 1.35, .9], r: [0, 0, q * .14] }); return; }   // longues oreilles tombantes
    if (F) { poils(k, [q * .06, -.17, -.01], [.12, .22, .16], 24, 28, 20); return; }
    if (E) { // Oreilles frangées et ondulées
      k.ball(.19, A, q * .05, -.13, 0, { s: [.34, 1.1, .9], r: [0, 0, q * .15] });
      for (let i = 0; i < 5; i++) k.ball(.075, i % 2 ? D : A, q * (.085 + (i % 2) * .012), -.3 - (i === 2 ? .035 : 0) + Math.abs(i - 2) * .02, (i - 2) * .062, { s: [.45, 1.5, .62], r: [(i - 2) * -.16, 0, q * .2] });
      return;
    }
    if (X) { const o = S.uni ? D : N; k.ball(.17, o, q * .05, -.09, -.04, { s: [.34, .95, .85], r: [.25, 0, q * .3] }).ball(.09, o, q * .085, -.21, -.09, { s: [.34, .95, .75], r: [.35, 0, q * .2] }); return; }
    k.ball(.2, S.taches ? D : D, q * .06, -.17, 0, { s: [.36, 1.2, .8], r: [0, 0, q * .12] }).ball(.15, '#f0a08a', q * .015, -.18, -.02, { s: [.34, 1.05, .7], r: [0, 0, q * .12] });
  }));
  // Collier + médaille
  collier = np + 1;                                           // seule pièce du corps dont la couleur dépend de la tenue
  const collar = part(body, 0, .2, ZC, (k) => {
    k.add(torGeo(.235, .05), hatId === 'noeud' ? '#7a5ce0' : '#e8343f', { r: [Math.PI / 2 - .45, 0, 0] });
    k.cyl(.085, .085, .03, '#ffd23f', 0, -.16, -.24, { r: [Math.PI / 2 + .3, 0, 0], seg: 16 });
  });
  const cou = F ? 1.16 : T ? .86 : 1; collar.scale.set(cou, cou, cou); if (T) { collar.position.y = .27; collar.rotation.x = .2; }   // tour de cou plus large sur le bichon
  // Pattes : cuisse + tibia articulés
  const leg = (x, z, back) => {
    if (T) { x *= .82; z += back ? .2 : -.17; }
    const up = part(body, x, back ? -.08 : -.1, z, (k) => {
      if (X) { const f = (a, b, c) => rob(a, b, b * .8 + c * .4 + z); if (back) k.add(_gc.cuisse ||= new Sph(1, 30, 30), f, { p: [0, -.02, .02], s: [.13, .235, .19] }); k.add(limb(back ? .092 : .102, .2), f, { p: [0, -.14, 0] }); return; }
      if (T) { k.ball(back ? .15 : .13, A, 0, back ? 0 : .01, .01, { s: [.62, 1, back ? 1.1 : .95] }).add(limb(.078, .08), A, { p: [0, -.09, 0] }); return; }
      if (F) { poils(k, [0, -.08, .01], back ? [.13, .22, .17] : [.12, .2, .13], 24, 28, 20); return; }
      if (E) { const f = (a, b, c) => pie(a + x, b - .1, c + z); if (back) k.add(_gc.cuisse ||= new Sph(1, 30, 30), f, { p: [0, -.02, .02], s: [.12, .215, .18] }); k.add(limb(.09, .2), f, { p: [0, -.14, 0] }); for (let i = 0; i < 3; i++) k.ball(.06, B, 0, -.12 - i * .075, .1 - i * .008, { s: [.4, 1.2, .8], r: [-.5, 0, 0] }); return; }
      if (back) k.ball(.17, A, 0, -.02, .02, { s: [.72, 1.25, 1.05], ...O });
      k.add(capGeo(.092, .2), S.taches ? A : A, { p: [0, -.14, 0], ...O });
    });
    const lo = part(up, 0, T ? -.16 : -.3, 0, (k) => {
      if (T) { k.add(limb(.07, .07), B, { p: [0, -.05, 0] }).ball(.092, B, 0, -.135, -.035, { s: [1, .7, 1.35] }); return; }
      if (X) { k.add(limb(.077, .18), (a, b, c) => rob(a, b, b * .8 + c * .4 + z).lerp(B, smooth((-b - (back ? .13 : .07)) / .03)), { p: [0, -.1, 0] }).ball(.105, B, 0, -.26, -.035, { s: [1, .68, 1.3] }); return; }
      if (F) { poils(k, [0, -.1, 0], [.1, .17, .105], 24, 28, 20); poils(k, [0, -.245, -.03], [.105, .075, .125], 24, 28, 20); return; }
      if (E) { k.add(limb(.073, .18), (a, b, c) => B.clone().lerp(A, mouche(a * 1.2 + x, b * 1.2, c * 1.2 + z) * .8), { p: [0, -.1, 0] }).ball(.1, B, 0, -.26, -.035, { s: [1, .68, 1.3] }); for (let i = 0; i < 2; i++) k.ball(.05, B, 0, -.04 - i * .08, .075, { s: [.4, 1.3, .8], r: [-.4, 0, 0] }); return; }
      k.add(capGeo(.075, .18), S.taches ? A : mixc(S.a, S.b, .25), { p: [0, -.1, 0], ...O }).ball(.1, B, 0, -.26, -.035, { s: [1, .68, 1.3] });
    });
    return { up, lo };
  };
  const legs = [leg(-.19, -.36), leg(.19, -.36), leg(-.19, .42, 1), leg(.19, .42, 1)];
  // Queue en 5 segments
  const tail = []; let par = body, tz = T ? .84 : .62, ty = T ? .12 : .16;
  for (let i = 0; i < 5; i++) {
    const r = [.085, .1, .11, .1, .075][i];
    const g = part(par, 0, i ? .145 : ty, i ? 0 : tz, (k) => T ? k.add(limb([.058, .05, .042, .034, .026][i], .13), A, { p: [0, .06, 0] }) : F ? poils(k, [0, .06, 0], [[.1, .12, .1], [.14, .13, .14], [.165, .14, .165], [.155, .13, .155], [.12, .11, .12]][i], 24, 28, 20)
      : E ? (i < 2 && k.ball(i ? .062 : .08, i ? B : A, 0, .05, 0, { s: [1, 1.35, 1] }).ball(.06, B, 0, .03, .06, { s: [.45, 1.3, .9], r: [-.5, 0, 0] })) : X ? k.add(limb([.066, .06, .053, .045, .036][i], .13), (a, b, c) => i === 4 && b > .09 ? B : rob(a, b * .5, b * .9 + i * .13), { p: [0, .06, 0] }) : k.ball(r, i > 2 ? B : A, 0, .06, 0, { s: [1, 1.25, 1], ...O }));
    g.rotation.x = i ? -.28 : .75; tail.push(g); par = g;
  }
  // Accessoires
  corps = null;                                               // la suite, c'est la tenue : jamais gardée
  if (hatId === 'bandana') part(body, 0, T ? .27 : .2, ZC, (k) => {
    k.add(torGeo(.25, .075), '#2f9ae0', { r: [Math.PI / 2 - .45, 0, 0] });
    k.add(_gc.band ||= new THREE.ConeGeometry(.26, .4, 3), '#2f9ae0', { p: [0, .2, .2], r: [2.1, 0, 0], s: [1.1, 1, .3] });
    for (const [a, b, c] of [[-.08, .28, .15], [.08, .28, .15], [0, .2, .3]]) k.ball(.028, '#ffffff', a, b, c);
  }).scale.setScalar(cou);
  const H = (fn) => { const g = part(head, 0, F ? .725 : T ? .545 : .63, T ? -.14 : -.16, fn); if (T) g.scale.setScalar(.8); return g; };
  if (hatId === 'noeud') H((k) => { for (const q of [-1, 1]) k.add(CONE, '#ff5f9e', { p: [q * .15, .06, 0], r: [0, 0, q * Math.PI / 2], s: [.15, .24, .09] }); k.ball(.07, '#ff8fbe', 0, .06, 0); });
  if (hatId === 'noel') H((k) => {
    k.add(torGeo(.24, .075), '#ffffff', { p: [0, 0, 0], r: [Math.PI / 2, 0, 0] });
    for (const [x, y, z, r] of [[0, .08, 0, .24], [0, .2, .03, .2], [.02, .3, .08, .16], [.04, .36, .16, .12], [.06, .36, .25, .085]]) k.ball(r, '#e0303c', x, y, z);
    k.ball(.09, '#ffffff', .08, .31, .34);
  });
  if (hatId === 'lunettes') part(head, 0, F ? .4 : T ? .36 : .39, F ? -.58 : T ? -.42 : -.5, (k) => { for (const q of [-1, 1]) k.rbox(.24, .17, .06, .03, '#17142b', q * .15, 0, 0).box(.08, .025, .01, '#8fe0ff', q * .15 - .03, .04, -.032, { r: [0, 0, .5] }).box(.03, .03, .34, '#ff4f7a', q * .3, .02, .17, { r: [0, q * .2, 0] }); k.box(.1, .035, .05, '#ff4f7a', 0, .03, 0); }).scale.setScalar(T ? .84 : 1);
  if (hatId === 'fete') H((k) => { k.add(_gc.fete ||= new THREE.ConeGeometry(.19, .5, 20, 5), (x, y) => Math.floor(y * 10) % 2 ? col('#ffd23f') : col('#7a5ce0'), { p: [0, .2, 0] }).ball(.075, '#ff5f9e', 0, .46, 0); });
  if (hatId === 'pirate') H((k) => {
    k.ball(.27, '#241f38', 0, .02, 0, { s: [1, .8, 1] });
    k.add(new Sph(1, 20, 10, 0, Math.PI), '#241f38', { p: [0, .02, -.08], r: [0, Math.PI, 0], s: [.44, .32, .16] }).add(new Sph(1, 20, 10, 0, Math.PI), '#241f38', { p: [0, .02, .08], s: [.44, .32, .16] });
    for (const z of [-.25, .25]) k.ball(.07, '#ffffff', 0, .12, z, { s: [1, 1, .3] }).box(.24, .035, .02, '#ffffff', 0, .02, z, { r: [0, 0, .4] }).box(.24, .035, .02, '#ffffff', 0, .02, z, { r: [0, 0, -.4] });
  });
  if (hatId === 'casquette') H((k) => { k.add(new Sph(1, 22, 12, 0, TAU, 0, Math.PI / 2), '#2f8fe0', { p: [0, -.03, 0], s: [.3, .25, .3] }).ball(.035, '#ffffff', 0, .22, 0).cyl(.24, .24, .035, '#e8343f', 0, 0, -.22, { seg: 22, s: [1, 1, 1.15] }).ball(.09, '#ffffff', 0, .08, -.265, { s: [1, 1, .4] }); });
  if (hatId === 'bouee') part(body, 0, .02, .1, (k) => { k.add(torGeo(.43, .13, TAU, 32), (x, y) => Math.floor((Math.atan2(y, x) / TAU + 1) * 8) % 2 ? col('#ffffff') : col('#ff6a3a')); }).scale.setScalar(T ? .84 : 1);
  if (hatId === 'feuilles') H((k) => { for (let i = 0; i < 13; i++) { const a = i / 13 * TAU; k.add(CONE, ['#e8622c', '#f7b844', '#c93f34'][i % 3], { p: [Math.cos(a) * .25, .05 + (i % 2) * .05, Math.sin(a) * .25], r: [Math.sin(a) * .5, -a, -Math.cos(a) * .5], s: [.045, .24, .1], flat: true }); if (i % 3 === 0) k.ball(.04, '#e8343f', Math.cos(a) * .27, .02, Math.sin(a) * .27); } });
  if (hatId === 'casque') part(head, 0, .32, -.14, (k) => { k.add(torGeo(.4, .04, Math.PI), '#2a2654'); for (const q of [-1, 1]) k.cyl(.15, .15, .1, '#2a2654', q * .39, 0, 0, { r: [0, 0, Math.PI / 2], seg: 18 }).cyl(.1, .1, .12, '#35e0ff', q * .4, 0, 0, { r: [0, 0, Math.PI / 2], seg: 18, glow: 2.5 }); }).scale.setScalar(F ? 1.14 : T ? .78 : 1);
  if (hatId === 'echarpe') part(body, 0, T ? .27 : .2, ZC, (k) => { const c = (x, y, z) => Math.floor((z + y + 3) * 9) % 2 ? col('#ffffff') : col('#e8343f'); k.add(torGeo(.255, .09), '#e8343f', { r: [Math.PI / 2 - .45, 0, 0] }).rbox(.17, .05, .62, .02, c, .16, .16, .42, { r: [.12, .2, 0] }).rbox(.17, .05, .5, .02, c, -.02, .19, .36, { r: [.2, -.15, 0] }); }).scale.setScalar(cou);
  if (hatId === 'clown') { part(head, 0, X ? .3 : E ? .3 : T ? .22 : .28, X ? -.72 : E ? -.82 : T ? -.86 : -.76, (k) => k.ball(.115, '#ff2f45', 0, 0, 0, { glow: 1.5 }).ball(.03, '#ffffff', -.04, .05, -.09)); H((k) => { for (const q of [-1, 1]) for (const [x, y, z, w] of [[.2, 0, 0, .13], [.29, .07, .05, .1], [.27, -.06, .08, .1], [.2, .1, .07, .1]]) k.ball(w, ['#ff7a2b', '#ff9a3c'][w > .11 ? 0 : 1], q * x, y, z); k.add(CONE, '#3aa7e0', { p: [0, .16, 0], s: [.12, .3, .12] }).ball(.05, '#ffd23f', 0, .33, 0); }); }
  if (hatId === 'cowboy') H((k) => { k.cyl(.44, .44, .035, '#a8683a', 0, -.01, 0, { seg: 26, s: [1, 1, .85] }).cyl(.17, .235, .26, '#b5743f', 0, .13, 0, { seg: 20 }).ball(.17, '#b5743f', 0, .25, 0, { s: [1, .35, 1] }).cyl(.238, .243, .06, '#4a2f20', 0, .05, 0, { seg: 20 }).add(DOD, '#ffd23f', { p: [0, .06, -.24], s: [.05, .05, .02] }); for (const q of [-1, 1]) k.rbox(.07, .12, .6, .03, '#a8683a', q * .4, .05, 0, { r: [0, 0, q * -.35] }); });
  if (hatId === 'explorateur') H((k) => { k.add(new Sph(1, 24, 12, 0, TAU, 0, Math.PI / 2), '#e8d8a8', { p: [0, 0, 0], s: [.28, .27, .3] }).cyl(.36, .4, .04, '#dcc890', 0, -.01, -.02, { seg: 26, s: [1, 1, 1.12] }).cyl(.284, .288, .05, '#8a5a34', 0, .04, 0, { seg: 24, s: [1, 1, 1.06] }).ball(.035, '#c9b070', 0, .28, 0).cyl(.07, .07, .06, '#4a4f66', 0, .12, -.29, { r: [Math.PI / 2, 0, 0], seg: 16 }).cyl(.055, .055, .07, '#fff6cf', 0, .12, -.3, { r: [Math.PI / 2, 0, 0], seg: 16, glow: 2.5 }); });
  if (hatId === 'couronne') H((k) => { k.add(cylGeoOpen(.22, .19, .15), '#ffc21f', { p: [0, .05, 0], glow: 2.5 }); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; k.add(CONE, '#ffc21f', { p: [Math.cos(a) * .2, .19, Math.sin(a) * .2], s: [.06, .16, .06], glow: 2.5 }).ball(.032, i % 2 ? '#ff4f7a' : '#35c8ff', Math.cos(a) * .215, .05, Math.sin(a) * .215, { glow: 2.5 }); } });
  let anim = null;
  if (hatId === 'cone') { // La fameuse collerette
    const g = new THREE.Group(); g.position.set(0, T ? .2 : .16, T ? -.02 : .02); g.rotation.x = -1.2; g.scale.setScalar(F ? 1.12 : T ? .82 : 1); head.add(g);
    const k = new Kit(), c = _gc.cone ||= new Cyl(.68, .27, .62, 30, 1, true); k.add(c, (x, y) => y > .27 ? col('#2fa8f0') : col('#f2f8ff'), { p: [0, .3, 0] }).add(torGeo(.68, .022, TAU, 32), '#2fa8f0', { p: [0, .61, 0], r: [Math.PI / 2, 0, 0] });
    g.add(k.mesh(MAT2, .5));
  }
  if (hatId === 'moustache') part(head, 0, X ? .245 : E ? .225 : T ? .155 : F ? .2 : .215, X ? -.675 : E ? -.775 : T ? -.79 : F ? -.7 : -.7, (k) => { for (const q of [-1, 1]) for (let i = 0; i < 16; i++) { const u = i / 15; k.ball(.068 * (1 - u * .72), '#f2b23a', q * (.045 + u * .25), -.02 - Math.sin(u * 2.6) * .05 + u ** 3 * .17, u * .09, { s: [1.1, 1, .8] }); } }).scale.setScalar(T ? .8 : 1);
  if (hatId === 'helice') {
    const g = H((k) => { k.add(new Sph(1, 28, 12, 0, TAU, 0, Math.PI / 2), (x, y, z) => col(['#e8343f', '#ffd23f', '#2f8fe0', '#5fae2e'][Math.floor((Math.atan2(z, x) / TAU + 1) * 8) % 4]), { p: [0, -.04, 0], s: [.3, .26, .3] }).cyl(.22, .22, .03, '#2f8fe0', 0, -.01, -.2, { seg: 20, s: [1, 1, 1.1] }).cyl(.018, .018, .16, '#5a5670', 0, .28, 0); });
    const h = part(g, 0, .36, 0, (k) => { for (const q of [-1, 1]) k.ball(.2, q > 0 ? '#ffd23f' : '#e8343f', q * .19, 0, 0, { s: [1, .1, .3], r: [q * .35, 0, 0] }); k.ball(.045, '#ffffff', 0, .01, 0); }); anim = (t) => { h.rotation.y = t * 15; };
  }
  if (hatId === 'hotdog') part(body, 0, .02, T ? .1 : .12, (k) => { const L = T ? 1.75 : 1.3; for (const q of [-1, 1]) k.add(limb(.17, .5), (x, y) => col(y > .1 ? '#f0b464' : '#d98c3a'), { p: [q * .32, .02, 0], r: [Math.PI / 2, 0, 0], s: [1, L, 1.55] }); for (let i = 0; i < 17; i++) { const u = i / 16 - .5; k.ball(.062, '#ffcf1f', Math.sin(i * 1.15) * .11, (F ? .37 : T ? .33 : .32) - u * u * .1, u * .72 * L, { s: [1.1, .8, 1.3] }); } }).scale.setScalar(F ? 1.08 : T ? .84 : 1);
  if (hatId === 'licorne') H((k) => {
    for (let i = 0; i < 9; i++) k.ball(.085 * (1 - i / 10.5), i % 2 ? '#fff6c8' : '#ffd23f', 0, .02 + i * .055, -.1 - i * .018, { s: [1, .62, 1], glow: 2.5 });
    const C = ['#ff5a6e', '#ff9a3c', '#ffd23f', '#5fe08a', '#4fc0ff', '#b07cff']; for (let i = 0; i < 6; i++) k.ball(.105, C[i], Math.sin(i * 2) * .035, -.02 - i * .085, .06 + i * .055 + (i < 3 ? 0 : (3 - i) * .03), { s: [.8, 1, 1.05] });
    for (const q of [-1, 1]) k.add(CONE, '#ffffff', { p: [q * .17, .05, .02], r: [0, 0, q * -.3], s: [.06, .17, .045] }).add(CONE, '#ff9ac0', { p: [q * .17, .04, -.02], r: [0, 0, q * -.3], s: [.035, .12, .03] });
  });
  if (hatId === 'ovni') {
    const g = new THREE.Group(); H(() => {}).add(g); part(g, 0, 0, 0, (k) => { k.ball(.4, '#aab4c8', 0, 0, 0, { s: [1, .24, 1] }).ball(.3, '#dfe6f2', 0, .05, 0, { s: [1, .2, 1] }).ball(.17, '#8ff0ff', 0, .1, 0, { glow: 2.5 }).ball(.075, '#6fdc4a', 0, .17, -.06, { s: [1, 1.2, 1], glow: 2.5 }); for (const q of [-1, 1]) k.ball(.022, '#17131c', q * .03, .2, -.128); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; k.ball(.036, ['#ff5a6e', '#ffd23f', '#5fe08a'][i % 3], Math.cos(a) * .355, -.02, Math.sin(a) * .355, { glow: 2.5 }); } });
    const f = new THREE.Mesh(_gc.rayon ||= new Cyl(.1, .3, .4, 20, 1, true), _gc.rayonM ||= new THREE.MeshBasicMaterial({ color: '#a8ffd0', transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false })); f.position.y = -.24; g.add(f);
    anim = (t) => { g.position.set(Math.sin(t * 1.7) * .05, .42 + Math.sin(t * 2.6) * .045, .02); g.rotation.set(Math.sin(t * 2.1) * .09, t * 1.6, Math.cos(t * 1.9) * .09); }; anim(0);
  }
  if (hatId === 'glace') H((k) => { k.ball(.27, '#5aa8e8', 0, .05, 0, { s: [1.05, .62, 1] }).cyl(.1, .12, .1, '#f4f6fa', 0, .23, 0, { seg: 16 }).cyl(.075, .075, .05, '#e8343f', 0, .3, 0, { seg: 16 }); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; k.ball(.032, '#ffffff', Math.cos(a) * .23, .1, Math.sin(a) * .22, { s: [1, 1, 1] }); } }).rotation.z = -.16;
  if (hatId === 'gamelle') H((k) => { k.cyl(.23, .33, .24, '#8a5ce0', 0, .06, 0, { seg: 24 }).add(torGeo(.33, .04), '#6a42b8', { p: [0, -.05, 0], r: [Math.PI / 2, 0, 0] }).ball(.045, '#fff3d8', -.05, .08, -.29).ball(.045, '#fff3d8', .05, .08, -.29).box(.1, .035, .03, '#fff3d8', 0, .065, -.29); for (const [x, z, c] of [[.12, .05, '#b5652e'], [-.1, .08, '#e09a4a'], [.02, -.1, '#b5652e']]) k.ball(.05, c, x, .2, z); }).rotation.z = .14;
  if (hatId === 'couvercle') H((k) => { k.cyl(.27, .36, .07, '#9aa3b2', 0, .02, 0, { seg: 26 }).cyl(.36, .36, .03, '#7d8696', 0, -.02, 0, { seg: 26 }).ball(.27, '#b4bcc9', 0, .05, 0, { s: [1, .26, 1] }).add(torGeo(.07, .02, Math.PI), '#5a6270', { p: [0, .11, 0] }); k.box(.05, .02, .26, '#ffd23f', .17, .1, -.05, { r: [0, .5, -.3] }); for (const q of [-.12, 0, .12]) k.ball(.05, '#ffe066', .2 + q * .5, .1 - Math.abs(q) * .2, -.05 + q, { s: [.7, .5, 1.3] }); }).rotation.x = .1;
  if (hatId === 'nuit') H((k) => { const f = (x, y, z) => Math.floor((y + x * .5 + 3) * 10) % 2 ? col('#ffffff') : col('#4f7fd8'); k.add(torGeo(.24, .06), '#ffffff', { r: [Math.PI / 2, 0, 0] }); for (const [x, y, z, q] of [[0, .08, 0, .235], [.03, .19, .03, .195], [.1, .28, .06, .155], [.2, .32, .09, .12], [.3, .29, .11, .095], [.37, .21, .12, .075]]) k.ball(q, f, x, y, z); k.ball(.085, '#ffd23f', .4, .1, .12, { glow: 1 }); });
  if (hatId === 'culotte') H((k) => { // Portée fièrement, une oreille dans chaque trou
    const c = (x, y, z) => { const u = ((x * 9) % 1 + 1) % 1 - .5, v = ((z * 9 + y * 5) % 1 + 1) % 1 - .5; return Math.hypot(u, v) < .24 ? col('#ff4f7a') : col('#ffffff'); };
    k.add(new Sph(1, 64, 40, 0, TAU, 0, Math.PI * .5), c, { p: [0, -.11, .02], s: [.375, .24, .36] }).add(torGeo(.365, .035, TAU, 36), '#ff4f7a', { p: [0, -.11, .02], r: [Math.PI / 2, 0, 0] });
    for (const q of [-1, 1]) k.add(torGeo(.11, .025, TAU, 20), '#ff4f7a', { p: [q * .29, -.01, .06], r: [0, Math.PI / 2, q * -.6] }); k.add(CONE, '#ff4f7a', { p: [-.045, -.09, -.37], r: [0, 0, -Math.PI / 2], s: [.04, .08, .03] }).add(CONE, '#ff4f7a', { p: [.045, -.09, -.37], r: [0, 0, Math.PI / 2], s: [.04, .08, .03] });
  });
  // ---------- Deuxième collection ----------
  const ech = F ? 1.08 : T ? .84 : 1, dos = F ? .37 : T ? .27 : .31;     // hauteur du dos selon la race
  if (hatId === 'passoire') H((k) => { k.add(new Sph(1, 26, 12, 0, TAU, 0, Math.PI / 2), (x, y, z) => { const a = Math.atan2(z, x) * 7, b = y * 42; return Math.sin(a) > .5 && Math.sin(b) > .1 ? col('#5a6270') : col('#d8dde8'); }, { p: [0, -.04, 0], s: [.32, .28, .32] }).add(torGeo(.33, .025), '#aab2c2', { p: [0, -.04, 0], r: [Math.PI / 2, 0, 0] }).cyl(.1, .13, .06, '#aab2c2', 0, .24, 0, { seg: 16 }); for (const q of [-1, 1]) k.add(torGeo(.08, .02), '#aab2c2', { p: [q * .39, -.03, 0], r: [Math.PI / 2, 0, 0] }); for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) k.ball(.022, '#ffe08a', .1 - i * .06 + Math.sin(j * 1.3) * .03, .2 - j * j * .012, -.2 - j * .035); }).rotation.z = .12;
  if (hatId === 'cartable') part(body, 0, dos, .1, (k) => { k.rbox(.44, .34, .42, .08, '#e8443f', 0, .17, .02).rbox(.38, .2, .1, .04, '#ffd23f', 0, .14, -.22).rbox(.46, .13, .46, .05, '#c9302c', 0, .3, .02).box(.06, .1, .03, '#ffffff', 0, .22, -.27); for (const q of [-1, 1]) k.add(torGeo(.34, .03, Math.PI, 16), '#c9302c', { p: [q * .14, -.03, 0], r: [0, Math.PI / 2, 0], s: [.75, .5, 1] }).cyl(.02, .02, .26, ['#2fa8f0', '#5fd08a'][q > 0 ? 0 : 1], q * .1, .42, .1, { r: [0, 0, q * -.2] }).add(CONE, '#ffe0b0', { p: [q * .126, .57, .1], s: [.02, .05, .02] }); }).scale.setScalar(ech);
  if (hatId === 'tutu') { const g = part(body, 0, 0, .24, (k) => { for (let r = 0; r < 3; r++) for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + r * .12; k.ball(.13, ['#ff9ecb', '#ffc2de', '#ff7fb8'][r], Math.cos(a) * (.42 + r * .05), Math.sin(a) * (.42 + r * .05), (r - 1) * .07, { s: [1, 1, .28], r: [Math.sin(a) * .5, -Math.cos(a) * .5, 0] }); } k.add(torGeo(.34, .045), '#ff5f9e', {}).ball(.07, '#ffffff', 0, .38, -.06); }); g.scale.setScalar(ech); const e0 = ech; anim = (t) => { g.scale.set(e0 * (1 + Math.sin(t * 9) * .05), e0 * (1 + Math.sin(t * 9 + 1) * .05), e0); }; }
  if (hatId === 'toque') H((k) => { k.cyl(.23, .22, .2, '#ffffff', 0, .06, 0, { seg: 22 }); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; k.ball(.15, i % 2 ? '#ffffff' : '#f0f3fa', Math.cos(a) * .16, .27, Math.sin(a) * .16); } k.ball(.18, '#ffffff', 0, .34, 0).cyl(.232, .232, .04, '#e8443f', 0, -.02, 0, { seg: 22 }); }).rotation.z = -.08;
  if (hatId === 'aileron') part(body, 0, dos - .03, .08, (k) => { for (let i = 0; i < 9; i++) k.ball(.17 - i * .013, i > 6 ? '#8fa8c4' : '#6f8cab', 0, .03 + i * .06, i * i * .0062, { s: [.36, .7, 1.45 - i * .06] }); k.add(torGeo(.35, .035, TAU, 26), '#2c3a5c', { p: [0, -.29, 0], s: [.93, 1, 1] }).ball(.05, '#ffd23f', 0, .06, -.2, { s: [1, .6, 1] }); }).scale.setScalar(ech);
  if (hatId === 'poule') { const g = H((k) => { k.add(torGeo(.2, .06), '#c98a3a', { r: [Math.PI / 2, 0, 0] }).ball(.21, '#ffffff', 0, .14, .03, { s: [1, .85, 1.25] }); for (const q of [-1, 1]) k.ball(.13, '#f0e6d8', q * .18, .16, .07, { s: [.4, .8, 1.2] }); for (let i = 0; i < 3; i++) k.ball(.09, i % 2 ? '#ffffff' : '#f0e6d8', (i - 1) * .06, .27, .28, { s: [.5, 1.4, .8], r: [-.5, 0, 0] }); }); const h = part(g, 0, .28, -.16, (k) => { k.ball(.095, '#ffffff', 0, .02, 0, { s: [1, 1.5, 1] }).ball(.09, '#ffffff', 0, .13, -.02).add(CONE, '#ffb52e', { p: [0, .12, -.14], r: [-Math.PI / 2, 0, 0], s: [.035, .1, .03] }).ball(.035, '#e8343f', 0, .05, -.1, { s: [.7, 1.4, .7] }); for (let i = 0; i < 3; i++) k.ball(.038, '#e8343f', 0, .22 + (i === 1 ? .02 : 0), -.05 + i * .045); for (const q of [-1, 1]) k.ball(.018, '#17131c', q * .07, .15, -.06); }); anim = (t) => { const u = t * 3.2 % 1; h.position.z = -.16 - (u < .25 ? Math.sin(u * 4 * Math.PI) * .07 : 0); h.rotation.y = Math.sin(Math.floor(t * 1.1) * 2.4) * .5; }; }
  if (hatId === 'tuba') part(head, 0, F ? .4 : T ? .36 : .39, F ? -.56 : T ? -.4 : -.47, (k) => { k.rbox(.56, .24, .08, .07, '#ffb52e', 0, 0, 0).rbox(.47, .16, .09, .05, '#8fe8ff', 0, 0, -.01, { glow: 1.2 }).box(.035, .17, .1, '#ffb52e', 0, 0, -.01); for (const q of [-1, 1]) k.box(.03, .06, .42, '#ff7a2b', q * .3, .01, .2, { r: [0, q * .16, 0] }); k.cyl(.035, .035, .5, '#ff7a2b', .36, .05, .1, { r: [.15, 0, 0] }).cyl(.037, .037, .12, '#e8343f', .36, .355, .146, { r: [.15, 0, 0] }).ball(.037, '#e8343f', .36, .415, .155); }).scale.setScalar(T ? .84 : 1);
  if (hatId === 'disco') H((k) => { const C = ['#ff5fb0', '#ffd23f', '#5fe0ff', '#b07cff']; for (let i = 0; i < 34; i++) { const y = 1 - 1.45 * (i + .5) / 34, r = Math.sqrt(1 - y * y), a = i * 2.4; if (Math.sin(a) * r < -.55 && y < .25) continue; k.ball(.115, i % 2 ? '#3a2438' : '#50304a', Math.cos(a) * r * .33, .06 + y * .3, .05 + Math.sin(a) * r * .31); } for (let i = 0; i < 4; i++) k.add(DOD, C[i], { p: [(i - 1.5) * .17, .2 + (i % 2) * .1, -.22], s: .035, glow: 2.5 }); k.add(torGeo(.3, .03, Math.PI, 18), '#ff4f9a', { p: [0, .02, -.04], glow: 1.2 }); });
  if (hatId === 'bain') H((k) => { for (let i = 0; i < 26; i++) { const a = i * 2.4, q = .06 + Math.sqrt(i / 26) * .27; k.ball(.09 + (i % 4) * .015, i % 3 ? '#ffffff' : '#dff2ff', Math.cos(a) * q, .1 - q * q * 1.1 + (i % 3) * .02, Math.sin(a) * q); } k.ball(.11, '#ffd23f', .02, .25, 0, { s: [1, .75, 1.25] }).ball(.075, '#ffd23f', .02, .36, -.06).add(CONE, '#ff8a2b', { p: [.02, .35, -.15], r: [-Math.PI / 2, 0, 0], s: [.035, .07, .02] }); for (const q of [-1, 1]) k.ball(.012, '#17131c', .02 + q * .03, .385, -.12); for (const [x, y, z] of [[.3, .22, .1], [-.28, .28, -.05], [-.1, .42, .12]]) k.ball(.05, '#bfe8ff', x, y, z, { glow: 1 }); });
  if (hatId === 'gateau') { const f = []; const g = H((k) => { k.cyl(.34, .34, .03, '#ffffff', 0, -.02, 0, { seg: 26 }).cyl(.27, .27, .16, '#ffd9a0', 0, .07, 0, { seg: 24 }).cyl(.28, .28, .06, '#ff7fb8', 0, .16, 0, { seg: 24 }).cyl(.17, .17, .13, '#ffd9a0', 0, .25, 0, { seg: 20 }).cyl(.18, .18, .05, '#ffffff', 0, .33, 0, { seg: 20 }); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; k.ball(.045, '#ff7fb8', Math.cos(a) * .27, .12 - (i % 3) * .02, Math.sin(a) * .27, { s: [1, 1.5, 1] }).ball(.028, ['#5fe0ff', '#ffd23f', '#e8343f'][i % 3], Math.cos(a) * .23, .2, Math.sin(a) * .23); } for (let i = 0; i < 3; i++) k.cyl(.018, .018, .15, ['#5fe0ff', '#ffd23f', '#5fe08a'][i], (i - 1) * .1, .42, i === 1 ? -.05 : .04, { seg: 8 }); }); for (let i = 0; i < 3; i++) f.push(part(g, (i - 1) * .1, .53, i === 1 ? -.05 : .04, (k) => k.ball(.028, '#ffb52e', 0, 0, 0, { s: [1, 1.7, 1], glow: 2.5 }))); anim = (t) => f.forEach((m, i) => m.scale.set(1, 1 + Math.sin(t * 17 + i * 2) * .3, 1)); }
  if (hatId === 'abeille') { const W = []; H((k) => { for (const q of [-1, 1]) for (let i = 0; i < 6; i++) k.ball(i === 5 ? .06 : .02, i === 5 ? '#ffd23f' : '#2a2436', q * (.08 + i * .03), .02 + i * .055, -.04 - i * .012); }); part(body, 0, 0, .1, (k) => { for (let i = 0; i < 4; i++) k.add(torGeo([.36, .345, .32, .3][i], .065, TAU, 26), i % 2 ? '#2a2436' : '#ffd23f', { p: [0, .02, -.16 + i * .15] }); }).scale.setScalar(ech); for (const q of [-1, 1]) W.push([q, part(body, q * .1, dos, .02, (k) => k.ball(.26, '#e6f8ff', q * .24, .1, .06, { s: [1.05, .07, .6], glow: .8 }).ball(.17, '#cfeeff', q * .19, .06, .27, { s: [1, .07, .6], glow: .8 }))]); anim = (t) => W.forEach(([q, w]) => { w.rotation.z = q * (.45 + Math.sin(t * 34) * .3); }); }
  if (hatId === 'viking') H((k) => { k.add(new Sph(1, 24, 12, 0, TAU, 0, Math.PI / 2), '#aab4c4', { p: [0, -.05, 0], s: [.32, .3, .32] }).add(torGeo(.31, .04), '#c98a3a', { p: [0, -.04, 0], r: [Math.PI / 2, 0, 0] }).add(torGeo(.31, .03, Math.PI, 18), '#c98a3a', { p: [0, -.04, 0], r: [0, Math.PI / 2, 0], s: [1, .95, 1] }); for (const q of [-1, 1]) for (let i = 0; i < 14; i++) k.ball(.088 - i * .0055, i > 10 ? '#8a5a34' : '#fff3dc', q * (.29 + Math.sin(i * .15) * .22), .04 + i * i * .0022, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; k.ball(.022, '#ffd23f', Math.cos(a) * .34, -.04, Math.sin(a) * .34); } });
  if (hatId === 'criniere') part(head, 0, F ? .34 : T ? .28 : .3, F ? .02 : T ? 0 : -.02, (k) => { for (let r = 0; r < 2; r++) for (let i = 0; i < 17; i++) { const a = i / 17 * TAU + r * .18, q = r ? .43 : .36; k.add(CONE, ['#d9641f', '#f2953a', '#b8481a'][(i + r) % 3], { p: [Math.cos(a) * q, Math.sin(a) * q, r * .1], r: [0, 0, a - Math.PI / 2], s: [.1, .3, .1], flat: true }); } }).scale.setScalar(F ? 1.12 : T ? .78 : 1);
  if (hatId === 'pieuvre') { const L = []; const g = H((k) => { k.ball(.27, '#ff6f9e', 0, .2, .02, { s: [1, 1.05, 1] }).ball(.05, '#ffb0cc', -.12, .36, -.08).ball(.035, '#ffb0cc', .12, .38, -.06).ball(.03, '#7a1f45', 0, .1, -.255); for (const q of [-1, 1]) k.ball(.07, '#ffffff', q * .1, .2, -.22).ball(.035, '#17131c', q * .1, .19, -.28); }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .39, p = part(g, Math.cos(a) * .2, .04, Math.sin(a) * .2, (k) => { for (let j = 0; j < 6; j++) k.ball(.066 - j * .007, j % 2 ? '#ff8ab4' : '#ff6f9e', .05 + j * .045, -.02 - Math.sin(j * .75) * .1, 0); }); p.rotation.y = -a; L.push(p); } anim = (t) => L.forEach((p, i) => { p.rotation.z = Math.sin(t * 4 + i * 1.7) * .22 - .1; }); }
  if (hatId === 'tortue') part(body, 0, dos - .14, .12, (k) => { k.add(new Sph(1, 34, 18, 0, TAU, 0, Math.PI / 2), (x, y, z) => { const u = Math.abs(Math.sin(x * 11 + (Math.floor(z * 5 + 9) % 2) * 1.57)), v = Math.abs(Math.sin(z * 15.7)); return u < .18 || v < .2 ? col('#2f6f3a') : col('#5fae4a'); }, { s: [.46, .42, .62] }).add(torGeo(.46, .06, TAU, 30), '#e8d08a', { r: [Math.PI / 2, 0, 0], s: [1, 1.34, 1] }); }).scale.setScalar(ech);
  if (hatId === 'papillon') { const W = []; for (const q of [-1, 1]) W.push([q, part(body, q * .05, dos + .02, 0, (k) => { k.ball(.34, '#ff8a2b', q * .36, .2, -.12, { s: [1, .06, .95], glow: .7 }).ball(.23, '#ffd23f', q * .36, .215, -.12, { s: [1, .06, .95], glow: 1 }).ball(.25, '#ff5f7a', q * .27, .1, .3, { s: [1, .07, .95], glow: .7 }).ball(.12, '#ffd23f', q * .29, .115, .32, { s: [1, .08, 1], glow: 1 }).ball(.07, '#4fc0ff', q * .5, .23, -.22, { s: [1, .1, 1], glow: 1.6 }); for (let i = 0; i < 5; i++) k.ball(.035, '#3a2438', q * (.3 + Math.sin(i * .6 + .3) * .38), .2, -.42 + i * .13, { s: [1, .5, 1] }); })]); H((k) => { for (const q of [-1, 1]) for (let i = 0; i < 5; i++) k.ball(i === 4 ? .045 : .016, i === 4 ? '#ff5f7a' : '#3a2438', q * (.06 + i * .035), .02 + i * .06, -.05); }); anim = (t) => W.forEach(([q, w]) => { w.rotation.z = q * (.35 + Math.sin(t * 7) * .55); }); }
  if (hatId === 'samourai') H((k) => { const r = '#c9302c', n = '#2a2a3a'; k.add(new Sph(1, 26, 12, 0, TAU, 0, Math.PI / 2), n, { p: [0, -.04, 0], s: [.32, .32, .33] }); for (let i = 0; i < 3; i++) k.add(torGeo(.36 + i * .06, .045, Math.PI * 1.25, 22), i % 2 ? r : n, { p: [0, -.05 - i * .07, .03], r: [Math.PI / 2, 0, -Math.PI * .125 + Math.PI], s: [1, 1, .8] }); for (const q of [-1, 1]) for (let i = 0; i < 14; i++) k.ball(.05 - i * .0022, '#ffc93a', q * (.05 + Math.sin(i * .165) * .26), .1 + i * .034, -.3 + i * .0045, { s: [1, 1.2, .4], glow: 1.4 }); k.cyl(.08, .08, .04, '#ffc93a', 0, .1, -.32, { r: [Math.PI / 2, 0, 0], seg: 18, glow: 1.4 }).ball(.05, r, 0, .1, -.35, { s: [1, 1, .4] }).ball(.05, '#ffc93a', 0, .3, 0); });
  if (hatId === 'dragon') { const W = []; for (const q of [-1, 1]) W.push([q, part(body, q * .12, dos, .02, (k) => { for (let i = 0; i < 9; i++) k.ball(.055 - i * .002, '#2f8a5a', q * (.04 + i * .09), .05 + Math.sin(i * .36) * .26, -.1 - Math.sin(i * .4) * .08); k.add(CONE, '#fff3dc', { p: [q * .78, .19, -.16], r: [0, 0, q * -1], s: [.04, .16, .04] }); for (let i = 0; i < 5; i++) k.ball(.27, i % 2 ? '#8ff0b0' : '#5fcf8a', q * (.12 + i * .145), .06 + Math.sin(i * .62) * .2, .14 - i * .02, { s: [.36, .09, 1.15 - i * .1], glow: .5 }); })]); part(body, 0, dos, 0, (k) => { for (let i = 0; i < 6; i++) k.add(CONE, i % 2 ? '#ffb52e' : '#ff7a2b', { p: [0, .06 - Math.abs(i - 2.5) * .012, -.3 + i * .16], s: [.05, .19 - Math.abs(i - 2) * .02, .09] }); }); H((k) => { for (const q of [-1, 1]) for (let i = 0; i < 6; i++) k.ball(.055 - i * .006, i % 2 ? '#fff3dc' : '#f0d8a0', q * (.13 + i * .012), .02 + i * .055, .02 + i * i * .009); for (let i = 0; i < 3; i++) k.add(CONE, '#ff7a2b', { p: [0, .05 - i * .02, .02 + i * .13], s: [.05, .17, .07] }); }); anim = (t) => W.forEach(([q, w]) => { w.rotation.z = q * (.25 + Math.sin(t * 6) * .4); }); }
  if (hatId === 'fusee') { const g = part(body, 0, dos, .08, (k) => { for (const q of [-1, 1]) k.cyl(.12, .12, .5, '#f4f6fc', q * .15, .14, .02, { r: [Math.PI / 2, 0, 0], seg: 18 }).ball(.12, '#e8443f', q * .15, .14, -.23, { s: [1, 1, 1.5] }).cyl(.08, .12, .1, '#4a4f66', q * .15, .14, .31, { r: [-Math.PI / 2, 0, 0], seg: 16 }).cyl(.122, .122, .07, '#ffb52e', q * .15, .14, -.08, { r: [Math.PI / 2, 0, 0], seg: 18 }).add(CONE, '#e8443f', { p: [q * .31, .14, .2], r: [Math.PI / 2, 0, 0], s: [.09, .26, .025] }); k.box(.36, .05, .24, '#2456a8', 0, .06, 0).ball(.05, '#5fe0ff', 0, .22, -.02, { glow: 2.5 }).add(torGeo(.35, .03, TAU, 26), '#4a2f20', { p: [0, -.3, -.02], s: [.93, 1, 1] }); }); g.scale.setScalar(ech); const f = [-1, 1].map((q) => part(g, q * .15, .14, .36, (k) => k.ball(.09, '#ff7a2b', 0, 0, .12, { s: [1, 1, 2.2], glow: 2.5 }).ball(.055, '#ffe27a', 0, 0, .07, { s: [1, 1, 2.2], glow: 2.5 }))); anim = (t) => f.forEach((m, i) => m.scale.set(1, 1, .8 + Math.sin(t * 31 + i * 2) * .25 + Math.sin(t * 13) * .15)); }
  // Exploits
  if (hatId === 'ressort') { const g = new THREE.Group(); H((k) => k.cyl(.2, .22, .05, '#4a4f66', 0, 0, 0, { seg: 20 })).add(g); part(g, 0, 0, 0, (k) => { for (let i = 0; i < 40; i++) { const a = i * .55; k.ball(.024, '#c9ccd8', Math.cos(a) * .11, .04 + i * .0095, Math.sin(a) * .11); } k.ball(.12, '#ffd23f', 0, .52, 0); yeux(k.push(0, .54, 0, Math.PI), 0, 0, .1, .045, .035).pop(); }); anim = (t) => { g.scale.y = 1 + Math.sin(t * 11) * .16; g.rotation.z = Math.sin(t * 5) * .14; }; }
  if (hatId === 'souris') { const g = H((k) => { const c = '#a8adc4'; k.ball(.16, c, 0, .1, .04, { s: [.9, .8, 1.35] }).ball(.11, c, 0, .17, -.15).ball(.022, '#ff7f9a', 0, .16, -.26); for (const q of [-1, 1]) k.ball(.075, '#ffb0c0', q * .09, .27, -.12, { s: [1, 1, .35] }).ball(.02, '#17131c', q * .05, .2, -.235); k.ball(.05, '#ffd23f', 0, .1, -.22, { s: [1.4, .8, .6] }); }); const q = part(g, 0, .08, .24, (k) => { for (let i = 0; i < 7; i++) k.ball(.022, '#ff9ab0', 0, Math.sin(i * .5) * .08, i * .045); }); anim = (t) => { q.rotation.y = Math.sin(t * 6) * .6; }; }
  if (hatId === 'masque') part(head, 0, F ? .4 : T ? .36 : .39, F ? -.55 : T ? -.39 : -.46, (k) => { k.rbox(.58, .17, .07, .05, '#17142b', 0, 0, 0); for (const q of [-1, 1]) k.ball(.075, '#ffffff', q * .15, 0, -.03, { s: [1, .75, .4] }).ball(.032, '#17131c', q * .14, 0, -.06).box(.05, .13, .34, '#17142b', q * .29, 0, .17, { r: [0, q * .1, 0] }); k.box(.1, .26, .03, '#17142b', .34, -.08, .36, { r: [.2, 0, .5] }); }).scale.setScalar(T ? .84 : 1);
  if (hatId === 'lapin') {
    const O = [-1, 1].map((q) => { const g = part(H(() => {}), q * .13, -.06, 0, (k) => k.ball(.12, '#ffffff', 0, .34, 0, { s: [.85, 2.9, .5], glow: .8 }).ball(.08, '#ffb3c7', 0, .33, -.045, { s: [.8, 3, .4], glow: .8 })); return [q, g]; });
    const W = [-1, 1].map((q) => [q, part(body, q * .12, dos, -.02, (k) => { for (let i = 0; i < 5; i++) k.ball(.15 - i * .014, i % 2 ? '#dff1ff' : '#ffffff', q * (.06 + i * .1), .05 + i * .05, .02 + i * .05, { s: [1, .45, 1.5], glow: .8 }); })]);
    anim = (t) => { O.forEach(([q, g], i) => { g.rotation.z = q * -.16 + Math.sin(t * 3 + i) * .06; g.rotation.x = .12 + Math.sin(t * 5 + i * 2) * .1; }); W.forEach(([q, w]) => { w.rotation.z = q * (.2 + Math.sin(t * 11) * .35); }); }; anim(0);
  }
  if (hatId === 'aureole') { const g = new THREE.Group(); H(() => {}).add(g); part(g, 0, 0, 0, (k) => k.add(torGeo(.24, .04, TAU, 28), '#ffe27a', { r: [Math.PI / 2, 0, 0], glow: 2.5 })); anim = (t) => { g.position.y = .2 + Math.sin(t * 2.4) * .03; g.rotation.x = Math.sin(t * 1.7) * .12; }; anim(0); const W = [-1, 1].map((q) => [q, part(body, q * .1, dos, -.02, (k) => { for (let i = 0; i < 4; i++) k.ball(.12 - i * .014, i % 2 ? '#eaf6ff' : '#ffffff', q * (.08 + i * .09), .04 + i * .05, .02 + i * .05, { s: [1, .4, 1.5] }); })]); const a0 = anim; anim = (t) => { a0(t); W.forEach(([q, w]) => { w.rotation.z = q * (.2 + Math.sin(t * 8) * .3); }); }; }
  // Récompenses de l'album
  if (hatId === 'sieste') { part(head, 0, F ? .4 : T ? .36 : .39, F ? -.55 : T ? -.39 : -.46, (k) => { k.rbox(.58, .23, .08, .08, '#7a5ce0', 0, 0, 0); for (const q of [-1, 1]) { for (let i = 0; i < 5; i++) k.ball(.014, '#ffffff', q * .14 + (i - 2) * .032, -.02 + (i - 2) ** 2 * .009, -.045); k.box(.04, .07, .4, '#5a3fc0', q * .3, 0, .2, { r: [0, q * .12, 0] }); } }).scale.setScalar(T ? .84 : 1); const Z = [0, 1, 2].map((i) => part(head, .3, .7, 0, (k) => k.box(.13, .03, .03, '#ffffff', 0, .06, 0, { glow: 2.5 }).box(.13, .03, .03, '#ffffff', 0, -.06, 0, { glow: 2.5 }).box(.16, .03, .03, '#ffffff', 0, 0, 0, { r: [0, 0, -.75], glow: 2.5 }))); anim = (t) => Z.forEach((z, i) => { const u = (t * .45 + i / 3) % 1; z.position.set(.22 + u * .28, .6 + u * .6, .02); z.scale.setScalar(Math.sin(u * Math.PI) * 1.05 + .001); }); anim(.4); }
  if (hatId === 'pharaon') part(head, 0, F ? .34 : T ? .28 : .3, T ? -.02 : -.03, (k) => { const O = '#ffc93a', L = '#2456a8'; k.add(new Sph(1, 44, 18, 0, TAU, 0, Math.PI * .5), (x, y, z) => Math.floor((Math.atan2(x, z) + 9) * 4.5) % 2 ? col(O) : col(L), { p: [0, .0, .04], s: [.47, .47, .44] }).add(torGeo(.46, .045, Math.PI, 26), O, { p: [0, .02, -.1], r: [-.25, 0, 0] }); for (const q of [-1, 1]) for (let i = 0; i < 7; i++) k.rbox(.19 + i * .008, .085, .32 - i * .012, .03, i % 2 ? L : O, q * (.45 + i * .012), .02 - i * .08, .1 - i * .006); for (let i = 0; i < 4; i++) k.rbox(.5 - i * .07, .085, .12, .03, i % 2 ? O : L, 0, -.02 - i * .08, .46); for (let i = 0; i < 6; i++) k.ball(.045 - i * .003, i % 2 ? '#1f9a8a' : O, 0, .42 + i * .035, -.24 - Math.sin(i * .6) * .08); k.ball(.018, '#e8343f', .025, .6, -.34).ball(.018, '#e8343f', -.025, .6, -.34); }).scale.setScalar(F ? 1.12 : T ? .8 : 1);
  if (hatId === 'astronaute') { part(head, 0, F ? .3 : T ? .26 : .29, T ? -.2 : -.18, (k) => { k.add(torGeo(.44, .07, TAU, 30), '#f4f6fc', { p: [0, -.24, .1], r: [Math.PI / 2 - .3, 0, 0] }); for (const q of [-1, 1]) k.cyl(.11, .11, .1, '#e8443f', q * .5, .02, .06, { r: [0, 0, Math.PI / 2], seg: 16 }); k.cyl(.02, .02, .28, '#c9ccd8', .5, .22, .06, { seg: 8 }).ball(.05, '#ff5a5a', .5, .38, .06, { glow: 2.5 }); }).scale.setScalar(F ? 1.1 : T ? .92 : 1); const v = new THREE.Mesh(_gc.bocal ||= new Sph(1, 28, 20), _gc.bocalM ||= new THREE.MeshBasicMaterial({ color: '#bfeaff', transparent: true, opacity: .24, depthWrite: false })); v.position.set(0, F ? .36 : T ? .27 : .34, T ? -.36 : F ? -.24 : -.28); v.scale.set(.56, .53, T ? .66 : .66); head.add(v); part(body, 0, dos, .12, (k) => k.rbox(.4, .28, .36, .08, '#f4f6fc', 0, .13, 0).box(.12, .06, .03, '#e8443f', -.08, .2, -.19).ball(.03, '#5fe08a', .1, .2, -.19, { glow: 2.5 })).scale.setScalar(ech); }
  if (hatId === 'scaphandre') { // Vieux casque de plongée : cuivre, hublots boulonnés, et un poisson qui tourne dedans
    const Y = F ? .36 : T ? .27 : .34, Z = T ? -.36 : F ? -.24 : -.28, C = '#d9823f', L = '#f2b25a', O = '#a85a2a', o = { glow: .45 }, e = F ? 1.08 : T ? .95 : 1, w = [.57 * e, .55 * e, (T ? .68 : .64) * e];
    const g = part(head, 0, Y, Z, (k) => {
      // Coque ouverte devant et derrière
      const coque = new Sph(1, 34, 16, 0, TAU, .82, Math.PI - 1.42);
      k.add(coque, (x, y, z) => Math.abs(Math.sin(Math.atan2(x, y) * 3)) < .07 ? col(O) : col(C), { r: [-Math.PI / 2, 0, 0], s: 1.03, ...o }).cyl(.2, .27, .14, L, 0, 1.05, 0, { seg: 16, ...o }).add(torGeo(.13, .035, TAU, 14), O, { p: [0, 1.2, 0], ...o });
      const hublot = (r, z, n, d) => { k.add(torGeo(r, .085, TAU, 32), L, { p: [0, 0, z], ...o }); for (let i = 0; i < n; i++) { const a = i / n * TAU; k.add(SPHL, O, { p: [Math.cos(a) * r, Math.sin(a) * r, z + d * .08], s: .045, ...o }); } };
      hublot(.76, -.72, 12, -1); hublot(.58, .86, 10, 1);
      for (const q of [-1, 1]) k.add(torGeo(.27, .07, TAU, 20), L, { p: [q * 1.02, .05, 0], r: [0, Math.PI / 2, 0], ...o }).cyl(.25, .25, .05, '#7fdcf5', q * 1.02, .05, 0, { r: [0, 0, Math.PI / 2], seg: 18, glow: 1 });
      k.add(torGeo(.66, .12, TAU, 28), L, { p: [0, -.84, .1], r: [Math.PI / 2, 0, 0], ...o }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; k.add(SPHL, O, { p: [Math.cos(a) * .7, -.74, .1 + Math.sin(a) * .7], s: .05, ...o }); }
    }); g.scale.set(...w); g.traverse((m) => { if (m.isMesh) m.material = MAT2; });
    const v = new THREE.Mesh(_gc.bocal ||= new Sph(1, 28, 20), _gc.bocalM ||= new THREE.MeshBasicMaterial({ color: '#bfeaff', transparent: true, opacity: .24, depthWrite: false })); v.scale.setScalar(.97); g.add(v);
    const ronde = new THREE.Group(); g.add(ronde); const p = part(ronde, .84, 0, 0, (k) => { const r = { glow: 2 }; k.add(new Sph(1, 12, 8), (x, y, z) => Math.sin(z * 34) > .3 ? col('#ffffff') : col('#ff6a2a'), { s: [.06, .11, .17], ...r }); for (const q of [-1, 1]) k.add(SPHL, '#ff8a3a', { p: [0, q * .06, .2], s: [.025, .09, .06], r: [q * -.6, 0, 0], ...r }).add(SPHL, '#17131c', { p: [q * .055, .03, -.1], s: .024 }); });
    part(body, 0, dos - .05, .24, (k) => { k.add(capGeo(.13, .26), C, { p: [0, .15, 0], r: [Math.PI / 2, 0, 0], ...o }).cyl(.05, .05, .08, L, 0, .15, .3, { r: [Math.PI / 2, 0, 0], seg: 10, ...o }); for (const z of [-.12, .12]) k.add(torGeo(.135, .022, TAU, 18), L, { p: [0, .15, z], ...o }); for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI; k.add(SPHL, '#3a3f58', { p: [.14, .16 + Math.sin(a) * .13, -.14 - i * .035], s: .035 }); } }).scale.setScalar(ech);
    const avant = anim; anim = (t) => { avant?.(t); ronde.rotation.y = t * 1.5; p.position.y = .12 + Math.sin(t * 2.3) * .2; p.rotation.y = Math.sin(t * 15) * .25; }; anim(0);
  }
  if (hatId === 'fantome') { part(head, 0, F ? .34 : T ? .28 : .3, T ? -.08 : -.1, (k) => { const c = '#fbf9ff'; k.add(new Sph(1, 34, 18, 0, TAU, 0, Math.PI * .5), c, { p: [0, .02, .02], s: [.44, .44, .42], glow: .7 }); for (let i = 0; i < 13; i++) { const a = -.45 + i / 12 * (Math.PI + .9); k.ball(.13, i % 2 ? c : '#ece6fa', Math.cos(a) * .42, -.1 - (i % 2) * .05, Math.sin(a) * .4 + .02, { s: [.8, 1.7, .8], glow: .7 }); } for (const q of [-1, 1]) k.ball(.055, '#2a2445', q * .14, .3, -.3, { s: [1, 1.5, .5] }); k.ball(.045, '#2a2445', 0, .2, -.385, { s: [1.3, 1, .4] }); }).scale.setScalar(F ? 1.1 : T ? .8 : 1); }
  if (hatId === 'planetes') { const g = new THREE.Group(); H(() => {}).add(g); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU; part(g, Math.cos(a) * .5, .12, Math.sin(a) * .5, (k) => i % 2 ? k.add(limb(.05, .15), '#c9502f', { r: [0, 0, 1.2], glow: 1 }) : k.ball(.085, i ? '#8a9cff' : '#ff9a4a', 0, 0, 0, { glow: 1.4 }).add(torGeo(.13, .014, TAU, 18), '#ffe27a', { r: [1.2, .3, 0], glow: 2.5 })); } part(g, 0, .2, 0, (k) => osObjet(k.push(0, 0, 0, 0, .55), '#ffc21f', { glow: 2.5 }).pop()); anim = (t) => { g.rotation.y = t * 1.5; g.rotation.x = Math.sin(t) * .12; }; }
  if (hatId === 'cornet') H((k) => { const g = '#ff9dc0'; k.add(new Cyl(.012, .25, .62, 40, 18), (x, y, z) => { const a = Math.atan2(z, x) * 2.5; return Math.abs(Math.sin(a + y * 12)) < .34 || Math.abs(Math.sin(a - y * 12)) < .34 ? col('#b8742c') : col('#eab264'); }, { p: [0, .46, .02] }).ball(.34, g, 0, .06, .02, { s: [1.05, .5, 1.05] }); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; k.ball(.075, g, Math.cos(a) * .3, -.03 - (i % 3) * .05, .02 + Math.sin(a) * .3, { s: [1, 1.7, 1] }); } for (let i = 0; i < 9; i++) { const a = i * 2.4 + .3; k.box(.085, .03, .03, ['#ffd23f', '#35c8e8', '#ffffff', '#8a5ce0'][i % 4], Math.cos(a) * .29, .15, .02 + Math.sin(a) * .29, { r: [0, a, .5] }); } }).rotation.z = -.17;
  if (hatId === 'abatjour') H((k) => { const o = { glow: 1.4 }; k.add(new Cyl(.2, .42, .42, 30, 1), (x, y, z) => Math.abs(Math.sin(Math.atan2(z, x) * 6)) < .2 ? col('#e8a83a') : col('#ffe6a8'), { p: [0, .16, .02], ...o }).add(torGeo(.42, .03, TAU, 30), '#d8505a', { p: [0, -.05, .02], r: [Math.PI / 2, 0, 0] }).add(torGeo(.2, .025, TAU, 24), '#d8505a', { p: [0, .37, .02], r: [Math.PI / 2, 0, 0] }).ball(.05, '#ffc93a', 0, .42, .02, { glow: 2.4 }); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; k.ball(.032, '#d8505a', Math.cos(a) * .42, -.11, .02 + Math.sin(a) * .42, { s: [1, 1.6, 1] }); } });
  if (hatId === 'stego') { part(body, 0, dos, .06, (k) => { for (let i = 0; i < 6; i++) { const z = -.34 + i * .16, h = [.2, .32, .4, .38, .28, .18][i]; for (const q of [-1, 1]) k.push(q * .075, 0, z + (q > 0 ? .08 : 0), 0, 1, 0, q * -.28).add(DOD, '#ff8a3a', { p: [0, h * .55, 0], s: [.035, h * .75, h * .5], glow: .5 }).add(DOD, '#ffc52e', { p: [q * .012, h * .5, 0], s: [.033, h * .5, h * .32], glow: .7 }).pop(); } }).scale.setScalar(ech); H((k) => { for (const q of [-1, 1]) k.add(DOD, '#ff8a3a', { p: [q * .06, .08, .02], s: [.03, .15, .1], r: [0, 0, q * -.3], glow: .5 }); }); }
  if (hatId === 'heaume') H((k) => { const c = '#c0cade', d = '#8a94b0'; k.add(new Sph(1, 28, 14, 0, TAU, 0, Math.PI / 2), c, { p: [0, -.06, .02], s: [.33, .32, .34] }).add(torGeo(.325, .035, TAU, 28), '#ffc93a', { p: [0, -.06, .02], r: [Math.PI / 2, 0, 0], s: [1, 1.03, 1] }).add(torGeo(.32, .025, Math.PI, 20), '#ffc93a', { p: [0, -.06, .02], r: [0, Math.PI / 2, 0], s: [1.04, 1, 1] }); k.push(0, .14, -.2, 0, 1, .5); k.add(new Sph(1, 22, 8, Math.PI, Math.PI, .7, .85), d, { p: [0, -.02, .12], s: [.35, .3, .35] }); k.pop(); for (let i = 0; i < 5; i++) k.box(.03, .1, .02, '#2a2f44', (i - 2) * .07, .15, -.28 + Math.abs(i - 2) * .015, { r: [.6, 0, 0] }); for (const q of [-1, 1]) k.cyl(.05, .05, .04, '#ffc93a', q * .33, .02, 0, { r: [0, 0, Math.PI / 2], seg: 12 }); for (let i = 0; i < 9; i++) k.ball(.1 - i * .004, i % 2 ? '#ff4a55' : '#d8303f', 0, .32 + Math.sin(i * .42) * .16, .02 + i * .062, { s: [.75, 1.15, 1] }); });
  if (hatId === 'cigale') { let A = []; const g = H((k) => { const p = '#f3d88f'; k.cyl(.5, .5, .035, p, 0, -.01, .02, { seg: 30 }).add(torGeo(.5, .022, TAU, 30), '#dcb85f', { p: [0, -.01, .02], r: [Math.PI / 2, 0, 0] }).cyl(.22, .27, .2, p, 0, .1, .02, { seg: 24 }).ball(.22, p, 0, .2, .02, { s: [1, .35, 1] }).cyl(.272, .28, .07, '#8a5ce0', 0, .05, .02, { seg: 24 }); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) k.ball(.03, j % 2 ? '#8a4fe8' : '#b08aff', .25 + i * .03, .08 + j * .045, -.06 + i * .07); k.push(-.08, .3, -.04, .4); k.ball(.07, '#7a8a4a', 0, 0, .04, { s: [1, .8, 1.9] }).ball(.075, '#5f6f3a', 0, .02, -.1, { s: [1.25, .85, .8] }); for (const q of [-1, 1]) k.ball(.03, '#ff4a4a', q * .08, .04, -.13, { glow: 2 }); k.pop(); }); for (const q of [-1, 1]) A.push([q, part(g, -.08 + q * .03, .36, -.04, (k) => k.ball(.12, '#f0fae0', q * .08, 0, .12, { s: [.5, .08, 1.5], r: [0, q * .3, 0], glow: 1.8 }))]); anim = (t) => { const v = Math.sin(t * 1.3) > .2 ? Math.sin(t * 46) * .3 : 0; for (const [q, m] of A) m.rotation.z = q * (.25 + v); }; anim(0); }
  if (hatId === 'pixels') { part(head, 0, X || F ? .39 : E ? .37 : T ? .315 : .38, X ? -.53 : E ? -.6 : T ? -.47 : -.55, (k) => { k.push(0, -.11, 0); pix(k, ['aaaaaaaaaaaaaaa', '.abbaaa.abbaaa.', '.aabbaa.aabbaa.', '..aaaa...aaaa..'], { a: '#17131c', b: '#ffffff' }, .052, .5, .4); k.pop(); for (const q of [-1, 1]) k.box(.045, .05, .5, '#17131c', q * .4, .075, .24); }).scale.setScalar(T ? .74 : 1); H((k) => { k.push(0, .1, 0); pix(k, ['.aa.aa.', 'abaaaaa', 'aaaaaaa', '.aaaaa.', '..aaa..', '...a...'], { a: '#ff3f6a', b: '#ffffff' }, .05, 1, 2.4); k.pop(); }); }
  if (hatId === 'bobo') { H((k) => { for (let i = 0; i < 3; i++) k.add(torGeo(.29 - i * .035, .07, TAU, 26), i % 2 ? '#ffffff' : '#f2f4fa', { p: [0, -.04 + i * .075, .02], r: [Math.PI / 2 + (i - 1) * .16, 0, 0] }); k.ball(.24, '#ffffff', 0, .06, .02, { s: [1, .7, 1] }); for (const r of [.6, -.6]) k.rbox(.24, .07, .03, .02, '#ff5a6a', .1, .06, -.33, { r: [0, 0, r + .78] }); for (const q of [-1, 1]) k.ball(.1, '#ffffff', .16 + q * .1, .2, .1, { s: [1.3, .6, .5], r: [0, 0, q * .5] }); k.ball(.05, '#ffffff', .16, .2, .1); }); part(head, T ? .07 : .13, X ? .16 : E ? .14 : T ? .09 : .14, X ? -.62 : E ? -.7 : T ? -.62 : -.62, (k) => k.push(0, 0, 0, -.5, 1, -Math.PI / 2 + .2).cyl(.03, .03, .46, '#f4fbff', 0, .2, 0, { seg: 12 }).ball(.03, '#f4fbff', 0, .43, 0).cyl(.014, .014, .34, '#ff3f5a', 0, .18, .024, { seg: 6, glow: 2.4 }).ball(.045, '#ff3f5a', 0, .46, 0, { glow: 2 }).pop()); }
  if (hatId === 'trophee') H((k) => { const c = '#ffc21f', o = { glow: 2 }; k.rbox(.3, .1, .3, .03, '#5a3a24', 0, .02, 0).cyl(.05, .1, .14, c, 0, .13, 0, { seg: 14, ...o }).cyl(.2, .08, .24, c, 0, .31, 0, { seg: 22, ...o }).add(torGeo(.2, .025), '#ffe27a', { p: [0, .43, 0], r: [Math.PI / 2, 0, 0], ...o }); for (const q of [-1, 1]) k.add(torGeo(.09, .022), c, { p: [q * .22, .32, 0], ...o }); osObjet(k.push(0, .33, -.17, 0, .28), '#fff8e0', o).pop(); for (let i = 0; i < 5; i++) k.ball(.06, i % 2 ? '#fff3d8' : '#ffe9b8', Math.cos(i * 1.26) * .1, .46 + (i % 2) * .04, Math.sin(i * 1.26) * .1); });
  // Cape du mode Super Doudou
  const cape = new THREE.Group(); cape.position.set(0, .3, -.32); body.add(cape); cape.visible = false;
  const cg = new Kit().strip(-.3, .3, -1.5, 6, 10, (x, z) => mixc('#ff2f4a', '#ff7a3a', z / 1.5)).geo();
  const capeM = new THREE.Mesh(cg, MAT2); capeM.castShadow = true; cape.add(capeM);
  const capeP = cg.attributes.position.array.slice();
  if (T) { cape.position.z -= .16; }
  if (F) { root.scale.setScalar(.9); cape.position.y = .36; }
  return { bas: T ? .24 : 0, courbe: F ? -.62 : T ? -.16 : -.28, root, body, head, ears, legs, tail, tongue, collar, cape, capeM, capeP, anim, ph: 0, blink: 0 };
}
const cylGeoOpen = (a, b, h) => _gc[`o${a}`] ||= new Cyl(a, b, h, 20, 1);

// Pose de Doudou selon son état : idle | run | jump | slide | fly | ko
function poseDog(d, st, t, dt, spd = 15, vy = 0, fatigue = 0) {
  const k = 1 - Math.exp(-(st === 'run' ? 30 : 14) * dt), L = (o, p, v) => { o[p] = lerp(o[p], v, k); };
  const wag = Math.sin(t * (st === 'idle' ? 13 : 9)) * (st === 'idle' ? .28 : .16);
  d.tail.forEach((s, i) => { s.rotation.z = wag * (.6 + i * .25); L(s.rotation, 'x', i ? (st === 'run' || st === 'idle' ? d.courbe : .02) : (st === 'fly' || st === 'jump' ? 1.35 : .75)); });
  let bodyY = .74, pitch = 0, headX = 0, ear = 0;
  if (st === 'run') {
    d.ph += dt * TAU * (2.1 + spd * .055); const p = d.ph;
    [0, .55, Math.PI * .95, Math.PI * .95 + .55].forEach((o, i) => {
      const a = Math.sin(p + o), c = Math.cos(p + o);
      d.legs[i].up.rotation.x = a * .95 + (i < 2 ? .1 : -.05); d.legs[i].lo.rotation.x = i < 2 ? -Math.max(0, c) * 1.35 : -.25 - Math.max(0, c) * 1.1;
    });
    bodyY += Math.abs(Math.sin(p * .5 + .5)) * .13; pitch = Math.sin(p + .5) * .13; headX = -pitch * .8 + Math.sin(p + 1.2) * .06; ear = .35 + Math.sin(p + 2) * .4; headX -= fatigue * .42; ear -= fatigue * .4; bodyY -= fatigue * .06;
  } else {
    const P = {
      idle: [[0, 0], [0, 0], [0, -.1], [0, -.1]], jump: [[1.1, -.5], [.85, -.3], [-1, -.3], [-.8, -.2]],
      slide: [[1.5, 0], [1.45, 0], [-1.5, 0], [-1.45, 0]], plat: [[1.5, 0], [1.4, 0], [-1.5, 0], [-1.4, 0]], fly: [[1.5, .1], [1.5, .1], [-1.45, 0], [-1.45, 0]], ko: [[.8, -.9], [.4, -1.2], [-.6, -.8], [-.9, -.4]],
    }[st];
    P.forEach(([a, b], i) => { L(d.legs[i].up.rotation, 'x', a); L(d.legs[i].lo.rotation, 'x', b); });
    if (st === 'idle') { bodyY += Math.sin(t * 5) * .012; headX = Math.sin(t * 1.3) * .06; ear = Math.sin(t * 5) * .05; }
    if (st === 'jump') { pitch = clamp(vy * .045, -.35, .4); headX = -pitch * .6; ear = clamp(-vy * .12, -.3, 1.1); }
    if (st === 'plat') { bodyY = .27; headX = .38; ear = 1.25; }
    if (st === 'slide') { bodyY = .33; headX = -.05; ear = .9; }
    if (st === 'fly') { pitch = .08 + Math.sin(t * 3) * .05; ear = .8 + Math.sin(t * 16) * .12; }
  }
  if (st !== 'slide' && st !== 'plat') bodyY -= d.bas;        // pattes courtes
  else if (d.bas) bodyY -= .07;
  d.body.position.y = st === 'run' ? bodyY : lerp(d.body.position.y, bodyY, k);
  L(d.body.rotation, 'x', pitch); L(d.head.rotation, 'x', headX);
  L(d.head.position, 'y', st === 'slide' ? .16 : st === 'plat' ? .02 : .3);
  d.head.rotation.z = st === 'idle' ? Math.sin(t * .8) * .16 : damp(d.head.rotation.z, 0, 10, dt);
  d.ears.forEach((e, i) => { const q = i ? 1 : -1; e.rotation.z = q * Math.max(-.1, ear); e.rotation.x = Math.max(0, ear) * -.5; });
  d.body.scale.y = lerp(d.body.scale.y, st === 'plat' ? .74 : 1, k); d.body.scale.x = lerp(d.body.scale.x, st === 'plat' ? 1.16 : 1, k);
  d.tongue.rotation.x = -.5 + Math.sin(t * 11) * .18; d.tongue.visible = st !== 'ko';
  if (d.anim) d.anim(t);
  if (d.cape.visible) {
    const a = d.capeM.geometry.attributes.position, P = d.capeP;
    for (let i = 0; i < a.count; i++) { const z = P[i * 3 + 2]; a.setY(i, Math.sin(t * 14 - z * 5) * .1 * z + z * .12); a.setX(i, P[i * 3] * (1 + z * .35)); }
    a.needsUpdate = true;
  }
}

function pix(k, l, pal, q = .2, prof = 1, glow = 1.1) {
  const H = l.length, W = l[0].length;
  l.forEach((r, j) => { for (let i = 0; i < W;) { const c = r[i]; let n = 1; if (c === '.') { i++; continue; } while (r[i + n] === c) n++; k.box(n * q, q, prof * q * 2, pal[c], (i + n / 2 - W / 2) * q, (H - j - .5) * q, 0, { glow }); i += n; } });
  return k;
}
const osObjet = (k, c, o, q = 1) => { k.add(capGeo(.1 * q, .46 * q), c, { r: [0, 0, Math.PI / 2], ...o }); for (const x of [-1, 1]) for (const y of [-1, 1]) k.ball(.155 * q, c, x * .31 * q, y * .115 * q, 0, o); return k; };