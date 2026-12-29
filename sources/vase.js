// =====================================================================
// VASE DE MÉMÉ : halo rouge qui bat au sol et panneau « interdit aux chiens », pour deviner qu'il ne faut pas y toucher
// Décor seulement : rien ici ne change les règles (sim.js) ni les mesures de difficulté
// =====================================================================
const ROUV = '#ff2a3c', panneauGeo = (() => {
  const k = new Kit(), plat = { r: [Math.PI / 2, 0, 0], seg: 30, glow: 3 }, patte = '#3a2438';
  k.cyl(.44, .44, .05, '#ffffff', 0, 0, 0, plat).add(torGeo(.42, .075, TAU, 34), ROUV, { glow: 3 });
  k.ball(.15, patte, 0, -.09, .03, { s: [1.15, .85, .25] }); for (const [x, y, r] of [[-.2, .06, .065], [-.075, .17, .072], [.075, .17, .072], [.2, .06, .065]]) k.ball(r, patte, x, y, .03, { s: [.85, 1.15, .4] });
  return k.push(0, 0, .075, 0, 1, 0, -Math.PI / 4).rbox(.095, .8, .04, .02, ROUV, 0, 0, 0, { glow: 3 }).pop().geo();
})();
const haloGeo = new Cir(1, 36).rotateX(-Math.PI / 2), bordGeo = new Tor(.93, .07, 6, 40).rotateX(-Math.PI / 2).scale(1, .1, 1);
const rougeur = () => new THREE.MeshBasicMaterial({ color: ROUV, transparent: true, opacity: 0, depthWrite: false });
function signale(g) {   // accroché à l'objet : il tombe, se cache et disparaît avec lui
  const v = g.sig = { halo: new THREE.Mesh(haloGeo, rougeur()), bord: new THREE.Mesh(bordGeo, rougeur()), pan: new THREE.Mesh(panneauGeo, MAT), peur: 0 };
  v.halo.position.y = .07; v.bord.position.y = .085; g.add(v.halo, v.bord, v.pan);
}
function animeVases(dt) {
  S.obj.forEach((o, i) => {
    if (!o.T.malus) return; const g = vues[i]; if (!g.sig) signale(g); if (!g.visible) return; const v = g.sig;
    const pres = S.phase === 'tir' && o.etat === 0 ? clamp(1.6 - Math.hypot(S.d.x - o.x, S.d.z - o.z) / 2.2, 0, 1) : 0; v.peur = lerp(v.peur, pres, 1 - Math.exp(-10 * dt));   // il tremble quand Doudou approche
    const t = calme ? .35 : (T * .75 + i * .13) % 1, bat = calme ? .5 : .5 + .5 * Math.sin(T * 4.7 + i);
    v.halo.scale.setScalar(.78 + bat * .06); v.halo.material.opacity = .26 + bat * .16 + v.peur * .2;
    v.bord.scale.setScalar(.62 + t * .62); v.bord.material.opacity = (1 - t) * .95;
    v.pan.position.set(0, 2.3 + (calme ? 0 : Math.sin(T * 2.4 + i) * .06), 0); v.pan.scale.setScalar(1 + v.peur * .35);
    v.pan.rotation.set(-.62, -g.rotation.y, calme ? 0 : Math.sin(T * 2.4 + i) * .07 + Math.sin(T * 40) * .16 * v.peur); if (!calme && v.peur > .02) g.m.rotation.z = Math.sin(T * 36) * .13 * v.peur;
  });
}
