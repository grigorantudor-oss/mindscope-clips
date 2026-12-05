// Long-form heart-procedure engine (16:9). Sets: HEART (heart, coronaries, aortic valve + TAVI valve, pulmonary veins,
// ablation rings, bypass grafts) at x=0, BODY (front mannequin, chest heart, catheter routes, leg vein, sternum,
// heart-lung machine) at x=60, ARTERY close-up (plaque, clot, wire, balloon, stent) at x=120.
// Time-driven via hf-seek. window.NEU = { keys: {...} } must be set before this script. Optional <canvas id="ecg">.
(function () {
function init() {
  const PORT = !!window.NEU.portrait, W = PORT ? 1080 : 1920, H = PORT ? 1920 : 1080, GW = PORT ? 810 : 1440, GH = PORT ? 1440 : 810;
  const cv = document.getElementById('org-gl'), glow = document.getElementById('org-glow'), gctx = glow.getContext('2d');
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(GW, GH, false); R.setClearColor(0x000000, 0);
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(30, W / H, 0.05, 400);
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const K = window.NEU.keys;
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
  const noise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i) * (1 - u) + hash(i + 1) * u; };
  const bump = (x, a, b) => (x <= a || x >= b) ? 0 : Math.sin(Math.PI * (x - a) / (b - a));
  // heartbeat phase table: integrates bpm (and A-fib irregularity) over the whole segment once
  const DT = 0.01, NT = Math.ceil(((window.T && T.dur) || 140) / DT) + 2, PH = new Float32Array(NT);
  for (let i = 1; i < NT; i++) { const s = i * DT, af = val('af', s, 0); const b = val('bpm', s, 66) * (1 + af * (1.1 * noise(s * 2.3) - 0.35)); PH[i] = PH[i - 1] + b / 60 * DT; }
  const phaseAt = s => { const x = Math.max(0, s) / DT, i = Math.min(NT - 2, Math.floor(x)); return PH[i] + (PH[i + 1] - PH[i]) * (x - i); };
  const holoVS = `varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal);
    vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }`;
  const holoFS = `uniform vec3 uCol; uniform vec3 uRim; uniform float uOp; uniform float uT;
    varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){ float f = 1.0-abs(dot(normalize(vN),normalize(vV))); float rim = pow(f,2.0);
      float scan = 0.86+0.14*sin(vW.y*24.0 - uT*3.0);
      gl_FragColor = vec4((uCol*0.24 + uRim*rim*1.2)*scan, (0.08 + rim*0.85)*uOp*scan); }`;
  const mats = [];
  const holo = (c, r, op) => { const m = new THREE.ShaderMaterial({ vertexShader: holoVS, fragmentShader: holoFS, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uCol: { value: new THREE.Color(c) }, uRim: { value: new THREE.Color(r) }, uOp: { value: op }, uT: { value: 0 } } }); mats.push(m); return m; };
  const add = (m) => { m.blending = THREE.AdditiveBlending; m.transparent = true; m.depthWrite = false; return m; };
  const basic = (col, op) => add(new THREE.MeshBasicMaterial({ color: col, opacity: op === undefined ? 1 : op, side: THREE.DoubleSide }));
  const dotTex = (() => { const c2 = document.createElement('canvas'); c2.width = c2.height = 64; const x = c2.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c2); })();
  const pts = (n, col, size, parent) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const m = new THREE.Points(g, new THREE.PointsMaterial({ map: dotTex, color: col, size, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); (parent || S).add(m); return m; };
  const seg = (a, b, r, mat) => { const d = b.clone().sub(a), l = d.length(); const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, l), 6, 14), mat);
    m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return m; };
  const curve = p => new THREE.CatmullRomCurve3(p.map(a => Array.isArray(a) ? V3(...a) : a));
  const tubeM = (c, n, r, mat, parent) => { const g = new THREE.TubeGeometry(c, n, r, 10); const m = new THREE.Mesh(g, mat); parent.add(m); return m; };
  const drawTube = (m, n, u) => { m.geometry.setDrawRange(0, Math.floor(Math.max(0, Math.min(1, u)) * n) * 10 * 6); m.visible = u > 0.003; };
  // stent / valve-frame lattice: unit-radius cylinder along +y (height 1, centred), diamond cells
  function lattice(rings, cells, col) {
    const p = [];
    for (let r = 0; r < rings; r++) for (let c = 0; c < cells; c++) {
      const y0 = -0.5 + r / rings, y1 = -0.5 + (r + 1) / rings, a0 = c / cells * Math.PI * 2, a1 = (c + 0.5) / cells * Math.PI * 2, a2 = (c + 1) / cells * Math.PI * 2;
      p.push(Math.cos(a0), y0, Math.sin(a0), Math.cos(a1), y1, Math.sin(a1), Math.cos(a1), y1, Math.sin(a1), Math.cos(a2), y0, Math.sin(a2));
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false }));
  }
  S.add(new THREE.AmbientLight(0x8090b0, 1.2));
  const L1 = new THREE.DirectionalLight(0xffffff, 2.0); L1.position.set(3, 5, 8); S.add(L1);
  const L2 = new THREE.DirectionalLight(0x7fc8ff, 0.7); L2.position.set(-5, -2, 4); S.add(L2);

  // =============== HEART set (x=0; front of heart faces +z) ===============
  const HEART = new THREE.Group(); S.add(HEART);
  const heart = new THREE.Group(); HEART.add(heart);
  const vent = new THREE.Group(), atria = new THREE.Group(); heart.add(vent, atria);
  const muscle = holo(0xb3243f, 0xff7d96, 1), atrM = holo(0xb3243f, 0xff9db0, 0.85), vessel = holo(0x9c1f36, 0xff8a9e, 0.9), veinM = holo(0x2a4f9c, 0x8fb4ff, 0.8);
  const ell = (sx, sy, sz, x, y, z, rz, mat, parent) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), mat); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.rotation.z = rz || 0; parent.add(m); return m; };
  const prof = [[0.001, -2.45], [0.32, -2.25], [0.75, -1.75], [1.12, -1.05], [1.36, -0.3], [1.42, 0.25], [1.28, 0.72], [0.88, 1.02], [0.001, 1.08]];
  const LV = new THREE.Mesh(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 64), muscle);
  LV.scale.set(1.08, 1, 0.86); LV.rotation.z = 0.36; LV.position.set(0.15, -0.35, 0); vent.add(LV);
  ell(0.95, 1.25, 0.7, -0.55, -0.35, 0.45, 0.25, atrM, vent);
  ell(0.82, 0.9, 0.82, -1.08, 0.85, 0.12, 0.1, atrM, atria);           // right atrium
  ell(0.78, 0.68, 0.78, 0.7, 0.95, -0.58, -0.1, atrM, atria);          // left atrium (back)
  // solid inner flesh so the heart reads as a volume under the holographic shell
  const flesh = new THREE.MeshStandardMaterial({ color: 0x8a1830, emissive: 0x3a0612, emissiveIntensity: 0.8, roughness: 0.55, metalness: 0.1, transparent: true, opacity: 0.5, depthWrite: false });
  const lvF = LV.clone(); lvF.material = flesh; lvF.scale.multiplyScalar(0.97); vent.add(lvF);
  ell(0.92, 1.21, 0.67, -0.55, -0.35, 0.45, 0.25, flesh, vent); ell(0.79, 0.87, 0.79, -1.08, 0.85, 0.12, 0.1, flesh, atria); ell(0.75, 0.65, 0.75, 0.7, 0.95, -0.58, -0.1, flesh, atria);
  const AORTA = curve([[0.15, 0.5, 0], [0.22, 1.5, 0.1], [0.1, 2.45, 0.05], [-0.4, 2.75, -0.25], [-0.75, 2.2, -0.75], [-0.8, 0.8, -1.0], [-0.8, -0.6, -1.05]]);
  tubeM(AORTA, 80, 0.34, vessel, heart);
  tubeM(curve([[-0.2, 0.6, 0.6], [-0.15, 1.5, 0.62], [0.05, 2.05, 0.45], [0.75, 2.15, 0.2]]), 40, 0.29, veinM, heart);
  tubeM(curve([[-1.15, 1.3, 0.1], [-1.15, 2.2, 0.1], [-1.15, 3.0, 0.1]]), 20, 0.26, veinM, heart);           // superior vena cava
  const IVC = curve([[-1.05, 0.2, -0.05], [-1.05, -0.6, -0.15], [-1.05, -1.6, -0.25]]); tubeM(IVC, 20, 0.26, veinM, heart);
  for (const [a, b] of [[[0.45, 2.55, 0.0], [0.55, 3.4, 0.0]], [[0.05, 2.7, -0.1], [0.05, 3.5, -0.1]], [[-0.35, 2.75, -0.25], [-0.45, 3.5, -0.3]]]) tubeM(curve([a, b]), 8, 0.13, vessel, heart);
  // pulmonary veins entering the left atrium from behind
  const PVO = [V3(1.25, 1.2, -0.85), V3(1.3, 0.72, -0.8), V3(0.25, 1.22, -1.05), V3(0.22, 0.75, -1.05)];   // ostia on the LA
  const PVD = [V3(0.8, 0.25, -0.55), V3(0.8, -0.2, -0.55), V3(-0.15, 0.2, -1), V3(-0.15, -0.2, -1)].map(v => v.normalize());
  const pvMat = holo(0xa0304a, 0xff9db0, 1.1);
  PVO.forEach((o, k) => tubeM(curve([o.clone().addScaledVector(PVD[k], -0.15), o.clone().addScaledVector(PVD[k], 0.6), o.clone().addScaledVector(PVD[k], 1.3).add(V3(0, 0.1 * (k % 2 ? -1 : 1), 0))]), 20, 0.15, pvMat, heart));
  const pvGlow = PVO.map((o, k) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.0, 20, 1, true), basic(0xffc24b, 0)); m.position.copy(o).addScaledVector(PVD[k], 0.55);
    m.quaternion.setFromUnitVectors(V3(0, 1, 0), PVD[k]); heart.add(m); return m; });
  // ablation rings: 16 lesion dots around each PV ostium
  const ringDots = [];
  PVO.forEach((o, k) => { const d = PVD[k], a = V3(0, 1, 0).cross(d).normalize(), b = d.clone().cross(a).normalize();
    for (let j = 0; j < 16; j++) { const th = j / 16 * Math.PI * 2, p = o.clone().addScaledVector(a, Math.cos(th) * 0.27).addScaledVector(b, Math.sin(th) * 0.27);
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 8), basic(0xfff2c8, 0)); m.position.copy(p); heart.add(m); ringDots.push({ m, k, j }); } });
  // coronary arteries on the surface (front)
  const coroMat = basic(0xff5d7a, 0.45);
  const LAD = curve([[-0.05, 0.55, 1.05], [-0.05, -0.3, 1.25], [0.25, -1.2, 1.0], [0.6, -1.9, 0.6]]);
  const ladM = tubeM(LAD, 60, 0.036, coroMat, vent);
  tubeM(curve([[-0.05, 0.55, 1.05], [0.55, 0.45, 0.95], [1.25, -0.2, 0.6], [1.45, -0.9, 0.1]]), 50, 0.032, coroMat, vent);
  tubeM(curve([[-0.6, 0.45, 0.95], [-1.15, -0.2, 0.75], [-1.2, -0.9, 0.4]]), 40, 0.032, coroMat, vent);
  const BLK = LAD.getPointAt(0.3), BLK2 = curve([[-0.05, 0.55, 1.05], [0.55, 0.45, 0.95], [1.25, -0.2, 0.6], [1.45, -0.9, 0.1]]).getPointAt(0.45), BLK3 = V3(-1.1, -0.12, 0.76);
  const blkMs = [BLK, BLK2, BLK3].map(p => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 8, 24), basic(0xffc24b, 0)); m.position.copy(p).add(V3(0, 0, 0.05)); vent.add(m); return m; });
  const infarct = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshBasicMaterial({ color: 0x1a2430, transparent: true, opacity: 0, depthWrite: false })); infarct.scale.set(0.55, 0.7, 0.22); infarct.position.set(0.3, -1.25, 0.92); infarct.rotation.z = 0.3; vent.add(infarct);
  const dyeL = pts(50, 0xffffff, 0.12, vent);
  // bypass grafts: saphenous vein (aorta -> LAD below block) and internal mammary artery (chest wall -> LAD)
  const GRAFT = curve([[0.3, 1.5, 0.35], [0.95, 1.25, 1.1], [0.85, 0.2, 1.45], [0.4, -0.75, 1.25], [0.32, -1.0, 1.1]]);
  const graftM = tubeM(GRAFT, 80, 0.06, basic(0x8fb4ff, 0.9), heart);
  const LIMA = curve([[-0.6, 3.6, 1.0], [-0.5, 2.4, 1.3], [-0.35, 1.0, 1.45], [-0.12, -0.2, 1.4], [0.02, -0.55, 1.28]]);
  const limaM = tubeM(LIMA, 80, 0.05, basic(0xff7d8a, 0.9), heart);
  const gflow = pts(40, 0xff5a6a, 0.1, heart);
  // aortic valve (old, calcified) + TAVI valve
  const VC = V3(0.17, 0.85, 0.03), VAX = V3(0.07, 1, 0.1).normalize();
  const VALVE = new THREE.Group(); VALVE.position.copy(VC); VALVE.quaternion.setFromUnitVectors(V3(0, 1, 0), VAX); heart.add(VALVE);
  const leafMat = add(new THREE.MeshBasicMaterial({ color: 0xe8b070, opacity: 0.4, side: THREE.DoubleSide }));
  const leaves = [0, 1, 2].map(k => { const g = new THREE.Group(); g.rotation.y = k / 3 * Math.PI * 2; VALVE.add(g);
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 10, -Math.PI / 3, Math.PI * 2 / 3, Math.PI * 0.5, Math.PI * 0.42), leafMat); m.position.set(0, 0.12, 0); g.add(m); return g; });
  const calc = pts(70, 0xfff2c8, 0.07, VALVE); { const a = calc.geometry.attributes.position.array;
    for (let i = 0; i < 70; i++) { const th = hash(i) * 6.283, r = 0.08 + 0.2 * hash(i + 3); a[i * 3] = Math.cos(th) * r; a[i * 3 + 1] = 0.02 + 0.08 * hash(i + 5); a[i * 3 + 2] = Math.sin(th) * r; } }
  const TAVP = curve([[-0.8, -0.9, -1.05], [-0.8, 0.8, -1.0], [-0.75, 2.2, -0.75], [-0.4, 2.75, -0.25], [0.1, 2.45, 0.05], [0.22, 1.5, 0.1], [0.17, 0.85, 0.03]]);
  const tavCathM = tubeM(TAVP, 160, 0.02, basic(0xe8f6ff, 0.6), heart);
  const tav = new THREE.Group(); heart.add(tav);
  const frame = lattice(3, 12, 0xdfeaf5); tav.add(frame);
  const tavLeaf = [0, 1, 2].map(k => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 8, -Math.PI / 3, Math.PI * 2 / 3, Math.PI * 0.5, Math.PI * 0.4), add(new THREE.MeshBasicMaterial({ color: 0xff9fb8, opacity: 0, side: THREE.DoubleSide })));
    m.rotation.y = k / 3 * Math.PI * 2 + Math.PI / 3; tav.add(m); return m; });
  const tavBal = new THREE.Mesh(new THREE.CapsuleGeometry(1, 0.6, 8, 20), add(new THREE.MeshBasicMaterial({ color: 0x9fd8ff, opacity: 0 }))); tav.add(tavBal);
  // electrical system: SA node, conduction paths, chaotic atrial sparks, EP catheter
  const SA = V3(-1.05, 1.45, 0.62);
  const condMat = basic(0xffe27a, 0);
  const COND = [curve([SA, V3(-0.75, 1.05, 0.68), V3(-0.45, 0.7, 0.58), V3(-0.25, 0.48, 0.42), V3(-0.05, 0.05, 0.46), V3(0.25, -0.6, 0.5), V3(0.6, -1.4, 0.35), V3(0.85, -2.05, 0.1)]),
    curve([SA, V3(-0.4, 1.35, 0.2), V3(0.3, 1.2, -0.3), V3(0.8, 1.0, -0.4)]), curve([V3(-0.05, 0.05, 0.46), V3(-0.35, -0.7, 0.75), V3(-0.3, -1.4, 0.6), V3(0.1, -1.95, 0.4)])];
  COND.forEach(c => tubeM(c, 60, 0.03, condMat, heart));
  const wave = pts(36, 0xfff2a8, 0.16, heart);
  const saGlow = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), basic(0xfff2a8, 0)); saGlow.position.copy(SA); heart.add(saGlow);
  const NA = 220, afS = pts(NA, 0xffd27a, 0.11, heart), afBase = [];
  for (let i = 0; i < NA; i++) { const k = i % 2, c = k ? V3(0.7, 0.95, -0.58) : V3(-1.08, 0.85, 0.12), s3 = k ? V3(0.78, 0.68, 0.78) : V3(0.82, 0.9, 0.82);
    const th = hash(i) * 6.283, ph = Math.acos(2 * hash(i + 7) - 1); afBase.push(V3(c.x + s3.x * 1.02 * Math.sin(ph) * Math.cos(th), c.y + s3.y * 1.02 * Math.cos(ph), c.z + s3.z * 1.02 * Math.sin(ph) * Math.sin(th))); }
  const pvSp = pts(48, 0xffd27a, 0.12, heart);
  const EPC = curve([[-1.05, -1.9, -0.25], [-1.05, -0.6, -0.15], [-1.0, 0.45, 0.0], [-0.55, 0.9, -0.2], [-0.15, 0.95, -0.38], [0.35, 1.0, -0.6], [0.9, 1.05, -0.72], [1.15, 1.12, -0.8]]);
  const epM = tubeM(EPC, 160, 0.022, basic(0xe8f6ff, 0.7), heart);
  const epTip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 10), basic(0x9ff3ff, 1)); heart.add(epTip);
  const SEPT = EPC.getPointAt(0.53);
  const septRing = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.1, 32), basic(0x9ff3ff, 0)); septRing.position.copy(SEPT); heart.add(septRing);
  const pfaShell = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16), basic(0x9fd8ff, 0)); heart.add(pfaShell);
  const coldTint = new THREE.Color(0x2a6aa8);

  // =============== BODY set (front view, x=60) ===============
  const BODY = new THREE.Group(); BODY.position.set(60, 0, 0); S.add(BODY);
  const bMat = holo(0x1d4f6e, 0x7fe3ff, 0.9);
  const bhead = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), bMat); bhead.scale.set(0.42, 0.52, 0.45); bhead.position.set(0, 3.55, 0); BODY.add(bhead);
  BODY.add(seg(V3(0, 2.9, 0), V3(0, 3.15, 0), 0.17, bMat));
  const torsoProf = [[0.0, 0.0], [0.62, 0.02], [0.7, 0.3], [0.6, 0.9], [0.66, 1.5], [0.8, 2.2], [0.86, 2.55], [0.6, 2.78], [0.2, 2.86], [0.0, 2.87]].map(([r, y]) => new THREE.Vector2(r, y));
  const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoProf, 40), bMat); torso.scale.set(1, 1, 0.55); BODY.add(torso);
  const armR = new THREE.Group(); armR.position.set(-0.86, 2.6, 0); BODY.add(armR);
  armR.add(seg(V3(0, 0, 0), V3(-0.15, -1.05, 0), 0.13, bMat)); armR.add(seg(V3(-0.15, -1.05, 0), V3(-0.2, -2.05, 0.05), 0.11, bMat));
  const handR = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), bMat); handR.scale.set(0.11, 0.2, 0.06); handR.position.set(-0.21, -2.25, 0.05); armR.add(handR);
  const armL = new THREE.Group(); armL.position.set(0.86, 2.6, 0); BODY.add(armL);
  armL.add(seg(V3(0, 0, 0), V3(0.15, -1.05, 0), 0.13, bMat)); armL.add(seg(V3(0.15, -1.05, 0), V3(0.2, -2.05, 0.05), 0.11, bMat));
  const handL = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), bMat); handL.scale.set(0.11, 0.2, 0.06); handL.position.set(0.21, -2.25, 0.05); armL.add(handL);
  [-1, 1].forEach(s => { BODY.add(seg(V3(0.3 * s, 0.05, 0), V3(0.36 * s, -1.9, 0), 0.2, bMat)); BODY.add(seg(V3(0.36 * s, -1.9, 0), V3(0.38 * s, -3.7, 0.02), 0.15, bMat)); });
  const artMat = basic(0xff4d5e, 0.55), vnMat = basic(0x5a8fff, 0.5);
  const BT = (p, r, m) => BODY.add(new THREE.Mesh(new THREE.TubeGeometry(curve(p), 60, r, 8), m));
  BT([[0, 2.2, 0.15], [0.05, 2.55, 0.12], [0.2, 2.6, 0.1], [0.12, 2.3, 0.05], [0.05, 1.5, 0.05], [0, 0.4, 0.05]], 0.05, artMat);
  [-1, 1].forEach(s => { BT([[0, 0.4, 0.05], [0.25 * s, 0.05, 0.08], [0.32 * s, -0.4, 0.12], [0.36 * s, -1.9, 0.1], [0.38 * s, -3.5, 0.08]], 0.035, artMat);
    BT([[0.06 * s, 2.55, 0.12], [0.5 * s, 2.72, 0.1], [0.88 * s, 2.55, 0.06], [1.02 * s, 1.55, 0.06], [1.06 * s, 0.4, 0.1]], 0.026, artMat); });
  BT([[-0.12, 0.4, -0.02], [-0.08, 1.4, 0.0], [-0.05, 2.0, 0.05]], 0.045, vnMat);
  const bheart = new THREE.Group(); bheart.position.set(0.12, 2.0, 0.2); bheart.scale.setScalar(0.17); bheart.rotation.z = -0.2; BODY.add(bheart);
  const bhM = holo(0xb3243f, 0xff7d96, 1.3); const bhv = new THREE.Mesh(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 40), bhM); bhv.rotation.z = 0.36; bheart.add(bhv);
  const RAD = curve([[-1.08, 0.38, 0.12], [-1.06, 0.95, 0.1], [-1.02, 1.55, 0.08], [-0.92, 2.4, 0.07], [-0.55, 2.74, 0.1], [-0.2, 2.64, 0.12], [0.02, 2.56, 0.13], [0.14, 2.38, 0.16], [0.18, 2.18, 0.24]]);
  const FEM = curve([[-0.33, -0.85, 0.3], [-0.32, -0.4, 0.14], [-0.25, 0.05, 0.1], [0, 0.4, 0.07], [0.05, 1.5, 0.07], [0.12, 2.3, 0.07], [0.2, 2.58, 0.12], [0.1, 2.45, 0.18], [0.12, 2.22, 0.22]]);
  const VEN = curve([[-0.24, -0.85, 0.32], [-0.2, -0.4, 0.12], [-0.12, 0.4, 0.0], [-0.08, 1.4, 0.02], [-0.04, 2.0, 0.12], [0.02, 2.12, 0.22]]);
  const routes = { rad: RAD, fem: FEM, ven: VEN }, rM = {}, rTip = {};
  for (const k in routes) { rM[k] = tubeM(routes[k], 300, 0.022, basic(k === 'ven' ? 0xbfd8ff : 0xe8f6ff, 1), BODY);
    rTip[k] = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), basic(0x9ff3ff, 1)); BODY.add(rTip[k]); }
  const SV = curve([[-0.3, -3.55, 0.12], [-0.27, -2.6, 0.14], [-0.24, -1.9, 0.16], [-0.2, -1.2, 0.18], [-0.2, -0.6, 0.2]]);
  const svG = new THREE.Group(); BODY.add(svG); const svM = tubeM(SV, 60, 0.035, basic(0x8fb4ff, 0), svG);
  const stL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.85, 0.03), basic(0xffe3b0, 0)), stR = stL.clone(); stR.material = stL.material.clone();
  stL.position.set(-0.08, 2.3, 0.48); stR.position.set(0.08, 2.3, 0.48); BODY.add(stL, stR);
  const cut = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.9, 0.02), basic(0xff8f6b, 0)); cut.position.set(0, 2.3, 0.5); BODY.add(cut);
  const hlm = new THREE.Group(); hlm.position.set(2.1, 1.6, 0); BODY.add(hlm);
  const hlmBox = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 0.5), holo(0x3a5a7a, 0x9fe9ff, 1)); hlm.add(hlmBox);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 24), holo(0x5a2a3a, 0xff9fb0, 1.2)); drum.rotation.x = Math.PI / 2; drum.position.set(0, 0.25, 0.28); hlm.add(drum);
  const HL1 = curve([[0.0, 2.25, 0.35], [0.8, 2.6, 0.5], [1.65, 2.05, 0.2]]), HL2 = curve([[1.65, 1.2, 0.2], [0.9, 1.6, 0.55], [0.18, 2.1, 0.35]]);
  const hl1M = tubeM(HL1, 40, 0.04, basic(0x8fb4ff, 0), BODY), hl2M = tubeM(HL2, 40, 0.04, basic(0xff5a6a, 0), BODY);
  const hlP = pts(40, 0xff7d8a, 0.12, BODY);

  // =============== ARTERY close-up (x=120): coronary interior, along x ===============
  const AR = new THREE.Group(); AR.position.set(120, 0, 0); S.add(AR);
  const awM = holo(0x8a1f2c, 0xff7d8a, 1);
  const awall = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 12, 40, 1, true), awM); awall.rotation.z = Math.PI / 2; AR.add(awall);
  const plMat = new THREE.MeshStandardMaterial({ color: 0xc9a24e, emissive: 0x4a3008, emissiveIntensity: 0.3, roughness: 0.8, transparent: true, opacity: 0.9 });
  const lumpy = (r, seed) => { const g = new THREE.SphereGeometry(r, 32, 20), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)); v.multiplyScalar(1 + 0.12 * Math.sin(v.x * 9 + seed) * Math.sin(v.y * 11 + seed) + 0.06 * Math.sin(v.z * 17)); p.setXYZ(i, v.x, v.y, v.z); }
    g.computeVertexNormals(); return g; };
  const plA = new THREE.Mesh(lumpy(1, 1), plMat); plA.scale.set(1.15, 0.42, 0.5); plA.position.set(0, -0.36, 0); AR.add(plA);
  const plB = new THREE.Mesh(lumpy(1, 4), plMat); plB.scale.set(0.8, 0.3, 0.42); plB.position.set(0.15, 0.4, 0.08); AR.add(plB);
  const clotM = new THREE.Mesh(lumpy(0.3, 7), new THREE.MeshStandardMaterial({ color: 0x9a1020, emissive: 0x500010, emissiveIntensity: 0.6, roughness: 0.6, transparent: true }));
  clotM.position.set(-0.05, 0.03, 0); AR.add(clotM);
  const flowP = pts(220, 0xff5a6a, 0.1, AR);
  const awire = tubeM(curve([[-6, 0.02, 0.05], [-2, 0.03, 0.05], [0, 0.03, 0.05], [3, 0.0, 0.05], [6, 0.0, 0.05]]), 120, 0.015, new THREE.MeshBasicMaterial({ color: 0xe8f6ff }), AR);
  const balG = new THREE.Group(); AR.add(balG);
  const balM = new THREE.Mesh(new THREE.CapsuleGeometry(1, 2.0, 8, 24), add(new THREE.MeshBasicMaterial({ color: 0x9fd8ff, opacity: 0 }))); balM.rotation.z = Math.PI / 2; balG.add(balM);
  const balCath = seg(V3(-6, 0, 0), V3(-1.2, 0, 0), 0.06, new THREE.MeshBasicMaterial({ color: 0xd8ecff, transparent: true })); balG.add(balCath);
  const stent = lattice(6, 14, 0xe6edf5); stent.rotation.z = Math.PI / 2; AR.add(stent);

  const ANCH = { lad: V3(), block: V3(), infarct: V3(), valve: V3(), newvalve: V3(), pv: V3(), septum: V3(), ring: V3(), aorta: V3(), graft: V3(), lima: V3(), heart: V3(), sa: V3(), ladlow: V3(),
    wrist: V3(60 - 1.08, 0.38, 0.12), groin: V3(60 - 0.33, -0.85, 0.3), shoulder: V3(60 - 0.6, 2.78, 0.1), bodyheart: V3(60.15, 2.05, 0.3), sternum: V3(60.02, 2.55, 0.5), legvein: V3(60 - 0.24, -1.9, 0.18), hlm: V3(62.1, 2.35, 0.3), tip: V3(),
    plaque: V3(120, -0.2, 0.3), clot: V3(119.95, 0.1, 0.25), wire: V3(), balloon: V3(120, 0.35, 0.3), stent: V3(120.4, 0.5, 0.3) };
  const anchEls = Array.from(document.querySelectorAll('[data-anchor]'));
  const ecg = document.getElementById('ecg'), ectx = ecg ? ecg.getContext('2d') : null;
  function ecgY(s) {   // ECG value at time s (0 = baseline, + up)
    const stop = val('stop', s, 0), af = val('af', s, 0), ph = phaseAt(s), f = ph - Math.floor(ph);
    let y = 0;
    y += (1 - af) * 0.12 * Math.exp(-Math.pow((f - 0.86) / 0.03, 2));                             // P wave
    y += -0.15 * Math.exp(-Math.pow((f - 0.985) / 0.006, 2)) + 1.0 * Math.exp(-Math.pow((f - 0.0) / 0.008, 2)) + 1.0 * Math.exp(-Math.pow((f - 1.0) / 0.008, 2)) - 0.25 * Math.exp(-Math.pow((f - 0.02) / 0.008, 2));
    y += 0.22 * Math.exp(-Math.pow((f - 0.3) / 0.06, 2));                                           // T wave
    y += af * 0.07 * (Math.sin(s * 43) + Math.sin(s * 61 + 1) + Math.sin(s * 29 + 2)) / 3;          // fibrillatory baseline
    return y * (1 - stop);
  }
  function draw(t) {
    mats.forEach(m => m.uniforms.uT.value = t);
    // ---------- heart ----------
    const beat = val('beat', t, 1), bpm = val('bpm', t, 66), af = val('af', t, 0), stop = val('stop', t, 0), cold = val('cold', t, 0);
    const ph = phaseAt(t), f = ph - Math.floor(ph), amp = beat * (1 - stop) * Math.min(1, 95 / bpm);
    const sqA = amp * 0.05 * bump(f, 0.8, 0.95), sqV = amp * 0.08 * bump(f, 0.0, 0.3);
    const q = af * 0.012 * (Math.sin(t * 47) + Math.sin(t * 71 + 1.3)) / 2;
    atria.scale.setScalar(1 - sqA + q); vent.scale.set(1 - sqV, 1 - sqV * 0.7, 1 - sqV);
    const hOp = val('heartOp', t, 1);
    muscle.uniforms.uOp.value = 1.2 * hOp; atrM.uniforms.uOp.value = 0.95 * hOp; flesh.opacity = 0.5 * hOp; flesh.color.setRGB(0.54, 0.09, 0.19).lerp(coldTint, cold * 0.7); vessel.uniforms.uOp.value = 0.9 * hOp * val('aortaOp', t, 1); veinM.uniforms.uOp.value = 0.8 * hOp;
    for (const m of [muscle, atrM]) { m.uniforms.uCol.value.setRGB(0.7, 0.14, 0.25).lerp(coldTint, cold); m.uniforms.uRim.value.setRGB(1, 0.49, 0.59).lerp(V3(0.56, 0.78, 1), cold * 0.8); }
    pvMat.uniforms.uOp.value = 1.1 * val('pv', t, 0.35);
    const pg = val('pvGlow', t, 0); pvGlow.forEach((m, k) => m.material.opacity = pg * (0.25 + 0.15 * Math.sin(t * 6 + k)));
    const rg = val('rings', t, 0), pfa = val('pfa', t, 0);
    ringDots.forEach(d => { const o = Math.max(0, Math.min(1, (rg - d.k) * 16 - d.j)); d.m.material.opacity = o * (0.85 + 0.15 * Math.sin(t * 5 + d.j)); d.m.scale.setScalar(o > 0 ? 1 + pfa * 0.6 : 0.001);
      d.m.material.color.setRGB(1, 0.95 - 0.25 * pfa, 0.78 + 0.22 * pfa); });
    coroMat.opacity = 0.45 * val('coro', t, 1) + 0.5 * val('dye', t, 0);
    const bl = val('blocks', t, 0); blkMs.forEach((m, k) => { m.material.opacity = (k === 0 ? Math.min(1, bl * 3) : Math.max(0, Math.min(1, bl * 3 - k))) * (0.7 + 0.3 * Math.sin(t * 5)); m.quaternion.copy(C.quaternion); });
    infarct.material.opacity = 0.8 * val('infarct', t, 0);
    const dy = val('dye', t, 0), dl = dyeL.geometry.attributes.position.array, dyeStop = val('dyeStop', t, 0.3);
    for (let i = 0; i < 50; i++) { let u = (t * 0.35 + hash(i)) % 1; u = Math.min(u, dyeStop); const p = LAD.getPointAt(u); dl[i * 3] = p.x; dl[i * 3 + 1] = p.y; dl[i * 3 + 2] = p.z + 0.04; }
    dyeL.geometry.attributes.position.needsUpdate = true; dyeL.material.opacity = dy;
    drawTube(graftM, 80, val('graft', t, 0)); drawTube(limaM, 80, val('lima', t, 0));
    const gfl = val('graftFlow', t, 0), ga = gflow.geometry.attributes.position.array;
    for (let i = 0; i < 40; i++) { const u = (t * 0.4 + i / 40) % 1, p = (i % 2 ? LIMA : GRAFT).getPointAt(u); ga[i * 3] = p.x; ga[i * 3 + 1] = p.y; ga[i * 3 + 2] = p.z; }
    gflow.geometry.attributes.position.needsUpdate = true; gflow.material.opacity = gfl;
    // old valve leaflets open with each beat, less when calcified; pushed flat by the new valve
    const vOn = val('valve', t, 0), calcV = val('calc', t, 0), push = val('push', t, 0);
    VALVE.visible = vOn > 0.01; leafMat.opacity = 0.4 * vOn;
    const open = (1 - stop) * beat * bump(f, 0.0, 0.32) * (1 - 0.75 * calcV);
    leaves.forEach(g => { g.children[0].rotation.x = -0.15 - 0.9 * Math.max(open, push * 1.2); g.children[0].position.y = 0.12 + 0.12 * push; });
    calc.material.opacity = calcV * vOn;
    const tc = val('tavCath', t, 0), tp = val('tav', t, 0); drawTube(tavCathM, 160, tc);
    tav.visible = tp > 0.002; const tpos = TAVP.getPointAt(Math.min(1, tp)), ttan = TAVP.getTangentAt(Math.min(1, tp));
    tav.position.copy(tpos); tav.quaternion.setFromUnitVectors(V3(0, 1, 0), tp > 0.97 ? VAX : ttan);
    const tex = val('tavExp', t, 0), r = 0.07 + 0.27 * tex; frame.scale.set(r, 0.55, r); frame.material.opacity = 0.95;
    tavLeaf.forEach(m => { m.material.opacity = 0.32 * Math.max(0, tex - 0.6) / 0.4; m.scale.setScalar(r / 0.34); m.rotation.x = -0.2 - 0.8 * (1 - stop) * beat * bump(f, 0.0, 0.32) * Math.min(1, val('tavWork', t, 0)); });
    const bi = val('tavBal', t, 0); tavBal.material.opacity = 0.18 * bi; tavBal.scale.set(r * 0.95, 0.42, r * 0.95);
    // electrical
    const elec = val('elec', t, 0), wv = wave.geometry.attributes.position.array, wf = (f + 0.15) % 1;
    condMat.opacity = 0.25 * elec * (1 - af * 0.8);
    for (let i = 0; i < 36; i++) { const c = COND[i % 3], u = Math.max(0, Math.min(1, wf * 2.2 - (i / 36) * 0.25)), p = c.getPointAt(u); wv[i * 3] = p.x; wv[i * 3 + 1] = p.y; wv[i * 3 + 2] = p.z; }
    wave.geometry.attributes.position.needsUpdate = true; wave.material.opacity = elec * (1 - af) * (wf < 0.5 ? 1 : 0) * (1 - stop);
    saGlow.material.opacity = elec * (1 - af) * (0.3 + 0.7 * Math.exp(-wf / 0.08)) * (1 - stop);
    const aa = afS.geometry.attributes.position.array, trap = val('trap', t, 0);
    for (let i = 0; i < NA; i++) { const k = Math.floor(t * 16 + i * 3.1), on = hash(k + i * 17) > 0.55; const b = afBase[i]; aa[i * 3] = b.x; aa[i * 3 + 1] = b.y; aa[i * 3 + 2] = on ? b.z : b.z + 9e3; }
    afS.geometry.attributes.position.needsUpdate = true; afS.material.opacity = af * (1 - trap);
    const pa = pvSp.geometry.attributes.position.array, pvs = val('pvSpark', t, 0);
    for (let i = 0; i < 48; i++) { const k = i % 4, u = 0.1 + 0.7 * hash(i + Math.floor(t * 9) * 3), p = PVO[k].clone().addScaledVector(PVD[k], u * (0.9 - 0.65 * trap));
      pa[i * 3] = p.x + (hash(i + 5) - 0.5) * 0.12; pa[i * 3 + 1] = p.y + (hash(i + 6) - 0.5) * 0.12; pa[i * 3 + 2] = p.z; }
    pvSp.geometry.attributes.position.needsUpdate = true; pvSp.material.opacity = pvs * (0.7 + 0.3 * Math.sin(t * 20));
    const ep = val('epCath', t, 0); drawTube(epM, 160, ep); epTip.visible = ep > 0.003; epTip.position.copy(EPC.getPointAt(Math.min(1, ep)));
    const sp2 = val('sept', t, 0); septRing.material.opacity = sp2; septRing.quaternion.copy(C.quaternion); septRing.scale.setScalar(1 + 0.3 * Math.sin(t * 6));
    const pfp = Math.max(0, Math.min(3.999, val('pfaAt', t, 0))); pfaShell.position.copy(PVO[Math.floor(pfp)]); pfaShell.material.opacity = 0.45 * pfa * (0.6 + 0.4 * Math.sin(t * 40)); pfaShell.scale.setScalar(1 + 0.2 * Math.sin(t * 30));
    heart.rotation.y = val('spin', t, 0);
    // ---------- body ----------
    bMat.uniforms.uOp.value = 0.9 * val('bodyOp', t, 1); artMat.opacity = 0.55 * val('arteries', t, 0.5); vnMat.opacity = 0.5 * val('veins', t, 0.3);
    bhM.uniforms.uOp.value = 1.3 * val('bheart', t, 1); bheart.scale.setScalar(0.17 * (1 - sqV * 1.2));
    for (const k in routes) { const u = val('r_' + k, t, 0); drawTube(rM[k], 300, u); rTip[k].visible = u > 0.003; rTip[k].position.copy(routes[k].getPointAt(Math.min(1, u))); }
    const sv = val('sv', t, 0), svo = val('svOut', t, 0); svM.material.opacity = 0.9 * sv; svM.visible = sv > 0.01;
    svG.position.set(0.3 * svo, 2.2 * svo, 0.4 * svo); svG.scale.setScalar(1 - 0.6 * svo);
    const ct = val('cut', t, 0), so = val('sternum', t, 0); cut.material.opacity = ct; stL.material.opacity = stR.material.opacity = 0.35 * so;
    stL.position.x = -0.08 - 0.14 * val('spread', t, 0); stR.position.x = 0.08 + 0.14 * val('spread', t, 0);
    const hm = val('hlm', t, 0); hlm.visible = hm > 0.01; hlmBox.material.uniforms.uOp.value = hm; drum.material.uniforms.uOp.value = 1.2 * hm; drum.rotation.y = t * 4;
    hl1M.material.opacity = 0.8 * hm; hl2M.material.opacity = 0.8 * hm;
    const ha = hlP.geometry.attributes.position.array; for (let i = 0; i < 40; i++) { const u = (t * 0.5 + i / 40) % 1, p = (i % 2 ? HL2 : HL1).getPointAt(u); ha[i * 3] = p.x; ha[i * 3 + 1] = p.y; ha[i * 3 + 2] = p.z; }
    hlP.geometry.attributes.position.needsUpdate = true; hlP.material.opacity = hm * val('hlmFlow', t, 0);
    // ---------- artery close-up ----------
    const pOpen = val('open', t, 0), cl = val('clot', t, 0), xr = val('xr', t, 0);
    const pq = val('plaque', t, 1); plA.visible = plB.visible = pq > 0.01;
    plA.scale.set(1.15 * (0.4 + 0.6 * pq), 0.42 * pq * (1 - 0.55 * pOpen), 0.5 * (0.5 + 0.5 * pq)); plA.position.y = -0.62 + 0.26 * pq - 0.12 * pOpen;
    plB.scale.set(0.8 * (0.4 + 0.6 * pq), 0.3 * pq * (1 - 0.55 * pOpen), 0.42 * (0.5 + 0.5 * pq)); plB.position.y = 0.62 - 0.22 * pq + 0.1 * pOpen;
    leafMat.color.setHex(0xe8b070);
    clotM.visible = cl > 0.01; clotM.scale.setScalar(Math.max(0.001, cl * (1 - pOpen))); clotM.material.opacity = 0.95;
    const fl = val('flow', t, 1), fa = flowP.geometry.attributes.position.array;
    for (let i = 0; i < 220; i++) { let u = (t * (0.05 + 0.08 * fl) + hash(i)) % 1; let x = -6 + 12 * u; if (fl < 0.5 && x > -0.9) x = fl < 0.2 ? 9e3 : x;
      const a = hash(i + 3) * 6.283, rr = 0.42 * Math.sqrt(hash(i + 5)) * (Math.abs(x) < 1.2 ? 0.35 + 0.65 * pOpen : 1); fa[i * 3] = x; fa[i * 3 + 1] = Math.cos(a) * rr + (Math.abs(x) < 1.2 ? 0.02 : 0); fa[i * 3 + 2] = Math.sin(a) * rr; }
    flowP.geometry.attributes.position.needsUpdate = true; flowP.material.opacity = val('blood', t, 0); flowP.material.color.setRGB(1 - 0.0 * xr, 0.35 + 0.65 * xr, 0.42 + 0.58 * xr); flowP.material.size = 0.1 + 0.05 * xr;
    drawTube(awire, 120, val('wire', t, 0));
    const bb = val('bal', t, 0), bo = val('balOut', t, 0); balG.visible = val('balOn', t, 0) > 0.5; balG.position.x = -bo * 6;
    balM.scale.set(0.1 + 0.36 * bb, 0.55, 0.1 + 0.36 * bb); balM.material.opacity = 0.35 + 0.2 * bb;
    const sr = val('stentR', t, 0); stent.visible = val('stentOn', t, 0) > 0.5; stent.scale.set(0.12 + 0.42 * sr, 2.4, 0.12 + 0.42 * sr); stent.position.x = val('stentX', t, 0);
    // anchors
    heart.updateMatrixWorld(true); vent.updateMatrixWorld(true);
    const wp = (p, o) => o.localToWorld(p.clone());
    ANCH.lad.copy(wp(LAD.getPointAt(0.55), vent)); ANCH.ladlow.copy(wp(LAD.getPointAt(0.75), vent)); ANCH.block.copy(wp(BLK, vent)); ANCH.infarct.copy(wp(V3(0.5, -1.35, 1.0), vent));
    ANCH.valve.copy(wp(VC.clone().add(V3(0.25, 0, 0.2)), heart)); ANCH.newvalve.copy(tav.position).applyMatrix4(heart.matrixWorld); ANCH.aorta.copy(wp(V3(-0.15, 2.7, 0.1), heart));
    ANCH.pv.copy(wp(PVO[0].clone().addScaledVector(PVD[0], 0.9), heart)); ANCH.septum.copy(wp(SEPT, heart)); ANCH.ring.copy(wp(PVO[2], heart));
    ANCH.graft.copy(wp(GRAFT.getPointAt(0.45), heart)); ANCH.lima.copy(wp(LIMA.getPointAt(0.35), heart)); ANCH.heart.copy(wp(V3(0.6, -0.5, 1.1), heart)); ANCH.sa.copy(wp(SA, heart));
    const tipK = val('tipRoute', t, 0); ANCH.tip.copy(rTip[['rad', 'fem', 'ven'][Math.round(tipK)]].position).add(BODY.position);
    ANCH.wire.set(120 + 2.5, 0.05, 0.1);
    // camera
    const cam = val('cam', t, [0.3, 0.05, 9, 0, 0, 0]); const tgt = V3(cam[3], cam[4], cam[5]);
    C.position.set(tgt.x + cam[2] * Math.cos(cam[1]) * Math.sin(cam[0]), tgt.y + cam[2] * Math.sin(cam[1]), tgt.z + cam[2] * Math.cos(cam[1]) * Math.cos(cam[0]));
    C.lookAt(tgt); C.updateProjectionMatrix();
    R.render(S, C);
    anchEls.forEach(e2 => { const a = ANCH[e2.dataset.anchor]; if (!a) return; const v = a.clone().project(C);
      e2.style.left = ((v.x + 1) / 2 * W).toFixed(1) + 'px'; e2.style.top = ((1 - v.y) / 2 * H).toFixed(1) + 'px'; });
    gctx.clearRect(0, 0, glow.width, glow.height); gctx.drawImage(cv, 0, 0, glow.width, glow.height);
    const op = val('glOp', t, 1); cv.style.opacity = op; glow.style.opacity = op * 0.9;
    // ECG strip (last 3 s)
    if (ectx) { const eo = val('ecg', t, 0); ecg.style.opacity = eo;
      if (eo > 0.01) { const w = ecg.width, h = ecg.height; ectx.clearRect(0, 0, w, h);
        ectx.strokeStyle = 'rgba(125,255,184,0.18)'; ectx.lineWidth = 1; for (let x = 0; x < w; x += 26) { ectx.beginPath(); ectx.moveTo(x, 0); ectx.lineTo(x, h); ectx.stroke(); }
        ectx.strokeStyle = stop > 0.5 ? '#ff8f9f' : '#7dffb8'; ectx.lineWidth = 3.2; ectx.shadowColor = ectx.strokeStyle; ectx.shadowBlur = 10; ectx.beginPath();
        for (let i = 0; i <= 260; i++) { const s = t - 3 + 3 * i / 260, y = h * 0.62 - ecgY(s) * h * 0.42; if (i) ectx.lineTo(i / 260 * w, y); else ectx.moveTo(0, y); }
        ectx.stroke(); ectx.shadowBlur = 0; } }
  }
  window.addEventListener('hf-seek', e => draw(e.detail.time));
  draw(window.__hfThreeTime || 0);
}
if (document.getElementById('org-gl')) init(); else document.addEventListener('DOMContentLoaded', init);
})();
