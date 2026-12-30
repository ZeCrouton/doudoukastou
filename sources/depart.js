
// =====================================================================
// DÉPART
// =====================================================================
let avant = 0, arret = false;
function boucle(t) { if (arret) return; requestAnimationFrame(boucle); const dt = (t - avant) / 1000; if (dt <= 0) return; if (dt > .5) { avant = t; FL.saut = 25; return; } if (saute(dt)) { FL.t.length = 0; return; } avant = t; image(Math.min(dt, .05)); if ($('niveaux').hidden && !(palier <= 3 && T - FL.doigt > 4.9 && !chezNous())) mesure(dt); }
addEventListener('resize', cadre); document.addEventListener('visibilitychange', () => { FL.saut = 40; FL.t.length = 0; });
// On reprend là où le joueur en est, pas au dernier niveau rejoué ; sauf si le jeu vient de se recharger entre deux niveaux
let enSuite = false; try { enSuite = !!sessionStorage.getItem('kastou_suite'); } catch (e) {}
let depart = enSuite || SAVE.tout || aFaire() >= NIVEAUX.length ? clamp(SAVE.dernier | 0, 0, NIVEAUX.length - 1) : aFaire(); if (!ouvert(depart)) depart = 0; NIV = NIVEAUX[depart]; taille(NIV); S = neuf(); majHud(); cadre(); va(depart); if (SAVE.muet) { AU.coupe = true; $('son').setAttribute('aria-pressed', true); $('son').setAttribute('aria-label', 'Remettre le son'); } accueil(); try { if (sessionStorage.getItem('kastou_suite')) { sessionStorage.removeItem('kastou_suite'); finAccueil(); } } catch (e) {} AU.init(); MU.tic(); if (document.fonts) document.fonts.ready.then(cadre);
requestAnimationFrame((t) => { avant = t; boucle(t); });
// Retour sur une fenêtre restée ouverte pendant qu'on avançait dans une autre : elle se remet au bon niveau, sauf si une partie est en cours
function rattrape() {
  if (document.hidden) return; const n = aFaire(); fusionne(); const m = aFaire(); if (m <= n || m >= NIVEAUX.length) return;
  if (chezNous()) { if (!AC.part) { va(m); accueil(); } } else if ($('niveaux').hidden && $('garderobe').hidden && S.phase === 'vise' && S.reste === NIV.s && !tire) va(m);
}
document.addEventListener('visibilitychange', rattrape); addEventListener('pageshow', rattrape);
