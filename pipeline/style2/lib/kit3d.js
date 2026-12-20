// Mind Scope Style 2.0 kit: warm clay 3D, many worlds.
// Needs (all inline, in this order): window.W3 = { keys }, window.SCENE_CFG, window.SCENE_BUILD(K), window.KIT_ENVS(K) [optional], then this file.
(function () {
function init() {
  const SZ = window.KIT_SIZE || {}; const W = SZ.W || 1080, H = SZ.H || 1920, GW = SZ.GW || 864, GH = SZ.GH || 1536;
  const CFG = window.SCENE_CFG || {};
  const cv = document.getElementById('w3'), glow = document.getElementById('w3glow'), gctx = glow.getContext('2d');
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(GW, GH, false); R.setClearColor(0x000000, 0);
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = CFG.exposure || 1.08;
  if ('outputColorSpace' in R) R.outputColorSpace = THREE.SRGBColorSpace; else R.outputEncoding = THREE.sRGBEncoding;
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(30, W / H, 0.05, 200);
  S.fog = new THREE.Fog(CFG.fog || 0xf3c9a8, CFG.fogNear || 9, CFG.fogFar || 22);
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const K = window.W3.keys;
  const ease = { s: x => x * x * (3 - 2 * x), o: x => 1 - Math.pow(1 - x, 3), i: x => x * x * x, l: x => x,
    b: x => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
    e: x => x === 0 ? 0 : x === 1 ? 1 : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * (2 * Math.PI) / 3) + 1 };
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
  const clay = (c, r = 0.62, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, extra));
  const glowMat = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const tex = (w, h, fn) => { const c2 = document.createElement('canvas'); c2.width = w; c2.height = h; fn(c2.getContext('2d'), w, h);
    const t2 = new THREE.CanvasTexture(c2); if ('colorSpace' in t2) t2.colorSpace = THREE.SRGBColorSpace; t2.anisotropy = 4; return t2; };
  const dotTex = tex(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
  function orient(m, a, b, fwd) {
    const y = b.clone().sub(a); const L = y.length(); y.normalize();
    let z = (fwd || V3(0, 0, 1)).clone(); z.sub(y.clone().multiplyScalar(z.dot(y))); if (z.lengthSq() < 1e-6) z = V3(1, 0, 0); z.normalize();
    const x = new THREE.Vector3().crossVectors(y, z);
    m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); m.position.copy(a).addScaledVector(y, L * 0.5);
    if (m.userData.L) m.scale.y = L / m.userData.L;
  }
  const cap = (r, L, mat, sx = 1, sz = 1) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, L, 8, 24), mat); m.userData.L = L + 2 * r; m.castShadow = true; m.receiveShadow = true;
    const g = new THREE.Group(); g.add(m); m.scale.set(sx, 1, sz); g.userData.L = L + 2 * r; return g; };

  // ---------------- lights (mood) ----------------
  const MOODS = {
    room: { hemi: [0xfff0dd, 0x8a5a62, 1.15], key: [0xffd9b5, 2.5], rim: [0xb9e2ff, 1.25] },
    sunny: { hemi: [0xdff1ff, 0x8f8a5a, 1.35], key: [0xfff0d0, 3.0], rim: [0xffe2c0, 0.9] },
    golden: { hemi: [0xffe0c0, 0x6a4a6a, 1.1], key: [0xffb070, 3.0], rim: [0x9fc8ff, 1.4] },
    night: { hemi: [0x8fa8ff, 0x2a2040, 0.9], key: [0xbfd0ff, 1.6], rim: [0xff9fd0, 1.6] },
    clinic: { hemi: [0xf0fff8, 0x6a8a8a, 1.3], key: [0xffffff, 2.4], rim: [0xffd0b0, 1.0] },
    kitchen: { hemi: [0xfff2e6, 0x7a5a8a, 1.2], key: [0xfff0d8, 2.6], rim: [0xc8b0ff, 1.2] },
    winter: { hemi: [0xeaf4ff, 0x7f97b8, 1.35], key: [0xfff2e2, 2.1], rim: [0x9fd0ff, 1.3] },
    diner: { hemi: [0xfff0e6, 0x5a3a5a, 1.05], key: [0xfff0dc, 2.2], rim: [0xff7ab8, 1.6] },
    space: { hemi: [0xd6e4ff, 0x20203a, 0.95], key: [0xfff4e4, 3.1], rim: [0x7fb0ff, 1.7] },
    // documentary looks: low fill, strong key + cyan rim
    docnight: { hemi: [0x6f8fc0, 0x0a0f1a, 0.35], key: [0xd8e8ff, 1.6], rim: [0x5fd0ff, 2.4] },
    docwarm: { hemi: [0xffd9b0, 0x1a0f0a, 0.45], key: [0xffc27a, 2.4], rim: [0x6fc8ff, 1.8] },
    docstudio: { hemi: [0x8090a8, 0x05070c, 0.28], key: [0xffc48a, 2.2], rim: [0x48c8ff, 2.6] },
    docspace: { hemi: [0x3a4a6a, 0x000000, 0.12], key: [0xfff6ea, 3.6], rim: [0x4fa8ff, 0.6] } };
  const MD = MOODS[CFG.mood || 'room'];
  const hemi = new THREE.HemisphereLight(MD.hemi[0], MD.hemi[1], MD.hemi[2]); S.add(hemi);
  const key = new THREE.DirectionalLight(MD.key[0], MD.key[1]); key.position.set(-5, 10, 6); key.castShadow = true;
  key.shadow.mapSize.set(1536, 1536); Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 40 });
  key.shadow.radius = 7; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.02; S.add(key); S.add(key.target);
  const rim = new THREE.DirectionalLight(MD.rim[0], MD.rim[1]); rim.position.set(6, 5, -7); S.add(rim);
  function setOp(mats, op) { mats.forEach(m => { if (!m) return; const tr = op < 0.999; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.opacity = op; m.depthWrite = op > 0.6; }); }

  // ---------------- clay person (stands facing +z, feet at y = 0) ----------------
  function person(o) {
    const skinE = { emissive: new THREE.Color(o.skin).multiplyScalar(0.06) };
    const g = new THREE.Group(), M = {
      skin: clay(o.skin, 0.55, skinE), face: clay(o.skin, 0.55, { emissive: new THREE.Color(o.skin).multiplyScalar(0.06) }),
      shirt: clay(o.shirt, 0.85), sleeve: clay(o.shirt, 0.85), pants: clay(o.pants, 0.88),
      hair: clay(o.hair, 0.75), shoe: clay(o.shoes || 0x3b2f3a, 0.6), ink: clay(0x2b2140, 0.35), white: clay(0xffffff, 0.3) };
    const P = { g, M };
    // head
    const head = new THREE.Group(); g.add(head); P.head = head; head.scale.setScalar(o.headS || 0.86);
    const sk = new THREE.Mesh(new THREE.SphereGeometry(0.33, 48, 36), M.face); sk.scale.set(1, 1.04, 0.96); sk.castShadow = true; head.add(sk); P.skull = sk;
    if (o.hairStyle !== 'bald') { const hairM = new THREE.Mesh(new THREE.SphereGeometry(0.352, 48, 36, 0, Math.PI * 2, 0, o.hairLen || 1.45), M.hair); hairM.rotation.x = -0.5; hairM.castShadow = true; head.add(hairM); }
    if (o.hairStyle === 'curly') for (let i = 0; i < 22; i++) { const a = hash(i + 3) * 6.283, b = 0.2 + hash(i + 9) * 1.1; const c = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), M.hair); c.position.set(Math.cos(a) * Math.sin(b) * 0.34, Math.cos(b) * 0.34 + 0.02, Math.sin(a) * Math.sin(b) * 0.34 - 0.05); c.castShadow = true; head.add(c); }
    if (o.hairStyle === 'pony') { const pn = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.3, 8, 16), M.hair); pn.position.set(0, -0.02, -0.4); pn.rotation.x = 0.5; head.add(pn); }
    if (o.bun) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 18), M.hair); b.position.set(0, 0.22, -0.26); head.add(b); }
    if (o.cap) { const cm = clay(o.cap, 0.7); M.cap = cm; const cp = new THREE.Mesh(new THREE.SphereGeometry(0.365, 40, 20, 0, Math.PI * 2, 0, 1.25), cm); cp.rotation.x = -0.25; head.add(cp);
      const br = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.025, 32, 1, false, -Math.PI / 2, Math.PI), cm); br.position.set(0, 0.11, 0.27); br.rotation.x = 0.18; head.add(br); }
    if (o.band) { M.band = clay(o.band, 0.8); const bd = new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.035, 10, 48), M.band); bd.rotation.x = Math.PI / 2 - 0.25; bd.position.y = 0.13; head.add(bd); }
    if (o.mask) { M.mask = clay(o.mask, 0.8); const mk = new THREE.Mesh(new THREE.SphereGeometry(0.2, 28, 18), M.mask); mk.scale.set(1.05, 0.62, 0.55); mk.position.set(0, -0.12, 0.24); head.add(mk); P.maskM = mk; }
    if (o.glasses) { const gm = clay(0x2b2140, 0.4); [-1, 1].forEach(s => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.014, 8, 24), gm); r.position.set(s * 0.12, 0.03, 0.33); head.add(r); }); const br2 = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.1, 6), gm); br2.rotation.z = Math.PI / 2; br2.position.set(0, 0.04, 0.34); head.add(br2); }
    P.eyesO = []; P.eyesC = [];
    [-1, 1].forEach(s => {
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.05, 20, 16), M.ink); e.scale.set(0.85, 1.15, 0.5); e.position.set(s * 0.12, 0.03, 0.31); e.userData.bs = e.scale.clone(); head.add(e); P.eyesO.push(e);
      const hl = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), M.white); hl.position.set(s * 0.12 + 0.015, 0.055, 0.34); head.add(hl); P.eyesO.push(hl);
      const ec = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.011, 8, 20, Math.PI), M.ink); ec.rotation.z = Math.PI; ec.position.set(s * 0.12, 0.04, 0.315); head.add(ec); P.eyesC.push(ec);
      if (!o.noBrows) { const br = cap(0.014, 0.07, M.hair); br.rotation.z = Math.PI / 2 + s * 0.15; br.position.set(s * 0.12, 0.15, 0.3); head.add(br); }
      if (!o.noBlush) { const ck = new THREE.Mesh(new THREE.CircleGeometry(0.055, 24), new THREE.MeshBasicMaterial({ color: 0xff7f7f, transparent: true, opacity: 0.38, depthWrite: false })); ck.position.set(s * 0.2, -0.08, 0.292); ck.rotation.y = s * 0.45; head.add(ck); }
      if (!o.noEars) { const ear = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), M.face); ear.scale.set(0.5, 1, 0.75); ear.position.set(s * 0.33, -0.01, 0); head.add(ear); }
    });
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), M.face); nose.scale.set(1, 0.85, 0.8); nose.position.set(0, -0.04, 0.33); nose.visible = !o.noNose; head.add(nose);
    const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 8, 20, Math.PI), M.ink); mouth.rotation.z = Math.PI; mouth.position.set(0, -0.15, 0.3); head.add(mouth); P.mouth = mouth;
    const mo = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), M.ink); mo.scale.set(1, 0.6, 0.4); mo.position.set(0, -0.16, 0.305); mo.visible = false; head.add(mo); P.mouthO = mo;
    // body parts (oriented each frame by P.pose)
    P.neck = cap(0.08, 0.1, M.skin); g.add(P.neck);
    P.torso = cap(0.27, 0.36, M.shirt, 1.12, 0.78); g.add(P.torso);
    if (o.stripes) { M.shirt.map = tex(256, 256, (x, w, h) => { x.fillStyle = '#' + new THREE.Color(o.shirt).getHexString(); x.fillRect(0, 0, w, h); x.fillStyle = o.stripes; for (let i = 0; i < 8; i++) x.fillRect(0, i * 32, w, 12); }); M.shirt.color.set(0xffffff); }
    if (o.bib) { const bt = tex(256, 192, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8573f'; x.fillRect(0, 0, w, 34); x.fillStyle = '#2b2140'; x.font = '900 110px Rubik, sans-serif'; x.textAlign = 'center'; x.fillText(o.bib, w / 2, 160); });
      const bp = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.19), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.8 })); bp.position.set(0, 0.0, 0.215); P.torso.add(bp); P.bib = bp; }
    P.pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.27, 32, 24), M.pants); P.pelvis.scale.set(1.08, 0.72, 0.82); P.pelvis.castShadow = true; g.add(P.pelvis);
    const limb = (r, L, m) => { const c2 = cap(r, L, m); g.add(c2); return c2; };
    const upper = o.sleeveless ? M.skin : M.sleeve;
    P.uArm = [limb(0.085, 0.24, upper), limb(0.085, 0.24, upper)]; P.fArm = [limb(0.072, 0.24, M.skin), limb(0.072, 0.24, M.skin)];
    if (o.gloves) M.glove = clay(o.gloves, 0.4);
    P.hand = [0, 1].map(() => { const h2 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 18), M.glove || M.skin); h2.scale.set(0.95, 1.15, 0.62); h2.castShadow = true; g.add(h2); return h2; });
    const shinM = o.shorts ? M.skin : M.pants;
    P.thigh = [limb(0.12, 0.3, M.pants), limb(0.12, 0.3, M.pants)]; P.shin = [limb(0.1, 0.3, shinM), limb(0.1, 0.3, shinM)];
    P.shoe = [0, 1].map(() => { const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 16), M.shoe); s2.scale.set(0.9, 0.7, 1.6); s2.castShadow = true; g.add(s2); return s2; });
    P.mats = Object.values(M);
    P.pose = J => {
      head.position.copy(J.head); if (J.headQ) head.quaternion.copy(J.headQ);
      orient(P.neck, J.neckB, J.head.clone().lerp(J.neckB, 0.45), J.fwd);
      orient(P.torso, J.hip.clone().lerp(J.neckB, 0.12), J.neckB.clone().lerp(J.hip, 0.06), J.fwd);
      P.pelvis.position.copy(J.hip); if (J.pelvQ) P.pelvis.quaternion.copy(J.pelvQ);
      for (let s = 0; s < 2; s++) {
        orient(P.uArm[s], J.sh[s], J.el[s], J.fwd); orient(P.fArm[s], J.el[s], J.wr[s], J.fwd);
        const d = J.wr[s].clone().sub(J.el[s]).normalize(); orient(P.hand[s], J.wr[s], J.wr[s].clone().addScaledVector(d, 0.16), J.fwd); P.hand[s].position.copy(J.wr[s]).addScaledVector(d, 0.08);
        orient(P.thigh[s], J.hp[s], J.kn[s], J.fwd); orient(P.shin[s], J.kn[s], J.an[s], J.fwd);
        P.shoe[s].position.copy(J.an[s]).add(J.toe ? J.toe[s] : V3(0, -0.03, 0.08)); if (J.shoeQ) P.shoe[s].quaternion.copy(J.shoeQ[s]);
      }
    };
    P.eyes = open => { P.eyesO.forEach(e => e.visible = open); P.eyesC.forEach(e => e.visible = !open); };
    return P;
  }
  // two-bone IK in the plane given by a pole direction
  function ik(a, target, l1, l2, pole) {
    const d = target.clone().sub(a), L = Math.min(d.length(), l1 + l2 - 1e-4), dir = d.clone().normalize();
    const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
    let p = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))); if (p.lengthSq() < 1e-6) p = V3(0, 0, 1); p.normalize();
    return { mid: a.clone().addScaledVector(dir, x).addScaledVector(p, h), end: a.clone().addScaledVector(dir, L) };
  }

  const K3 = { THREE, S, C, R, V3, val, ease, hash, clay, glowMat, tex, dotTex, orient, cap, person, ik, setOp, key, rim, hemi, anchors: {}, CFG };
  K3.env = {};
  // cozy living room (CPR world)
  K3.env.room = function () {
    const room = new THREE.Group(); S.add(room);
    const lampL = new THREE.PointLight(0xffa860, 7, 14, 1.6); lampL.position.set(-3.2, 3.0, -2.6); S.add(lampL);
    const wood = tex(1024, 1024, (x, w, h) => { const cols = ['#c98a5a', '#d29766', '#bf7f52', '#d8a070', '#c4865a'];
      for (let i = 0; i < 8; i++) { x.fillStyle = cols[i % 5]; x.fillRect(i * 128, 0, 128, h);
        for (let j = 0; j < 60; j++) { x.strokeStyle = `rgba(90,45,20,${0.05 + 0.07 * hash(i * 99 + j)})`; x.lineWidth = 1 + 2 * hash(j + i);
          x.beginPath(); const xx = i * 128 + 8 + hash(j * 7 + i) * 112; x.moveTo(xx, 0); for (let yy = 0; yy <= h; yy += 64) x.lineTo(xx + Math.sin(yy * 0.01 + j) * 4, yy); x.stroke(); }
        x.fillStyle = 'rgba(70,35,15,.55)'; x.fillRect(i * 128, 0, 3, h); x.fillRect(i * 128, ((i * 397) % 1024), 128, 3); } });
    wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(3, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), clay(0xffffff, 0.7, { map: wood })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; room.add(floor);
    const wallM = clay(0xf1c3a1, 0.95);
    const wall1 = new THREE.Mesh(new THREE.PlaneGeometry(24, 9), wallM); wall1.position.set(0, 4.5, -5.2); wall1.receiveShadow = true; room.add(wall1);
    const wall2 = new THREE.Mesh(new THREE.PlaneGeometry(24, 9), clay(0xe9b494, 0.95)); wall2.position.set(-5.4, 4.5, 0); wall2.rotation.y = Math.PI / 2; wall2.receiveShadow = true; room.add(wall2);
    const plant = new THREE.Group(); plant.position.set(2.8, 0, -3.6); room.add(plant);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.25, 0.55, 32), clay(0xe0704a, 0.7)); pot.position.y = 0.28; pot.castShadow = true; plant.add(pot);
    for (let i = 0; i < 9; i++) { const lf = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 12), clay([0x3e9c6a, 0x56b07a, 0x2f8a5c][i % 3], 0.8)); const a = i / 9 * 6.283;
      lf.scale.set(0.45, 1.25, 0.18); lf.position.set(Math.cos(a) * 0.22, 0.95 + 0.25 * hash(i), Math.sin(a) * 0.22); lf.rotation.set(Math.sin(a) * 0.6, a, Math.cos(a) * 0.6); lf.castShadow = true; plant.add(lf); }
    return room; };
  window.KIT_ENVS && window.KIT_ENVS(K3);
  (K3.env[CFG.env || 'room'] || K3.env.room)(K3);
  const SC = window.SCENE_BUILD(K3);
  const anchEls = Array.from(document.querySelectorAll('[data-anchor]'));
  function draw(t) {
    SC.update(t);
    const cm = val('cam', t, [0.6, 7.5, 2.2, 0, 0.3, 0.3, 30]), hh = val('hand', t, 1), kick = val('kick', t, 0);
    const n1 = Math.sin(t * 1.3) * 0.6 + Math.sin(t * 2.9 + 1) * 0.3, n2 = Math.sin(t * 1.7 + 2) * 0.6 + Math.sin(t * 3.7) * 0.25;
    const kk = Math.sin(t * 60) * kick * 0.04;
    C.position.set(cm[0] + 0.03 * hh * n1 + kk, cm[1] + 0.025 * hh * n2, cm[2] + 0.02 * hh * n1 - kk);
    C.fov = cm[6]; C.lookAt(cm[3] + 0.015 * hh * n2, cm[4], cm[5]); C.rotation.z += 0.006 * hh * n1 + val('roll', t, 0); C.updateProjectionMatrix();
    key.target.position.set(cm[3], 0, cm[5]); key.position.set(cm[3] - 5, 10, cm[5] + 6);
    SC.after && SC.after(t);
    R.render(S, C);
    anchEls.forEach(el => { const a = K3.anchors[el.dataset.anchor]; if (!a) return; const v = a.clone().project(C);
      el.style.left = ((v.x + 1) / 2 * W).toFixed(1) + 'px'; el.style.top = ((1 - v.y) / 2 * H).toFixed(1) + 'px'; });
    gctx.clearRect(0, 0, glow.width, glow.height); gctx.drawImage(cv, 0, 0, glow.width, glow.height);
    const g2 = document.getElementById('w3glow2'); if (g2) { const c2x = g2.getContext('2d'); c2x.clearRect(0, 0, g2.width, g2.height); c2x.drawImage(cv, 0, 0, g2.width, g2.height); }
  }
  window.addEventListener('hf-seek', e => draw(e.detail.time));
  draw(window.__hfThreeTime || 0);
}
if (document.getElementById('w3')) init(); else document.addEventListener('DOMContentLoaded', init);
})();
