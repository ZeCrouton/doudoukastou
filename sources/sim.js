// =====================================================================
// SIMULATION (aucun hasard : le même tir donne toujours le même résultat)
// =====================================================================
// Les saucisses ne cassent jamais rien : elles changent la façon dont Doudou casse.
// n : normale. m : merguez (dès qu'elle l'a mangée, Doudou devient folle et tourne en crachant du feu : tout compte là où elle l'attrape). b : gros boudin (part moins fort, mais Doudou grossit pour les tirs suivants).
const SAUC = { n: { r: R_SAUC, dog: 0, v: 1, f: 1 }, m: { r: R_SAUC, dog: 0, v: 1, f: 1 }, b: { r: .4, dog: 0, v: 1, f: .8 } };
const saucisse = () => S.lot[S.choix] || 'n';
let S, NIV = null; const FX = {};                      // FX : effets visuels et sonores, débranchés pendant les essais automatiques
const fx = (n, ...a) => { if (!S.muet && FX[n]) FX[n](...a); };
const neuf = () => ({
  phase: 'vise', t: 0, reste: NIV.s, score: 0, combo: 0, tirScore: 0, meilleurTir: 0, muet: false,
  booms: [], balles: [], nb: 0, peur: 0, distrait: 0, att: 0, chats: (NIV.ch || []).map((o) => ({ o, cd: 0 })), gros: 0, tm: 0, ip: 0, sauts: [], murs: (NIV.m || []).map(([x, z, w, d]) => ({ x, z, ca: 1, sa: 0, T: { w, d } })), choix: 0, lot: [...(NIV.t || 'nnnn'.slice(0, NIV.s))], obj: NIV.o.map(([type, x, z, a = 0], i) => { const T = TYPES[type]; return { x0: x, a0: a, i, type, T, x, z, a, ca: Math.cos(a), sa: Math.sin(a), pv: T.pv || 1, etat: 0, tremble: 0, choc: 0, tt: 0, dir: 1, retient: 0 }; }),
  s: { x: 0, z: 0, vx: 0, vz: 0, actif: false, h: 1.2 }, piste: [], d: { x: PANIER.x, z: PANIER.z, vx: 0, vz: 0, derape: 0 }, rebonds: 0, fil: null, serre: [], tenu: 0, usee: false,
});
// Collision d'un rond (x, z, r) avec un objet : renvoie la normale et la profondeur, ou null
function touche(o, x, z, r) {
  const dx = x - o.x, dz = z - o.z, T = o.T;
  if (T.r) { const d = Math.hypot(dx, dz), p = r + T.r - d; return p > 0 ? { nx: d ? dx / d : 0, nz: d ? dz / d : 1, p } : null; }
  const lx = dx * o.ca - dz * o.sa, lz = dx * o.sa + dz * o.ca, w = T.w / 2, h = T.d / 2, cx = clamp(lx, -w, w), cz = clamp(lz, -h, h);
  let nx = lx - cx, nz = lz - cz, d = Math.hypot(nx, nz), p;
  if (d > 1e-6) { p = r - d; if (p <= 0) return null; nx /= d; nz /= d; }
  else { const px = w - Math.abs(lx), pz = h - Math.abs(lz); if (px < pz) { nx = Math.sign(lx) || 1; nz = 0; p = px + r; } else { nx = 0; nz = Math.sign(lz) || 1; p = pz + r; } }
  return { nx: nx * o.ca + nz * o.sa, nz: -nx * o.sa + nz * o.ca, p };
}
// Sols et machines : p = [genre, x, z, largeur, longueur, ...]. La glace freine moins et fait déraper, la Lune aussi, un peu partout
const dans = (p, x, z) => Math.abs(x - p[1]) < p[3] / 2 && Math.abs(z - p[2]) < p[4] / 2;
const frotte = (x, z) => (NIV.lune ? .65 : 1) * (NIV.z.some((p) => p[0] === 'glace' && dans(p, x, z)) ? .3 : 1);
const debout = (o) => o.etat === 0, compte = (o) => !o.T.malus && !o.T.ressort && !o.T.seau;   // objets à casser
// Cloisons à l'intérieur de la pièce
function cloisons(b, r, e, cb) { for (const m of S.murs) { const c = touche(m, b.x, b.z, r); if (!c) continue; b.x += c.nx * c.p; b.z += c.nz * c.p; const q = b.vx * c.nx + b.vz * c.nz; if (q < 0) { b.vx -= (1 + e) * q * c.nx; b.vz -= (1 + e) * q * c.nz; cb && cb(); } } }
const barre = (x0, z0, x1, z1) => { if (!S.murs.length) return false; const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / .3); for (let i = 1; i < n; i++) { const x = lerp(x0, x1, i / n), z = lerp(z0, z1, i / n); for (const m of S.murs) if (touche(m, x, z, .35)) return true; } return false; };
// Contourner les cloisons : la pièce est quadrillée, puis on compte les pas depuis la saucisse en évitant les murs. Doudou descend vers les plus petits nombres
const MAILLE = .25, passe = (x, z, r) => !S.murs.some((m) => touche(m, x, z, r));
function chemin(x, z) {
  const nx = Math.floor(2 * (LX - .5) / MAILLE) + 1, nz = Math.floor(2 * (LZ - .5) / MAILLE) + 1, X = (i) => .5 - LX + i * MAILLE, Z = (j) => .5 - LZ + j * MAILLE;
  if (!NIV.libre) NIV.libre = Uint8Array.from({ length: nx * nz }, (_, k) => +passe(X(k % nx), Z(Math.floor(k / nx)), .805));
  const D = new Int32Array(nx * nz).fill(-1), F = [], droit = (a, b) => { for (let t = 0; t <= 8; t++) if (!passe(lerp(x, a, t / 8), lerp(z, b, t / 8), .02)) return false; return true; };
  let m = 1e9; const A = []; for (let k = 0; k < D.length; k++) if (NIV.libre[k]) { const a = X(k % nx), b = Z(Math.floor(k / nx)), q = Math.hypot(a - x, b - z); if (q < 1.8 && droit(a, b)) { A.push([k, q]); m = Math.min(m, q); } }
  for (const [k, q] of A) if (q < m + .3) { D[k] = 0; F.push(k); }
  const T = NIV.z.filter((p) => p[0] === 'trou'), case1 = (a, b) => clamp(Math.round((b - Z(0)) / MAILLE), 0, nz - 1) * nx + clamp(Math.round((a - X(0)) / MAILLE), 0, nx - 1);   // les terriers sont des raccourcis
  const L = T.map((p) => { const q = T.find((u) => u !== p && u[3] === p[3]); return [case1(p[1], p[2]), case1(q[1], q[2]), p, q]; });
  for (let t = 0; t < F.length; t++) { const k = F[t], i = k % nx; for (const q of [i ? k - 1 : -1, i < nx - 1 ? k + 1 : -1, k - nx, k + nx, ...L.filter((l) => l[1] === k).map((l) => l[0])]) if (q >= 0 && q < D.length && NIV.libre[q] && D[q] < 0) { D[q] = D[k] + 1; F.push(q); } }
  return { x, z, nx, nz, D, X, Z, T: L.filter(([a, b]) => D[b] >= 0 && D[a] === D[b] + 1) };
}
// Le point du chemin le plus proche de la saucisse que Doudou peut rejoindre tout droit
function etape(C, x, z) { let b = null, n = 1e9; const i0 = Math.round((x - C.X(0)) / MAILLE), j0 = Math.round((z - C.Z(0)) / MAILLE); for (let j = Math.max(0, j0 - 9); j <= Math.min(C.nz - 1, j0 + 9); j++) for (let i = Math.max(0, i0 - 9); i <= Math.min(C.nx - 1, i0 + 9); i++) { const d = C.D[j * C.nx + i]; if (d < 0) continue; const a = C.X(i), c = C.Z(j), q = d + Math.hypot(a - x, c - z) * .01; if (q >= n) continue; let ok = true; for (let t = 1; t <= 8 && ok; t++) ok = passe(lerp(x, a, t / 8), lerp(z, c, t / 8), Math.min(.7, .1 + t * .15)); if (ok) { n = q; b = [a, c]; } } return b; }
// Ce qu'il reste à casser pour finir : une sorte d'objet (NIV.c) ou tout
const vise1 = (o) => compte(o) && (!NIV.c || NIV.c[0] === '*' || o.type === NIV.c[0]), restants = () => S.obj.reduce((n, o) => n + (vise1(o) && o.etat !== 2 ? 1 : 0), 0);
const tapis = (b, dt) => { for (const p of NIV.z) if (p[0] === 'tapis' && dans(p, b.x, b.z)) { b.x += p[5] * dt; b.z += p[6] * dt; } };   // tapis roulant : emporte la saucisse et Doudou
function rouleTrain() { const [cx, cz, R] = NIV.tr; for (const o of S.obj) if (o.T.tourne && o.etat === 0) { const h = o.a0 + S.tm * 1.05; o.x = cx + Math.cos(h) * R; o.z = cz + Math.sin(h) * R; o.ca = -Math.sin(h); o.sa = -Math.cos(h); o.a = Math.atan2(o.sa, o.ca); } }
function murs(b, r, e, cb) {
  if (b.x > LX - r) { b.x = LX - r; if (b.vx > 0) { b.vx *= -e; cb && cb(); } } if (b.x < r - LX) { b.x = r - LX; if (b.vx < 0) { b.vx *= -e; cb && cb(); } }
  if (b.z > LZ - r) { b.z = LZ - r; if (b.vz > 0) { b.vz *= -e; cb && cb(); } } if (b.z < r - LZ) { b.z = r - LZ; if (b.vz < 0) { b.vz *= -e; cb && cb(); } }
}
function casse(o, vx, vz, chaine) {
  if (o.etat === 2 || o.T.ressort) return;
  if (o.T.malus) { if (NIV.c && S.reste) { /* niveau à cible : il coûte une saucisse (la dernière du râtelier). S'il n'en reste plus, il coûte des points : un niveau gagné garde toujours son étoile */ o.etat = 2; confisque(); fx('mamie', o, vx, vz, true); return; } /* le vase coûte toujours ses points, même si le score passe sous zéro */ o.etat = 2; S.score -= o.T.malus; S.tirScore = Math.max(0, S.tirScore - o.T.malus); fx('mamie', o, vx, vz); return; }
  o.pv--; S.combo++;
  const pts = o.T.pts * mult(S.combo); S.score += pts; S.tirScore += pts;
  if (o.pv > 0) { o.tremble = 1; fx('abime', o, vx, vz, pts); return; }
  o.etat = 2; if (o.T.seau && S.phase === 'tir' && !S.folie) renverse(o, vx, vz); fx('casse', o, vx, vz, pts, chaine); if (o.T.boum) S.booms.push({ x: o.x, z: o.z, r: o.T.boum, t: .16 });
}
// Pelote de laine (une seule par niveau) : Doudou accroche le fil en passant, il se déroule derrière elle, puis se tend quand elle mange. Tout ce qui se trouve entre le fil et la ligne droite est balayé
function encercle(o, F) { let w = 0; for (let i = 0, n = F.length; i < n; i++) { const [ax, az] = F[i], [bx, bz] = F[(i + 1) % n], c = (bx - ax) * (o.z - az) - (o.x - ax) * (bz - az); if (az <= o.z) { if (bz > o.z && c > 0) w++; } else if (bz <= o.z && c < 0) w--; } return w !== 0; }
const attrape = (o, F) => { const r = o.T.r || Math.min(o.T.w, o.T.d) / 2; return encercle(o, F) || F.length > 5 && [0, 1, 2, 3].some((i) => encercle({ x: o.x + [r, -r, 0, 0][i], z: o.z + [0, 0, r, -r][i] }, F)); };   // il suffit que le fil l'accroche par un bord
const pris = () => S.fil ? S.obj.filter((o) => o.etat === 0 && !o.T.ressort && !o.T.fixe && attrape(o, S.fil)) : [];
function tend() { if (!S.fil) return; S.fil.push([S.d.x, S.d.z]); const L = pris().map((o) => [Math.hypot(o.x - S.d.x, o.z - S.d.z), o.i]).sort((a, b) => a[0] - b[0]); S.serre = L.map(([, i], k) => [i, .18 + .4 * k / Math.max(6, L.length)]); S.tenu = L.length; fx('tend', L.length); }
function serreFil(dt) { for (const q of S.serre) q[1] -= dt; while (S.serre.length && S.serre[0][1] <= 0) { const o = S.obj[S.serre.shift()[0]]; if (o.etat !== 0) continue; if (!o.T.geant) o.pv = 1; const [px, pz] = S.fil[0], x = (px + S.d.x) / 2 - o.x, z = (pz + S.d.z) / 2 - o.z, l = Math.hypot(x, z) || 1; casse(o, x / l * 7, z / l * 7, true); } }
function heurte(o, vx, vz) {               // Doudou (ou un meuble) percute un objet
  if (o.T.tombe && o.etat === 0) {         // les meubles hauts basculent et écrasent ce qui est devant
    o.etat = 1; o.tt = 0; o.pv = 1; const nx = o.sa, nz = o.ca, q = vx * nx + vz * nz; o.dir = q < 0 ? -1 : 1; o.vx = nx * o.dir * 5; o.vz = nz * o.dir * 5; fx('bascule', o);
  } else if (o.etat === 0) casse(o, vx, vz, false);
}
// Le chat change de cachette : le meuble libre le plus proche, sinon il s'en va
function demenage(c) { const a = S.obj[c.o]; let m = 1e9, n = -1; S.obj.forEach((o, i) => { if (o.etat !== 0 || i === c.o || !HOTES.has(o.type) || S.chats.some((x) => x !== c && x.o === i)) return; const q = Math.hypot(o.x - a.x, o.z - a.z); if (q > 2 && q < m) { m = q; n = i; } }); c.o = n; }
function confisque() { S.reste--; let i = S.lot.length - 1; while (i > 0 && (!S.lot[i] || i === S.choix && S.reste)) i--; S.lot[i] = null; if (!S.lot[S.choix]) S.choix = Math.max(0, S.lot.findIndex((x) => x)); }
// Le seau se renverse : quatre balles partent en éventail devant Doudou
function renverse(o, vx, vz) { const h = Math.atan2(vz, vx) || 0; S.balles = [-.75, .5, -.2, 1.05].map((e, i) => ({ x: o.x, z: o.z, vx: Math.cos(h + e) * (9 + i * 1.7), vz: Math.sin(h + e) * (9 + i * 1.7) })); S.nb = 0; S.distrait = 4.2; S.perdu = S.combo; S.combo = 0; fx('seau', o); }
function lance(ang, force) { S.type = saucisse(); S.lot[S.choix] = null; S.choix = Math.max(0, S.lot.findIndex((x) => x));               // ang : 0 = tout droit vers le haut, positif = vers la droite
  const v = lerp(REG.vmin, REG.vmax, force) * SAUC[S.type].f * (1 + (ECH - 1) * .35); S.reste--; S.phase = 'tir'; S.t = 0; S.combo = 0; S.tirScore = 0; S.rebonds = 0; S.folie = 0; S.peur = 0; S.distrait = 0; S.balles = []; S.att = 0; S.oubli = false; S.griffe = false; S.sorti = null; S.glisse = false; S.ip = 0; S.bute = 0; S.cale = 0; S.saute = 0; S.route = null; S.sauts = []; S.canons = []; S.fil = null; S.serre = []; S.tenu = 0; for (const o of S.obj) if (!o.T.tourne) o.x = o.x0;
  Object.assign(S.s, { x: LANCE.x, z: LANCE.z, vx: Math.sin(ang) * v, vz: -Math.cos(ang) * v, actif: true });
  S.piste = [[LANCE.x, LANCE.z]]; S.pt = 0; fx('lance', force);
}
const PAS = 1 / 120, PRIME = 1000, CHARGE = 6;   // prime pour avoir délogé le chat
// Copie muette de la partie, pour essayer un tir sans le jouer
const double = (A) => ({ ...A, muet: true, booms: A.booms.map((x) => ({ ...x })), balles: [], chats: A.chats.map((c) => ({ ...c })), sauts: [], lot: [...A.lot], obj: A.obj.map((o) => ({ ...o })), s: { ...A.s }, d: { ...A.d }, piste: [] });
function pas() {
  const s = S.s, d = S.d, dt = PAS, Y = SAUC[S.type || 'n'], RS = Y.r, RD = R_DOG + Y.dog + S.gros * .42;
  for (const o of S.obj) {
    if (o.etat === 1) { o.tt += dt / .42; if (o.tt >= 1) { casse(o, o.vx, o.vz, false);
      const nx = o.sa * o.dir, nz = o.ca * o.dir; for (const q of S.obj) if (q !== o && q.etat === 0) { const dx = q.x - o.x, dz = q.z - o.z, f = dx * nx + dz * nz, l = Math.abs(dx * o.ca - dz * o.sa), m = q.T.r || Math.min(q.T.w, q.T.d) / 2; if (f > 0 && f < o.T.h + m && l < o.T.w / 2 + m) q.T.tombe ? heurte(q, nx * 5, nz * 5) : casse(q, nx * 5, nz * 5, true); } } }
    if (o.retient > 0) o.retient -= dt;
  }
  // Explosions : tout ce qui est autour casse, et les autres explosifs se déclenchent à leur tour
  for (let i = S.booms.length - 1; i >= 0; i--) { const b = S.booms[i]; if ((b.t -= dt) > 0) continue; S.booms.splice(i, 1); fx('boum', b);
    for (const o of S.obj) if (o.etat === 0 && !o.T.ressort && touche(o, b.x, b.z, b.r)) { const dx = o.x - b.x, dz = o.z - b.z, l = Math.hypot(dx, dz) || 1; o.pv = 1; casse(o, dx / l * 8, dz / l * 8, true); } }
  // Son meuble casse avant qu'il ait pu griffer : il décampe pour de bon, et ça rapporte gros. Sinon il change de cachette
  for (const c of S.chats) if (c.o >= 0 && S.obj[c.o].etat !== 0) { const a = c.o; if (S.griffe) { demenage(c); c.cd = .8; fx('chatFuit', c, a); } else { c.o = -1; S.deloges = (S.deloges || 0) + 1; S.score += PRIME; S.tirScore += PRIME; fx('deloge', c, a); } }
  if (S.serre.length) serreFil(dt);
  if (S.phase !== 'tir') return;
  S.t += dt;
  for (const o of S.obj) if (o.T.roule && o.etat === 0) o.x = o.x0 + Math.sin(S.t * 1.7) * o.T.roule;   // caddies
  if (NIV.tr) { S.tm += dt; rouleTrain(); }
  // --- Saucisse
  let v = Math.hypot(s.vx, s.vz); if (S.folie) v = 0; else {
  if (v > 0) { const nv = Math.max(0, v - (REG.frein * frotte(s.x, s.z) + 6 * Math.max(0, S.t - S.att - 6)) * dt); s.vx *= nv / v; s.vz *= nv / v; v = nv; }
  for (const p of NIV.z) if (p[0] === 'vent' && Math.abs(s.x - p[1]) < p[3] / 2 && Math.abs(s.z - p[2]) < p[4] / 2) { s.vx += p[5] * dt; s.vz += p[6] * dt; }
  s.x += s.vx * dt; s.z += s.vz * dt; tapis(s, dt);
  NIV.z.forEach((p, i) => { if (p[0] !== 'canon' || S.canons.includes(i) || Math.hypot(s.x - p[1], s.z - p[2]) > .62) return; S.canons = [...S.canons, i]; s.x = p[1]; s.z = p[2]; s.vx = Math.sin(p[3]) * 19; s.vz = -Math.cos(p[3]) * 19; S.piste.push([s.x, s.z]); fx('canon', p); });   // canon : avale la saucisse et la renvoie, une fois par tir
  for (const p of NIV.z) if (p[0] === 'trou') { const k = p[3] + ',' + p[1] + ',' + p[2]; if (Math.hypot(s.x - p[1], s.z - p[2]) < .46) { if (S.sorti !== k) { const q = NIV.z.find((u) => u !== p && u[0] === 'trou' && u[3] === p[3]); s.x = q[1]; s.z = q[2]; S.sorti = q[3] + ',' + q[1] + ',' + q[2]; S.piste.push([p[1], p[2]]); S.sauts.push([S.piste.length - 1, p, q]); S.piste.push([q[1], q[2]]); fx('trou', p, q); break; } } else if (S.sorti === k) S.sorti = null; }
  const reb = () => { S.rebonds++; fx('rebond', v); };
  murs(s, RS, REG.rebond, reb); cloisons(s, RS, REG.rebond, reb);
  for (const o of S.obj) if (debout(o)) { const c = touche(o, s.x, s.z, RS); if (c) { s.x += c.nx * c.p; s.z += c.nz * c.p; const q = s.vx * c.nx + s.vz * c.nz; if (q < 0) { s.vx -= 1.95 * q * c.nx; s.vz -= 1.95 * q * c.nz; o.tremble = Math.min(1, v / 14); if (o.T.fixe) { s.vx *= .03; s.vz *= .03; } if (o.T.ressort && S.t < 5 && !(o.retient > 0)) { const n = Math.hypot(s.vx, s.vz) || 1, w = Math.min(20, Math.max(9, n + 4)); s.vx *= w / n; s.vz *= w / n; o.retient = .1; fx('ressort', o); } reb(); } } }
  if ((S.pt += dt) > .02) { S.pt = 0; S.piste.push([s.x, s.z]); } }
  // --- Doudou suit la trace de la saucisse, avec un peu de retard et beaucoup d'élan
  const i = Math.floor(Math.max(0, S.t - REG.retard) / .025), der = S.piste.length - 1, lent = v < 3.2 || S.t - S.att > 9;
  let [cx, cz] = lent || i >= der ? [s.x, s.z] : S.piste[i];
  if (S.murs.length) {                     // pièce cloisonnée : si un mur coupe la route, Doudou reste sur la trace (et passe par les terriers)
    for (let j = Math.min(der, S.ip + 45); j > S.ip; j--) if (!S.sauts.some(([k]) => k >= S.ip && k < j) && Math.hypot(S.piste[j][0] - d.x, S.piste[j][1] - d.z) < 1) { S.ip = j; break; }
    const h = S.sauts.find(([k]) => k >= S.ip); if (h && Math.hypot(h[1][1] - d.x, h[1][2] - d.z) < .95) { d.x = h[2][1]; d.z = h[2][2]; S.ip = h[0] + 1; fx('trou', h[1], h[2]); }
    if (h || barre(d.x, d.z, cx, cz)) { const k = Math.min(der, S.ip + 14, h ? h[0] : der); [cx, cz] = S.piste[k]; if (barre(d.x, d.z, cx, cz)) [cx, cz] = S.piste[Math.min(der, S.ip + 4)]; }
    // Elle bute contre une cloison et la saucisse est de l'autre côté : elle fait le tour, ou passe par un terrier
    if (!(S.distrait > 0) && !S.folie && !(S.peur > 0) && S.t > .8) {
      if (!barre(d.x, d.z, s.x, s.z)) { S.route = null; S.bute = 0; } else if (Math.hypot(d.vx, d.vz) < 2) S.bute += dt; else if (S.t - S.att > 4.5) S.bute += dt * .5;
      if (S.bute > (lent ? .15 : .45)) { if (!S.route || Math.hypot(S.route.x - s.x, S.route.z - s.z) > .5) S.route = chemin(s.x, s.z);
        const u = S.route.T.find(([, , p]) => Math.hypot(p[1] - d.x, p[2] - d.z) < .7); if (u) { d.x = u[3][1]; d.z = u[3][2]; fx('trou', u[2], u[3]); }
        const e = etape(S.route, d.x, d.z); if (e) [cx, cz] = e; }
    }
  }
  if (S.distrait > 0) {                    // baballes : la saucisse attendra
    S.att += dt; S.distrait -= dt; for (const b of S.balles) { const n = Math.hypot(b.vx, b.vz), q = n ? Math.max(0, n - 4.5 * dt) / n : 0; b.vx *= q; b.vz *= q; b.x += b.vx * dt; b.z += b.vz * dt; murs(b, .2, .8); cloisons(b, .2, .8); for (const o of S.obj) if (debout(o)) { const k = touche(o, b.x, b.z, .2); if (k) { b.x += k.nx * k.p; b.z += k.nz * k.p; const w = b.vx * k.nx + b.vz * k.nz; if (w < 0) { b.vx -= 1.8 * w * k.nx; b.vz -= 1.8 * w * k.nz; } } } }
    const b = S.balles[S.nb]; if (!b || S.distrait <= 0) { S.distrait = 0; S.oubli = true; } else { cx = b.x; cz = b.z; if (Math.hypot(b.x - d.x, b.z - d.z) < RD + .28) { b.prise = 1; S.nb++; fx('balle', b); } }
  }
  if (S.folie) { S.folie += dt; const R = .6 + 1.7 * Math.min(1, S.folie / 1.1); S.fh += 13 / Math.max(1.1, R) * dt; cx = clamp(S.fx0 + Math.cos(S.fh) * R, RD - LX, LX - RD); cz = clamp(S.fz0 + Math.sin(S.fh) * R, RD - LZ, LZ - RD); }
  let ax = cx - d.x, az = cz - d.z; const l = Math.hypot(ax, az) || 1, vd = S.folie ? Math.min(16, 5 + l * 14) : S.t < .12 ? 0 : Math.min(REG.dogV * Y.v * (1 + (ECH - 1) * .3), 3 + l * 9);
  ax = ax / l * vd - d.vx; az = az / l * vd - d.vz; const f = Math.hypot(ax, az), glisse = NIV.z.some((p) => (p[0] === 'flaque' && Math.hypot(d.x - p[1], d.z - p[2]) < 1.05 || p[0] === 'eau' && Math.abs(d.x - p[1]) < p[3] / 2 && Math.abs(d.z - p[2]) < p[4] / 2)), patine = NIV.z.some((p) => p[0] === 'glace' && dans(p, d.x, d.z)), m = Math.min(1, REG.dogA * Y.v * (1 - S.gros * .12) * (S.folie ? 4 : glisse ? .16 : patine ? .35 : NIV.lune ? .7 : 1) * dt / (f || 1)); if (glisse && !S.glisse) fx('glisse'); S.glisse = glisse;
  if (S.peur > 0) S.peur -= dt; else { d.vx += ax * m; d.vz += az * m; }
  if (!S.folie && !(S.distrait > 0)) { if (S.fil) { const q = S.fil[S.fil.length - 1]; if (Math.hypot(q[0] - d.x, q[1] - d.z) > .3) S.fil.push([d.x, d.z]); } else if (!S.usee) for (const p of NIV.z) if (p[0] === 'laine' && Math.hypot(d.x - p[1], d.z - p[2]) < RD + .5) { S.fil = [[p[1], p[2]], [d.x, d.z]]; S.usee = true; fx('laine', p); } }
  d.derape = f > 7 ? Math.min(1, f / 16) : 0; d.x += d.vx * dt; d.z += d.vz * dt; tapis(d, dt);
  cloisons(d, Math.min(RD, .8), .3); murs(d, RD, .35, () => { if (Math.hypot(d.vx, d.vz) > 3) fx('mur'); });
  if (Math.hypot(d.vx, d.vz) < 1.2 && S.t > .8 && !S.folie && Math.hypot(s.x - d.x, s.z - d.z) > 1.5) S.cale += dt; else S.cale = 0;
  if (S.cale > .3) S.saute = .8; if (S.saute > 0) S.saute -= dt;   // calée contre un ressort : elle saute par-dessus
  for (const o of S.obj) if (debout(o) && o.T.ressort && S.t < 6.5 && !(S.saute > 0)) { const c = touche(o, d.x, d.z, RD); if (c) { d.x += c.nx * c.p; d.z += c.nz * c.p; const q = d.vx * c.nx + d.vz * c.nz; if (q < 0) { d.vx -= 1.3 * q * c.nx; d.vz -= 1.3 * q * c.nz; } } }
  for (const c of S.chats) if (c.o >= 0) {   // Doudou frôle la cachette : le chat griffe, elle détale à l'opposé
    const o = S.obj[c.o]; if (c.cd > 0) { c.cd -= dt; continue; } if (S.griffe || S.folie || S.peur > 0) continue;   // une seule griffure par tir
    const k = touche(o, d.x, d.z, RD + .75); if (!k) continue; const w = d.vx * k.nx + d.vz * k.nz; if (-w > CHARGE) continue;   // elle fonce droit dessus : trop tard pour griffer
    d.vx = (d.vx - w * k.nx) * .4 + k.nx * 15; d.vz = (d.vz - w * k.nz) * .4 + k.nz * 15; S.peur = .6; S.griffe = true; S.griffeur = S.chats.indexOf(c); S.att += .6; S.perdu = S.combo; S.combo = 0; c.cd = 1.4; const a = c.o; demenage(c); fx('chat', c, a, k); }
  if (S.oubli) { S.phase = 'croque'; S.t = 0; s.actif = false; S.meilleurTir = Math.max(S.meilleurTir, S.tirScore); fx('oubli'); return; }
  if (S.distrait > 0) return;              // tout à ses balles, elle saute par-dessus les objets sans rien casser
  if (S.peur > 0) { for (const o of S.obj) if (debout(o) && !o.T.ressort) { const c = touche(o, d.x, d.z, RD - .1); if (c) { d.x += c.nx * c.p; d.z += c.nz * c.p; const w = d.vx * c.nx + d.vz * c.nz; if (w < 0) { d.vx -= 1.5 * w * c.nx; d.vz -= 1.5 * w * c.nz; } } } return; }
  for (const o of S.obj) if (debout(o) && !o.T.ressort && !(o.retient > 0)) { const c = touche(o, d.x, d.z, o.T.fixe ? RD + .7 : RD); if (c) {
    const vx = d.vx, vz = d.vz, k = o.T.freine || .92; heurte(o, vx, vz); d.vx *= k; d.vz *= k;
    if (o.etat === 0) { d.x += c.nx * c.p; d.z += c.nz * c.p; const q = vx * c.nx + vz * c.nz; if (q < 0) { d.vx = vx - 1.5 * q * c.nx; d.vz = vz - 1.5 * q * c.nz; } o.retient = .12; }
  } }
  const mange = () => { tend(); S.phase = 'croque'; S.t = 0; s.actif = false; if (S.type === 'b') S.gros++; S.meilleurTir = Math.max(S.meilleurTir, S.tirScore); fx('croque'); };
  if (S.folie) { if (S.folie > 1.9) mange(); return; }
  const mur = () => S.murs.some((m) => [.2, .3, .4, .5, .6, .7, .8].some((u) => touche(m, lerp(d.x, s.x, u), lerp(d.z, s.z, u), .01)));   // pas de bouchée à travers une cloison
  if (S.t - S.att > 13) { S.oubli = true; return; }   // jamais vu en pratique : elle renonce, plutôt que de se retrouver d'un coup sur la saucisse
  if ((v < REG.prise || S.t - S.att > 9) && S.t > .6 && Math.hypot(s.x - d.x, s.z - d.z) < RD + .22 && !mur()) { if (S.type === 'm') { S.folie = .001; S.fx0 = d.x; S.fz0 = d.z; S.fh = Math.atan2(d.vz, d.vx); s.actif = false; fx('pique'); } else mange(); }
}
// Trajectoire jusqu'au premier rebond, pour les pointillés
function vise(ang, force) { const RS = SAUC[saucisse()].r;
  const v = lerp(REG.vmin, REG.vmax, force) * SAUC[saucisse()].f * (1 + (ECH - 1) * .35);
  const p = { x: LANCE.x, z: LANCE.z }, ux = Math.sin(ang), uz = -Math.cos(ang), P = []; let n = 0, e = v * v;                // e : l'élan qu'il lui reste
  for (; n < 700 && e > 0; n++) { e -= .1 * REG.frein * frotte(p.x, p.z); p.x += ux * .05; p.z += uz * .05; if (Math.abs(p.x) > LX - RS || Math.abs(p.z) > LZ - RS || S.obj.some((o) => debout(o) && touche(o, p.x, p.z, RS)) || S.murs.some((m) => touche(m, p.x, p.z, RS)) || NIV.z.some((q) => q[0] === 'trou' && Math.hypot(p.x - q[1], p.z - q[2]) < .4 || q[0] === 'canon' && Math.hypot(p.x - q[1], p.z - q[2]) < .62)) break; if (n % 9 === 8) P.push([p.x, p.z]); }
  return { P, x: p.x, z: p.z };
}

