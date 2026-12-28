
// =====================================================================
// FLUIDITÉ : le jeu mesure sa vitesse sur l'appareil, descend ou remonte tout seul d'un palier, et s'en souvient
// =====================================================================
let retenu = palier;
const FL = { t: [], saut: 50, ref: 0, dep: 0, plaf: MAXP, stable: 0, fixe: false, doigt: 0, pair: 0 };
const retiens = () => { if (retenu === palier) return; retenu = palier; try { localStorage.setItem(KEYP, JSON.stringify({ p: palier, t: Date.now() })); } catch (e) {} };
function vaPalier(n) { palier = clamp(n, 0, MAXP); QA = PALIERS[palier]; FL.t.length = 0; FL.saut = 25; FL.stable = 0; cadre(); }
function mesure(dt) {
  if (FL.saut > 0) { FL.saut--; return; } FL.t.push(dt); if (FL.t.length < 70) return;
  const l = FL.t.sort((a, b) => a - b).slice(0, 56), m = l.reduce((a, b) => a + b, 0) / l.length; FL.t = [];
  if (m > .0212) {
    FL.stable = 0; if (FL.fixe) return; if (!FL.ref) { FL.ref = m; FL.dep = palier; }
    else if (palier <= FL.dep - 2 && m > FL.ref * .92) { FL.fixe = true; vaPalier(FL.dep); return; }   // baisser ne change rien (écran bridé par l'économie d'énergie) : on rend la belle image
    if (palier > 0) { FL.plaf = palier - 1; vaPalier(palier - (m > .036 ? 2 : 1)); } else retiens();
  } else { FL.ref = 0; if (chezNous() || ++FL.stable < 4) return; retiens(); if (palier < Math.min(MAXP, FL.plaf) && S.phase !== 'tir' && !tire) vaPalier(palier + 1); }
}
// Les ombres ne changent qu'entre deux tirs, pour éviter un à-coup en pleine action
const rondsO = [.8, .36].map((r) => { const m = new THREE.Mesh(new Cir(r, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#3a1838', transparent: true, opacity: .26, depthWrite: false })); m.visible = false; scene.add(m); return m; });
function soigneOmbres() {
  if (ombreEn !== QA.ombre && S.phase !== 'tir' && !tire) { ombreEn = QA.ombre; sun.castShadow = ombreEn > 0; if (ombreEn && sun.shadow.mapSize.x !== ombreEn) { sun.shadow.mapSize.setScalar(ombreEn); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } } renderer.shadowMap.autoUpdate = ombreEn >= 1024; renderer.shadowMap.needsUpdate = true; }
  if (ombreEn && ombreEn < 1024 && (FL.pair ^= 1)) renderer.shadowMap.needsUpdate = true;
  const on = !ombreEn, d = dog.root; rondsO[0].visible = on && d.visible; rondsO[1].visible = on && saucG.visible && S.phase === 'tir'; if (on) { rondsO[0].position.set(d.position.x, .07, d.position.z); rondsO[0].scale.setScalar(d.scale.x / Math.max(1, 1 + d.position.y * .3)); rondsO[1].position.set(saucG.position.x, .072, saucG.position.z); }
}
// Images à sauter : écrans très rapides, et appareils modestes quand il ne se passe rien
function saute(dt) { return dt < .0095 || dt < .028 && palier <= 3 && $('accueil').hidden && !SG.g && !tire && chute > 3 && (S.phase === 'vise' || S.phase === 'fin') && T - FL.doigt > 5; }
addEventListener('pointerdown', () => { FL.doigt = T; }, true);

// =====================================================================
// ÉCRAN D'ACCUEIL
// =====================================================================
const AC = { t: 0, part: 0, saut: 9, suite: ['balai', '', 'baballe', ''], i: 0, pause: 4.5, fil: null, sauc: null, tx: 0, ty: 0, miam: false };
// Le fond : des rayons de couleur vive qui tournent, et tout ce que Doudou a cassé qui nous saute au visage
const CIELS = [['#25c7c9', '#12a5b4', '#0a6f8e'], ['#ff6f9c', '#ef4a80', '#a82a6c'], ['#5b8cff', '#3f6cf0', '#2c3fae'], ['#7ed957', '#4fbf4a', '#1f8a55']];
const VOLANTS = ['vase', 'chaise', 'lampe', 'tele', 'fauteuil', 'tasses', 'cocotte', 'poubelle', 'horloge', 'plante', 'canards', 'nain', 'gateau', 'pasteques'];
function ciel() {
  const c = CIELS[Math.floor(Math.random() * CIELS.length)], N = 30, P = [], C = [], clair = col(c[0]).clone().lerp(col('#ffffff'), .45).clone(), tons = [col(c[0]).clone(), col(c[1]).clone()], bord = col(c[2]).clone(), tri = (v, k) => { for (const [x, y] of v) P.push(x, y, 0); for (const z of k) C.push(z.r, z.g, z.b); };
  for (let i = 0; i < N; i++) { const a = i / N * TAU, b = (i + 1) / N * TAU, q = tons[i % 2], X = (r, h) => [Math.cos(h) * r, Math.sin(h) * r], fonce = q.clone().lerp(bord, .75), mi = q.clone(); tri([[0, 0], X(3.2, a), X(3.2, b)], [clair, mi, mi]); tri([X(3.2, a), X(11, a), X(11, b)], [mi, fonce, fonce]); tri([X(3.2, a), X(11, b), X(3.2, b)], [mi, fonce, mi]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); if (AC.ray) { AC.ray.geometry.dispose(); AC.ray.geometry = g; } else { AC.ray = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, depthWrite: false })); AC.ray.position.z = -14; AC.vol = new THREE.Group(); SG.sc.add(AC.ray, AC.vol); }
  AC.vol.clear(); const L = [...VOLANTS].sort(() => Math.random() - .5); AC.objets = Array.from({ length: 26 }, (_, i) => { const gros = i < 10, m = gros ? new THREE.Mesh(geoDe(L[i]), SG.mat) : new THREE.Mesh(BOX, uni(pick(['#ffffff', '#ffd23f', '#ff7a4a', '#8a5ce0', c[2]]))); m.frustumCulled = false; AC.vol.add(m); return { m, gros, a: gros ? i * 2.4 + rnd(-.2, .2) : rnd(0, TAU), u: (i * .618) % 1, v: rnd(.1, .15) * (gros ? 1 : 1.7), t: gros ? rnd(.75, 1) : rnd(.1, .24), wx: rnd(-1.6, 1.6), wy: rnd(-1.6, 1.6), rx: rnd(0, 6) }; });
}
function animeCiel(dt, cy) {
  AC.elan = (AC.elan || 0) * Math.exp(-2.4 * dt); const k = calme ? .15 : 1 + AC.elan * 7; AC.ray.position.y = cy; AC.ray.rotation.z += dt * .07 * k; AC.ray.scale.setScalar(1 + Math.max(0, AC.elan) * .06);
  for (const o of AC.objets) { o.u += dt * o.v * k; if (o.u > 1) { o.u -= 1; o.a += 2.4; } const r = 1 + 7.5 * o.u ** 1.15, s = o.t * Math.min(1, o.u * 6) * (o.gros ? .42 + o.u * .75 : .5 + o.u); o.m.position.set(Math.cos(o.a) * r * (.3 + .16 * SG.w / 3), cy + Math.sin(o.a) * r, -10 + o.u * 6); o.rx += dt * k; o.m.rotation.set(o.rx * o.wx, o.rx * o.wy, o.rx * .4); o.m.scale.setScalar(s); }
}
const chezNous = () => !$('accueil').hidden;
function accueil() {
  if (!SG.sc) decorGags(); if (!SG.A) troupe(); finGag(); SG.A.habille(); majRobe(); if (SG.dv) SG.dv.domElement.hidden = true; $('scenes').replaceChildren();
  if (!AC.fil) { AC.fil = new THREE.Mesh(new Cyl(.028, .028, 1, 8), new THREE.MeshBasicMaterial({ color: '#fff6e4' })); AC.sauc = SG.A.s[0].clone(); AC.sauc.visible = true; AC.gr = new THREE.Group(); AC.gr.add(AC.fil, AC.sauc); SG.sc.add(AC.gr); }
  ciel(); AC.ray.visible = AC.vol.visible = true;
  if (S.phase !== 'vise' || S.reste !== NIV.s) recommence(); clearTimeout(minut); mondeVu = -1; $('monde').hidden = $('annonce').hidden = $('aide').hidden = $('fin').hidden = $('mamie').hidden = $('niveaux').hidden = true; tire = null; chute = 9; $('nuit').hidden = true; $('pts').textContent = '';
  const neuf = !SAVE.et.some((n) => n > 0), total = NIVEAUX.reduce((t, _, i) => t + etoiles(i), 0); $('h-niv').textContent = 'Niveau ' + (num + 1) + ' · ' + LIEUX[NIV.lieu].nom; $('h-niv').hidden = neuf; $('h-et').textContent = total ? total + ' / ' + NIVEAUX.length * 3 : ''; $('h-et').parentNode.classList.toggle('zero', !total);
  AC.t = 0; AC.part = 0; AC.saut = 9; AC.i = 0; AC.pause = 4.5; AC.miam = false; AC.tx = 0; SG.G.position.y = 0; document.body.classList.remove('finie'); document.body.classList.add('chez'); $('accueil').hidden = false; $('accueil').classList.remove('sort'); sonsAccueil();
}
function sonsAccueil() { $('h-son').classList.toggle('non', AU.coupe); $('h-son').setAttribute('aria-label', AU.coupe ? 'Remettre le son' : 'Couper le son'); $('h-mus').classList.toggle('non', !MU.on); $('h-mus').setAttribute('aria-label', MU.on ? 'Couper la musique' : 'Remettre la musique'); }
function quitteAccueil(suite) { if (AC.part) return; AC.part = .001; AC.elan = 1.4; AC.suivant = suite; AC.saut = 0; AU.ouaf(); $('accueil').classList.add('sort'); }
function finAccueil() { $('accueil').hidden = true; document.body.classList.remove('chez'); finGag(); for (const o of SG.G.children) o.visible = false; AC.gr.visible = AC.ray.visible = AC.vol.visible = false; const { d } = SG.A; d.root.scale.setScalar(1); d.head.rotation.set(0, 0, 0); dog.root.visible = true; zoom = 1; suit.x = suit.z = 0; if (AC.suivant === 'menu') { recommence(); clearTimeout(minut); mondeVu = -1; $('monde').hidden = $('annonce').hidden = true; chute = 9; menu(); } else recommence(); }
function imageAccueil(dt) {
  T += dt; U.uTime.value = T; AC.t += dt; const t = AC.t, A = SG.A, { d, langue } = A;
  // Doudou, debout sur le bouton Jouer, ne quitte pas la saucisse des yeux
  SG.u = Math.min(W, 520) / 6; SG.w = W / 2 / SG.u; const by = (y) => (H / 2 - y) / SG.u, sol = by($('h-jouer').getBoundingClientRect().top) - .03, haut = by($('titre').getBoundingClientRect().bottom), place = haut - sol, s = clamp((place - 1) / 1.78, .6, 2.35);
  animeCiel(dt, sol + place * .42); if (t > 1.15 && t - dt <= 1.15) AC.elan = 1;
  AC.saut += dt; if (!AC.part && AC.saut > 4.2 && t > 3) { AC.saut = Math.random() < .5 ? 0 : 1.5; if (!AC.saut) AU.bruit(.08, .12, 1300, 2); }
  const sa = AC.saut < .62 ? Math.sin(AC.saut / .62 * Math.PI) : 0, entre = clamp((t - .75) / .4, 0, 1), choc = t > 1.15 ? Math.exp(-(t - 1.15) * 7) * Math.cos((t - 1.15) * 24) * .16 : 0;
  const an = Math.sin(t * 1.7) * .34, lg = Math.max(.25, place - 1.78 * s - .5), bond = Math.min(.95, lg + .2), ax = 0, ay = haut + .5, sx = ax + Math.sin(an) * (lg + .5), sy = ay - Math.cos(an) * (lg + .5) + (AC.part ? 0 : sa * .4);
  AC.gr.visible = !AC.miam; AC.fil.position.set((ax + sx) / 2, (ay + sy) / 2, 1.5); AC.fil.scale.y = Math.hypot(sx - ax, sy - ay); AC.fil.rotation.z = Math.atan2(sx - ax, ay - sy); AC.sauc.position.set(sx, sy, 1.6); AC.sauc.scale.setScalar(.62 * s); AC.sauc.rotation.set(.9, 0, an * 1.2);
  d.root.visible = true; d.body.rotation.y = 0; poseDog(d, sa > .02 || entre < 1 ? 'jump' : 'idle', T, dt, 0, sa ? 4 : 0); langue.visible = false; d.root.scale.set(s * (1 + choc), s * (1 - choc), s * (1 + choc)); d.root.position.set(lerp(0, sx, sa * .5), sol + sa * bond + (1 - entre * entre) * 9, 1.5); d.root.rotation.set(0, Math.PI + an * .45, 0);
  AC.tx = lerp(AC.tx, an, 1 - Math.exp(-9 * dt)); d.head.rotation.y = AC.tx * 1.5; d.head.rotation.x = .3 + sa * .3; d.head.rotation.z = AC.tx * .35; d.tail.forEach((q, i) => { q.rotation.z = Math.sin(T * 15) * (.35 + i * .1); });
  // Derrière elle, de temps en temps, du passage
  if (!SG.g && !AC.part && (AC.pause -= dt) < 0) { const n = AC.suite[AC.i++ % AC.suite.length]; AC.pause = rnd(4, 7); if (n) { SG.g = GAGS[n]; SG.nom = n; SG.t = 0; SG.sons = 0; SG.q = Math.random() < .5 ? -1 : 1; } }
  if (SG.g) { SG.bas = sol; SG.t += dt; SG.g.f(SG.t, dt); if (SG.t > SG.g.d) { finGag(); d.root.visible = true; } }
  if (AC.part) { AC.part += dt; if (AC.part > .3 && !AC.miam) { AC.miam = true; AU.bruit(.09, .7, 1500, 1.5); AU.bruit(.09, .5, 1200, 1.5, 'bandpass', 0, .14); } }
  rendGags(true); if (AC.part > .75) finAccueil();
}
$('h-jouer').onclick = () => { AU.init(); quitteAccueil(''); }; $('h-niveaux').onclick = () => { AU.init(); quitteAccueil('menu'); };
$('h-son').onclick = () => { $('son').click(); sonsAccueil(); }; $('h-mus').onclick = () => { AU.init(); $('musique').click(); sonsAccueil(); };
$('maison').onclick = () => { AU.init(); accueil(); };
$('accueil').addEventListener('pointerdown', (e) => { if (e.target.closest('button') || AC.part || AC.saut < .7) return; AU.init(); AC.saut = 0; AC.elan = 1; AU.ouaf(); });
