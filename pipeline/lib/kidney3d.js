// Holographic kidney + stone + focused shock waves (lithotripsy). Time-driven (hf-seek).
// window.KID = { keys: {...}, fire: [[t0, t1], ...] } must be set before this script.
(function () {
function init() {
  const W = 1080, H = 1920, GW = 810, GH = 1440;
  const cv = document.getElementById('org-gl'), glow = document.getElementById('org-glow'), gctx = glow.getContext('2d');
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(GW, GH, false); R.setClearColor(0x000000, 0);
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(30, W / H, 0.05, 200);
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const K = window.KID.keys, FIRE = window.KID.fire || [];
  const ease = { s: x => x * x * (3 - 2 * x), o: x => 1 - Math.pow(1 - x, 3), i: x => x * x * x, l: x => x };
  function val(p, t, d) {
    const k = K[p]; if (!k || !k.length) return d;
    if (t <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) if (t <= k[i][0]) {
      const a = k[i - 1], b = k[i], f = (ease[b[2] || 's'])((t - a[0]) / Math.max(1e-6, b[0] - a[0]));
      return Array.isArray(a[1]) ? a[1].map((v, j) => v + (b[1][j] - v) * f) : a[1] + (b[1] - a[1]) * f;
    }
    return k[k.length - 1][1];
  }
  const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const holoVS = `varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal);
    vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }`;
  const holoFS = `uniform vec3 uCol; uniform vec3 uRim; uniform float uOp; uniform float uT;
    varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){ float f = 1.0-abs(dot(normalize(vN),normalize(vV))); float rim = pow(f,2.0);
      float scan = 0.85+0.15*sin(vW.y*20.0 - uT*3.0);
      gl_FragColor = vec4((uCol*0.22 + uRim*rim*1.2)*scan, (0.09 + rim*0.85)*uOp*scan); }`;
  const holo = (c, r, op) => new THREE.ShaderMaterial({ vertexShader: holoVS, fragmentShader: holoFS, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, uniforms: { uCol: { value: new THREE.Color(c) }, uRim: { value: new THREE.Color(r) }, uOp: { value: op }, uT: { value: 0 } } });
  S.add(new THREE.AmbientLight(0x8090b0, 1.2));
  const L1 = new THREE.DirectionalLight(0xffffff, 2.4); L1.position.set(4, 6, 8); S.add(L1);
  const Lh = new THREE.PointLight(0x9fe9ff, 0, 12); S.add(Lh);

  // kidney (bean): sphere pushed in on the inner side
  const g = new THREE.SphereGeometry(1, 72, 48); const pa = g.attributes.position;
  for (let i = 0; i < pa.count; i++) {
    let x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
    if (x < 0) x *= 1 - 0.55 * Math.exp(-Math.pow(y / 0.45, 2)) * Math.pow(-x, 0.5);
    pa.setXYZ(i, x * 1.05, y * 1.75, z * 0.75);
  }
  g.computeVertexNormals();
  const kidney = new THREE.Group(); S.add(kidney);
  const kMat = holo(0xa0263f, 0xff7d96, 1); const kMesh = new THREE.Mesh(g, kMat); kidney.add(kMesh);
  // renal pelvis funnel + ureter
  const pel = holo(0xb08a2a, 0xffe08a, 0.55);
  const pelvis = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), pel); pelvis.scale.set(0.42, 0.62, 0.36); pelvis.position.set(-0.45, -0.05, 0); kidney.add(pelvis);
  const URE = new THREE.CatmullRomCurve3([V3(-0.75, -0.25, 0), V3(-1.15, -0.9, 0.05), V3(-1.25, -2.2, 0.1), V3(-1.15, -4.2, 0.05), V3(-0.95, -6.5, 0)]);
  kidney.add(new THREE.Mesh(new THREE.TubeGeometry(URE, 80, 0.13, 16), pel));
  const calyx = [[0.25, 0.85], [0.45, 0.25], [0.35, -0.45], [0.1, -1.0], [0.05, 1.15]];
  calyx.forEach(([x, y]) => kidney.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-0.45, y * 0.35, 0), V3(x, y, 0.05)]), 16, 0.05, 10), pel)));
  // stone
  const SP = V3(-0.5, -0.12, 0.05);
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xf2c14e, emissive: 0x8a5a10, emissiveIntensity: 0.6, roughness: 0.55, flatShading: true, transparent: true });
  function jag(r, seed) {
    const gg = new THREE.IcosahedronGeometry(r, 1), p = gg.attributes.position;
    for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)); const k = 0.75 + 0.5 * hash(seed + Math.round((v.x + v.y * 3 + v.z * 7) * 40)); v.multiplyScalar(k); p.setXYZ(i, v.x, v.y, v.z); }
    gg.computeVertexNormals(); return gg;
  }
  const stone = new THREE.Mesh(jag(0.3, 3), stoneMat); stone.position.copy(SP); kidney.add(stone);
  const shards = [];
  for (let i = 0; i < 36; i++) {
    const dir = V3(hash(i) - 0.5, hash(i + 9) - 0.5, hash(i + 19) - 0.5).normalize();
    const m = new THREE.Mesh(jag(0.07 + 0.06 * hash(i + 5), i * 7), stoneMat); m.userData = { dir, off: dir.clone().multiplyScalar(0.12 + 0.12 * hash(i + 3)) };
    kidney.add(m); shards.push(m);
  }
  const NG = 420, gG = new THREE.BufferGeometry(); gG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NG * 3), 3));
  const grains = new THREE.Points(gG, new THREE.PointsMaterial({ color: 0xffd36a, size: 0.05, transparent: true, opacity: 0, depthWrite: false })); kidney.add(grains);
  // shock-wave source (outside the body), body layers in between
  const SRC = V3(1.9, -2.6, 3.2), AX = SP.clone().sub(SRC).normalize(), DIST = SP.distanceTo(SRC);
  const srcG = new THREE.Group(); kidney.add(srcG);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(1.1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2.6), new THREE.MeshStandardMaterial({ color: 0x9fb4c8, emissive: 0x2c4a66, emissiveIntensity: 0.5, metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide }));
  srcG.add(dish); dish.rotation.x = Math.PI;
  const cushion = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.5, 40), new THREE.MeshStandardMaterial({ color: 0x5fd0ff, emissive: 0x1d6b99, emissiveIntensity: 0.6, transparent: true, opacity: 0.45, depthWrite: false }));
  cushion.position.y = 0.45; srcG.add(cushion);
  srcG.position.copy(SRC); srcG.quaternion.setFromUnitVectors(V3(0, 1, 0), AX);
  const layer = (d, col, op) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1.6, 48), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.position.copy(SRC).addScaledVector(AX, d); m.quaternion.setFromUnitVectors(V3(0, 0, 1), AX); kidney.add(m); return m; };
  const skin = layer(DIST * 0.33, 0xffb38a, 0.18), muscle = layer(DIST * 0.55, 0xff5a6e, 0.16);
  const rings = [];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 8, 64), new THREE.MeshBasicMaterial({ color: 0xbff4ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.quaternion.setFromUnitVectors(V3(0, 0, 1), AX); kidney.add(m); rings.push(m);
  }
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.1, DIST, 48, 1, true), new THREE.MeshBasicMaterial({ color: 0x5fd0ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.copy(SRC).addScaledVector(AX, DIST / 2); beam.quaternion.setFromUnitVectors(V3(0, -1, 0), AX); kidney.add(beam);

  const ANCH = { stone: SP.clone(), skin: SRC.clone().addScaledVector(AX, DIST * 0.33).add(V3(1.2, 0.6, 0)), muscle: SRC.clone().addScaledVector(AX, DIST * 0.55).add(V3(1.2, 0.5, 0)),
    src: SRC.clone().add(V3(0.8, -0.6, 0)), kidney: V3(0.8, 1.2, 0.3), ureter: V3(-1.2, -2.6, 0.1) };
  function draw(t) {
    kMat.uniforms.uT.value = t; pel.uniforms.uT.value = t;
    // firing: pulses every 0.3 s while inside a FIRE window
    let firing = false, kph = 0, since = 9;
    for (const [a0, b0] of FIRE) if (t >= a0 && t <= b0) { firing = true; kph = (t - a0) / 1.2; since = t - a0 >= 0.3 ? ((kph * 4) % 1) * 0.3 : 9; }
    const srcOn = val('src', t, 0);
    srcG.visible = srcOn > 0.01; srcG.scale.setScalar(Math.max(0.01, srcOn));
    skin.material.opacity = 0.18 * val('layers', t, 0); muscle.material.opacity = 0.16 * val('layers', t, 0);
    beam.material.opacity = 0.06 * val('aim', t, 0);
    rings.forEach((m, i) => {
      const q = ((kph + i / rings.length) % 1);
      const on = firing ? 1 : 0;
      m.position.copy(SRC).addScaledVector(AX, DIST * q); m.scale.setScalar(Math.max(0.02, 1.1 * (1 - q)));
      m.material.opacity = on * 0.85 * Math.sin(Math.PI * q);
    });
    const crack = val('crack', t, 0), explode = val('explode', t, 0), sand = val('sand', t, 0), pass = val('pass', t, 0);
    const hitFlash = firing ? Math.exp(-since / 0.06) : 0;
    stoneMat.emissiveIntensity = 0.55 + 1.6 * hitFlash + val('stoneHi', t, 0);
    Lh.position.copy(kidney.localToWorld(SP.clone())); Lh.intensity = 4 * hitFlash;
    stone.visible = crack < 0.98; stone.scale.setScalar(1 + 0.08 * hitFlash); stoneMat.opacity = 1;
    stone.rotation.set(t * 0.3, t * 0.4, 0);
    shards.forEach((m, i) => {
      const show = crack > 0.02 && hash(i + 77) < crack * 1.2;
      m.visible = show && sand < 0.98;
      m.position.copy(SP).add(m.userData.off.clone().multiplyScalar(1 + explode * 2.5));
      m.rotation.set(t * (0.5 + hash(i)), t * 0.7, i); m.scale.setScalar(1 - 0.85 * sand);
    });
    const ga = gG.attributes.position.array, u0 = URE.getPointAt(0);
    for (let i = 0; i < NG; i++) {
      const lag = hash(i + 31) * 0.6, q = Math.max(0, Math.min(1, (pass - lag) / 0.4));
      let p;
      if (q <= 0) p = SP.clone().add(V3(hash(i) - 0.5, hash(i + 2) - 0.5, hash(i + 4) - 0.5).multiplyScalar(0.5 * (0.4 + explode)));
      else p = URE.getPointAt(Math.min(1, q)).add(V3(hash(i) - 0.5, hash(i + 2) - 0.5, hash(i + 4) - 0.5).multiplyScalar(0.12));
      ga[i * 3] = p.x; ga[i * 3 + 1] = p.y; ga[i * 3 + 2] = p.z;
    }
    gG.attributes.position.needsUpdate = true; grains.material.opacity = sand * (1 - Math.max(0, pass - 1.2));
    const cam = val('cam', t, [0.5, 0.1, 12, 0, 0, 0]);
    const sh = val('shake', t, 0) + 0.25 * hitFlash * val('hitShake', t, 0), ox = sh * 0.05 * Math.sin(t * 91), oy = sh * 0.05 * Math.cos(t * 77);
    const tgt = V3(cam[3] + ox, cam[4] + oy, cam[5]);
    C.position.set(tgt.x + cam[2] * Math.cos(cam[1]) * Math.sin(cam[0]), tgt.y + cam[2] * Math.sin(cam[1]), tgt.z + cam[2] * Math.cos(cam[1]) * Math.cos(cam[0]));
    C.lookAt(tgt); C.updateProjectionMatrix();
    kidney.rotation.y = val('spin', t, 0);
    R.render(S, C);
    kidney.updateMatrixWorld(true);
    document.querySelectorAll('[data-anchor]').forEach(el => {
      const a = ANCH[el.dataset.anchor]; if (!a) return;
      const v = kidney.localToWorld(a.clone()); v.project(C);
      el.style.left = ((v.x + 1) / 2 * W).toFixed(1) + 'px'; el.style.top = ((1 - v.y) / 2 * H).toFixed(1) + 'px';
    });
    gctx.clearRect(0, 0, glow.width, glow.height); gctx.drawImage(cv, 0, 0, glow.width, glow.height);
    const op = val('glOp', t, 1); cv.style.opacity = op; glow.style.opacity = op * 0.9;
  }
  window.addEventListener('hf-seek', e => draw(e.detail.time));
  draw(window.__hfThreeTime || 0);
}
if (document.getElementById('org-gl')) init(); else document.addEventListener('DOMContentLoaded', init);
})();
