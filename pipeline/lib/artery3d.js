// Holographic 3D coronary artery: plaque, blood flow, guide wire, balloon, stent, healing lining. Time-driven (hf-seek).
// window.ART = { keys: {prop: [[t, v, ease?], ...]} } must be set before this script.
(function () {
function init() {
  const W = 1080, H = 1920, GW = 810, GH = 1440;
  const cv = document.getElementById('org-gl'), glow = document.getElementById('org-glow'), gctx = glow.getContext('2d');
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(GW, GH, false); R.setClearColor(0x000000, 0);
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(32, W / H, 0.05, 200);
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const K = window.ART.keys;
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
      float scan = 0.85+0.15*sin(vW.x*10.0 - uT*4.0);
      gl_FragColor = vec4((uCol*0.25 + uRim*rim*1.2)*scan, (0.08 + rim*0.8)*uOp*scan); }`;
  const holo = (c, r, op, side) => new THREE.ShaderMaterial({ vertexShader: holoVS, fragmentShader: holoFS, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, side: side || THREE.FrontSide, uniforms: { uCol: { value: new THREE.Color(c) }, uRim: { value: new THREE.Color(r) }, uOp: { value: op }, uT: { value: 0 } } });
  S.add(new THREE.AmbientLight(0x8090b0, 1.3));
  const L1 = new THREE.DirectionalLight(0xffffff, 2.2); L1.position.set(3, 5, 6); S.add(L1);
  const L2 = new THREE.PointLight(0xff6070, 2.0, 30); L2.position.set(0, 0, 0); S.add(L2);

  const RAD = 1.0, LEN = 18;
  const art = new THREE.Group(); S.add(art);
  const wallGeo = new THREE.CylinderGeometry(RAD, RAD, LEN, 64, 60, true); wallGeo.rotateZ(Math.PI / 2);
  // cutaway: faint full tube + a solid-looking back half so we can see inside
  const wallOut = new THREE.Mesh(wallGeo, holo(0x9c1f36, 0xff8a9e, 0.35, THREE.FrontSide)); art.add(wallOut);
  const halfGeo = new THREE.CylinderGeometry(RAD * 1.01, RAD * 1.01, LEN, 64, 60, true, Math.PI / 2, Math.PI); halfGeo.rotateZ(Math.PI / 2);
  const wallIn = new THREE.Mesh(halfGeo, new THREE.MeshStandardMaterial({ color: 0x8a1a2e, emissive: 0x4a0815, emissiveIntensity: 0.6, roughness: 0.55, side: THREE.DoubleSide, transparent: true, opacity: 0.92 })); art.add(wallIn);
  for (const sy of [-1, 1]) { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, LEN, 8), new THREE.MeshBasicMaterial({ color: 0xff8a9e })); e.rotation.z = Math.PI / 2; e.position.set(0, sy * RAD * 1.01, 0); art.add(e); }
  // plaque: lumpy yellow deposits on the inner wall around x = 0
  const plaqueMat = new THREE.MeshStandardMaterial({ color: 0xffd35a, emissive: 0xb07a10, emissiveIntensity: 0.55, roughness: 0.6 });
  const plaques = [];
  for (let row = 0; row < 6; row++) for (let k = 0; k < 13; k++) {
    const i = row * 13 + k, x = -1.9 + row * 0.76 + (hash(i) - 0.5) * 0.35, a = Math.PI + 0.12 + (k / 12) * (Math.PI - 0.24) + (hash(i + 50) - 0.5) * 0.2;
    const prof = Math.max(0, 1 - Math.pow(Math.abs(x) / 2.3, 2)), sz = (0.2 + 0.1 * hash(i + 90)), th = (0.25 + 0.55 * prof) * (0.75 + 0.5 * hash(i + 7));
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), plaqueMat);
    m.userData = { x, a, sz, th }; art.add(m); plaques.push(m);
  }
  function placePlaque(sq) {
    plaques.forEach(m => {
      const { x, a, sz, th } = m.userData, thick = th * (1 - 0.85 * sq);
      const r = RAD - thick * 0.45;
      m.position.set(x, Math.cos(a) * r, Math.sin(a) * r);
      m.lookAt(V3(x, 0, 0));
      m.scale.set(sz * (1 + 0.5 * sq), sz * (1 + 0.5 * sq), Math.max(0.04, thick * 0.6));
    });
  }
  const lumen = x => { // free radius along the artery for a given squash
    return 0;
  };
  // blood cells
  const NB = 160, cellGeo = new THREE.SphereGeometry(0.13, 16, 10); cellGeo.scale(1, 1, 0.42);
  const cellMat = new THREE.MeshStandardMaterial({ color: 0xd91e3b, emissive: 0x7a0010, emissiveIntensity: 0.5, roughness: 0.4 });
  const cells = new THREE.InstancedMesh(cellGeo, cellMat, NB); art.add(cells);
  const dummy = new THREE.Object3D();
  // catheter, guide wire, balloon, stent
  const cathMat = new THREE.MeshStandardMaterial({ color: 0xcfd8e2, emissive: 0x5c7d99, emissiveIntensity: 0.35, metalness: 0.6, roughness: 0.35 });
  const cath = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1, 24), cathMat); cath.rotation.z = Math.PI / 2; art.add(cath);
  const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 10), new THREE.MeshBasicMaterial({ color: 0xe8fbff })); wire.rotation.z = Math.PI / 2; art.add(wire);
  const wireTip = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })); art.add(wireTip);
  const balMat = new THREE.MeshStandardMaterial({ color: 0x7fe3ff, emissive: 0x2a9bd0, emissiveIntensity: 0.6, transparent: true, opacity: 0.55, roughness: 0.15, metalness: 0.1, depthWrite: false });
  const balloon = new THREE.Mesh(new THREE.CapsuleGeometry(1, 3.2, 12, 32), balMat); balloon.rotation.z = Math.PI / 2; art.add(balloon);
  const stentMat = new THREE.LineBasicMaterial({ color: 0xe9f3ff, transparent: true, opacity: 1 });
  const NSEG = 14, NRING = 10, stentGeo = new THREE.BufferGeometry();
  stentGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NSEG * NRING * 4 * 3 + NSEG * 2 * 3 * 2), 3));
  const stent = new THREE.LineSegments(stentGeo, stentMat); art.add(stent);
  const stentGlow = new THREE.LineSegments(stentGeo, new THREE.LineBasicMaterial({ color: 0x9fdcff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending })); art.add(stentGlow);
  function buildStent(r, len) {
    const p = stentGeo.attributes.position.array; let k = 0;
    const put = (x, a) => { p[k++] = x; p[k++] = Math.cos(a) * r; p[k++] = Math.sin(a) * r; };
    for (let j = 0; j < NRING; j++) {
      const x0 = -len / 2 + (j / NRING) * len, x1 = -len / 2 + ((j + 1) / NRING) * len;
      for (let i = 0; i < NSEG; i++) { // zig-zag diamonds
        const a0 = (i / NSEG) * Math.PI * 2, a1 = ((i + 0.5) / NSEG) * Math.PI * 2, a2 = ((i + 1) / NSEG) * Math.PI * 2;
        put(x0, a0); put(x1, a1); put(x1, a1); put(x0, a2);
      }
    }
    for (let i = 0; i < NSEG * 2; i++) { const a = (i / (NSEG * 2)) * Math.PI * 2; put(-len / 2, a); put(len / 2, a); }
    stentGeo.attributes.position.needsUpdate = true; stentGeo.computeBoundingSphere();
  }
  const lining = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0xff8fa3, emissive: 0xc2364f, emissiveIntensity: 0.4, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
  lining.rotation.z = Math.PI / 2; art.add(lining);

  const ANCH = { plaque: V3(0, 0.55, 0.55), balloon: V3(0.8, 0, 0), stent: V3(1.2, 0.75, 0.3), wire: V3(1.8, 0, 0), cells: V3(-4, 0.2, 0.5) };
  function draw(t) {
    wallOut.material.uniforms.uT.value = t; wallOut.material.uniforms.uOp.value = 0.35 * val('wall', t, 1);
    const sq = val('squash', t, 0); placePlaque(sq);
    plaqueMat.emissiveIntensity = 0.55 + val('plaqueHi', t, 0) * 0.9;
    // flow: cells advance; in the blocked segment they squeeze to the centre and slow down
    const flow = val('flow', t, 0.25), open = 0.22 + 0.7 * sq;
    for (let i = 0; i < NB; i++) {
      const lane = hash(i + 7), ang = hash(i + 13) * Math.PI * 2, sp = 0.6 + 0.8 * hash(i + 21);
      let x = ((hash(i) * LEN + t * sp * 3.2 * flow * (1 + 1.5 * sq)) % LEN) - LEN / 2;
      const block = Math.max(0, 1 - Math.abs(x) / 2.4);
      const rr = (0.15 + 0.55 * lane) * (1 - block * (1 - open));
      dummy.position.set(x, Math.cos(ang) * rr, Math.sin(ang) * rr);
      dummy.rotation.set(t * sp + i, ang, t * 0.7 * sp);
      const vis = val('cells', t, 1); dummy.scale.setScalar(vis);
      dummy.updateMatrix(); cells.setMatrixAt(i, dummy.matrix);
    }
    cells.instanceMatrix.needsUpdate = true;
    // catheter + wire
    const ct = val('cath', t, -12);   // tip x of the catheter
    cath.visible = ct > -9; cath.scale.y = Math.max(0.01, ct + 12); cath.position.x = (ct - 12) / 2;
    const wt = val('wire', t, -12);
    wire.visible = wt > ct; wire.scale.y = Math.max(0.01, wt - ct); wire.position.x = (wt + ct) / 2; wireTip.position.set(wt, 0, 0); wireTip.visible = wire.visible;
    // balloon (x centre, inflation) + stent crimped on it
    const bx = val('balX', t, -14), inf = val('inflate', t, 0), bv = val('balVis', t, 0);
    const br = 0.16 + inf * 0.62;
    balloon.visible = bv > 0.01; balloon.position.x = bx; balloon.scale.set(br, 0.62 + inf * 0.08, br); balMat.opacity = 0.55 * bv;
    const sr = Math.max(0.17 + inf * 0.66, val('stentR', t, 0)), sv = val('stentVis', t, 0), sx = val('stentX', t, bx);
    stent.visible = stentGlow.visible = sv > 0.01; stentMat.opacity = sv * (1 - 0.65 * val('lining', t, 0)); stentGlow.material.opacity = 0.6 * sv * (1 - 0.8 * val('lining', t, 0));
    buildStent(sr, 4.2); stent.position.x = stentGlow.position.x = sx;
    const ln = val('lining', t, 0); lining.material.opacity = 0.5 * ln; lining.scale.set(sr * 0.97, 4.3, sr * 0.97); lining.position.x = sx;
    L2.intensity = 1.2 + 2.5 * val('flash', t, 0);
    const cam = val('cam', t, [0.6, 0.15, 10, 0, 0, 0]); // theta, phi, dist, tx, ty, tz
    const sh = val('shake', t, 0), ox = sh * 0.06 * Math.sin(t * 87), oy = sh * 0.06 * Math.cos(t * 71);
    const tgt = V3(cam[3] + ox, cam[4] + oy, cam[5]);
    C.position.set(tgt.x + cam[2] * Math.cos(cam[1]) * Math.sin(cam[0]), tgt.y + cam[2] * Math.sin(cam[1]), tgt.z + cam[2] * Math.cos(cam[1]) * Math.cos(cam[0]));
    C.lookAt(tgt); C.fov = val('fov', t, 32); C.updateProjectionMatrix();
    art.rotation.z = val('tilt', t, -0.5);
    R.render(S, C);
    art.updateMatrixWorld(true);
    document.querySelectorAll('[data-anchor]').forEach(el => {
      const a = ANCH[el.dataset.anchor]; if (!a) return;
      const v = art.localToWorld(a.clone()); v.project(C);
      el.style.left = ((v.x + 1) / 2 * W).toFixed(1) + 'px'; el.style.top = ((1 - v.y) / 2 * H).toFixed(1) + 'px';
    });
    gctx.clearRect(0, 0, glow.width, glow.height); gctx.drawImage(cv, 0, 0, glow.width, glow.height);
    const op = val('glOp', t, 1); cv.style.opacity = op; glow.style.opacity = op * 0.85;
  }
  window.addEventListener('hf-seek', e => draw(e.detail.time));
  draw(window.__hfThreeTime || 0);
}
if (document.getElementById('org-gl')) init(); else document.addEventListener('DOMContentLoaded', init);
})();
