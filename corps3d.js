/* Corps 3D « corps de verre » — modèles BodyParts3D (CC BY-SA 2.1 JP, The Database Center for Life Science), rendu three.js (MIT) */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const ORGANES = {
  peau: { n: 'Peau', sys: 'peau', c: 0x9cc9e8 },
  peau_f: { n: 'Peau', sys: 'peau', c: 0x9cc9e8 },
  genital_f: { n: 'Utérus, trompes, ovaires et vagin (forme simplifiée)', sys: 'urinaire', c: 0xd98f8a },
  squelette: { n: 'Squelette', sys: 'locomoteur', c: 0xe6d6b4 },
  muscles: { n: 'Muscles', sys: 'locomoteur', c: 0xb5483f },
  cerveau: { n: 'Cerveau', sys: 'nerveux', c: 0xe6a9b4 },
  moelle: { n: 'Moelle épinière et départ des nerfs (tracé simplifié)', sys: 'nerveux', c: 0xf1cf6b },
  yeux: { n: 'Yeux', sys: 'nerveux', c: 0xf4f1ea },
  nerfs_optiques: { n: 'Nerfs optiques', sys: 'nerveux', c: 0xf1cf6b },
  coeur: { n: 'Cœur', sys: 'cardio', c: 0xb02a22 },
  aorte: { n: 'Aorte', sys: 'cardio', c: 0xd0332a },
  arteres: { n: 'Artères', sys: 'cardio', c: 0xc8302c },
  veines: { n: 'Veines', sys: 'cardio', c: 0x2f5fa8 },
  poumons: { n: 'Poumons', sys: 'respiratoire', c: 0xdc8f9b },
  trachee: { n: 'Trachée', sys: 'respiratoire', c: 0xdcc8b6 },
  bronches: { n: 'Bronches', sys: 'respiratoire', c: 0xd8c1ae },
  diaphragme: { n: 'Diaphragme', sys: 'respiratoire', c: 0xb9654f },
  oesophage: { n: 'Œsophage', sys: 'digestif', c: 0xd8907c },
  estomac: { n: 'Estomac', sys: 'digestif', c: 0xe9a68e },
  foie: { n: 'Foie', sys: 'digestif', c: 0x7d2d24 },
  vesicule: { n: 'Vésicule biliaire', sys: 'digestif', c: 0x5f8a3c },
  pancreas: { n: 'Pancréas', sys: 'digestif', c: 0xe9c27b },
  rate: { n: 'Rate', sys: 'digestif', c: 0x6e2b40 },
  duodenum: { n: 'Duodénum', sys: 'digestif', c: 0xe2a089 },
  grele: { n: 'Intestin grêle', sys: 'digestif', c: 0xe9a3a0 },
  colon: { n: 'Côlon', sys: 'digestif', c: 0xc98c6c },
  reins: { n: 'Reins', sys: 'urinaire', c: 0x8e3a2d },
  ureteres: { n: 'Uretères', sys: 'urinaire', c: 0xe2c06b },
  vessie: { n: 'Vessie', sys: 'urinaire', c: 0xe0b552 },
  uretre_prostate: { n: 'Urètre et prostate', sys: 'urinaire', c: 0xd9a86b },
  genital_m: { n: 'Organes génitaux', sys: 'urinaire', c: 0xd39a8a },
  surrenales: { n: 'Glandes surrénales', sys: 'endocrinien', c: 0xe0a33c },
  thymus_hypophyse: { n: 'Hypophyse et thymus', sys: 'endocrinien', c: 0xe7b36a },
  thyroide: { n: 'Thyroïde (forme simplifiée)', sys: 'endocrinien', c: 0xc9604a },
  larynx: { n: 'Larynx (cartilage thyroïde)', sys: 'respiratoire', c: 0xdcc8b6 },
  uretre_f: { n: 'Urètre (plus court chez la femme)', sys: 'urinaire', c: 0xd9a86b },
};

/* Silhouette féminine : une même déformation douce appliquée à la peau, aux os et aux organes, pour que tout reste aligné.
   Colonnes : hauteur (mm), largeur du tronc, profondeur, facteur en plus pour la peau seule. */
const FEM_K = [[-20, .95, .95, 1], [90, .94, .94, .97], [300, .95, .95, .97], [480, .96, .95, .97], [640, 1.02, .97, .99], [780, 1.06, .99, 1], [860, 1.08, 1, 1], [940, 1.05, .97, .99], [1010, .96, .94, .96], [1080, .89, .92, .95], [1200, .89, .92, .98], [1340, .89, .92, .97], [1400, .91, .92, .95], [1470, .94, .94, .97], [1660, .95, .95, 1]];
const FEM_H = .94, FEM_X = 165, FEM_Y = -90;
function femK(z) {
  let i = 1; while (i < FEM_K.length - 1 && FEM_K[i][0] < z) i++;
  const a = FEM_K[i - 1], b = FEM_K[i], u = Math.max(0, Math.min(1, (z - a[0]) / (b[0] - a[0]))), s = u * u * (3 - 2 * u);
  return [1, 2, 3].map(k => a[k] + (b[k] - a[k]) * s);
}
function feminise(src, skin) {
  const out = new Float32Array(src.length);
  for (let i = 0; i < src.length; i += 3) {
    const x = src[i], z = src[i + 1], y = -src[i + 2], [kx, ky, ks] = femK(z), ax = Math.abs(x), t = Math.min(ax, FEM_X), arm = Math.max(0, ax - FEM_X);
    out[i] = Math.sign(x) * (t * kx * (skin ? ks : 1) + arm * .93);
    out[i + 1] = z * FEM_H; out[i + 2] = -((y - FEM_Y) * ky * (skin ? ks : 1) + FEM_Y);
  }
  return out;
}

function decode(man, g) {
  const bin = atob(g.b64), u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  const ab = u8.buffer, q = new Int16Array(ab, 0, g.nv * 3), pos = new Float32Array(g.nv * 3), lo = man.lo, sc = man.scale;
  for (let i = 0; i < g.nv; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = (q[i * 3 + k] + 32500) * sc[k] + lo[k];
  const idx = g.i32 ? new Uint32Array(ab.slice(g.nv * 6)) : new Uint16Array(ab.slice(g.nv * 6));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.rotateX(-Math.PI / 2); geo.computeVertexNormals();
  return geo;
}

function material(id) {
  const o = ORGANES[id] || { c: 0xcccccc };
  if (id === 'peau' || id === 'peau_f') {
    const mat = new THREE.MeshPhysicalMaterial({ color: o.c, transparent: true, opacity: 0.07, roughness: 0.6, depthWrite: false, envMapIntensity: 0 });
    mat.onBeforeCompile = s => {
      s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>
        float fr = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.0);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.33,0.58,0.74), fr);
        gl_FragColor.a = clamp(0.07 + fr*0.62, 0.0, 0.7);`);
    };
    return mat;
  }
  const bone = id === 'squelette', mus = id === 'muscles';
  return new THREE.MeshPhysicalMaterial({ color: o.c, roughness: bone ? 0.75 : mus ? 0.55 : 0.42, clearcoat: bone ? 0 : 0.5, clearcoatRoughness: 0.35, envMapIntensity: bone ? 0.2 : 0.3 });
}

export async function corps3d(el, { data = 'corps3d-data.json', muscles = 'corps3d-muscles.json', femme = 'corps3d-femme.json', sex = 'm', onPick, onProgress } = {}) {
  const W = () => el.clientWidth || 400, H = () => el.clientHeight || 600;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setSize(W(), H());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.88;
  el.appendChild(renderer.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, W() / H(), 10, 20000);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  scene.add(new THREE.HemisphereLight(0xf4f8ff, 0x54443c, 0.3));
  const key = new THREE.DirectionalLight(0xfff6ee, 1.35); key.position.set(600, 900, 1400); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fd3ff, 1.4); rim.position.set(-900, 300, -900); scene.add(rim);
  const fill = new THREE.DirectionalLight(0xffe2cc, 0.4); fill.position.set(-500, -200, 800); scene.add(fill);

  async function load(url, n = 3) {
    try { return await load1(url); } catch (e) { if (n > 1) { await new Promise(r => setTimeout(r, 800)); return load(url, n - 1); } throw e; }
  }
  async function load1(url) {
    const r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status);
    const tot = +r.headers.get('content-length') || 0, rd = r.body.getReader(), ch = []; let got = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; ch.push(value); got += value.length; onProgress && onProgress(got, tot); }
    const all = new Uint8Array(got); let o = 0; for (const c of ch) { all.set(c, o); o += c.length; }
    return JSON.parse(new TextDecoder().decode(all));
  }
  const man = await load(data);
  const meshes = {}, root = new THREE.Group(); scene.add(root);
  const add = (m, g) => { const mesh = new THREE.Mesh(decode(m, g), material(g.id)); mesh.name = g.id; const skin = g.id.startsWith('peau');
    mesh.renderOrder = skin ? 11 : 0; meshes[g.id] = mesh; root.add(mesh);
    // passe de profondeur : seule la face la plus proche d'un volume transparent est dessinée (sinon toutes ses couches se superposent)
    const pre = new THREE.Mesh(mesh.geometry, new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true })); pre.renderOrder = skin ? 10 : 1; pre.visible = false; pre.raycast = () => {}; root.add(pre); mesh.userData.pre = pre;
    const at = mesh.geometry.attributes; mesh.userData.m = [at.position, at.normal];
    return mesh; };
  function shape(m) { // forme homme ou femme, calculée une fois puis gardée
    const u = m.userData, g = m.geometry;
    if (SEX === 'f' && !u.f) { const p = new THREE.BufferAttribute(feminise(u.m[0].array, m.name.startsWith('peau')), 3); g.setAttribute('position', p); g.deleteAttribute('normal'); g.computeVertexNormals(); u.f = [p, g.attributes.normal]; }
    const [p, n] = SEX === 'f' ? u.f : u.m;
    if (g.attributes.position !== p || g.attributes.normal !== n) { g.setAttribute('position', p); g.setAttribute('normal', n); }
    if (u.sx !== SEX) { u.sx = SEX; g.computeBoundingBox(); g.computeBoundingSphere(); }
  }
  man.groups.forEach(g => add(man, g));
  const box = new THREE.Box3().setFromObject(root), ctr = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
  root.position.sub(ctr);
  const ctl = new OrbitControls(cam, renderer.domElement);
  let dirty = 60; const kick = () => { dirty = Math.max(dirty, 45); };
  ctl.enableDamping = true; ctl.minDistance = 250; ctl.maxDistance = 6000;
  ctl.screenSpacePanning = true; ctl.zoomToCursor = true;
  ctl.minPolarAngle = ctl.maxPolarAngle = Math.PI / 2; // pas de bascule : le glissé vertical fait monter / descendre
  const YMIN = -size.y / 2, YMAX = size.y / 2;
  function pan(dy) { // déplace la vue vers le haut (+) ou le bas (-), en millimètres
    tw = null; kick(); const t = ctl.target.y, ny = Math.max(YMIN, Math.min(YMAX, t + dy)), d = ny - t;
    ctl.target.y += d; cam.position.y += d; }
  { // glissé vertical à un doigt ou à la souris = monter / descendre le long du corps
    const el2 = renderer.domElement; let pid = null, ly = 0; const pts = new Set();
    el2.addEventListener('pointerdown', e => { pts.add(e.pointerId); if (pts.size === 1 && (e.pointerType !== 'mouse' || e.button === 0)) { pid = e.pointerId; ly = e.clientY; } else pid = null; });
    el2.addEventListener('pointermove', e => { if (e.pointerId !== pid || pts.size !== 1) return; const dy = e.clientY - ly; ly = e.clientY;
      const dist = cam.position.distanceTo(ctl.target), k = 2 * dist * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) / (el2.clientHeight || 600); pan(dy * k); });
    const up = e => { pts.delete(e.pointerId); if (e.pointerId === pid) pid = null; };
    el2.addEventListener('pointerup', up); el2.addEventListener('pointercancel', up);
    el2.tabIndex = 0; el2.setAttribute('aria-label', 'Corps en 3D : glisse pour tourner et monter ou descendre, flèches haut et bas pour te déplacer');
    el2.addEventListener('keydown', e => { const st = 0.08 * cam.position.distanceTo(ctl.target); if (e.key === 'ArrowUp') { pan(st); e.preventDefault(); } if (e.key === 'ArrowDown') { pan(-st); e.preventDefault(); } });
  }
  let curSys = null, musOn = false, musP = null, SEX = 'm', femP = null, skinOn = true;
  const MALE = ['peau', 'genital_m', 'uretre_prostate'], FEM = ['peau_f', 'genital_f', 'uretre_f'];
  const home = () => { const d = size.y / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))) * 1.08; tween(ctl.target.clone(), new THREE.Vector3(), cam.position.clone(), new THREE.Vector3(0, 0, d)); };
  let tw = null;
  function tween(t0, t1, p0, p1) { tw = { t0, t1, p0, p1, s: performance.now() }; }
  cam.position.set(0, 0, size.y / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))) * 1.08);
  function paint() {
    paint1();
    for (const m of Object.values(meshes)) { if (m.visible) shape(m); m.userData.pre.visible = m.visible && m.material.transparent; }
  }
  function paint1() {
    for (const [id, m] of Object.entries(meshes)) {
      if (id === 'peau' || id === 'peau_f') { m.visible = skinOn && (SEX === 'f' ? id === 'peau_f' : id === 'peau'); continue; }
      if (MALE.includes(id) && SEX === 'f' || FEM.includes(id) && SEX === 'm') { m.visible = false; continue; }
      if (id === 'muscles') { m.visible = musOn; continue; }
      const on = !curSys || ORGANES[id].sys === curSys || (curSys === 'endocrinien' && id === 'pancreas'); // le pancréas appartient aux deux systèmes
      m.visible = on || id === 'squelette' || curSys === 'locomoteur';
      m.material.transparent = !on; m.material.opacity = on ? 1 : id === 'squelette' ? 0.3 : 0.12; m.material.depthWrite = on; m.renderOrder = on ? 0 : 2; m.material.needsUpdate = true;
    }
  }
  const api = {
    pan(dir) { pan(dir * 0.08 * cam.position.distanceTo(ctl.target)); },
    meshes, ORGANES, home,
    focus(ids, k = 1.6) {
      const b = new THREE.Box3(); ids.forEach(i => meshes[i] && b.expandByObject(meshes[i]));
      if (b.isEmpty()) return home();
      const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
      const d = Math.max(s.y, s.x / (W() / H())) / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))) * k;
      tween(ctl.target.clone(), c, cam.position.clone(), c.clone().add(new THREE.Vector3(0, 0, Math.max(d, 420))));
    },
    show(sys) { curSys = sys || null; paint(); },
    setSkin(v) { skinOn = v; paint(); },
    async setSex(g) {
      SEX = g === 'f' ? 'f' : 'm';
      if (SEX === 'f' && !meshes.peau_f) { femP = femP || load(femme).then(m => { m.groups.forEach(gr => add(m, gr)); }); await femP; }
      paint(); return SEX;
    },
    async setMuscles(v) {
      musOn = v;
      if (v && !meshes.muscles) { musP = musP || load(muscles).then(m => { m.groups.forEach(g => add(m, g)); }); await musP; }
      paint(); return musOn;
    },
    flash(id, ok) {
      const m = meshes[id]; if (!m) return;
      const was = m.material.emissive.getHex(); m.material.emissive.setHex(ok ? 0x1d8f55 : 0xc2343a); m.material.emissiveIntensity = 0.6;
      setTimeout(() => m.material.emissive.setHex(was), ok ? 900 : 1700);
    },
    turn(deg) { root.rotation.y = deg * Math.PI / 180; },
    resize() { cam.aspect = W() / H(); cam.updateProjectionMatrix(); renderer.setSize(W(), H()); },
  };
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let down = null;
  renderer.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, cam);
    const solid = Object.values(meshes).filter(m => m.visible && !m.name.startsWith('peau') && !m.material.transparent);
    const h = ray.intersectObjects(solid)[0] || ray.intersectObjects([meshes.peau, meshes.peau_f].filter(m => m && m.visible))[0];
    if (h && onPick) onPick(h.object.name, ORGANES[h.object.name], e);
  });
  new ResizeObserver(() => api.resize()).observe(el);
  ctl.addEventListener('change', kick); renderer.domElement.addEventListener('pointerdown', kick); renderer.domElement.addEventListener('wheel', kick, { passive: true });
  window.addEventListener('resize', kick); document.addEventListener('visibilitychange', kick); new ResizeObserver(kick).observe(el);
  for (const k of Object.keys(api)) if (typeof api[k] === 'function') { const f = api[k]; api[k] = (...a) => { const r = f.apply(api, a); kick(); if (r && r.then) r.then(kick); return r; }; }
  (function loop() {
    requestAnimationFrame(loop);
    if (tw) { const k = Math.min(1, (performance.now() - tw.s) / 700), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      ctl.target.lerpVectors(tw.t0, tw.t1, e); cam.position.lerpVectors(tw.p0, tw.p1, e); if (k >= 1) tw = null; }
    const moved = ctl.update();
    if (tw || moved || dirty > 0) { renderer.render(scene, cam); if (dirty > 0) dirty--; }
  })();
  if (sex === 'f') await api.setSex('f');
  return api;
}
