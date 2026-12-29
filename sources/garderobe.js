
// =====================================================================
// GARDE-ROBE : des chapeaux à gagner avec les étoiles. Doudou porte celui qu'on a choisi au début de chaque partie
// =====================================================================
const CHAPS = [
  ['couvercle', 'Le couvercle'], ['feuilles', 'Les feuilles mortes'], ['bobo', 'L\'infirmière'], ['passoire', 'La passoire'], ['cartable', 'L\'écolière'], ['noeud', 'Le gros nœud'],
  ['toque', 'La cheffe'], ['culotte', 'La culotte'], ['lunettes', 'La star'], ['cornet', 'Le cornet'], ['bouee', 'La bouée'], ['abatjour', 'L\'abat-jour'],
  ['explorateur', 'L\'exploratrice'], ['bain', 'Le bain moussant'], ['papillon', 'Les antennes'], ['casque', 'La DJ'], ['moustache', 'La moustache'], ['poule', 'La poule'],
  ['fete', 'La fêtarde'], ['nuit', 'Le bonnet de nuit'], ['cigale', 'La cigale'], ['glace', 'La poche à glace'], ['noel', 'Le lutin'], ['pixels', 'La pixelisée'],
  ['casquette', 'La casquette'], ['echarpe', 'La skieuse'], ['souris', 'Les souris'], ['cowboy', 'La cow-girl'], ['cone', 'Le cône'], ['tuba', 'La plongeuse'],
  ['hotdog', 'Le hot-dog'], ['abeille', 'L\'abeille'], ['clown', 'La clown'], ['tutu', 'La danseuse'], ['aileron', 'Le requin'], ['lapin', 'Le lapin'],
  ['helice', 'L\'hélice'], ['criniere', 'La lionne'], ['gamelle', 'La gamelle'], ['pieuvre', 'La pieuvre'], ['fantome', 'Le fantôme'], ['dragon', 'La dragonne'],
  ['gateau', 'Le gâteau'], ['viking', 'La viking'], ['pirate', 'La pirate'], ['heaume', 'La chevalière'], ['disco', 'La disco'], ['stego', 'La dino'],
  ['trophee', 'La championne'], ['pharaon', 'La pharaonne'], ['couronne', 'La reine'],
  ['licorne', 'La licorne'], ['ovni', 'L\'ovni'], ['scaphandre', 'Le scaphandre'], ['aureole', 'L\'ange'], ['planetes', 'Les planètes'], ['astronaute', 'L\'astronaute'],
];
// Étoiles demandées : tous les 3 pour les dix premiers, puis régulièrement jusqu'au niveau 100 (nombre fixe : ajouter des niveaux ne doit jamais reprendre un chapeau déjà gagné)
const PRIXCHAP = CHAPS.map((_, i) => i < 10 ? 3 * (i + 1) : Math.round(30 + (i - 9) * (100 * 2.9 - 30) / (CHAPS.length - 10)));
const totalEt = () => NIVEAUX.reduce((t, _, i) => t + etoiles(i), 0), aChap = (i, t = totalEt()) => SAVE.chapTous || t >= PRIXCHAP[i], nbChap = () => { const t = totalEt(); return CHAPS.filter((_, i) => aChap(i, t)).length; };
const chapeau = () => { const i = CHAPS.findIndex(([h]) => h === SAVE.chap); return i >= 0 && aChap(i) ? SAVE.chap : 'rien'; };

// ---------- Portraits : dessinés une seule fois, un par image, pour ne pas figer l'écran ----------
const VI = { r: null, sc: null, cam: null, faits: {}, file: [] };
function portrait(h) {
  if (VI.faits[h]) return VI.faits[h];
  if (!VI.r) { VI.r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); VI.r.setClearColor(0, 0); VI.r.setPixelRatio(1); VI.r.setSize(168, 168); const s = VI.sc = new THREE.Scene(), c = VI.cam = new THREE.PerspectiveCamera(20, 1, 1, 40); c.position.set(0, 2, 6.6); c.lookAt(.12, 1.42, 0); s.add(new THREE.HemisphereLight('#fff8ea', '#b0707a', 1.7)); const l = new THREE.DirectionalLight('#ffeec8', 2.6); l.position.set(-6, 9, 12); s.add(l); }
  const d = makeDog('boxer', h); d.root.traverse((o) => { o.frustumCulled = false; }); d.root.rotation.y = Math.PI + .5; poseDog(d, 'idle', 0, 1); d.head.rotation.y = -.25; VI.sc.add(d.root); VI.r.render(VI.sc, VI.cam); VI.faits[h] = VI.r.domElement.toDataURL(); VI.sc.remove(d.root); jeteChien(d); return VI.faits[h];
}
function vignette() { const b = VI.file.shift(); if (b) b.querySelector('img').src = portrait(b.dataset.h); else rangeVignettes(); }
function rangeVignettes() { if (VI.r) { VI.r.dispose(); VI.r.forceContextLoss(); VI.r = null; } }

const majRobe = () => { const n = nbChap() - (SAVE.chapVu || 0); for (const e of document.querySelectorAll('.robe')) e.classList.toggle('neuf', n > 0); };
function ouvreRobe() {
  const t = totalEt(), porteE = chapeau(), n = nbChap(), vu = SAVE.chapVu || 0;
  $('r-total').textContent = n + ' sur ' + CHAPS.length;
  $('r-liste').innerHTML = [['rien', 'Au naturel']].concat(CHAPS).map(([h, nom], k) => { const ok = !k || aChap(k - 1, t); return `<button data-h="${h}" ${ok ? '' : 'disabled'} class="${h === porteE ? 'ici' : ''}" aria-pressed="${h === porteE}" aria-label="${ok ? nom : 'Chapeau mystère, à ' + PRIXCHAP[k - 1] + ' étoiles'}"><img alt="" ${VI.faits[h] ? `src="${VI.faits[h]}"` : ''}>${ok ? `<span>${nom}</span>` : `<span class="prix"><svg viewBox="0 0 24 24"><path d="M12 2.500l2.900 6 6.600.900-4.800 4.600 1.200 6.500L12 17.300l-5.900 3.200 1.200-6.500L2.500 9.400l6.600-.900z"/></svg>${PRIXCHAP[k - 1]}</span>`}</button>`; }).join('');
  VI.file = [...$('r-liste').children].filter((b) => !VI.faits[b.dataset.h]); VI.file.sort((a, b) => a.disabled - b.disabled);
  SAVE.chapVu = Math.max(vu, n); garde(); majRobe(); if ($('r-tous')) $('r-tous').hidden = !!SAVE.chapTous; $('garderobe').hidden = false; $('garderobe').scrollTop = 0;
}
function metChap(h) { SAVE.chap = h; garde(); if (S.phase === 'vise' || S.phase === 'fin') coiffe(chapeau()); if (SG.A) SG.A.habille(); AU.ouaf(.7); AU.note(660, .12, 'triangle', .2, 990); }
$('r-liste').onclick = (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; AU.init(); metChap(b.dataset.h); for (const x of $('r-liste').children) { const on = x === b; x.classList.toggle('ici', on); x.setAttribute('aria-pressed', on); } };
$('r-ferme').onclick = () => { $('garderobe').hidden = true; rangeVignettes(); if (chezNous()) SG.A.d.root.visible = true; };
$('h-robe').onclick = $('n-robe').onclick = () => { AU.init(); ouvreRobe(); };
if ($('r-tous')) $('r-tous').onclick = () => { SAVE.chapTous = true; garde(); ouvreRobe(); };

// ---------- Fin de partie : le chapeau qu'on vient de gagner, ou ce qu'il manque pour le prochain ----------
function finChapeau(avant) {
  const t = totalEt(), i = SAVE.chapTous ? -1 : CHAPS.findLastIndex((_, k) => PRIXCHAP[k] <= t && PRIXCHAP[k] > avant), b = $('f-chap'), suiv = SAVE.chapTous ? -1 : PRIXCHAP.findIndex((p) => p > t);
  b.hidden = i < 0; $('l-chap').hidden = $('f-proch').hidden = i >= 0 || suiv < 0;
  if (suiv >= 0) { const n = PRIXCHAP[suiv] - t; $('f-proch').textContent = 'encore ' + n + ' étoile' + (n > 1 ? 's' : ''); }
  if (i < 0) return; const [h, nom] = CHAPS[i]; b.dataset.h = h; b.disabled = false; b.querySelector('img').src = portrait(h); rangeVignettes(); b.querySelector('b').textContent = nom; b.querySelector('small').textContent = 'Nouveau chapeau : le mettre'; majRobe();
}
$('f-chap').onclick = () => { const b = $('f-chap'); AU.init(); metChap(b.dataset.h); SAVE.chapVu = nbChap(); garde(); majRobe(); b.disabled = true; b.querySelector('small').textContent = 'Il lui va très bien !'; };
