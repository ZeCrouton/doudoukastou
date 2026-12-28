
// =====================================================================
// APPLICATION : installation sur l'écran d'accueil, jeu hors ligne et mise à jour automatique
// =====================================================================
const enLigne = location.protocol.startsWith('http') && !!document.querySelector('link[rel=manifest]'), installe = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let invite = null; const majInstaller = () => { $('h-install').hidden = !enLigne || installe(); };
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); invite = e; majInstaller(); }); addEventListener('appinstalled', () => { invite = null; $('h-install').hidden = true; });
$('h-install').onclick = async () => {
  if (invite) { const i = invite; invite = null; i.prompt(); const c = await i.userChoice; if (c.outcome === 'accepted') $('h-install').hidden = true; return; }
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  $('h-install').textContent = ios ? 'Touche Partager, puis « Sur l\'écran d\'accueil »' : 'Menu du navigateur, puis « Installer »'; setTimeout(() => { $('h-install').textContent = 'Installer le jeu'; }, 6000);
};
majInstaller(); if (enLigne && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
// La nouvelle version est téléchargée en entier, puis le jeu se recharge tout seul, seulement depuis l'accueil ou le choix des niveaux
const MAJ = { vue: 0, dernier: 0, charge: false };
async function chercheMaj() {
  if (!enLigne || document.hidden || MAJ.vue || MAJ.charge || Date.now() - MAJ.dernier < 25000) return; MAJ.dernier = Date.now(); MAJ.charge = true;
  try {
    const r = await fetch(location.pathname, { method: 'HEAD', cache: 'no-store' }), date = (x) => Date.parse(x.headers.get('last-modified')), ici = Date.parse(document.lastModified) + 1000;
    if (r.ok && date(r) > ici) { const n = await fetch(location.pathname, { cache: 'no-cache' }); await n.arrayBuffer(); if (n.ok && date(n) > ici) { MAJ.vue = date(n); appliqueMaj(); } }
  } catch (e) {}
  MAJ.charge = false;
}
function appliqueMaj() {
  if (!MAJ.vue || AC.part || !chezNous() && $('niveaux').hidden) return;
  try { if (+sessionStorage.getItem('kastou_maj') === MAJ.vue) return; sessionStorage.setItem('kastou_maj', MAJ.vue); } catch (e) { return; }   // un seul rechargement par version
  garde(); location.reload();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) { appliqueMaj(); chercheMaj(); } }); setInterval(() => { appliqueMaj(); chercheMaj(); }, 30000); setTimeout(chercheMaj, 3000);
