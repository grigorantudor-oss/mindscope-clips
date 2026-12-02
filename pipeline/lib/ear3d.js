// Holographic head (character shot) + ear cutaway: canal, eardrum, middle-ear air pocket, ossicles, inner ear,
// eustachian tube to the throat. Pressure arrows, sound rings, tube opening, air flow, pop. Time-driven (hf-seek).
// window.EAR = { keys: {...} } must be set before this script.
(function () {
function init() {
  const W = 1080, H = 1920, GW = 810, GH = 1440;
  const cv = document.getElementById('org-gl'), glow = document.getElementById('org-glow'), gctx = glow.getContext('2d');
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(GW, GH, false); R.setClearColor(0x000000, 0);
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(30, W / H, 0.05, 300);
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const K = window.EAR.keys;
  const ease = { s: x => x * x * (3 - 2 * x), o: x => 1 - Math.pow(1 - x, 3), i: x => x * x * x, l: x => x, b: x => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); } };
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
      float scan = 0.85+0.15*sin(vW.y*22.0 - uT*3.0);
      gl_FragColor = vec4((uCol*0.22 + uRim*rim*1.2)*scan, (0.08 + rim*0.85)*uOp*scan); }`;
  const mats = [];
  const holo = (c, r, op) => { const m = new THREE.ShaderMaterial({ vertexShader: holoVS, fragmentShader: holoFS, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, uniforms: { uCol: { value: new THREE.Color(c) }, uRim: { value: new THREE.Color(r) }, uOp: { value: op }, uT: { value: 0 } } }); mats.push(m); return m; };
  const dotTex = (() => { const c2 = document.createElement('canvas'); c2.width = c2.height = 64; const x = c2.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c2); })();
  const pts = (n, col, size, parent) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const m = new THREE.Points(g, new THREE.PointsMaterial({ map: dotTex, color: col, size, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); (parent || S).add(m); return m; };
  S.add(new THREE.AmbientLight(0x8090b0, 1.2));
  const L1 = new THREE.DirectionalLight(0xffffff, 2.0); L1.position.set(3, 5, 8); S.add(L1);
  const seg = (a, b, r, mat) => { const d = b.clone().sub(a), l = d.length(); const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, l), 6, 12), mat);
    m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return m; };

  // ---------- head (faces -x, right side toward the camera at +z) ----------
  const HEAD = new THREE.Group(); S.add(HEAD);
  const hMat = holo(0x1d4f6e, 0x7fe3ff, 1), eMat = holo(0xa0263f, 0xff8fa8, 1);
  const blob = (sx, sy, sz, x, y, z, m) => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), m); o.scale.set(sx, sy, sz); o.position.set(x, y, z); HEAD.add(o); return o; };
  // side profile (face toward -x), extruded with a deep bevel so it reads as a rounded head
  const PROF = [[0.55, -2.5], [0.5, -1.4], [0.62, -0.92], [0.95, -0.42], [1.07, 0.3], [0.85, 0.95], [0.4, 1.28], [-0.15, 1.32], [-0.6, 1.08], [-0.86, 0.62], [-0.93, 0.3],
    [-0.88, 0.14], [-1.2, -0.17], [-0.96, -0.3], [-1.0, -0.45], [-0.9, -0.55], [-0.97, -0.66], [-0.86, -0.96], [-0.6, -1.1], [-0.38, -1.08], [-0.3, -1.32], [-0.26, -2.5]];
  const shp = new THREE.Shape(); shp.moveTo(...PROF[0]); shp.splineThru(PROF.slice(1).map(([x, y]) => new THREE.Vector2(x, y))); shp.closePath();
  const hg = new THREE.ExtrudeGeometry(shp, { depth: 0.9, bevelEnabled: true, bevelThickness: 0.4, bevelSize: 0.16, bevelSegments: 8, curveSegments: 80 });
  hg.translate(0, 0, -0.45); hg.computeVertexNormals();
  HEAD.add(new THREE.Mesh(hg, hMat));
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 14), new THREE.MeshBasicMaterial({ color: 0xbff4ff })); eye.position.set(-0.68, 0.24, 0.84); eye.scale.set(1.3, 1, 0.5); HEAD.add(eye);
  const pinna = new THREE.Group(); pinna.position.set(0.28, 0.0, 0.88); HEAD.add(pinna);
  const helix = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.055, 12, 48, Math.PI * 1.7), eMat); helix.scale.set(1, 1.45, 1); helix.rotation.z = -0.5; pinna.add(helix);
  const concha = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), eMat); concha.scale.set(1, 1.3, 0.4); concha.position.set(-0.02, -0.05, 0); pinna.add(concha);
  const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), eMat); lobe.position.set(0.0, -0.33, 0); pinna.add(lobe);
  const earGlow = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.4, 48), new THREE.MeshBasicMaterial({ color: 0xffc24b, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  earGlow.position.copy(pinna.position).add(V3(0, 0, 0.05)); HEAD.add(earGlow);
  // cabin pressure arrows around the head
  const cab = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, m = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.34, 16), new THREE.MeshBasicMaterial({ color: 0xffc24b, transparent: true, opacity: 0 }));
    S.add(m); cab.push({ m, a }); }

  // ---------- cutaway (at x=40, canal along x, eardrum at local x=0) ----------
  const G = new THREE.Group(); G.position.set(40, 0, 0); S.add(G);
  const pink = holo(0xa0263f, 0xff8fa8, 1), cyan = holo(0x2a6b8a, 0x8fe9ff, 1), amber = holo(0x8a5a1a, 0xffd36a, 0.9);
  const canalC = new THREE.CatmullRomCurve3([V3(2.05, 0.18, 0), V3(1.3, 0.05, 0), V3(0.6, 0.08, 0), V3(0.06, 0.0, 0)]);
  G.add(new THREE.Mesh(new THREE.TubeGeometry(canalC, 40, 0.27, 24), pink));
  const flare = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.06, 12, 40), pink); flare.position.set(2.05, 0.18, 0); flare.rotation.y = Math.PI / 2; G.add(flare);
  // eardrum: polar grid in the y-z plane, bulges along -x
  const NRr = 14, NA = 48, RD = 0.36, dg = new THREE.BufferGeometry(), dpos = new Float32Array((NRr + 1) * (NA + 1) * 3), didx = [];
  for (let i = 0; i < NRr; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j, b = a + NA + 1; didx.push(a, b, a + 1, b, b + 1, a + 1); }
  dg.setAttribute('position', new THREE.BufferAttribute(dpos, 3)); dg.setIndex(didx);
  const drumMat = new THREE.MeshStandardMaterial({ color: 0xffd0bc, emissive: 0x7a2a1a, emissiveIntensity: 0.4, roughness: 0.4, transparent: true, opacity: 0.88, side: THREE.DoubleSide });
  const drum = new THREE.Mesh(dg, drumMat); G.add(drum);
  const drumRim = new THREE.Mesh(new THREE.TorusGeometry(RD, 0.025, 8, 48), new THREE.MeshBasicMaterial({ color: 0xffb3c4 })); drumRim.rotation.y = Math.PI / 2; G.add(drumRim);
  let lastD = null;
  function drumShape(d) { const q = Math.round(d * 300) / 300; if (q === lastD) return; lastD = q;
    for (let i = 0, n = 0; i <= NRr; i++) { const r = RD * i / NRr; for (let j = 0; j <= NA; j++, n++) { const a = j / NA * Math.PI * 2;
      dpos[n * 3] = -q * 0.17 * (1 - (r / RD) * (r / RD)) - 0.03 * (1 - r / RD); dpos[n * 3 + 1] = Math.cos(a) * r; dpos[n * 3 + 2] = Math.sin(a) * r; } }
    dg.attributes.position.needsUpdate = true; dg.computeVertexNormals(); dg.computeBoundingSphere(); }
  // middle-ear air pocket + ossicles + inner ear
  const pocket = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), cyan); pocket.position.set(-0.48, 0.02, 0); G.add(pocket);
  const boneM = new THREE.MeshStandardMaterial({ color: 0xeadfcb, emissive: 0x3a2a18, emissiveIntensity: 0.4, roughness: 0.5 });
  const oss = new THREE.Group(); G.add(oss);
  oss.add(seg(V3(-0.04, -0.02, 0), V3(-0.26, 0.3, 0), 0.04, boneM)); oss.add(seg(V3(-0.26, 0.3, 0), V3(-0.56, 0.24, 0), 0.05, boneM)); oss.add(seg(V3(-0.56, 0.24, 0), V3(-0.86, 0.08, 0), 0.03, boneM));
  const spiral = []; for (let i = 0; i <= 80; i++) { const u = i / 80, a = u * Math.PI * 5, r = 0.27 * (1 - 0.75 * u); spiral.push(V3(-1.25 + Math.cos(a) * r, -0.08 + Math.sin(a) * r, u * 0.15)); }
  G.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiral), 120, 0.05, 10), amber));
  [[0, 0], [Math.PI / 2, 0], [0, Math.PI / 2]].forEach(([rx, ry], i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 10, 40), amber); m.position.set(-1.12 + i * 0.05, 0.48, 0); m.rotation.set(rx, ry, 0); G.add(m); });
  // eustachian tube (pinched in the middle when closed)
  const ET = new THREE.CatmullRomCurve3([V3(-0.6, -0.48, 0), V3(-0.82, -1.15, 0.05), V3(-1.25, -1.85, 0.08), V3(-1.62, -2.35, 0.05)]);
  const etMat = holo(0x6a2a8a, 0xd9a6ff, 1.9);
  const etG = new THREE.BufferGeometry(), NE = 60, NER = 16, etPos = new Float32Array((NE + 1) * (NER + 1) * 3), etIdx = [];
  for (let i = 0; i < NE; i++) for (let j = 0; j < NER; j++) { const a = i * (NER + 1) + j, b = a + NER + 1; etIdx.push(a, b, a + 1, b, b + 1, a + 1); }
  etG.setAttribute('position', new THREE.BufferAttribute(etPos, 3)); etG.setIndex(etIdx); G.add(new THREE.Mesh(etG, etMat));
  const etF = ET.computeFrenetFrames(NE, false); let lastO = null;
  function etShape(o) { const q = Math.round(o * 300) / 300; if (q === lastO) return; lastO = q;
    for (let i = 0, n = 0; i <= NE; i++) { const u = i / NE, c = ET.getPointAt(u), bump = Math.exp(-Math.pow((u - 0.45) / 0.18, 2)), r = 0.085 * (1 - (1 - q) * 0.82 * bump);
      for (let j = 0; j <= NER; j++, n++) { const a = j / NER * Math.PI * 2; const d = etF.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(etF.binormals[i], Math.sin(a));
        etPos[n * 3] = c.x + d.x * r; etPos[n * 3 + 1] = c.y + d.y * r; etPos[n * 3 + 2] = c.z + d.z * r; } }
    etG.attributes.position.needsUpdate = true; etG.computeVertexNormals(); etG.computeBoundingSphere(); }
  const throat = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.3, 1.9, 32, 1, true), pink); throat.position.set(-1.85, -2.75, 0); G.add(throat);
  const etHi = new THREE.Mesh(new THREE.TubeGeometry(ET, 60, 0.13, 12), new THREE.MeshBasicMaterial({ color: 0xd9a6ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); G.add(etHi);
  // particles: air in the pocket, air flowing up the tube
  const pocketAir = pts(46, 0xbff4ff, 0.06, G), flowAir = pts(36, 0xbff4ff, 0.07, G);
  // pressure arrows in the canal, sound rings, pop ring
  const parr = []; for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.14, 14), new THREE.MeshBasicMaterial({ color: 0xffc24b, transparent: true, opacity: 0 })); m.rotation.z = Math.PI / 2; G.add(m); parr.push(m); }
  const sRings = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.018, 8, 40), new THREE.MeshBasicMaterial({ color: 0x9fe9ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); m.rotation.y = Math.PI / 2; G.add(m); return m; });
  const popR = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), new THREE.MeshBasicMaterial({ color: 0xbff4ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); G.add(m); return m; });

  const ANCH = { ear: V3(), drum: V3(40.02, 0.36, 0), pocket: V3(39.45, 0.64, 0), tube: V3(), throat: V3(38.15 + 0.34, -2.6, 0), head: V3(0.2, 1.55, 0), canal: V3(41.2, 0.33, 0) };
  ANCH.tube.copy(ET.getPointAt(0.45)).add(G.position).add(V3(0.1, 0, 0));
  const anchEls = Array.from(document.querySelectorAll('[data-anchor]'));
  function draw(t) {
    mats.forEach(m => m.uniforms.uT.value = t);
    // head
    const eg = val('earGlow', t, 0.4), sleep = val('sleep', t, 0);
    eMat.uniforms.uOp.value = 1 + 0.8 * eg; earGlow.material.opacity = eg * (0.5 + 0.5 * Math.sin(t * 5)); earGlow.scale.setScalar(1 + 0.15 * Math.sin(t * 5));
    eye.scale.set(1, Math.max(0.12, 1 - sleep), 1);
    HEAD.updateMatrixWorld(); ANCH.ear.copy(pinna.position).applyMatrix4(HEAD.matrixWorld);
    const cb = val('cabin', t, 0);
    cab.forEach(({ m, a }, i) => { const r = 2.35 - 0.25 * (0.5 + 0.5 * Math.sin(t * 5 + i)); m.position.set(0.0 + Math.cos(a) * r, 0.1 + Math.sin(a) * r * 1.1, 0.3);
      m.rotation.z = a + Math.PI / 2; m.material.opacity = cb; });
    // cutaway
    const d = val('drum', t, 0); drumShape(d);
    const hurt = val('hurt', t, 0); drumMat.emissive.setRGB(0.48 + 0.5 * hurt, 0.16, 0.1); drumMat.emissiveIntensity = 0.4 + 0.6 * hurt;
    pocket.scale.set(0.48 * (1 - 0.12 * d), 0.6 * (1 - 0.06 * d), 0.42);
    const open = val('open', t, 0); etShape(open); etHi.material.opacity = val('etHi', t, 0) * (0.25 + 0.15 * Math.sin(t * 6));
    const pa = pocketAir.geometry.attributes.position.array, sq = 1 - 0.28 * d;
    for (let i = 0; i < 46; i++) { const a = hash(i) * 6.283, e = hash(i + 5) * 2 - 1, r = Math.cbrt(hash(i + 9)) * 0.85;
      pa[i * 3] = -0.48 + Math.cos(a) * Math.sqrt(1 - e * e) * r * 0.42 * sq + 0.02 * Math.sin(t * 3 + i); pa[i * 3 + 1] = 0.02 + e * r * 0.55 * sq + 0.02 * Math.cos(t * 2.5 + i); pa[i * 3 + 2] = Math.sin(a) * Math.sqrt(1 - e * e) * r * 0.36; }
    pocketAir.geometry.attributes.position.needsUpdate = true; pocketAir.material.opacity = val('air', t, 0);
    pocketAir.material.size = 0.06 * (1 - 0.3 * d);
    const fl = val('flow', t, 0), fa = flowAir.geometry.attributes.position.array;
    for (let i = 0; i < 36; i++) { const u = 1 - ((t * 0.9 + hash(i)) % 1), p = ET.getPointAt(u); fa[i * 3] = p.x + (hash(i + 2) - 0.5) * 0.04; fa[i * 3 + 1] = p.y; fa[i * 3 + 2] = p.z + 0.05; }
    flowAir.geometry.attributes.position.needsUpdate = true; flowAir.material.opacity = fl;
    const pr = val('press', t, 0);
    parr.forEach((m, i) => { const u = (t * 0.6 + i / 5) % 1; m.position.set(1.5 - u * 1.15, 0.05 + 0.08 * Math.sin(i * 2.1), 0.05 * Math.cos(i * 1.7)); m.material.opacity = pr * Math.sin(Math.PI * u); m.scale.setScalar(1 + 0.3 * pr); });
    const so = val('sound', t, 0), mu = val('muffle', t, 0);
    sRings.forEach((m, i) => { const u = (t * 0.7 + i / 3) % 1; m.position.set(2.0 - u * 1.9, 0.1 - 0.08 * u, 0); m.material.opacity = so * Math.sin(Math.PI * u) * (1 - 0.8 * mu * u); m.scale.setScalar(1 - 0.35 * mu * u); });
    const pp = val('pop', t, 0);
    popR.forEach((m, i) => { const u = pp - i * 0.18; m.position.set(-0.05, 0, 0); m.rotation.y = Math.PI / 2; m.scale.setScalar(0.2 + 0.9 * Math.max(0, u)); m.material.opacity = u > 0 && u < 1 ? (1 - u) * 0.9 : 0; });
    // camera
    const cam = val('cam', t, [0.25, 0.05, 9, 0, 0, 0]);
    const tgt = V3(cam[3], cam[4], cam[5]);
    C.position.set(tgt.x + cam[2] * Math.cos(cam[1]) * Math.sin(cam[0]), tgt.y + cam[2] * Math.sin(cam[1]), tgt.z + cam[2] * Math.cos(cam[1]) * Math.cos(cam[0]));
    C.lookAt(tgt); C.updateProjectionMatrix();
    R.render(S, C);
    anchEls.forEach(el => { const a = ANCH[el.dataset.anchor]; if (!a) return; const v = a.clone().project(C);
      el.style.left = ((v.x + 1) / 2 * W).toFixed(1) + 'px'; el.style.top = ((1 - v.y) / 2 * H).toFixed(1) + 'px'; });
    gctx.clearRect(0, 0, glow.width, glow.height); gctx.drawImage(cv, 0, 0, glow.width, glow.height);
    const op = val('glOp', t, 1); cv.style.opacity = op; glow.style.opacity = op * 0.9;
  }
  window.addEventListener('hf-seek', e => draw(e.detail.time));
  draw(window.__hfThreeTime || 0);
}
if (document.getElementById('org-gl')) init(); else document.addEventListener('DOMContentLoaded', init);
})();
