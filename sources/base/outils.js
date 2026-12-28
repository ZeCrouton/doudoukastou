const V3 = THREE.Vector3, M4 = THREE.Matrix4;
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
let RNG = Math.random;      // remplacé par un tirage fixe pendant la génération du défi du jour
const rnd = (a = 1, b) => b === undefined ? RNG() * a : a + RNG() * (b - a);
const pick = (a) => a[Math.floor(RNG() * a.length)];
const _colCache = {};
const col = (h) => h.isColor ? h : _colCache[h] || (_colCache[h] = new THREE.Color(h));

// Aléatoire reproductible : les décors sont identiques d'une partie à l'autre
function seeded(s) {
  return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// Uniformes partagés par tous les matériaux
const U = {
  uBend: { value: new V3(0, 0.0011, 0) },     // courbure du monde (x, y)
  uTime: { value: 0 },
  uScroll: { value: 0 },
  uGlow: { value: 0 },                         // intensité des lumières (nuit)
  uRim: { value: new THREE.Color(0x334455) },  // liseré lumineux
};

// Ajoute à un matériau : monde courbé, liseré, lumières, vent et eau.
// aGlow > 0 : surface lumineuse la nuit | -1..0 : feuillage au vent | -9 : eau
//        > 2 : lumineux en permanence
function worldify(mat) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float aGlow; varying float vGlow; varying vec3 vW;
        uniform vec3 uBend; uniform float uTime;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vGlow = aGlow;
        if (aGlow < 0. && aGlow > -2.) {
          float ph = uTime * 1.7 + position.z * .35 + position.x * .5;
          transformed.x += sin(ph) * .05 * -aGlow * max(0., position.y - .5);
          transformed.z += cos(ph * .8) * .03 * -aGlow * max(0., position.y - .5);
        }`)
      .replace('#include <project_vertex>', `
        vec4 mvPosition = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        vW = (modelMatrix * mvPosition).xyz;
        mvPosition = modelViewMatrix * mvPosition;
        float bd = max(0., -mvPosition.z - 9.);
        mvPosition.x += bd * bd * uBend.x;
        mvPosition.y -= bd * bd * uBend.y;
        gl_Position = projectionMatrix * mvPosition;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying float vGlow; varying vec3 vW;
        uniform float uTime, uGlow, uScroll; uniform vec3 uRim;`);
    if (mat.isMeshLambertMaterial) sh.fragmentShader = sh.fragmentShader
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float fr = 1. - max(0., dot(normalize(normal), normalize(vViewPosition)));
        totalEmissiveRadiance += uRim * fr * fr * fr * diffuseColor.rgb;
        if (vGlow > 2.) totalEmissiveRadiance += diffuseColor.rgb * .55;
        else if (vGlow > 0.) totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow;
        else if (vGlow < -5.) {
          vec2 q = vec2(vW.x, vW.z - uScroll);
          float w = sin(q.x * 1.1 + uTime * 1.3 + sin(q.y * .7 + uTime) * 1.4) * sin(q.y * .9 - uTime * .9 + sin(q.x * .6) * 1.7);
          diffuseColor.rgb += smoothstep(.62, .95, w) * vec3(.4, .5, .5);
          diffuseColor.rgb *= .94 + .1 * sin(q.x * .5 - uTime * .8);
        }`);
  };
  return mat;
}
const MAT = worldify(new THREE.MeshLambertMaterial({ vertexColors: true }));
const MAT2 = worldify(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));

// Constructeur : empile des formes colorées dans une seule géométrie (1 seul draw call)
class Kit {
  constructor() { this.P = []; this.N = []; this.C = []; this.G = []; this.L = []; this.m = new M4(); this.st = []; }
  push(x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) {
    this.st.push(this.m.clone());
    this.m.multiply(new M4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(s, s, s)));
    return this;
  }
  pop() { this.m = this.st.pop(); return this; }
  // c : couleur ou fonction(x,y,z) -> THREE.Color ; ao : assombrit le bas de la forme
  add(geo, c, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], glow = 0, flat = false, ao = 0 } = {}) {
    if (typeof s === 'number') s = [s, s, s];
    let g = geo._ni || (geo._ni = geo.index ? geo.toNonIndexed() : geo);
    if (flat) { if (!g._fl) { const f = g.clone(); f.computeVertexNormals(); g._fl = f; } g = g._fl; }
    const loc = new M4().compose(new V3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new V3(...s));
    const full = new M4().multiplyMatrices(this.m, loc), nm = new THREE.Matrix3().getNormalMatrix(full);
    const pa = g.attributes.position.array, na = g.attributes.normal.array, nb = pa.length, l = loc.elements, w = this.m.elements, q = nm.elements;
    const { P, N, C, G } = this, d0 = P.length / 3;
    let y0 = 1e9, y1 = -1e9, ax = 1e9, ay = 1e9, az = 1e9, bx = -1e9, by = -1e9, bz = -1e9;
    if (ao) for (let i = 0; i < nb; i += 3) { const y = l[1] * pa[i] + l[5] * pa[i + 1] + l[9] * pa[i + 2] + l[13]; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const fn = typeof c === 'function' ? c : null, base = fn ? null : col(c);
    const ix = fn && this.pur && geo.index ? geo.index.array : null, vu = ix ? [] : null;   // pelages : la couleur d'un sommet partagé n'est calculée qu'une fois
    for (let i = 0; i < nb; i += 3) {
      const a = pa[i], b = pa[i + 1], e = pa[i + 2];
      const x = l[0] * a + l[4] * b + l[8] * e + l[12], y = l[1] * a + l[5] * b + l[9] * e + l[13], z = l[2] * a + l[6] * b + l[10] * e + l[14];
      const cc = !fn ? base : ix ? vu[ix[i / 3]] ||= fn(x, y, z) : fn(x, y, z), k = ao ? 1 - ao * (1 - (y - y0) / (y1 - y0 || 1)) : 1;
      C.push(cc.r * k, cc.g * k, cc.b * k);
      const X = w[0] * x + w[4] * y + w[8] * z + w[12], Y = w[1] * x + w[5] * y + w[9] * z + w[13], Z = w[2] * x + w[6] * y + w[10] * z + w[14];
      P.push(X, Y, Z); if (X < ax) ax = X; if (X > bx) bx = X; if (Y < ay) ay = Y; if (Y > by) by = Y; if (Z < az) az = Z; if (Z > bz) bz = Z;
      const u = na[i], v = na[i + 1], t = na[i + 2], nx = q[0] * u + q[3] * v + q[6] * t, ny = q[1] * u + q[4] * v + q[7] * t, nz = q[2] * u + q[5] * v + q[8] * t, h = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1);
      N.push(nx * h, ny * h, nz * h); G.push(glow);
    }
    this.L.push(d0, nb / 3, Math.max(bx - ax, by - ay, bz - az));   // début, longueur et taille de la forme : sert à l'alléger de loin
    return this;
  }
  box(w, h, d, c, x, y, z, o = {}) { return this.add(BOX, c, { p: [x, y, z], s: [w, h, d], ...o }); }
  rbox(w, h, d, rad, c, x, y, z, o = {}) { return this.add(rboxGeo(w, h, d, rad), c, { p: [x, y, z], ...o }); }
  ball(r, c, x, y, z, o = {}) { const s = o.s || [1, 1, 1]; return this.add(SPH, c, { ...o, p: [x, y, z], s: [r * s[0], r * s[1], r * s[2]] }); }
  cyl(r1, r2, h, c, x, y, z, o = {}) { return this.add(cylGeo(r1, r2, h, o.seg || 10), c, { p: [x, y, z], ...o }); }
  // Bande de sol découpée en facettes ; cf(x, z, rand) -> couleur, hf(x, z) -> hauteur
  strip(x0, x1, len, nx, nz, cf, y = 0, hf = null, glow = 0, rand = Math.random) {
    const a = new V3(), b = new V3(), n = new V3();
    const tri = (p, q, r, c) => {
      a.subVectors(q, p); b.subVectors(r, p); n.crossVectors(a, b).normalize();
      for (const v of [p, q, r]) { this.P.push(v.x, v.y, v.z); this.N.push(n.x, n.y, n.z); this.C.push(c.r, c.g, c.b); this.G.push(glow); }
    };
    const pt = (i, j) => { const x = lerp(x0, x1, i / nx), z = -len * j / nz; return new V3(x, y + (hf ? hf(x, z) : 0), z); };
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const p00 = pt(i, j), p10 = pt(i + 1, j), p01 = pt(i, j + 1), p11 = pt(i + 1, j + 1);
      const mx = (p00.x + p10.x) / 2, mz = (p00.z + p01.z) / 2;
      tri(p00, p10, p11, cf(mx, mz, rand)); tri(p00, p11, p01, cf(mx, mz, rand));
    }
    return this;
  }
  // lueur : éclairage d'appoint la nuit, pour que personnages et obstacles restent lisibles
  geo(lueur = 0) {
    if (lueur) this.G = this.G.map((g) => g || lueur);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.C, 3));
    g.setAttribute('aGlow', new THREE.Float32BufferAttribute(this.G, 1));
    g.computeBoundingSphere(); g.userData.L = this.L;
    return g;
  }
  mesh(mat = MAT, lueur = 0) { const m = new THREE.Mesh(this.geo(lueur), mat); m.castShadow = m.receiveShadow = true; return m; }
}
// Téléphones lents (voir PALIERS) : dès le lancement, toutes les rondeurs sont fabriquées avec moins de facettes.
// Moins de triangles à dessiner, moins de mémoire, et des décors préparés plus vite.
const KEYP = 'doudou_run_v2_palier2', SEUIL_ECO = 2;
const palierRetenu = (() => { try { const v = JSON.parse(localStorage.getItem(KEYP)); return v && Number.isInteger(v.p) && v.p >= 0 && v.p <= 6 ? v : null; } catch (e) { return null; } })();
const ECO = !!palierRetenu && palierRetenu.p <= SEUIL_ECO;
const fa = (n) => ECO && n > 8 ? Math.max(7, Math.round(n * .6)) : n;
class Sph extends THREE.SphereGeometry { constructor(r, w, h, ...o) { super(r, fa(w), fa(h), ...o); } }
class Cyl extends THREE.CylinderGeometry { constructor(a, b, h, s, n = 1, ...o) { super(a, b, h, fa(s), fa(n), ...o); } }
class Tor extends THREE.TorusGeometry { constructor(r, t, a, s, ...o) { super(r, t, ECO ? 5 : a, fa(s), ...o); } }
class Cap extends THREE.CapsuleGeometry { constructor(r, l, a, s) { super(r, l, ECO ? 3 : a, fa(s)); } }
class Cir extends THREE.CircleGeometry { constructor(r, s, ...o) { super(r, fa(s), ...o); } }
class Rbo extends THREE.RoundedBoxGeometry { constructor(w, h, d, n, r) { super(w, h, d, ECO ? 1 : n, r); } }
const BOX = new THREE.BoxGeometry(1, 1, 1), SPH = new Sph(1, 18, 13), SPHL = new Sph(1, 10, 7);
const ICO = new THREE.IcosahedronGeometry(1, 1), DOD = new THREE.DodecahedronGeometry(1, 0), PLANE = new THREE.PlaneGeometry(1, 1);
const CONE = new THREE.ConeGeometry(1, 1, 8), DISC = new Cir(1, 20);
const _gc = {};
const rboxGeo = (w, h, d, r) => _gc[`r${w},${h},${d},${r}`] ||= new Rbo(w, h, d, 2, r);
const cylGeo = (a, b, h, s) => _gc[`c${a},${b},${h},${s}`] ||= new Cyl(a, b, h, s);
const capGeo = (r, l) => _gc[`k${r},${l}`] ||= new Cap(r, l, 5, 12);
const torGeo = (r, t, a = TAU, s = 24) => _gc[`t${r},${t},${a},${s}`] ||= new Tor(r, t, 8, s, a);
const shade = (h, k) => { const c = col(h).clone(); return c.multiplyScalar(k); };
const mixc = (a, b, t) => col(a).clone().lerp(col(b), t);