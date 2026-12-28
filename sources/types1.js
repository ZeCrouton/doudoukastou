// =====================================================================
// LANCE-SAUCISSE : essai jouable (une pièce, trois saucisses)
// Doudou (modèle, course, aboiement) vient de Doudou Run.
// =====================================================================
U.uBend.value.set(0, 0, 0); U.uGlow.value = .5; U.uRim.value.set('#7a5a50');

// ---------- Réglages du jeu ----------
let LX = 4.5, LZ = 8.3;                 // demi-largeur et demi-longueur de la pièce
const LANCE = { x: 0, z: 6.35 }, PANIER = { x: 3.35, z: 7.15 };
const R_SAUC = .27, R_DOG = .66;
const REG = {
  vmin: 4, vmax: 21, tireMax: 2.7,        // puissance du tir : du petit lancer au grand coup
  frein: 2.5, rebond: .93,                // la saucisse ralentit, puis s'arrête
  dogV: 12.5, dogA: 31, retard: .42,      // course de Doudou : plus dogA est bas, plus elle dérape
  prise: 5,                               // elle ne l'attrape que si la saucisse va moins vite que ça
  saucisses: 3, objectif: 5500,
};
const mult = (n) => n > 14 ? 5 : n > 9 ? 4 : n > 5 ? 3 : n > 2 ? 2 : 1;

// ---------- Objets de la pièce : r = rond, w/d = rectangle, h = hauteur, freine = perte de vitesse de Doudou ----------
const BOIS = '#a8623a', BOIS2 = '#7d4427', DORE = '#ffc93a';
const TYPES = {
  vase: { r: .36, h: 1, pts: 100, son: 'verre', eclats: ['#3f7fe0', '#ffffff', '#ff6f9e'], n: 14, f(k) {
    for (let i = 0; i < 9; i++) { const u = i / 8; k.cyl(.17 + Math.sin(u * 2.9) * .19, .17 + Math.sin(Math.max(0, u - .125) * 2.9) * .19, .1, i % 3 === 1 ? '#ffffff' : '#3f7fe0', 0, .06 + i * .095, 0, { seg: 18 }); }
    for (let i = 0; i < 6; i++) { const a = i * 1.05; k.cyl(.02, .02, .5, '#4f9a3a', Math.cos(a) * .12, 1.1, Math.sin(a) * .12, { r: [Math.sin(a) * .35, 0, -Math.cos(a) * .35] }).ball(.13, ['#ff6f9e', '#ffd23f', '#ff8a4a'][i % 3], Math.cos(a) * .24, 1.36, Math.sin(a) * .24, { s: [1, .7, 1] }); } } },
  plante: { r: .46, h: 1.4, pts: 120, son: 'pot', eclats: ['#d9673f', '#5a3a24', '#3f9a4a', '#57b85a'], n: 18, f(k) {
    k.cyl(.38, .28, .55, '#d9673f', 0, .28, 0, { seg: 20 }).cyl(.42, .42, .12, '#e87f55', 0, .55, 0, { seg: 20 }).cyl(.35, .35, .04, '#5a3a24', 0, .61, 0, { seg: 18 });
    for (let i = 0; i < 13; i++) { const a = i * 2.4, q = .14 + (i % 3) * .1, h = .95 + (i % 4) * .13; k.ball(.25, ['#3f9a4a', '#57b85a', '#2f8040'][i % 3], Math.cos(a) * q * 1.3, h, Math.sin(a) * q * 1.3, { s: [.5, .22, 1.15], r: [-.5, Math.PI / 2 - a, 0] }); } } },
  lampe: { r: .4, h: 1.9, pts: 150, son: 'verre', eclats: ['#fff0c0', '#ffd98a', '#3a2f5a'], n: 14, f(k) {
    k.cyl(.3, .34, .08, '#3a2f5a', 0, .04, 0, { seg: 22 }).cyl(.035, .035, 1.4, '#3a2f5a', 0, .75, 0).cyl(.24, .44, .52, '#ffe2a0', 0, 1.6, 0, { seg: 24, glow: 2.5 }).add(torGeo(.44, .03, TAU, 24), '#ff8a5a', { p: [0, 1.35, 0], r: [Math.PI / 2, 0, 0] }); } },
  verres: { r: .52, h: 1.3, pts: 300, son: 'verre', eclats: ['#d8f4ff', '#ffffff', '#ffe08a'], n: 30, f(k) {
    k.cyl(.55, .55, .07, '#ffffff', 0, .66, 0, { seg: 26 }).cyl(.08, .08, .62, DORE, 0, .33, 0).cyl(.32, .36, .06, DORE, 0, .03, 0, { seg: 20 });
    const v = (x, y, z) => k.cyl(.105, .06, .16, '#ffe08a', x, y + .13, z, { seg: 12, glow: 2.2 }).cyl(.115, .1, .03, '#e8faff', x, y + .22, z, { seg: 12, glow: 2.2 }).cyl(.015, .05, .06, '#e8faff', x, y + .03, z, { seg: 8 });
    for (let i = 0; i < 6; i++) v(Math.cos(i * 1.05) * .32, .7, Math.sin(i * 1.05) * .32); v(0, .7, 0); for (let i = 0; i < 3; i++) v(Math.cos(i * 2.09) * .16, .95, Math.sin(i * 2.09) * .16); v(0, 1.2, 0); } },
  gateau: { r: .55, h: 1.2, pts: 250, son: 'mou', eclats: ['#ff9ecb', '#ffffff', '#ffe0a8', '#e8343f'], n: 26, f(k) {
    k.cyl(.55, .5, .08, '#8fe0d8', 0, .6, 0, { seg: 26 }).cyl(.1, .1, .56, '#5fc0b8', 0, .3, 0).cyl(.34, .38, .06, '#5fc0b8', 0, .03, 0, { seg: 20 });
    k.cyl(.45, .45, .26, '#ff9ecb', 0, .77, 0, { seg: 28 }).cyl(.46, .46, .06, '#ffffff', 0, .9, 0, { seg: 28 }).cyl(.29, .29, .22, '#ffe0a8', 0, 1.02, 0, { seg: 24 }).cyl(.3, .3, .06, '#ffffff', 0, 1.14, 0, { seg: 24 });
    for (let i = 0; i < 9; i++) k.ball(.06, '#e8343f', Math.cos(i * .7) * .38, .96, Math.sin(i * .7) * .38); for (let i = 0; i < 4; i++) { const x = Math.cos(i * 1.57) * .16, z = Math.sin(i * 1.57) * .16; k.cyl(.022, .022, .2, '#5fa8ff', x, 1.27, z).ball(.04, '#ffd23f', x, 1.4, z, { s: [1, 1.6, 1], glow: 3 }); } } },
  assiettes: { r: .38, h: 1, pts: 150, son: 'verre', eclats: ['#ffffff', '#dfe8ff', '#5f8fe8'], n: 20, f(k) {
    k.cyl(.36, .36, .06, BOIS, 0, .5, 0, { seg: 22 }); for (let i = 0; i < 3; i++) k.cyl(.03, .03, .5, BOIS2, Math.cos(i * 2.1) * .22, .25, Math.sin(i * 2.1) * .22);
    for (let i = 0; i < 11; i++) k.cyl(.3, .2, .035, i % 2 ? '#ffffff' : '#5f8fe8', Math.sin(i * 1.9) * .025, .56 + i * .043, Math.cos(i * 1.7) * .025, { seg: 22 }); } },
  chaise: { r: .45, h: 1.2, pts: 120, son: 'bois', eclats: ['#ff7a4a', '#d9572c', BOIS2], n: 14, f(k) {
    for (const x of [-1, 1]) for (const z of [-1, 1]) k.cyl(.04, .035, .5, BOIS2, x * .27, .25, z * .27); k.rbox(.72, .12, .7, .05, '#ff7a4a', 0, .54, 0).rbox(.7, .5, .1, .05, '#ff7a4a', 0, 1, .32); for (const x of [-1, 1]) k.cyl(.035, .035, .4, BOIS2, x * .25, .7, .32); } },
  tableBasse: { w: 1.7, d: 1, h: .7, pts: 250, son: 'bois', freine: .75, eclats: [BOIS, BOIS2, '#ffffff', '#ffd23f'], n: 24, f(k) {
    k.rbox(1.7, .1, 1, .05, BOIS, 0, .48, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) k.cyl(.05, .04, .46, BOIS2, x * .7, .23, z * .37);
    k.cyl(.17, .12, .22, '#ff5a6e', -.45, .64, .05, { seg: 16 }).add(torGeo(.08, .025), '#ff5a6e', { p: [-.65, .65, .05] }).rbox(.42, .07, .3, .02, '#5fa8ff', .1, .56, .15, { r: [0, .4, 0] }).rbox(.38, .06, .28, .02, '#ffd23f', .1, .625, .15, { r: [0, .1, 0] }).cyl(.24, .16, .12, '#ffffff', .55, .59, -.12, { seg: 20 });
    for (const [x, z, c] of [[.48, -.15, '#ff5a4a'], [.62, -.08, '#8fd04a'], [.56, -.22, '#ffb52e']]) k.ball(.1, c, x, .68, z); } },
  biblio: { w: 1.7, d: .5, h: 2.3, pts: 300, son: 'bois', tombe: 1, freine: .7, eclats: [BOIS, '#e8443f', '#3f8fe0', '#ffc93a', '#4fb06a', '#8a5ce0'], n: 34, f(k) {
    k.box(1.7, 2.3, .06, BOIS2, 0, 1.15, 0); for (const x of [-1, 1]) k.box(.08, 2.3, .5, BOIS, x * .81, 1.15, 0); for (let i = 0; i < 5; i++) k.box(1.7, .08, .5, BOIS, 0, .04 + i * .555, 0);
    const R = seeded(3), C = ['#e8443f', '#3f8fe0', '#ffc93a', '#4fb06a', '#8a5ce0', '#ff8a4a', '#f4f1e8'];
    for (let e = 0; e < 4; e++) for (const q of [-1, 1]) for (let x = -.72; x < .7;) { const w = .07 + R() * .06, h = .33 + R() * .13; if (R() > .1) k.box(w * .92, h, .19, C[Math.floor(R() * 7)], x + w / 2, .08 + e * .555 + h / 2, q * .13); x += w; } 
    k.ball(.13, '#4fb06a', -.5, 2.4, 0).cyl(.1, .08, .14, '#ffffff', -.5, 2.33, 0).cyl(.13, .13, .1, DORE, .45, 2.35, 0, { seg: 16 }); } },
  horloge: { w: .72, d: .46, h: 2.1, pts: 250, son: 'cloche', tombe: 1, eclats: [BOIS2, BOIS, DORE, '#ffffff'], n: 22, f(k) {
    k.rbox(.72, .22, .46, .04, BOIS2, 0, .11, 0).rbox(.5, 1.2, .36, .04, BOIS, 0, .8, 0).box(.32, .9, .02, '#3a2030', 0, .8, .185).cyl(.02, .02, .6, DORE, 0, .9, .2).cyl(.1, .1, .03, DORE, 0, .58, .21, { r: [Math.PI / 2, 0, 0], seg: 16 }).rbox(.72, .62, .44, .06, BOIS2, 0, 1.7, 0).cyl(.24, .24, .03, '#fff8e0', 0, 1.7, .23, { r: [Math.PI / 2, 0, 0], seg: 24 }).box(.025, .16, .02, '#2a2030', 0, 1.77, .255).box(.12, .025, .02, '#2a2030', .05, 1.7, .255).ball(.1, DORE, 0, 2.1, 0); } },
  tele: { w: 2.1, d: .55, h: 1.5, pts: 400, son: 'verre', freine: .65, eclats: ['#17142b', '#2a2654', '#7fe0ff', BOIS, '#ff5f9e'], n: 36, f(k) {
    k.rbox(2.1, .45, .55, .05, BOIS, 0, .25, 0); for (const x of [-.52, .52]) k.rbox(.95, .32, .03, .01, '#c97a4a', x, .25, .275).ball(.035, DORE, x, .25, .31); k.box(.5, .06, .3, '#17142b', 0, .5, 0).box(.1, .15, .08, '#17142b', 0, .58, 0).rbox(1.7, .95, .09, .04, '#17142b', 0, 1.1, 0);
    k.box(1.58, .83, .02, (x, y) => y > 1.1 ? col('#5fd0ff') : col('#5fc06a'), 0, 1.1, .05, { glow: 2.5 }).ball(.13, '#ffd23f', .5, 1.32, .06, { s: [1, 1, .2], glow: 3 }); for (const q of [-1, 1]) k.ball(.08, '#fff3d8', -.25 + q * .2, 1.06, .07, { s: [1, 1, .4], glow: 2.5 }).ball(.08, '#fff3d8', -.25 + q * .2, .95, .07, { s: [1, 1, .4], glow: 2.5 }); k.box(.4, .08, .03, '#fff3d8', -.25, 1.005, .07, { glow: 2.5 }); } },
  canape: { w: 2.3, d: .95, h: 1, pts: 200, pv: 2, son: 'mou', freine: .45, eclats: ['#ffffff', '#fff6e8', '#7a5ce0', '#ffd23f'], n: 26, plumes: 16, f(k) {
    const c = '#7a5ce0', c2 = '#8f74ee'; k.rbox(2.3, .42, .95, .12, c, 0, .3, 0).rbox(2.3, .75, .3, .13, c, 0, .62, -.34); for (const x of [-1, 1]) k.rbox(.3, .6, .95, .13, c, x * 1.02, .45, 0).rbox(.84, .22, .64, .09, c2, x * .43, .55, .1); k.rbox(.44, .42, .16, .07, '#ffd23f', -.62, .82, -.08, { r: [-.35, .25, .1] }).rbox(.44, .42, .16, .07, '#ff6f9e', .62, .82, -.08, { r: [-.35, -.25, -.1] }); } },
  fauteuil: { w: 1.1, d: .95, h: 1, pts: 200, son: 'mou', freine: .7, eclats: ['#ffffff', '#fff6e8', '#2fae9a'], n: 18, plumes: 12, f(k) {
    const c = '#2fae9a'; k.rbox(1.1, .42, .95, .12, c, 0, .3, 0).rbox(1.1, .85, .3, .13, c, 0, .66, -.34); for (const x of [-1, 1]) k.rbox(.24, .58, .95, .11, c, x * .44, .44, 0); k.rbox(.62, .2, .66, .08, '#4fcab6', 0, .55, .08); } },
  tasses: { r: .42, h: .9, pts: 180, son: 'verre', eclats: ['#ffffff', '#ff9ecb', BOIS], n: 18, f(k) {
    k.cyl(.44, .44, .06, BOIS, 0, .58, 0, { seg: 24 }).cyl(.05, .05, .56, BOIS2, 0, .3, 0).cyl(.24, .28, .05, BOIS2, 0, .03, 0, { seg: 18 }).ball(.17, '#ff9ecb', 0, .75, 0, { s: [1, .85, 1] }).ball(.04, DORE, 0, .92, 0).cyl(.025, .04, .18, '#ff9ecb', .2, .78, 0, { r: [0, 0, -.9] });
    for (const a of [.9, 2.6, 4.4]) k.cyl(.085, .055, .1, '#ffffff', Math.cos(a) * .3, .68, Math.sin(a) * .3, { seg: 14 }).cyl(.12, .1, .02, '#ff9ecb', Math.cos(a) * .3, .62, Math.sin(a) * .3, { seg: 14 }); } },
};
// Règle la taille de la pièce et la place du lance-saucisse et du panier. L = [demi-largeur, demi-longueur]
let ECH = 1;
function taille(N) { [LX, LZ] = N.L || [4.5, 8.3]; ECH = Math.max(1, LX / 4.5, LZ / 8.8); LANCE.x = N.l || 0; LANCE.z = LZ - 1.95; PANIER.x = (LX - 1.15) * (N.p || 1); PANIER.z = LZ - 1.15; }
