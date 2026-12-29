
// =====================================================================
// PELOTE DE LAINE : la pelote, le fil qui se déroule, puis le fil qui se tend
// =====================================================================
const LAI = '#ff4f8b', LAI2 = '#ff86b0', laineG = new THREE.Group(); let pelM = null;
{ const k = new Kit().ball(.5, LAI, 0, 0, 0); for (let i = 0; i < 7; i++) k.add(torGeo(.485, .045, TAU, 30), i % 2 ? LAI2 : LAI, { p: [0, 0, 0], r: [i * .9, i * 1.7, i * .5] }); pelM = k.mesh(); pelM.castShadow = true; laineG.add(pelM); laineG.visible = false; scene.add(laineG); }
const NFIL = 420, filM = new THREE.InstancedMesh(new Cyl(.055, .055, 1, 6), uni(LAI), NFIL); filM.frustumCulled = false; filM.castShadow = false; filM.count = 0; scene.add(filM);
const FIL = { n: 0, t: 9, tr: 0, L: null }, filO = new THREE.Group(), filA = new V3(), filB = new V3(), filH = new V3(0, 1, 0);
const brin = (i, a, b, y, y2) => { filA.set(a[0], y, a[1]); filB.set(b[0], y2, b[1]); const l = filA.distanceTo(filB); filO.position.copy(filA).add(filB).multiplyScalar(.5); filB.sub(filA).normalize(); filO.quaternion.setFromUnitVectors(filH, filB); filO.scale.set(1, l + .04, 1); filO.updateMatrix(); filM.setMatrixAt(i, filO.matrix); };
FX.laine = (p) => { [620, 780, 980].forEach((f, i) => AU.note(f, .1, 'triangle', .2, 0, i * .06)); onde(p[1], p[2], 1.4, LAI2); vibre(12); };
FX.tend = (n) => { FIL.t = 0; AU.note(260, .24, 'triangle', .26, 1100); if (!n) return; AU.bruit(.16, .5, 1800, 1.2, 'bandpass', 600, .16); if (n > 2) setTimeout(() => { if (S.phase === 'croque' || S.phase === 'retour') { secousse = Math.max(secousse, .3); vibre(35); onomato(n > 5 ? 'FIIIOUTCH !' : 'ZWIP !', (S.d.x + S.fil[0][0]) / 2, 1.6, (S.d.z + S.fil[0][1]) / 2, LAI2); } }, 190); };
function animeLaine(dt) {
  const p = NIV.z.find((q) => q[0] === 'laine'); laineG.visible = !!p && (!S.usee || !!S.fil && (S.phase === 'tir' || S.phase === 'croque' && FIL.t < .75)); if (!p) { filM.count = 0; return; }
  const F = S.fil, tir = S.phase === 'tir', tendu = F && !tir && FIL.t < .75; FIL.t += dt;
  const sz = F && (tir || tendu) ? Math.max(.42, 1 - F.length * .006) : 1; laineG.position.set(p[1], .5 * sz + (chute < .6 ? (1 - chute / .6) * 6 : 0), p[2]); pelM.scale.setScalar(lerp(pelM.scale.x, sz, 1 - Math.exp(-10 * dt)));
  if (F && tir) { pelM.rotation.x += dt * Math.hypot(S.d.vx, S.d.vz) * 1.3; pelM.rotation.z += dt * 2; }
  if (!F || !(tir || tendu)) { filM.count = 0; FIL.n = 0; return; }
  const n = Math.min(F.length, NFIL - 1);
  if (tir) { if (FIL.n > n) FIL.n = 0; for (let i = Math.max(0, FIL.n - 1); i < n - 1; i++) brin(i, F[i], F[i + 1], .08, .08); FIL.n = n; brin(n - 1, F[n - 1], [S.d.x, S.d.z], .08, .5); filM.count = n;
    if ((FIL.tr -= dt) < 0) { FIL.tr = .12; for (const o of pris()) o.tremble = Math.max(o.tremble, .45); } }   // ce qui est déjà encerclé frémit
  else { const u = clamp((FIL.t - .1) / .45, 0, 1), e = u * u * (3 - 2 * u), a = F[0], b = [S.d.x, S.d.z], q = (i) => { const k = i / (n - 1); return [lerp(F[i][0], lerp(a[0], b[0], k), e), lerp(F[i][1], lerp(a[1], b[1], k), e)]; }, y = .08 + .42 * e; for (let i = 0; i < n - 1; i++) brin(i, q(i), q(i + 1), y, y); filM.count = n - 1; }
  filM.instanceMatrix.needsUpdate = true;
}
