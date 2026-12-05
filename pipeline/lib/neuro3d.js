// Long-form brain-surgery engine (16:9). Sets: HEAD (profile head, skull, brain, flap, tumor, probe, electrodes) at x=0,
// BODY (front mannequin, arteries, catheter, belly pocket, battery, tremor arm) at x=60, ANEURYSM close-up at x=120.
// Time-driven via hf-seek. window.NEU = { keys: {...}, dots: [...] } must be set before this script.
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
  const dotTex = (() => { const c2 = document.createElement('canvas'); c2.width = c2.height = 64; const x = c2.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c2); })();
  const pts = (n, col, size, parent) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const m = new THREE.Points(g, new THREE.PointsMaterial({ map: dotTex, color: col, size, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); (parent || S).add(m); return m; };
  const seg = (a, b, r, mat) => { const d = b.clone().sub(a), l = d.length(); const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, l), 6, 14), mat);
    m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return m; };
  S.add(new THREE.AmbientLight(0x8090b0, 1.2));
  const L1 = new THREE.DirectionalLight(0xffffff, 2.0); L1.position.set(3, 5, 8); S.add(L1);
  const L2 = new THREE.DirectionalLight(0x7fc8ff, 0.7); L2.position.set(-5, -2, 4); S.add(L2);

  // =============== HEAD set (face toward -x, camera at +z sees the LEFT side) ===============
  const HEAD = new THREE.Group(); S.add(HEAD);
  const hMat = holo(0x1d4f6e, 0x7fe3ff, 1);
  const PROF = [[0.55, -2.5], [0.5, -1.4], [0.62, -0.92], [0.95, -0.42], [1.07, 0.3], [0.85, 0.95], [0.4, 1.28], [-0.15, 1.32], [-0.6, 1.08], [-0.86, 0.62], [-0.93, 0.3],
    [-0.88, 0.14], [-1.2, -0.17], [-0.96, -0.3], [-1.0, -0.45], [-0.9, -0.55], [-0.97, -0.66], [-0.86, -0.96], [-0.6, -1.1], [-0.38, -1.08], [-0.3, -1.32], [-0.26, -2.5]];
  const shp = new THREE.Shape(); shp.moveTo(...PROF[0]); shp.splineThru(PROF.slice(1).map(([x, y]) => new THREE.Vector2(x, y))); shp.closePath();
  const hg = new THREE.ExtrudeGeometry(shp, { depth: 0.9, bevelEnabled: true, bevelThickness: 0.4, bevelSize: 0.16, bevelSegments: 8, curveSegments: 80 }); hg.translate(0, 0, -0.45); hg.computeVertexNormals();
  const headMesh = new THREE.Mesh(hg, hMat); HEAD.add(headMesh);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 14), new THREE.MeshBasicMaterial({ color: 0xbff4ff, transparent: true })); eye.position.set(-0.68, 0.24, 0.84); eye.scale.set(1.3, 1, 0.5); HEAD.add(eye);
  // skull (ellipsoid) + flap patch carved from the same ellipsoid
  const SK = { c: V3(0.1, 0.42, 0), s: V3(0.98, 0.92, 0.8) };
  const skMat = holo(0x6a5a3a, 0xffe3b0, 0.9);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), skMat); skull.position.copy(SK.c); skull.scale.copy(SK.s); HEAD.add(skull);
  function capGeo(phi0, dphi, th0, dth) { return new THREE.SphereGeometry(1.012, 24, 16, phi0, dphi, th0, dth); }
  const flapMat = holo(0xb08a3a, 0xffe08a, 2.2);
  const flapS = new THREE.Mesh(capGeo(Math.PI * 0.08, Math.PI * 0.32, Math.PI * 0.32, Math.PI * 0.22), flapMat);   // small window (awake surgery)
  const flapL = new THREE.Mesh(capGeo(-Math.PI * 0.12, Math.PI * 0.62, Math.PI * 0.12, Math.PI * 0.42), flapMat);  // large flap (craniectomy)
  [flapS, flapL].forEach(f => { f.position.copy(SK.c); f.scale.copy(SK.s); HEAD.add(f); });
  const flapDirS = V3(-0.35, 0.85, 0.6).normalize(), flapDirL = V3(-0.05, 0.75, 0.75).normalize();
  // brain
  const BR = new THREE.Group(); BR.position.set(0.12, 0.45, 0); HEAD.add(BR);
  const brMat = holo(0x5a2a7a, 0xd9a6ff, 1);
  const cere = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), brMat); cere.scale.set(0.86, 0.66, 0.68); BR.add(cere);
  const cbl = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), brMat); cbl.scale.set(0.3, 0.2, 0.42); cbl.position.set(0.55, -0.5, 0); BR.add(cbl);
  BR.add(seg(V3(0.25, -0.45, 0), V3(0.2, -1.05, 0), 0.08, brMat));
  const gyMat = new THREE.LineBasicMaterial({ color: 0xe6c2ff, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false });
  for (let k = 0; k < 18; k++) { const g = [], lat = -0.75 + k * 0.088, ph = hash(k) * 6;
    for (let j = 0; j <= 96; j++) { const a = j / 96 * Math.PI * 2, w = Math.max(-0.98, Math.min(0.98, lat + 0.05 * Math.sin(a * 7 + ph) + 0.03 * Math.sin(a * 13 + ph * 2)));
      const r = Math.sqrt(1 - w * w); g.push(V3(0.865 * r * Math.cos(a), 0.665 * w, 0.685 * r * Math.sin(a))); }
    BR.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(g), gyMat)); }
  const brainSurf = (dx, dy, dz) => { const v = V3(dx, dy, dz).normalize(); return V3(v.x * 0.86, v.y * 0.66, v.z * 0.68); };   // local point on brain surface
  // speech area glow (left hemisphere, frontal-temporal, faces camera)
  const SP = brainSurf(-0.62, -0.05, 0.78);
  const speech = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), add(new THREE.MeshBasicMaterial({ color: 0xffc24b, opacity: 0 }))); speech.position.copy(SP); speech.scale.set(1, 0.8, 0.35); BR.add(speech);
  const patch = (p, col, sx, sy) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), add(new THREE.MeshBasicMaterial({ color: col, opacity: 0 }))); m.position.copy(p); m.scale.set(sx, sy, 0.35); BR.add(m); return m; };
  const motor = patch(brainSurf(0.0, 0.85, 0.5), 0x7dffb8, 1.0, 2.2), vision = patch(brainSurf(0.95, 0.05, 0.4), 0x9fe9ff, 1.0, 1.3);
  motor.rotation.z = -0.3;
  const scanP = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.0), add(new THREE.MeshBasicMaterial({ color: 0x7fe3ff, opacity: 0, side: THREE.DoubleSide }))); scanP.rotation.x = -Math.PI / 2; HEAD.add(scanP);
  const scanR = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 6, 64), add(new THREE.MeshBasicMaterial({ color: 0xbff4ff, opacity: 0 }))); scanR.rotation.x = Math.PI / 2; HEAD.add(scanR);
  // tumor + finger-like projections
  const TU = brainSurf(-0.3, 0.12, 0.85).multiplyScalar(0.86);
  const tuG = new THREE.SphereGeometry(0.17, 32, 24), tp = tuG.attributes.position;
  for (let i = 0; i < tp.count; i++) { const v = V3(tp.getX(i), tp.getY(i), tp.getZ(i)); v.multiplyScalar(1 + 0.18 * Math.sin(v.x * 30) * Math.sin(v.y * 27 + 1) + 0.1 * Math.sin(v.z * 40)); tp.setXYZ(i, v.x, v.y, v.z); }
  tuG.computeVertexNormals();
  const tuMat = new THREE.MeshStandardMaterial({ color: 0x8a5a7a, emissive: 0x3a1a3a, emissiveIntensity: 0.5, roughness: 0.6, transparent: true });
  const tumor = new THREE.Group(); tumor.position.copy(TU); BR.add(tumor);
  tumor.add(new THREE.Mesh(tuG, tuMat));
  const fingers = [];
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + hash(k) * 0.5, e = (hash(k + 4) - 0.5) * 1.2, pts3 = [];
    for (let j = 0; j <= 6; j++) { const r = 0.12 + j * 0.055; pts3.push(V3(Math.cos(a + 0.25 * Math.sin(j + k)) * r, Math.sin(a) * r * 0.75 + e * j * 0.02, Math.sin(e + j * 0.3) * r * 0.35)); }
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts3), 24, 0.018, 6), tuMat); tumor.add(m); fingers.push(m); }
  const tuGlow = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16), add(new THREE.MeshBasicMaterial({ color: 0xff3fa8, opacity: 0 }))); tumor.add(tuGlow);
  // mapping probe + map dots
  const probe = new THREE.Group(); HEAD.add(probe);
  probe.add(seg(V3(0, 0, 0), V3(0, 1.6, 0), 0.025, new THREE.MeshStandardMaterial({ color: 0xcfe6f5, metalness: 0.7, roughness: 0.25 })));
  const ptip = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), new THREE.MeshBasicMaterial({ color: 0x9ff3ff })); probe.add(ptip);
  const DOTS = (window.NEU.dots || []).map((d, i) => { const p = brainSurf(d[0], d[1], d[2]).multiplyScalar(1.01);
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), new THREE.MeshBasicMaterial({ color: d[3] ? 0xff4d5e : 0x5dffa8, transparent: true, opacity: 0 })); m.position.copy(p); BR.add(m); return { m, p, red: d[3], i }; });
  // pink drink: particles flowing up the neck artery into the brain
  const NECK = new THREE.CatmullRomCurve3([V3(-0.2, -2.4, 0.35), V3(-0.15, -1.3, 0.4), V3(-0.05, -0.6, 0.4), V3(0.0, 0.0, 0.35), V3(-0.25, 0.35, 0.45)]);
  const neckA = new THREE.Mesh(new THREE.TubeGeometry(NECK, 50, 0.045, 8), add(new THREE.MeshBasicMaterial({ color: 0xff6b7d, opacity: 0 }))); HEAD.add(neckA);
  const drink = pts(60, 0xff6fd0, 0.09, HEAD);
  // swelling bulge (craniectomy) + pressure arrows
  const bulge = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), holo(0x7a2a8a, 0xffa6e8, 1));
  bulge.position.copy(SK.c).addScaledVector(flapDirL, 0.62); bulge.quaternion.setFromUnitVectors(V3(0, 1, 0), flapDirL); HEAD.add(bulge);
  const parr = []; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, m = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 14), new THREE.MeshBasicMaterial({ color: 0xff4d5e, transparent: true, opacity: 0 })); HEAD.add(m); parr.push({ m, a }); }
  // DBS electrodes + deep targets
  const TG = [V3(0.05, 0.25, 0.16), V3(0.12, 0.27, -0.16)];
  const tgts = TG.map(p => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), add(new THREE.MeshBasicMaterial({ color: 0x7dffb8, opacity: 0 }))); m.position.copy(p).add(BR.position); m.scale.set(1.4, 0.8, 1); HEAD.add(m); return m; });
  const elMat = new THREE.MeshStandardMaterial({ color: 0xd8e4ee, metalness: 0.8, roughness: 0.2 });
  const elecs = TG.map(p => { const g = new THREE.Group(); g.add(seg(V3(0, 0, 0), V3(0, 1.5, 0), 0.016, elMat)); const tip = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), new THREE.MeshBasicMaterial({ color: 0x7dffb8 })); g.add(tip); HEAD.add(g); return g; });
  const pRings = TG.map(p => { const m = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 48), add(new THREE.MeshBasicMaterial({ color: 0x7dffb8, opacity: 0, side: THREE.DoubleSide }))); m.position.copy(p).add(BR.position); HEAD.add(m); return m; });
  const chaos = pts(80, 0xff8f6b, 0.05, HEAD);

  // =============== BODY set (front view, x=60) ===============
  const BODY = new THREE.Group(); BODY.position.set(60, 0, 0); S.add(BODY);
  const bMat = holo(0x1d4f6e, 0x7fe3ff, 0.9);
  const bhead = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), bMat); bhead.scale.set(0.42, 0.52, 0.45); bhead.position.set(0, 3.55, 0); BODY.add(bhead);
  BODY.add(seg(V3(0, 2.9, 0), V3(0, 3.15, 0), 0.17, bMat));
  const torsoProf = [[0.0, 0.0], [0.62, 0.02], [0.7, 0.3], [0.6, 0.9], [0.66, 1.5], [0.8, 2.2], [0.86, 2.55], [0.6, 2.78], [0.2, 2.86], [0.0, 2.87]].map(([r, y]) => new THREE.Vector2(r, y));
  const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoProf, 40), bMat); torso.scale.set(1, 1, 0.55); BODY.add(torso);
  const armR = new THREE.Group(); armR.position.set(-0.86, 2.6, 0); BODY.add(armR);   // patient's right arm = viewer's left
  armR.add(seg(V3(0, 0, 0), V3(-0.15, -1.05, 0), 0.13, bMat)); const foreR = new THREE.Group(); foreR.position.set(-0.15, -1.05, 0); armR.add(foreR);
  foreR.add(seg(V3(0, 0, 0), V3(-0.05, -1.0, 0.05), 0.11, bMat)); const handR = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), bMat); handR.scale.set(0.11, 0.2, 0.06); handR.position.set(-0.06, -1.2, 0.05); foreR.add(handR);
  const armL = new THREE.Group(); armL.position.set(0.86, 2.6, 0); BODY.add(armL);
  armL.add(seg(V3(0, 0, 0), V3(0.15, -1.05, 0), 0.13, bMat)); armL.add(seg(V3(0.15, -1.05, 0), V3(0.2, -2.05, 0.05), 0.11, bMat));
  const handL = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), bMat); handL.scale.set(0.11, 0.2, 0.06); handL.position.set(0.21, -2.25, 0.05); armL.add(handL);
  [-1, 1].forEach(s => { BODY.add(seg(V3(0.3 * s, 0.05, 0), V3(0.36 * s, -1.9, 0), 0.2, bMat)); BODY.add(seg(V3(0.36 * s, -1.9, 0), V3(0.38 * s, -3.7, 0.02), 0.15, bMat)); });
  // arteries
  const artMat = add(new THREE.MeshBasicMaterial({ color: 0xff4d5e, opacity: 0.55 }));
  const tube = (p, r) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(a => V3(...a))), 60, r, 8), artMat);
  BODY.add(tube([[0, 2.25, 0.15], [0.05, 2.55, 0.12], [0.2, 2.6, 0.1], [0.12, 2.3, 0.05], [0.05, 1.5, 0.05], [0, 0.4, 0.05]], 0.05));       // aortic arch + aorta
  [-1, 1].forEach(s => { BODY.add(tube([[0, 0.4, 0.05], [0.25 * s, 0.05, 0.08], [0.32 * s, -0.4, 0.12], [0.36 * s, -1.9, 0.1], [0.38 * s, -3.5, 0.08]], 0.035));
    BODY.add(tube([[0.06 * s, 2.55, 0.12], [0.08 * s, 3.0, 0.1], [0.1 * s, 3.4, 0.1], [0.05 * s, 3.75, 0.05]], 0.03)); });
  const CATH = new THREE.CatmullRomCurve3([[-0.33, -0.85, 0.3], [-0.32, -0.4, 0.14], [-0.25, 0.05, 0.1], [0, 0.4, 0.07], [0.05, 1.5, 0.07], [0.12, 2.3, 0.07], [0.2, 2.58, 0.12], [0.06, 2.6, 0.14], [0.08, 3.0, 0.12], [0.1, 3.4, 0.12], [0.06, 3.72, 0.08]].map(a => V3(...a)));
  const cathG = new THREE.TubeGeometry(CATH, 300, 0.022, 8);
  const cathM = new THREE.Mesh(cathG, new THREE.MeshBasicMaterial({ color: 0xe8f6ff })); BODY.add(cathM);
  const cathTip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), new THREE.MeshBasicMaterial({ color: 0x9ff3ff })); BODY.add(cathTip);
  // bone flap travelling to the belly pocket
  const bflap = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.32), new THREE.MeshStandardMaterial({ color: 0xf2e2c2, emissive: 0x5a4a2a, emissiveIntensity: 0.5, roughness: 0.5, side: THREE.DoubleSide }));
  BODY.add(bflap);
  const pocket = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), add(new THREE.MeshBasicMaterial({ color: 0xffc24b, opacity: 0 }))); pocket.scale.set(0.42, 0.22, 0.12); pocket.position.set(-0.3, 0.75, 0.42); BODY.add(pocket);
  const headHole = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.26, 40), add(new THREE.MeshBasicMaterial({ color: 0xffa6e8, opacity: 0, side: THREE.DoubleSide }))); headHole.position.set(0.12, 3.75, 0.42); BODY.add(headHole);
  // battery + wire (DBS)
  const batt = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.06), new THREE.MeshStandardMaterial({ color: 0xb8c8d8, metalness: 0.7, roughness: 0.3, transparent: true }));
  batt.position.set(0.45, 2.42, 0.42); BODY.add(batt);
  const WIRE = new THREE.CatmullRomCurve3([V3(0.05, 3.9, 0.3), V3(0.3, 3.5, 0.38), V3(0.28, 3.05, 0.25), V3(0.36, 2.7, 0.35), V3(0.45, 2.45, 0.42)]);
  const wire = new THREE.Mesh(new THREE.TubeGeometry(WIRE, 60, 0.014, 6), add(new THREE.MeshBasicMaterial({ color: 0x7dffb8, opacity: 0 }))); BODY.add(wire);
  const wpulse = pts(8, 0x7dffb8, 0.16, BODY);

  // =============== ANEURYSM close-up (x=120) ===============
  const AN = new THREE.Group(); AN.position.set(120, 0, 0); S.add(AN);
  const aMat = holo(0x8a1f2c, 0xff7d8a, 1);
  const ART = new THREE.CatmullRomCurve3([V3(-4, -0.6, 0), V3(-2, -0.2, 0), V3(0, 0, 0), V3(2, 0.3, 0), V3(4, 0.9, 0)]);
  AN.add(new THREE.Mesh(new THREE.TubeGeometry(ART, 80, 0.32, 24), aMat));
  const BAL = V3(0.1, 0.78, 0), balR = 0.55;
  const balloon = new THREE.Mesh(new THREE.SphereGeometry(balR, 40, 28), holo(0xa01f3a, 0xff8f9f, 1.1)); balloon.position.copy(BAL); AN.add(balloon);
  const neckM = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.4, 24, 1, true), aMat); neckM.position.set(0.05, 0.32, 0); AN.add(neckM);
  const clip = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.07, 0.12), new THREE.MeshStandardMaterial({ color: 0xd8e4ee, metalness: 0.8, roughness: 0.2, transparent: true, opacity: 0 })); clip.position.set(0.05, 0.38, 0.1); clip.rotation.z = 0.1; AN.add(clip);
  const ACATH = new THREE.CatmullRomCurve3([V3(-4.2, -0.62, 0.05), V3(-2, -0.22, 0.05), V3(-0.4, -0.02, 0.05), V3(0.0, 0.2, 0.04), V3(0.05, 0.45, 0.02)]);
  const acG = new THREE.TubeGeometry(ACATH, 120, 0.05, 8); const acath = new THREE.Mesh(acG, new THREE.MeshBasicMaterial({ color: 0xe8f6ff })); AN.add(acath);
  const coilPts = []; for (let i = 0; i <= 900; i++) { const u = i / 900, a = u * Math.PI * 46, b = u * Math.PI * 7.3, r = balR * (0.35 + 0.5 * Math.sqrt(u)) * (0.9 + 0.1 * Math.sin(u * 90));
    coilPts.push(V3(BAL.x + r * Math.sin(b) * Math.cos(a), BAL.y + r * Math.cos(b) * 0.95, BAL.z + r * Math.sin(b) * Math.sin(a))); }
  coilPts.unshift(V3(0.05, 0.45, 0.02));
  const coilG = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 2400, 0.018, 6);
  const coil = new THREE.Mesh(coilG, new THREE.MeshStandardMaterial({ color: 0xe6edf5, emissive: 0x6a7a8a, emissiveIntensity: 0.6, metalness: 0.9, roughness: 0.2 })); AN.add(coil);
  const blood = pts(160, 0xff5a6a, 0.09, AN), balBlood = pts(60, 0xff5a6a, 0.08, AN);

  const ANCH = { speech: V3(), tumor: V3(), flap: V3(), brain: V3(), skull: V3(), probe: V3(), target: V3(), pocket: V3(60 - 0.3, 0.75, 0.45), groin: V3(60 - 0.33, -0.85, 0.3),
    bodyhead: V3(60.15, 3.95, 0.4), motor: V3(), vision: V3(), battery: V3(60.62, 2.42, 0.42), wire: V3(), aneurysm: V3(120.1 + 0.45, 1.15, 0), coil: V3(120.45, 0.6, 0.3), cath: V3(), clip: V3(120.4, 0.38, 0.1), arm: V3(), headflap: V3() };
  const anchEls = Array.from(document.querySelectorAll('[data-anchor]'));
  function draw(t) {
    mats.forEach(m => m.uniforms.uT.value = t);
    // ---- head
    hMat.uniforms.uOp.value = val('headOp', t, 1); eye.material.opacity = val('headOp', t, 1);
    skMat.uniforms.uOp.value = 0.9 * val('skullOp', t, 1);
    const fs = val('flapS', t, 0), fl = val('flapL', t, 0);
    flapS.visible = val('flapSOn', t, 0) > 0.5; flapL.visible = val('flapLOn', t, 0) > 0.5;
    flapS.position.copy(SK.c).addScaledVector(flapDirS, fs * 0.9); flapS.rotation.set(0, fs * 0.6, -fs * 0.4); flapMat.uniforms.uOp.value = 1.2 * (1 - 0.6 * Math.max(fs, fl) * 0);
    flapL.position.copy(SK.c).addScaledVector(flapDirL, fl * 1.4); flapL.rotation.set(fl * 0.5, fl * 0.5, 0);
    brMat.uniforms.uOp.value = val('brainOp', t, 1);
    const blue = val('blue', t, 0);
    brMat.uniforms.uCol.value.setRGB(0.35 * (1 - blue) + 0.05 * blue, 0.16 * (1 - blue) + 0.1 * blue, 0.48 * (1 - blue) + 0.45 * blue);
    brMat.uniforms.uRim.value.setRGB(0.85 * (1 - blue) + 0.25 * blue, 0.65 * (1 - blue) + 0.4 * blue, 1);
    gyMat.opacity = 0.4 * val('brainOp', t, 1) * (1 - 0.5 * blue);
    const sw = val('swell', t, 0); BR.scale.setScalar(1 + 0.06 * sw);
    motor.material.opacity = val('motor', t, 0) * (0.5 + 0.2 * Math.sin(t * 4)); vision.material.opacity = val('vision', t, 0) * (0.5 + 0.2 * Math.sin(t * 4 + 1));
    const sc = val('scan', t, -1); scanP.visible = scanR.visible = sc >= 0; if (sc >= 0) { const y = 1.45 - 2.5 * (sc % 1); scanP.position.set(0.1, y, 0); scanP.material.opacity = 0.12;
      scanR.position.set(0.1, y, 0); const ry = (y - SK.c.y) / SK.s.y, rr = Math.sqrt(Math.max(0, 1 - ry * ry)); scanR.scale.set(SK.s.x * rr + 0.001, SK.s.z * rr + 0.001, 1); scanR.material.opacity = 0.9; }
    const eo = val('eye', t, 1); eye.scale.set(1.3, Math.max(0.1, eo), 0.5); eye.material.color.setRGB(0.75 + 0.25 * val('eyeGlow', t, 0), 0.96, 1);
    speech.material.opacity = val('speech', t, 0) * (0.55 + 0.25 * Math.sin(t * 4));
    const tu = val('tumor', t, 0), shrink = val('remove', t, 0), gl = val('glow', t, 0), fi = val('fingers', t, 0);
    tumor.visible = tu > 0.01; tumor.scale.setScalar(Math.max(0.001, tu * (1 - 0.95 * shrink)));
    tuMat.opacity = 0.95; tuMat.color.setRGB(0.54 + 0.45 * gl, 0.35 - 0.1 * gl, 0.48 + 0.2 * gl);
    tuMat.emissive.setRGB(0.23 + 0.77 * gl, 0.1 + 0.05 * gl, 0.23 + 0.5 * gl); tuMat.emissiveIntensity = 0.5 + 1.6 * gl;
    fingers.forEach((m, k) => { m.visible = fi > 0.02; m.scale.setScalar(Math.max(0.001, Math.min(1, fi * 1.3 - k * 0.03))); });
    tuGlow.material.opacity = gl * (0.35 + 0.1 * Math.sin(t * 5));
    const pr = val('probe', t, -1); probe.visible = pr >= 0;
    if (pr >= 0 && DOTS.length) { const i0 = Math.floor(pr), f = pr - i0, a = DOTS[Math.min(i0, DOTS.length - 1)].p, b = DOTS[Math.min(i0 + 1, DOTS.length - 1)].p;
      const p = a.clone().lerp(b, ease.s(f)).add(BR.position); const lift = 0.25 * Math.sin(Math.PI * f); const dir = V3(0.25, 0.45, 1).normalize();
      probe.position.copy(p).addScaledVector(dir, 0.02 + lift); probe.quaternion.setFromUnitVectors(V3(0, 1, 0), dir); ptip.material.color.setHex(f < 0.15 || f > 0.85 ? 0xffffff : 0x9ff3ff); }
    const mp = val('map', t, 0); DOTS.forEach(d => { const o = Math.max(0, Math.min(1, (mp - d.i) * 3)); d.m.material.opacity = o; d.m.scale.setScalar(o > 0 ? 1 + 0.3 * Math.sin(t * 6 + d.i) * (d.red ? 1 : 0.3) : 0.001); });
    const dk = val('drink', t, 0); neckA.material.opacity = 0.55 * dk; const da = drink.geometry.attributes.position.array;
    for (let i = 0; i < 60; i++) { const u = (t * 0.25 + hash(i)) % 1, p = NECK.getPointAt(u); da[i * 3] = p.x + (hash(i + 2) - 0.5) * 0.05; da[i * 3 + 1] = p.y; da[i * 3 + 2] = p.z; }
    drink.geometry.attributes.position.needsUpdate = true; drink.material.opacity = dk;
    const bu = val('bulge', t, 0); bulge.visible = bu > 0.01; bulge.scale.set(0.5, 0.05 + 0.3 * bu, 0.5);
    const pa = val('pressure', t, 0);
    parr.forEach(({ m, a }, i) => { const r = 1.05 + 0.08 * Math.sin(t * 6 + i); const dir = V3(Math.cos(a) * 0.95, Math.sin(a) * 0.9, 0); m.position.copy(SK.c).addScaledVector(dir, r * 0.85).add(V3(0, 0, 0.5));
      m.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.clone().normalize()); m.material.opacity = pa; });
    const el = val('elec', t, 0), tgo = val('targets', t, 0), pu = val('pulse', t, 0);
    elecs.forEach((g, k) => { g.visible = el > 0.005; const tip = TG[k].clone().add(BR.position); g.position.copy(tip).add(V3(0, (1 - el) * 1.6, 0)); });
    tgts.forEach(m => { m.material.opacity = tgo * (0.5 + 0.3 * Math.sin(t * 5)); });
    pRings.forEach((m, k) => { const u = (t * 1.6 + k * 0.5) % 1; m.scale.setScalar(0.05 + 0.25 * u); m.material.opacity = pu * (1 - u); m.quaternion.copy(C.quaternion); });
    const ch = val('chaos', t, 0), ca = chaos.geometry.attributes.position.array;
    for (let i = 0; i < 80; i++) { const k = i % 2, c0 = TG[k].clone().add(BR.position), j = Math.floor(t * 12) + i * 7;
      ca[i * 3] = c0.x + (hash(j) - 0.5) * 0.5; ca[i * 3 + 1] = c0.y + (hash(j + 1) - 0.5) * 0.4; ca[i * 3 + 2] = c0.z + (hash(j + 2) - 0.5) * 0.3; }
    chaos.geometry.attributes.position.needsUpdate = true; chaos.material.opacity = ch;
    // ---- body
    bMat.uniforms.uOp.value = 0.9 * val('bodyOp', t, 1);
    artMat.opacity = 0.55 * val('arteries', t, 0.5);
    const ct = val('cath', t, 0); cathG.setDrawRange(0, Math.floor(ct * 300) * 8 * 6); cathM.visible = ct > 0.003; cathTip.visible = cathM.visible;
    cathTip.position.copy(CATH.getPointAt(Math.min(1, ct)));
    const ff = val('flapFly', t, -1); bflap.visible = ff >= 0;
    if (ff >= 0) { const a = V3(0.12, 3.85, 0.45), b = V3(-0.3, 0.75, 0.45), mid = V3(-1.3, 2.6, 0.9);
      const u = Math.min(1, ff), p = a.clone().multiplyScalar((1 - u) * (1 - u)).addScaledVector(mid, 2 * u * (1 - u)).addScaledVector(b, u * u);
      bflap.position.copy(p); bflap.rotation.set(Math.PI / 2 + u * 0.2, 0, u * 6.283 * 0.5); bflap.scale.setScalar(1.0 - 0.25 * u); }
    pocket.material.opacity = val('pocket', t, 0) * (0.35 + 0.15 * Math.sin(t * 4)); headHole.material.opacity = val('hole', t, 0);
    const bt = val('batt', t, 0); batt.visible = bt > 0.01; batt.material.opacity = bt; wire.material.opacity = 0.8 * val('wire', t, 0);
    const wp = val('wirePulse', t, 0), wa = wpulse.geometry.attributes.position.array;
    for (let i = 0; i < 8; i++) { const u = 1 - ((t * 0.7 + i / 8) % 1), p = WIRE.getPointAt(u); wa[i * 3] = p.x; wa[i * 3 + 1] = p.y; wa[i * 3 + 2] = p.z; }
    wpulse.geometry.attributes.position.needsUpdate = true; wpulse.material.opacity = wp;
    const tr = val('tremor', t, 0); foreR.rotation.z = tr * (0.07 * Math.sin(t * 33) + 0.04 * Math.sin(t * 21 + 1)); foreR.rotation.x = tr * 0.05 * Math.sin(t * 27);
    // ---- aneurysm
    const ac = val('acath', t, 0); acG.setDrawRange(0, Math.floor(ac * 120) * 8 * 6); acath.visible = ac > 0.003;
    const co = val('coil', t, 0); coilG.setDrawRange(0, Math.floor(co * 2400) * 6 * 6); coil.visible = co > 0.002;
    clip.material.opacity = val('clip', t, 0);
    const clot = val('clot', t, 0), ba = blood.geometry.attributes.position.array;
    for (let i = 0; i < 160; i++) { const u = (t * 0.12 + hash(i)) % 1, p = ART.getPointAt(u), a = hash(i + 3) * 6.283, r = 0.22 * Math.sqrt(hash(i + 5)); ba[i * 3] = p.x; ba[i * 3 + 1] = p.y + Math.cos(a) * r; ba[i * 3 + 2] = p.z + Math.sin(a) * r; }
    blood.geometry.attributes.position.needsUpdate = true; blood.material.opacity = val('bloodOn', t, 0);
    const bb = balBlood.geometry.attributes.position.array, spd = 1 - 0.95 * clot;
    for (let i = 0; i < 60; i++) { const a = hash(i) * 6.283 + t * 1.2 * spd, b = hash(i + 1) * 3.14, r = balR * (0.3 + 0.55 * hash(i + 2));
      bb[i * 3] = BAL.x + r * Math.sin(b) * Math.cos(a); bb[i * 3 + 1] = BAL.y + r * Math.cos(b); bb[i * 3 + 2] = BAL.z + r * Math.sin(b) * Math.sin(a); }
    balBlood.geometry.attributes.position.needsUpdate = true; balBlood.material.opacity = val('bloodOn', t, 0); balBlood.material.color.setRGB(1 - 0.5 * clot, 0.35 - 0.25 * clot, 0.42 - 0.3 * clot);
    // anchors
    HEAD.updateMatrixWorld();
    ANCH.speech.copy(SP).add(BR.position).add(V3(0, 0, 0.05)); ANCH.motor.copy(motor.position).add(BR.position).add(V3(0, 0.1, 0.05)); ANCH.vision.copy(vision.position).add(BR.position).add(V3(0.05, 0, 0.05)); ANCH.tumor.copy(TU).add(BR.position).add(V3(0.05, 0.12, 0.1)); ANCH.brain.set(0.4, 1.0, 0.4);
    ANCH.skull.set(0.85, 1.05, 0.3); ANCH.flap.copy(SK.c).addScaledVector(flapDirS, 0.95 + fs * 0.9); ANCH.headflap.copy(SK.c).addScaledVector(flapDirL, 0.95 + fl * 1.4);
    ANCH.probe.copy(probe.position); ANCH.target.copy(TG[0]).add(BR.position).add(V3(0.05, 0.05, 0.1));
    ANCH.wire.copy(WIRE.getPointAt(0.45)).add(BODY.position); ANCH.cath.copy(CATH.getPointAt(Math.min(1, ct))).add(BODY.position); ANCH.arm.set(60 - 1.07, 0.35, 0.1);
    // camera
    const cam = val('cam', t, [0.3, 0.05, 9, 0, 0, 0]); const tgt = V3(cam[3], cam[4], cam[5]);
    C.position.set(tgt.x + cam[2] * Math.cos(cam[1]) * Math.sin(cam[0]), tgt.y + cam[2] * Math.sin(cam[1]), tgt.z + cam[2] * Math.cos(cam[1]) * Math.cos(cam[0]));
    C.lookAt(tgt); C.updateProjectionMatrix();
    R.render(S, C);
    anchEls.forEach(e2 => { const a = ANCH[e2.dataset.anchor]; if (!a) return; const v = a.clone().project(C);
      e2.style.left = ((v.x + 1) / 2 * W).toFixed(1) + 'px'; e2.style.top = ((1 - v.y) / 2 * H).toFixed(1) + 'px'; });
    gctx.clearRect(0, 0, glow.width, glow.height); gctx.drawImage(cv, 0, 0, glow.width, glow.height);
    const op = val('glOp', t, 1); cv.style.opacity = op; glow.style.opacity = op * 0.9;
  }
  window.addEventListener('hf-seek', e => draw(e.detail.time));
  draw(window.__hfThreeTime || 0);
}
if (document.getElementById('org-gl')) init(); else document.addEventListener('DOMContentLoaded', init);
})();
