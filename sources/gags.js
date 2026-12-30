
// =====================================================================
// PETITES SCÈNES : au premier plan, dans un coin, de temps en temps, quand on ne joue pas. Purement décoratif.
// =====================================================================
const SG = { sc: null, cam: null, fond: null, G: null, A: null, g: null, nom: '', t: 0, q: 1, fuite: 0, attente: -1, dernier: -99, ph: '', sac: [], sons: 0, u: 65, w: 3, bas: -6, haut: 5 };
const bosse = (t, d, a = .4, b = .35) => { const i = clamp(t / a, 0, 1), o = clamp((d - t) / b, 0, 1), k = 1 - (1 - i) ** 3; return (k + Math.sin(i * Math.PI) * .14) * o * (2 - o); };
const cap = (s, e = .4) => -s * (Math.PI / 2 + e);   // regarde dans le sens de la course, un peu vers nous
function decorGags() {
  const sc = SG.sc = new THREE.Scene(), cam = SG.cam = new THREE.PerspectiveCamera(20, 1, 1, 80); cam.position.z = 30;
  sc.add(new THREE.HemisphereLight('#fff8ea', '#b0707a', 1.7)); const l = new THREE.DirectionalLight('#ffeec8', 2.6); l.position.set(-6, 9, 12); sc.add(l);
  SG.fond = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshBasicMaterial({ color: '#1a1038', transparent: true, opacity: .62, depthTest: false, depthWrite: false })); SG.fond.position.z = -9; SG.voile = new THREE.Scene(); SG.voile.add(SG.fond);
  SG.G = new THREE.Group(); sc.add(SG.G);
}
function troupe() {
  const mat = worldify(new THREE.MeshLambertMaterial({ vertexColors: true })), A = SG.A = {}; SG.mat = mat;
  const met = (o) => { o.traverse((m) => { if (m.isMesh) { if (m.material === MAT) m.material = mat; m.castShadow = m.receiveShadow = false; m.frustumCulled = false; } }); o.visible = false; SG.G.add(o); return o; };
  // Doudou, avec une langue de compétition
  habilleDevant();
  function habille1() { const d = A.d = makeDog('boxer', A.chap = chapeau()); d.root.rotation.order = 'YXZ'; const lg = A.langue = new THREE.Group(), kl = new Kit(); lg.position.set(0, .13, -.58);
  kl.ball(.15, '#ff7f96', 0, 0, -.12, { s: [1, .3, 1.2] }).ball(.17, '#ff8fa4', 0, 0, -.34, { s: [1.05, .26, 1.35] }).ball(.03, '#e85f7c', 0, .035, -.3, { s: [.5, .5, 6] }).ball(.03, '#e85f7c', 0, -.035, -.3, { s: [.5, .5, 6] }); lg.add(kl.mesh()); d.head.add(lg); met(d.root); }
  function habilleDevant() { if (A.d && A.chap === chapeau()) return; if (A.d) { SG.G.remove(A.d.root); jeteChien(A.d); } habille1(); }   // elle porte le chapeau choisi
  A.habille = habilleDevant;
  // Bidouchon
  const c = faitChat(); scene.remove(c.bout, c.corps); A.c = c; c.corps.rotation.order = 'YXZ'; c.bout.visible = true; c.bout.position.set(0, .5, .42); c.bout.rotation.set(-.5, 0, 0); c.bout.scale.setScalar(1); c.corps.add(c.bout); met(c.corps);
  // Mémé, jupe, pantoufles et balai
  const m = A.m = mamieG.clone(); m.rotation.set(0, 0, 0); m.scale.setScalar(1); m.position.set(0, 0, 0); m.visible = true; [, A.yeux, A.bouche] = m.children; m.remove(m.children[3]);
  { const k = new Kit(); k.cyl(.52, .74, .75, '#5a3ab0', 0, -.85, 0, { seg: 26 }).cyl(.75, .75, .09, '#ffd23f', 0, -1.2, 0, { seg: 26 }); for (const q of [-1, 1]) k.ball(.2, '#ff8fb8', q * .28, -1.34, .14, { s: [.9, .6, 1.4] }).ball(.09, BL, q * .28, -1.24, .32); m.add(k.mesh()); }
  { const b = A.balai = new THREE.Group(), k = new Kit(); b.position.set(.58, .1, .2); k.add(limb(.14, .4), '#e85a8a', { p: [0, .2, .05] }).ball(.15, '#f6c9a4', 0, .48, .05).cyl(.05, .05, 1.7, '#b5764a', 0, .95, .05).cyl(.2, .1, .16, '#e8343f', 0, 1.82, .05).cyl(.36, .2, .5, '#f0c04a', 0, 2.12, .05, { s: [1, 1, .5] }); for (let i = -2; i < 3; i++) k.box(.03, .5, .19, '#c98f2a', i * .11, 2.14, .05, { r: [0, 0, -i * .09] }); b.add(k.mesh()); m.add(b); }
  const mm = A.mm = new THREE.Group(); mm.add(m); met(mm);
  A.b = met(new Kit().ball(.3, (x, y) => Math.abs(Math.sin(x * 9 + y * 5)) < .2 ? col('#ffffff') : col('#d9f23c'), 0, 0, 0, { glow: 1.2 }).mesh());
  A.s = Array.from({ length: 5 }, () => { const s = saucs.n.clone(); s.visible = true; const g = new THREE.Group(); g.add(s); return met(g); });
  A.e = Array.from({ length: 4 }, () => met(new Kit().add(new Sph(1, 8, 6), '#ffd23f', { s: .15, glow: 2.2, flat: true }).mesh()));
}
const versPx = (x, y) => [W / 2 + x * SG.u, H / 2 - y * SG.u];
function trace(cl, x, y, txt = '') { const e = document.createElement('div'), [a, b] = versPx(x, y); e.className = cl; e.textContent = txt; e.style.left = a + 'px'; e.style.top = b + 'px'; $('scenes').appendChild(e); e.addEventListener('animationend', () => e.remove()); }
const uneFois = (n, t) => { if (SG.t < t || SG.sons & 1 << n) return false; SG.sons |= 1 << n; return true; };
const galope = (c, t, s, x, y, e) => { c.corps.position.set(x, y + Math.abs(Math.sin(t * 13)) * .34 * e, .5); c.corps.rotation.set(Math.sin(t * 26) * .2, cap(s), 0); c.corps.scale.setScalar(1.35 * e); };
const queue = (c, t, v = 5) => c.segs.forEach((s, j) => { s.rotation.y = Math.sin(t * v - j * .6) * .3; s.rotation.x = j ? -.22 : 0; });

const GAGS = {
  // Doudou se colle à l'écran et le lèche
  leche: { d: 4.6, f(t, dt) { const { d, langue } = SG.A, q = SG.q, e = bosse(t, 4.6), s = 2.75, n = Math.floor((t - 1.15) / .72), u = t > 1.15 && n < 4 ? ((t - 1.15) % .72) / .72 : -1, x = q * (SG.w - .95), k = u < 0 ? 0 : Math.sin(Math.min(1, u * 1.25) * Math.PI);
    d.root.visible = true; poseDog(d, 'idle', T, dt); d.tongue.visible = false; d.root.scale.setScalar(s * (1 + k * .07)); d.root.position.set(x, SG.bas - 3.9 + e * 1.75 + k * .22, 0); d.root.rotation.set(0, Math.PI - q * .13, 0); d.head.rotation.x = u < 0 ? -.05 : -.42 + Math.min(1, u * 1.3) * .8; d.head.rotation.z = u < 0 ? Math.sin(t * 3) * .2 : (n % 2 ? .16 : -.16);
    langue.visible = t > .8 && t < 4.3; langue.rotation.x = u < 0 ? -1 + Math.sin(T * 12) * .12 : -1 + Math.min(1, u * 1.35) * 2.25; langue.scale.set(1.15, 1, u < 0 ? .6 : .7 + k * .7);
    if (u > .4 && uneFois(n, 0)) { trace('bave', x - q * .35 + (n % 2 ? .28 : -.28), SG.bas + 1.75); AU.bruit(.2, .16, 700, 2, 'bandpass', 2100); } } },
  // Mémé poursuit Bidouchon à coups de balai
  balai: { d: 3.7, f(t) { const { c, mm, balai, bouche, yeux } = SG.A, s = -SG.q, x = -s * (SG.w + 1.2) + s * t * (SG.w * 2 + 5.2) / 3.7, y = SG.bas + .12, p = (t % .62) / .62, h = p < .55 ? p / .55 : 1 - (p - .55) / .45;
    c.corps.visible = mm.visible = true; galope(c, t, s, x, y, 1); c.corps.position.y += Math.max(0, Math.sin((p - .5) * TAU)) * .35; queue(c, t, 16);
    mm.scale.setScalar(1.02); mm.position.set(x - s * 2.35, y + 1.45 + Math.abs(Math.sin(t * 11)) * .14, 0); mm.rotation.set(0, s * .95, Math.sin(t * 11) * .07); balai.rotation.set(-.55 + h * h * 1.95, 0, 0); bouche.scale.set(1.2, .6 + Math.abs(Math.sin(t * 15)) * .9, 1); yeux.scale.setScalar(1.12);
    for (let i = 0; i < 5; i++) if (uneFois(i, .34 + i * .62)) { AU.bruit(.09, .14, 420, 1, 'lowpass'); if (i % 2) AU.note(700, .16, 'sawtooth', .035, 420); } } },
  // Bidouchon joue avec la baballe
  baballe: { d: 5.4, f(t) { const { c, b } = SG.A, q = SG.q, e = bosse(t, 9, .35), y = SG.bas + .1, x0 = q * (SG.w - .95), fin = t - 3.9, p = (t % .78) / .78, k = Math.sin(p * Math.PI); c.corps.visible = b.visible = true; queue(c, t, 6); c.corps.scale.setScalar(1.75);
    let x = x0, h = 0, rz = 0; b.scale.setScalar(1.15);
    if (fin < 0) { b.position.set(x0 - q * (1.35 + k * .62), y + .34 + k * .75, 1) ; b.rotation.z = q * Math.sin(p * Math.PI) * 3; c.pg.rotation.x = p < .3 ? 1.1 - p / .3 * 1.5 : -.4 + (p - .3) * 2.1; c.corps.rotation.set(-.12 + k * .16, cap(-q, .55), 0); }
    else { const v = fin * fin * 1.6 + fin * 3.2; b.position.set(x0 - q * (1.35 + v), y + .34 + Math.abs(Math.sin(fin * 7)) * .5 / (1 + fin), 1); b.rotation.z = q * v * 3; const w = clamp((fin - .45) / 1, 0, 1); rz = fin < .45 ? Math.sin(fin * 42) * .1 : 0; x = x0 - q * w * (SG.w * 2 + 1.6); h = Math.abs(Math.sin(w * Math.PI * 2)) * 1.1; c.pg.rotation.x = -.3; c.corps.rotation.set(fin < .45 ? .2 : -.1, cap(-q, .4), rz); }
    c.corps.position.set(x, y + h - (1 - Math.min(1, e)) * 2.4, .4); b.position.y -= (1 - Math.min(1, e)) * 2.4; for (let i = 0; i < 5; i++) if (uneFois(i, .12 + i * .78)) AU.note(420, .08, 'triangle', .07, 640); } },
  // Doudou court après sa queue, et gagne un tour de manège
  queue: { d: 4.9, f(t, dt) { const { d, e: E } = SG.A, q = SG.q, e = bosse(t, 4.9), x = q * (SG.w - 1.75), y = SG.bas + .15, ko = t > 3; d.root.visible = true; SG.A.langue.visible = false; const v = Math.min(1, t / 1.2);
    poseDog(d, ko ? 'slide' : 'run', T, dt, 9); d.body.rotation.y = ko ? 0 : .35; d.head.rotation.y = ko ? 0 : .75; d.root.scale.setScalar(1.55); SG.a = ko ? lerp(SG.a, Math.round((SG.a - Math.PI - .4) / TAU) * TAU + Math.PI + .4, .12) : (SG.a || 0) + dt * (5 + v * 10);
    d.root.rotation.set(0, SG.a, ko ? Math.sin(t * 5) * .1 : 0); d.root.position.set(x + (ko ? 0 : Math.cos(SG.a) * .18), y - 2.6 * (1 - Math.min(1, e)), 0); if (ko) { d.head.rotation.z = Math.sin(t * 6) * .3; d.tongue.visible = true; }
    E.forEach((m, i) => { m.visible = ko && t < 4.5; const a = t * 4 + i * TAU / 4; m.position.set(d.root.position.x + Math.cos(a) * .85, d.root.position.y + 2.15, Math.sin(a) * .85 + .6); m.rotation.y = t * 5; }); if (uneFois(0, 3)) [880, 740, 620].forEach((f, i) => AU.note(f, .16, 'triangle', .06, 0, i * .12)); } },
  // Bidouchon, la tête en bas, sous le bandeau du haut
  plafond: { d: 4.4, haut: 1, jeu: 1, f(t) { const { c } = SG.A, q = SG.q, e = bosse(t, 4.4, .5, .25), s = 2, r = t < 2.3 ? Math.sin(t * 2.6) * .55 : 0, coup = t > 2.4 && t < 3.6 ? Math.sin((t - 2.4) * 15) : 0; c.corps.visible = true; queue(c, t); c.corps.scale.setScalar(s); c.corps.position.set(q * (SG.w - 1.5), SG.haut + .72 * s + .85 - e * 1.75, 0); c.corps.rotation.set(.12, Math.PI + r, Math.PI + Math.sin(t * 2) * .06); c.pg.rotation.x = coup ? -.3 + coup * .9 : .9; c.pg.rotation.y = coup * .5; if (uneFois(0, .5)) AU.note(620, .28, 'triangle', .05, 880); } },
  // Vol à l'étalage : Doudou, un chapelet de saucisses, et un passager
  chapelet: { d: 4.1, f(t, dt) { const { d, c, s: SS } = SG.A, s = -SG.q, y = SG.bas + .12, L = SG.w * 2 + 8.2, x = -s * (SG.w + 1.2) + s * t * L / 4.1; d.root.visible = c.corps.visible = true; SG.A.langue.visible = false; d.head.rotation.y = d.body.rotation.y = 0; poseDog(d, 'run', T, dt, 11); d.root.scale.setScalar(1.45); d.root.position.set(x, y, 0); d.root.rotation.set(0, cap(s, .3), 0);
    SS.forEach((g, i) => { g.visible = true; g.scale.setScalar(1.05); const h = Math.abs(Math.sin(t * 9 - i * .9)) * .2; g.position.set(x - s * (1.45 + i * .98), y + .62 - Math.min(1, i / 1.5) * .4 + h, .75); g.rotation.set(.5, 0, s * (i ? Math.sin(t * 9 - i) * .16 : .5)); if (i === 4) { c.corps.position.set(g.position.x, g.position.y + .1, .5); c.corps.scale.setScalar(1.15); c.corps.rotation.set(-.12, cap(s, .5), Math.sin(t * 9) * .09); } }); c.pg.rotation.x = 1.2 + Math.sin(t * 12) * .3; queue(c, t, 9); } },
  // La sieste de Mémé, avec chauffage intégré
  sieste: { d: 5.6, f(t) { const { mm, m, c, yeux, bouche, balai } = SG.A, q = SG.q, e = bosse(t, 5.6, .7, .3), r = t > 4.1, b = Math.sin(t * 2.4); mm.visible = c.corps.visible = true; balai.visible = false; mm.scale.setScalar(1.25); mm.position.set(q * (SG.w - 1.35), SG.bas - 2.3 + e * 2.75, 0); mm.rotation.set(r ? -.12 : .12 + b * .03, -q * .25, r ? 0 : q * .1); yeux.scale.set(r ? 1.35 : 1.1, r ? 1.35 : .1, 1); bouche.scale.set(r ? .6 : .8 + b * .2, r ? .7 : .45 + b * .3, 1);
    c.corps.position.set(mm.position.x - q * (r ? 0 : .13), mm.position.y + 1.45 + (r ? .05 : b * .035), .1); c.corps.scale.set(1.15, 1.15 * (1 + (r ? 0 : b * .04)), 1.15); c.corps.rotation.set(.1, cap(-q, .5), 0); c.pg.rotation.x = .6; queue(c, t, 2);
    for (let i = 0; i < 4; i++) if (uneFois(i, .9 + i * .75)) { trace('dodo', mm.position.x - q * (.9 + (i % 2) * .25), mm.position.y + 1.5, i % 2 ? 'Z' : 'z'); AU.bruit(.5, .05, 190, 3, 'lowpass', 110); } if (uneFois(6, 4.1)) { trace('dodo', mm.position.x - q * 1.2, mm.position.y + 1.6, '!'); AU.note(500, .14, 'triangle', .08, 900); } } },
  // Doudou s'écrase contre la vitre et glisse
  vitre: { d: 4.3, jeu: 1, f(t, dt) { const { d } = SG.A, q = SG.q, a = clamp(t / .34, 0, 1), g = clamp((t - .95) / 3.1, 0, 1), h = t - .34, x = q * (SG.w - 1.3), pl = h > 0 ? Math.exp(-h * 6) * Math.cos(h * 26) : 0, haut = SG.bas + 3.1; d.root.visible = true; SG.A.langue.visible = false; poseDog(d, 'fly', T, dt); d.body.rotation.y = d.head.rotation.y = 0;
    d.root.position.set(x, lerp(SG.bas - 2, haut, 1 - (1 - a) ** 2) - g ** 1.7 * 5.2, 0); const s = .7 + a * 1; d.root.scale.set(s * (1 + pl * .16), s * (h > 0 ? .72 : 1), s * (1 - pl * .2)); d.root.rotation.set(Math.PI / 2, Math.PI, 0); d.head.rotation.x = -1.35; d.head.rotation.z = h > 0 ? .3 : 0; d.legs.forEach((l, i) => { l.up.rotation.z = (i % 2 ? 1 : -1) * (h > 0 ? .75 : .1); l.up.rotation.x = i < 2 ? .75 : -.75; l.lo.rotation.x = 0; }); d.tongue.visible = true;
    if (uneFois(0, .34)) { AU.bruit(.12, .3, 380, 1, 'lowpass'); trace('bave', x, haut + .6); } if (uneFois(1, 1)) AU.note(1250, 1.6, 'sine', .035, 640); if (uneFois(2, 2.1)) trace('bave', x, haut - .6); } },
};
function finGag() { if (!SG.g) return; SG.g = null; SG.dernier = T; for (const o of SG.G.children) o.visible = false; const { d, mm, balai, yeux, bouche, c } = SG.A; balai.visible = true; d.root.rotation.set(0, 0, 0); d.body.rotation.set(0, 0, 0); d.head.rotation.set(0, 0, 0); d.legs.forEach((l) => { l.up.rotation.z = 0; }); d.root.scale.setScalar(1); mm.rotation.set(0, 0, 0); yeux.scale.setScalar(1); bouche.scale.setScalar(1); c.corps.rotation.set(0, 0, 0); c.pg.rotation.set(0, 0, 0); if (SG.A.bou) SG.A.bou[0].scale.setScalar(1); SG.a = 0; }
function joueGag(nom) {
  if (!SG.sc) decorGags(); if (!SG.A) troupe(); finGag(); SG.A.habille();
  if (!nom && NIV.lieu === BOULODROME && (SG.tour = (SG.tour || 0) + 1) % 4) { if (!SG.sacP || !SG.sacP.length) SG.sacP = Object.keys(PEPE).filter((n) => n !== SG.nomP).sort(() => Math.random() - .5); nom = SG.nomP = SG.sacP.pop(); }   // au boulodrome, trois scènes sur quatre sont pour Pépé
  if (!nom) { const ok = (n) => S.phase !== 'fin' || !GAGS[n].jeu; if (!SG.sac.some(ok)) SG.sac = Object.keys(GAGS).filter((n) => n !== SG.nom && !PEPE[n]).sort(() => Math.random() - .5); nom = SG.sac.splice(SG.sac.findIndex(ok), 1)[0]; }
  SG.nom = nom; SG.g = GAGS[nom]; SG.t = 0; SG.fuite = 0; SG.sons = 0; SG.a = 0; SG.q = Math.random() < .5 ? -1 : 1; SG.G.position.y = 0;
}
function animeGags(dt) {
  const f = S.phase === 'fin' && !$('fin').hidden, ph = f ? 'fin' : S.phase === 'vise' ? 'vise' + S.reste + num : ''; document.body.classList.toggle('finie', f);
  if (SG.essai) { if (tire || ph && !ph.startsWith('vise')) SG.essai = null; else if (!SG.g && chute > 2.6 && (SG.pause += dt) > .8) { SG.pause = 0; const n = SG.essai.shift(); if (n) { SG.ph = ph; joueGag(n); } else SG.essai = null; } }
  if (ph !== SG.ph) { SG.ph = ph; SG.attente = calme || !ph ? -1 : f ? (Math.random() < .4 ? 1.2 : -1) : Math.random() < (NIV.lieu === BOULODROME ? .5 : .28) ? rnd(1, 2.6) : rnd(12, 18); if (SG.g) SG.fuite = Math.max(SG.fuite, .01); }
  dog.root.visible = !(SG.g && SG.A.d.root.visible && !SG.fuite);   // elle a quitté son panier
  if (tire && SG.g) SG.fuite = Math.max(SG.fuite, .01);   // on vise : la place est à la partie
  if (SG.attente > 0 && !SG.g && !tire && (f || chute > 2.6 && $('annonce').hidden && $('monde').hidden && MA.t <= 0 && aideVue && !NIV.nuit) && (SG.attente -= dt) <= 0) { SG.attente = f ? -1 : rnd(20, 32); if (T - SG.dernier > 22) joueGag(); }
  if (SG.g) {
    SG.u = Math.min(W, 520) / 6; SG.w = W / 2 / SG.u; SG.bas = -H / 2 / SG.u; SG.haut = (H / 2 - $('hud').offsetHeight) / SG.u; SG.t += dt; SG.g.f(SG.t, dt);
    if (SG.fuite) { SG.fuite += dt / .2; SG.G.position.y = (SG.g.haut ? 1 : -1) * SG.fuite ** 2 * 4; } if (SG.t >= SG.g.d || SG.fuite > 1) finGag();
  }
}
// Sur l'écran de fin, la scène est dessinée sur une toile à part, posée devant le tableau de score
function toileDevant() { const r = SG.dv = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.setClearColor(0, 0); r.domElement.id = 'devant'; document.body.appendChild(r.domElement); return r; }
function rendGags(chez) {
  const f = S.phase === 'fin' && !$('fin').hidden; if (SG.dv) SG.dv.domElement.hidden = !(f && SG.g); if (!SG.g && !f && !chez) return; if (!SG.sc) decorGags(); 
  const c = SG.cam; if (c.asp !== W / H || c.hh !== H) { c.asp = W / H; c.hh = H; c.aspect = W / H; c.fov = 2 * Math.atan(H / (Math.min(W, 520) / 6) / 60) * 180 / Math.PI; c.updateProjectionMatrix(); }
  renderer.autoClear = !!chez; if (chez) { renderer.render(SG.sc, c); renderer.autoClear = true; return; } renderer.clearDepth(); if (f) { renderer.render(SG.voile, c); renderer.clearDepth(); } if (!f) renderer.render(SG.sc, c); renderer.autoClear = true;
  if (f && SG.g) { const r = SG.dv || toileDevant(), q = Math.min(ratio, 2); if (r.w !== W || r.h !== H || r.q !== q) { r.w = W; r.h = H; r.q = q; r.setPixelRatio(q); r.setSize(W, H); } r.render(SG.sc, c); }
}
