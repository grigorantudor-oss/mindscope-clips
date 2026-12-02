// Holographic urinary system: kidneys, ureters, stretchy bladder with urine level, stretch sensors,
// nerve signals up the spinal cord to the brain, sphincter, leftover urine + bacteria. Time-driven (hf-seek).
// window.BLD = { keys: {...} } must be set before this script.
(function () {
function init() {
  const W = 1080, H = 1920, GW = 810, GH = 1440;
  const cv = document.getElementById('org-gl'), glow = document.getElementById('org-glow'), gctx = glow.getContext('2d');
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(GW, GH, false); R.setClearColor(0x000000, 0);
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(30, W / H, 0.05, 200);
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const K = window.BLD.keys;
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
  const holoFS = `uniform vec3 uCol; uniform vec3 uRim; uniform float uOp; uniform float uT; uniform float uLevel;
    varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){ if (vW.y > uLevel) discard; float f = 1.0-abs(dot(normalize(vN),normalize(vV))); float rim = pow(f,2.0);
      float scan = 0.85+0.15*sin(vW.y*20.0 - uT*3.0);
      gl_FragColor = vec4((uCol*0.22 + uRim*rim*1.2)*scan, (0.09 + rim*0.85)*uOp*scan); }`;
  const holo = (c, r, op) => new THREE.ShaderMaterial({ vertexShader: holoVS, fragmentShader: holoFS, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, uniforms: { uCol: { value: new THREE.Color(c) }, uRim: { value: new THREE.Color(r) }, uOp: { value: op }, uT: { value: 0 }, uLevel: { value: 99 } } });
  const dotTex = (() => { const c2 = document.createElement('canvas'); c2.width = c2.height = 64; const x = c2.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c2); })();
  const pts = (n, col, size) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const m = new THREE.Points(g, new THREE.PointsMaterial({ map: dotTex, color: col, size, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); S.add(m); return m; };
  S.add(new THREE.AmbientLight(0x8090b0, 1.2));
  const L1 = new THREE.DirectionalLight(0xffffff, 2.0); L1.position.set(4, 6, 8); S.add(L1);

  const NECK = -1.7;
  // ---- bladder (deformed sphere; neck fixed, dome rises as it fills)
  const bg = new THREE.SphereGeometry(1, 72, 54), bp = bg.attributes.position, NV = bp.count, U = [];
  for (let i = 0; i < NV; i++) U.push(V3(bp.getX(i), bp.getY(i), bp.getZ(i)));
  function shapeDir(d, wr) {
    const p = d.clone();
    if (d.y < -0.35) { const q = (-0.35 - d.y) / 0.65, k = 1 - 0.72 * Math.pow(q, 1.4); p.x *= k; p.z *= k; }
    p.y *= 0.92;
    if (wr > 0) p.multiplyScalar(1 + wr * Math.sin(d.x * 9 + d.y * 7) * Math.sin(d.z * 8 - d.y * 5));
    return p;
  }
  const lg = bg.clone(), lp = lg.attributes.position;
  const bMat = holo(0xa0263f, 0xff7d96, 1), lMat = holo(0xb08a2a, 0xffd36a, 0.9);
  const bladder = new THREE.Mesh(bg, bMat), liquid = new THREE.Mesh(lg, lMat); S.add(bladder); S.add(liquid);
  const surf = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ color: 0xffd36a, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  surf.rotation.x = -Math.PI / 2; S.add(surf);
  // muscle fibers (meridians)
  const NF = 16, NFP = 40, fibers = [];
  for (let k = 0; k < NF; k++) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NFP * 3), 3));
    const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xffb3c4, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })); S.add(l); fibers.push(l);
  }
  // stretch sensors
  const NS = 30, sensors = [], sDir = [];
  for (let i = 0; i < NS; i++) {
    const y = 0.95 - 1.2 * (i + 0.5) / NS, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    sDir.push(V3(Math.cos(a) * r, y, Math.sin(a) * r));
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 8), new THREE.MeshBasicMaterial({ color: 0x7fe3ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    S.add(m); sensors.push(m);
  }
  // urethra + sphincter
  const UR = new THREE.CatmullRomCurve3([V3(0, NECK + 0.05, 0), V3(0, NECK - 0.4, 0.05), V3(0, NECK - 1.1, 0.15)]);
  const urMat = holo(0xa0263f, 0xff7d96, 0.8);
  S.add(new THREE.Mesh(new THREE.TubeGeometry(UR, 30, 0.07, 12), urMat));
  const sph = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.032, 12, 48), new THREE.MeshBasicMaterial({ color: 0x5dffa8, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false }));
  sph.position.set(0, NECK - 0.32, 0.03); sph.rotation.x = Math.PI / 2; S.add(sph);
  // kidneys + ureters
  function bean() {
    const g = new THREE.SphereGeometry(1, 48, 32), pa = g.attributes.position;
    for (let i = 0; i < pa.count; i++) { let x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
      if (x < 0) x *= 1 - 0.55 * Math.exp(-Math.pow(y / 0.45, 2)) * Math.pow(-x, 0.5); pa.setXYZ(i, x * 1.05, y * 1.75, z * 0.75); }
    g.computeVertexNormals(); return g;
  }
  const kMat = holo(0x8a2040, 0xff8fa8, 0.9), uMat = holo(0xb08a2a, 0xffe08a, 0.7);
  const kid = [-1, 1].map(sx => { const m = new THREE.Mesh(bean(), kMat); m.scale.set(0.42 * -sx, 0.42, 0.42); m.position.set(1.5 * sx, 1.55, -0.7); m.rotation.z = 0.18 * sx; S.add(m); return m; });
  const ureter = [-1, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), uMat); S.add(m); return m; });
  const URC = [null, null];
  const drips = pts(48, 0xffd36a, 0.12), flow = pts(40, 0xffd36a, 0.1);
  // spinal cord, nerve, brain
  const cordC = new THREE.CatmullRomCurve3([V3(0, -1.3, -1.95), V3(0, 0.5, -1.85), V3(0, 2.5, -1.65), V3(0, 4.15, -1.35)]);
  const cMat = holo(0x1d4f6e, 0x7fe3ff, 0.8);
  const cord = new THREE.Mesh(new THREE.TubeGeometry(cordC, 60, 0.1, 12), cMat); S.add(cord);
  const NERVE = new THREE.CatmullRomCurve3([V3(0.15, -0.9, -0.5), V3(0.2, -1.05, -1.3), V3(0, -1.1, -1.9), V3(0, 0.5, -1.85), V3(0, 2.5, -1.65), V3(0, 4.2, -1.35)]);
  const nerve = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0.15, -0.9, -0.5), V3(0.2, -1.05, -1.3), V3(0, -1.1, -1.9)]), 20, 0.03, 8), cMat); S.add(nerve);
  const pulses = pts(10, 0xbff4ff, 0.42);
  const brain = new THREE.Group(); brain.position.set(0, 4.85, -1.25); S.add(brain);
  const brMat = holo(0x5a2a7a, 0xd9a6ff, 1);
  [-1, 1].forEach(sx => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), brMat); m.scale.set(0.52, 0.56, 0.78); m.position.x = 0.36 * sx; brain.add(m);
    for (let k = 0; k < 7; k++) { const g = []; const lat = -0.4 + k * 0.17;
      for (let j = 0; j <= 48; j++) { const a = j / 48 * Math.PI * 2, w = lat + 0.07 * Math.sin(a * 6 + k * 2); const r = Math.sqrt(Math.max(0, 1 - w * w));
        g.push(V3(0.36 * sx + 0.53 * r * Math.cos(a), 0.57 * w, 0.79 * r * Math.sin(a))); }
      brain.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(g), new THREE.LineBasicMaterial({ color: 0xe6c2ff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }))); } });
  // bacteria
  const NB = 40, bact = [], capG = new THREE.CapsuleGeometry(0.028, 0.08, 4, 8);
  for (let i = 0; i < NB; i++) { const m = new THREE.Mesh(capG, new THREE.MeshBasicMaterial({ color: 0x5dffa8, transparent: true, opacity: 0.95 })); S.add(m); bact.push(m); }

  let SI = 0; sDir.forEach((d, i) => { if (d.x + 0.4 * d.y + 0.3 * d.z > sDir[SI].x + 0.4 * sDir[SI].y + 0.3 * sDir[SI].z) SI = i; });
  let last = null, geo = {};
  function build(fill) {
    const q = Math.round(fill * 500) / 500; if (q === last) return geo; last = q;
    const Rb = 0.45 + 0.85 * Math.pow(Math.max(0, q), 0.75), cy = NECK + 0.92 * Rb, wr = Math.pow(Math.max(0, 1 - q * 1.6), 2) * 0.13;
    for (let i = 0; i < NV; i++) { const p = shapeDir(U[i], wr); bp.setXYZ(i, p.x * Rb, cy + p.y * Rb, p.z * Rb); lp.setXYZ(i, p.x * Rb * 0.95, cy + p.y * Rb * 0.95, p.z * Rb * 0.95); }
    bp.needsUpdate = true; lp.needsUpdate = true; bg.computeVertexNormals(); lg.computeVertexNormals(); bg.computeBoundingSphere(); lg.computeBoundingSphere();
    fibers.forEach((l, k) => { const a = k / NF * Math.PI * 2, arr = l.geometry.attributes.position.array;
      for (let j = 0; j < NFP; j++) { const th = -Math.PI / 2 + Math.PI * j / (NFP - 1) * 0.97, d = V3(Math.cos(th) * Math.cos(a), Math.sin(th), Math.cos(th) * Math.sin(a));
        const p = shapeDir(d, wr).multiplyScalar(Rb * 1.01); arr[j * 3] = p.x; arr[j * 3 + 1] = cy + p.y; arr[j * 3 + 2] = p.z; }
      l.geometry.attributes.position.needsUpdate = true; });
    sensors.forEach((m, i) => { const p = shapeDir(sDir[i], wr).multiplyScalar(Rb * 1.02); m.position.set(p.x, cy + p.y, p.z); });
    [-1, 1].forEach((sx, k) => {
      URC[k] = new THREE.CatmullRomCurve3([V3(1.22 * sx, 1.38, -0.62), V3(1.15 * sx, 0.4, -0.75), V3(0.8 * sx, cy + 0.1 * Rb, -0.8), V3(0.5 * sx * Rb, cy + 0.12 * Rb, -0.72 * Rb)]);
      ureter[k].geometry.dispose(); ureter[k].geometry = new THREE.TubeGeometry(URC[k], 40, 0.055, 8);
    });
    geo = { Rb, cy, top: cy + 0.92 * Rb }; return geo;
  }
  const ANCH = { kidney: V3(-1.22, 1.8, -0.62), bladder: V3(0, 0, 0), sensor: V3(0, 0, 0), cord: V3(0, 1.6, -1.78), brain: V3(0.7, 5.0, -1.2), sph: V3(0.15, NECK - 0.32, 0.03),
    pool: V3(0, 0, 0), bact: V3(0, 0, 0), right: V3(0, 0, 0) };
  const anchEls = Array.from(document.querySelectorAll('[data-anchor]'));
  const ruler = document.getElementById('ruler'), gfill = document.getElementById('gfill'), gvol = document.getElementById('gvol');
  function draw(t) {
    const fill = val('fill', t, 0.05), G = build(fill);
    [bMat, lMat, urMat, kMat, uMat, cMat, brMat].forEach(m => m.uniforms.uT.value = t);
    const lf = Math.min(0.94, 0.3 + 0.62 * Math.sqrt(Math.max(0, fill))), bot = NECK + 0.05, level = bot + (G.top - bot) * lf + 0.02 * Math.sin(t * 2.3);
    const lev = level;
    lMat.uniforms.uLevel.value = lev;
    const dy = (lev - G.cy) / (0.92 * G.Rb), sr = G.Rb * 0.93 * Math.sqrt(Math.max(0.02, 1 - dy * dy));
    surf.position.set(0, lev, 0); surf.scale.setScalar(sr); surf.material.opacity = 0.28;
    // wall thins when overstretched
    const thin = val('thin', t, 0);
    bMat.uniforms.uRim.value.setRGB(1, 0.49 + 0.2 * thin, 0.59 + 0.1 * thin); bMat.uniforms.uOp.value = 1 - 0.35 * thin;
    fibers.forEach(l => { l.material.opacity = 0.35 - 0.22 * thin; l.material.color.setRGB(1, 0.7 - 0.35 * thin, 0.77 - 0.4 * thin); });
    // sensors
    const sense = val('sense', t, 0);
    sensors.forEach((m, i) => { const ph = Math.pow(0.5 + 0.5 * Math.sin(t * 7 + i * 2.1), 3); m.material.opacity = sense * (0.35 + 0.65 * ph); m.scale.setScalar(1 + 0.8 * ph * sense); });
    // drips down the ureters, flow out of the urethra
    const dr = val('drip', t, 1), da = drips.geometry.attributes.position.array;
    for (let i = 0; i < 48; i++) { const k = i % 2, u = (t * 0.32 + hash(i) ) % 1, p = URC[k].getPointAt(u); da[i * 3] = p.x; da[i * 3 + 1] = p.y; da[i * 3 + 2] = p.z; }
    drips.geometry.attributes.position.needsUpdate = true; drips.material.opacity = 0.95 * dr;
    const fl = val('flow', t, 0), fa = flow.geometry.attributes.position.array;
    for (let i = 0; i < 40; i++) { const u = (t * 1.4 + hash(i + 7)) % 1, p = UR.getPointAt(u); fa[i * 3] = p.x + (hash(i) - 0.5) * 0.04; fa[i * 3 + 1] = p.y; fa[i * 3 + 2] = p.z; }
    flow.geometry.attributes.position.needsUpdate = true; flow.material.opacity = fl;
    // sphincter
    const sq = val('squeeze', t, 0), pul = 0.5 + 0.5 * Math.sin(t * 9);
    sph.material.opacity = 0.3 + 0.7 * sq; sph.scale.setScalar(1 - 0.22 * sq + 0.05 * sq * pul);
    // cord / nerve / brain / pulses
    const cordOn = val('cordOn', t, 0), brainOn = val('brainOn', t, 0), sig = val('signal', t, 0), ig = val('ignore', t, 0);
    cMat.uniforms.uOp.value = 0.15 + 0.85 * cordOn; cord.visible = cordOn > 0.01; nerve.visible = cord.visible;
    brain.visible = brainOn > 0.01; brMat.uniforms.uOp.value = brainOn * (0.7 + 0.6 * val('brainHi', t, 0) * (1 - ig * 0.8));
    brain.scale.setScalar(1 + 0.05 * val('brainHi', t, 0) * pul * (1 - ig));
    const pa = pulses.geometry.attributes.position.array;
    for (let i = 0; i < 10; i++) { const u = (t * 0.45 + i / 10) % 1, p = NERVE.getPointAt(u); pa[i * 3] = p.x; pa[i * 3 + 1] = p.y; pa[i * 3 + 2] = p.z; }
    pulses.geometry.attributes.position.needsUpdate = true; pulses.material.opacity = sig * (1 - 0.75 * ig);
    pulses.material.size = 0.42 * (1 - 0.5 * ig);
    // bacteria in the leftover urine
    const bc = val('bact', t, 0), nb = Math.floor(bc * NB);
    bact.forEach((m, i) => { m.visible = i < nb;
      const a = hash(i) * 6.283, r = G.Rb * 0.6 * Math.sqrt(hash(i + 3)), h = bot + 0.08 + (lev - bot - 0.12) * hash(i + 5);
      m.position.set(Math.cos(a + t * 0.3) * r * 0.8, Math.min(h, lev - 0.06) + 0.02 * Math.sin(t * 3 + i), Math.sin(a + t * 0.3) * r * 0.8);
      m.rotation.set(t * (0.6 + hash(i + 9)), i, t * 0.8 + i); m.scale.setScalar(i < nb - 3 ? 1 : 0.6 + 0.4 * ((bc * NB) % 1)); });
    ANCH.bladder.set(0, G.top, 0); ANCH.sensor.copy(sensors[SI].position); ANCH.pool.set(G.Rb * 0.35, lev - 0.12, G.Rb * 0.3); ANCH.bact.set(G.Rb * 0.25, bot + 0.25, G.Rb * 0.25);
    // camera
    const cam = val('cam', t, [0.3, 0.1, 9, 0, -0.35, 0]);
    const tgt = V3(cam[3], cam[4], cam[5]);
    C.position.set(tgt.x + cam[2] * Math.cos(cam[1]) * Math.sin(cam[0]), tgt.y + cam[2] * Math.sin(cam[1]), tgt.z + cam[2] * Math.cos(cam[1]) * Math.cos(cam[0]));
    C.lookAt(tgt); C.updateProjectionMatrix();
    R.render(S, C);
    const proj = v => { const p = v.clone().project(C); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; };
    anchEls.forEach(el => { const a = ANCH[el.dataset.anchor]; if (!a) return; const [x, y] = proj(a); el.style.left = x.toFixed(1) + 'px'; el.style.top = y.toFixed(1) + 'px'; });
    if (ruler) {
      const right = V3(1, 0, 0).applyQuaternion(C.quaternion);
      const [x0, yt] = proj(V3(0, G.cy + 0.92 * G.Rb, 0).addScaledVector(right, G.Rb * 1.05)), [, yb] = proj(V3(0, G.cy - 0.92 * G.Rb, 0).addScaledVector(right, G.Rb * 1.05));
      ruler.style.left = (x0 + 30).toFixed(1) + 'px'; ruler.style.top = yt.toFixed(1) + 'px'; ruler.style.height = Math.max(10, yb - yt).toFixed(1) + 'px';
    }
    if (gfill) { const v = val('vol', t, 0); gfill.style.width = Math.min(100, v / 2.4 * 100).toFixed(1) + '%'; gvol.textContent = Math.round(v * 240) + ' ML'; }
    gctx.clearRect(0, 0, glow.width, glow.height); gctx.drawImage(cv, 0, 0, glow.width, glow.height);
    const op = val('glOp', t, 1); cv.style.opacity = op; glow.style.opacity = op * 0.9;
  }
  window.addEventListener('hf-seek', e => draw(e.detail.time));
  draw(window.__hfThreeTime || 0);
}
if (document.getElementById('org-gl')) init(); else document.addEventListener('DOMContentLoaded', init);
})();
