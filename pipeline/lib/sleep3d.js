// Sleep-deprivation engine (16:9 or portrait). Sets: HEAD (profile head + brain with adenosine, amygdala, prefrontal link,
// hippocampus, thalamus, glymphatic flow, amyloid, hallucination ghosts) at x=0, BODY (mannequin, stomach/fat hormones,
// antibodies) at x=60, SYNAPSE close-up (receptors, adenosine, caffeine) at x=120, CELLS close-up (gaps, fluid, amyloid) at x=150.
// HUD canvas #hud (hour, clock, sleep pressure, body clock), #night tint and #blink (microsleep) are driven here too.
// Time-driven via hf-seek. window.NEU = { keys: {...} } must be set before this script.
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
  const glowBall = (r, col, parent) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), add(new THREE.MeshBasicMaterial({ color: col, opacity: 0 }))); parent.add(m); return m; };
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
  HEAD.add(new THREE.Mesh(hg, hMat));
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 14), new THREE.MeshBasicMaterial({ color: 0xbff4ff, transparent: true })); eye.position.set(-0.68, 0.24, 0.84); eye.scale.set(1.3, 1, 0.5); HEAD.add(eye);
  const lid = new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1d4f6e, transparent: true, opacity: 0.95 }));
  lid.position.copy(eye.position); HEAD.add(lid);
  const BR = new THREE.Group(); BR.position.set(0.12, 0.45, 0); HEAD.add(BR);
  const brMat = holo(0x5a2a7a, 0xd9a6ff, 1);
  const cere = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), brMat); cere.scale.set(0.86, 0.66, 0.68); BR.add(cere);
  const cbl = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), brMat); cbl.scale.set(0.3, 0.2, 0.42); cbl.position.set(0.55, -0.5, 0); BR.add(cbl);
  BR.add(seg(V3(0.25, -0.45, 0), V3(0.2, -1.05, 0), 0.08, brMat));
  const gyMat = new THREE.LineBasicMaterial({ color: 0xe6c2ff, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false });
  const GYRI = [];
  for (let k = 0; k < 18; k++) { const g = [], lat = -0.75 + k * 0.088, ph = hash(k) * 6;
    for (let j = 0; j <= 96; j++) { const a = j / 96 * Math.PI * 2, w = Math.max(-0.98, Math.min(0.98, lat + 0.05 * Math.sin(a * 7 + ph) + 0.03 * Math.sin(a * 13 + ph * 2)));
      const r = Math.sqrt(1 - w * w); g.push(V3(0.865 * r * Math.cos(a), 0.665 * w, 0.685 * r * Math.sin(a))); }
    GYRI.push(new THREE.CatmullRomCurve3(g, true)); BR.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(g), gyMat)); }
  const brainSurf = (dx, dy, dz) => { const v = V3(dx, dy, dz).normalize(); return V3(v.x * 0.86, v.y * 0.66, v.z * 0.68); };
  // adenosine: gold specks filling the space between neurons
  const NA = 900, aden = pts(NA, 0xffd25b, 0.075, BR), ABASE = [];
  for (let i = 0; i < NA; i++) { let p, k = 0; do { const q = i * 97 + k * 13; p = V3(hash(q) * 2 - 1, hash(q + 1) * 2 - 1, hash(q + 2) * 2 - 1); k++; } while (p.length() > 1 && k < 50);
    ABASE.push(V3(p.x * 0.8, p.y * 0.6, p.z * 0.62)); }
  // prefrontal cortex, amygdala, link, hippocampus, thalamus
  const PFC = brainSurf(-0.9, 0.35, 0.5);
  const pfc = new THREE.Mesh(new THREE.SphereGeometry(0.26, 24, 16), add(new THREE.MeshBasicMaterial({ color: 0x7fd8ff, opacity: 0 }))); pfc.position.copy(PFC); pfc.scale.set(0.9, 1.2, 0.45); BR.add(pfc);
  const AMY = V3(-0.3, -0.32, 0.32);
  const amyg = glowBall(0.1, 0xff4d5e, BR); amyg.position.copy(AMY); const amygCore = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshBasicMaterial({ color: 0xff8f9f, transparent: true, opacity: 0 })); amygCore.position.copy(AMY); BR.add(amygCore);
  const LINK = new THREE.CatmullRomCurve3([PFC.clone().multiplyScalar(0.92), V3(-0.55, 0.05, 0.42), V3(-0.4, -0.2, 0.36), AMY.clone()]);
  const linkM = new THREE.Mesh(new THREE.TubeGeometry(LINK, 60, 0.022, 8), add(new THREE.MeshBasicMaterial({ color: 0x9fe9ff, opacity: 0 }))); BR.add(linkM);
  const linkP = pts(14, 0xbff4ff, 0.09, BR);
  const HIPPO = new THREE.CatmullRomCurve3([V3(-0.28, -0.36, 0.28), V3(-0.05, -0.33, 0.3), V3(0.18, -0.24, 0.3), V3(0.33, -0.08, 0.26), V3(0.36, 0.08, 0.2)]);
  const hipM = new THREE.Mesh(new THREE.TubeGeometry(HIPPO, 60, 0.05, 10), add(new THREE.MeshBasicMaterial({ color: 0x7dffb8, opacity: 0 }))); BR.add(hipM);
  const memP = pts(24, 0xbfffe0, 0.08, BR);
  const THAL = V3(0.05, 0.02, 0.18), thal = glowBall(0.13, 0xffa64b, BR); thal.position.copy(THAL); thal.scale.set(1.3, 0.8, 0.9);
  // glymphatic flow along the gyri + amyloid specks
  const glyP = pts(260, 0x6fd6ff, 0.06, BR);
  const amyP = pts(90, 0xff5a6a, 0.055, BR), AMB = [];
  for (let i = 0; i < 90; i++) { const u = hash(i + 900), k = i % 3; const p = k === 2 ? THAL.clone() : HIPPO.getPointAt(u);
    AMB.push(p.add(V3((hash(i + 1) - 0.5) * 0.18, (hash(i + 2) - 0.5) * 0.14, (hash(i + 3) - 0.5) * 0.14))); }
  // hallucination ghosts
  const ghosts = [];
  for (let i = 0; i < 7; i++) { const geo = i % 3 === 0 ? new THREE.TorusKnotGeometry(0.22, 0.06, 80, 10) : i % 3 === 1 ? new THREE.IcosahedronGeometry(0.25, 0) : new THREE.TorusGeometry(0.22, 0.05, 10, 40);
    const m = new THREE.Mesh(geo, holo(i % 2 ? 0x6a2a8a : 0x1a5a6a, i % 2 ? 0xff9ff0 : 0x9ffff0, 0)); HEAD.add(m); ghosts.push(m); }

  // =============== BODY set (front view, x=60) ===============
  const BODY = new THREE.Group(); BODY.position.set(60, 0, 0); S.add(BODY);
  const bMat = holo(0x1d4f6e, 0x7fe3ff, 0.9);
  const bhead = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), bMat); bhead.scale.set(0.42, 0.52, 0.45); bhead.position.set(0, 3.55, 0); BODY.add(bhead);
  BODY.add(seg(V3(0, 2.9, 0), V3(0, 3.15, 0), 0.17, bMat));
  const torsoProf = [[0.0, 0.0], [0.62, 0.02], [0.7, 0.3], [0.6, 0.9], [0.66, 1.5], [0.8, 2.2], [0.86, 2.55], [0.6, 2.78], [0.2, 2.86], [0.0, 2.87]].map(([r, y]) => new THREE.Vector2(r, y));
  BODY.add(new THREE.Mesh(new THREE.LatheGeometry(torsoProf, 40), bMat)); BODY.children[BODY.children.length - 1].scale.set(1, 1, 0.55);
  [-1, 1].forEach(s => { BODY.add(seg(V3(0.86 * s, 2.6, 0), V3(1.01 * s, 1.55, 0), 0.13, bMat)); BODY.add(seg(V3(1.01 * s, 1.55, 0), V3(1.06 * s, 0.55, 0.05), 0.11, bMat));
    const hd = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), bMat); hd.scale.set(0.11, 0.2, 0.06); hd.position.set(1.07 * s, 0.35, 0.05); BODY.add(hd);
    BODY.add(seg(V3(0.3 * s, 0.05, 0), V3(0.36 * s, -1.9, 0), 0.2, bMat)); BODY.add(seg(V3(0.36 * s, -1.9, 0), V3(0.38 * s, -3.7, 0.02), 0.15, bMat)); });
  const bbrain = glowBall(1, 0xd9a6ff, BODY); bbrain.scale.set(0.3, 0.24, 0.28); bbrain.position.set(0, 3.68, 0.05);
  const stom = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), holo(0x7a3a1a, 0xffa64b, 0)); stom.scale.set(0.26, 0.2, 0.16); stom.position.set(0.22, 1.62, 0.2); stom.rotation.z = 0.5; BODY.add(stom);
  const stomG = glowBall(0.42, 0xff9a3b, BODY); stomG.position.copy(stom.position);
  const fat = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.14, 12, 48), holo(0x6a5a1a, 0xffe38a, 0)); fat.rotation.x = Math.PI / 2; fat.scale.set(1, 0.55, 1); fat.position.set(0, 0.95, 0); BODY.add(fat);
  const ghP = pts(30, 0xffa64b, 0.12, BODY), lpP = pts(30, 0xffe38a, 0.12, BODY);
  const G2B = new THREE.CatmullRomCurve3([V3(0.22, 1.7, 0.3), V3(0.2, 2.4, 0.35), V3(0.06, 3.0, 0.3), V3(0.0, 3.55, 0.2)]);
  const L2B = new THREE.CatmullRomCurve3([V3(-0.5, 1.0, 0.35), V3(-0.35, 1.8, 0.4), V3(-0.12, 2.8, 0.35), V3(0.0, 3.55, 0.2)]);
  const abs = [];
  const abMat = new THREE.MeshBasicMaterial({ color: 0x7dffb8, transparent: true, opacity: 0 }); add(abMat);
  for (let i = 0; i < 28; i++) { const g = new THREE.Group(); g.add(seg(V3(0, 0, 0), V3(0, 0.12, 0), 0.012, abMat)); g.add(seg(V3(0, 0.12, 0), V3(-0.07, 0.2, 0), 0.012, abMat)); g.add(seg(V3(0, 0.12, 0), V3(0.07, 0.2, 0), 0.012, abMat));
    BODY.add(g); abs.push(g); }

  // =============== SYNAPSE close-up (x=120) ===============
  const SY = new THREE.Group(); SY.position.set(120, 0, 0); S.add(SY);
  const memb = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.5, 2.4, 32, 1, 8), holo(0x3a2a6a, 0xb59fff, 1)); memb.position.set(0, -0.45, 0); SY.add(memb);
  const memb2 = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), holo(0x2a3a6a, 0x9fd0ff, 0.7)); memb2.scale.set(3.2, 0.9, 1.3); memb2.rotation.x = Math.PI; memb2.position.set(0, 2.6, 0); SY.add(memb2);
  const RX = [-2.1, -1.5, -0.9, -0.3, 0.3, 0.9, 1.5, 2.1].map((x, i) => V3(x, -0.12, (i % 2 ? 0.35 : -0.25)));
  const rcMat = holo(0x2a6a5a, 0x9fffe0, 1.2);
  const recs = RX.map(p => { const g = new THREE.Group(); g.position.copy(p); SY.add(g);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.11, 0.28, 20, 1, true), rcMat); g.add(cup);
    const gl = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), add(new THREE.MeshBasicMaterial({ color: 0xb59fff, opacity: 0 }))); gl.position.y = -0.1; g.add(gl); return { g, gl }; });
  const NAD = 36, adM = [], adMat = new THREE.MeshStandardMaterial({ color: 0xffc24b, emissive: 0x8a5a10, emissiveIntensity: 0.9, roughness: 0.4, transparent: true });
  for (let i = 0; i < NAD; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 1), adMat); SY.add(m); adM.push(m); }
  const cfMat = new THREE.MeshStandardMaterial({ color: 0x8a5a3a, emissive: 0x4a2010, emissiveIntensity: 0.8, roughness: 0.5, transparent: true });
  const cfM = RX.map(() => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 0), cfMat); SY.add(m); return m; });

  // =============== CELLS close-up (x=150): brain cells, gaps, fluid, amyloid ===============
  const CE = new THREE.Group(); CE.position.set(150, 0, 0); S.add(CE);
  const cMat = holo(0x4a2a6a, 0xd9a6ff, 1);
  const cells = [];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 3), cMat);
    const pg = m.geometry.attributes.position; for (let v = 0; v < pg.count; v++) { const q = V3(pg.getX(v), pg.getY(v), pg.getZ(v)); q.multiplyScalar(1 + 0.08 * Math.sin(q.x * 9 + i) * Math.sin(q.y * 8 + j)); pg.setXYZ(v, q.x, q.y, q.z); }
    m.geometry.computeVertexNormals(); CE.add(m); cells.push({ m, i, j }); }
  const flP = pts(220, 0x6fd6ff, 0.07, CE), caP = pts(40, 0xff5a6a, 0.08, CE);

  const ANCH = { pfc: V3(), amyg: V3(), hippo: V3(), thal: V3(), brain: V3(), aden: V3(), link: V3(), eye: V3(), stomach: V3(60.22, 1.62, 0.4), fat: V3(59.4, 0.95, 0.4), bodyhead: V3(60, 3.9, 0.3),
    receptor: V3(), caffeine: V3(), adeno: V3(), cell: V3(), fluid: V3(), amyloid: V3() };
  const anchEls = Array.from(document.querySelectorAll('[data-anchor]'));
  const hud = document.getElementById('hud'), hctx = hud ? hud.getContext('2d') : null;
  const night = document.getElementById('night'), blinkEl = document.getElementById('blink');
  const WAKE = 6;   // the viewer woke up at 06:00
  const alert = tod => 0.5 + 0.5 * Math.cos(2 * Math.PI * (tod - 17) / 24);   // circadian alerting signal: low ~05:00, high ~17:00
  function drawHud(t) {
    if (!hctx) return; const op = val('hudOp', t, 0); hctx.clearRect(0, 0, hud.width, hud.height); hud.style.opacity = op; if (op <= 0.001) return;
    const hr = val('hour', t, 0), pr = val('pres', t, 0), tod = (WAKE + hr) % 24, x = hctx;
    x.save(); x.font = '800 22px Rubik'; x.fillStyle = 'rgba(200,225,255,.75)'; x.textBaseline = 'top';
    x.fillText('AWAKE FOR', 28, 22);
    x.font = '900 76px Rubik'; x.fillStyle = '#ffffff'; x.shadowColor = 'rgba(127,227,255,.7)'; x.shadowBlur = 24;
    x.fillText('HOUR ' + String(Math.floor(hr + 1e-4)).padStart(2, '0'), 24, 48); x.shadowBlur = 0;
    const hh = Math.floor(tod), mm = Math.floor((tod - hh) * 60 / 15) * 15, isNight = tod >= 21 || tod < 6;
    x.font = '800 30px Rubik'; x.fillStyle = isNight ? '#9fb8ff' : '#ffd37a';
    x.fillText((isNight ? '☾ ' : '☀ ') + String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + '  ·  DAY ' + (1 + Math.floor((WAKE + hr) / 24)), 28, 136);
    // sleep pressure bar
    x.font = '800 20px Rubik'; x.fillStyle = 'rgba(255,214,140,.9)'; x.fillText('SLEEP PRESSURE', 28, 190);
    x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(28, 218, 380, 18);
    const gr = x.createLinearGradient(28, 0, 408, 0); gr.addColorStop(0, '#ffe08a'); gr.addColorStop(1, '#ff8a3b'); x.fillStyle = gr; x.fillRect(28, 218, 380 * Math.min(1, pr), 18);
    // body clock curve (24 h window centred on now)
    x.font = '800 20px Rubik'; x.fillStyle = 'rgba(159,233,255,.9)'; x.fillText('BODY CLOCK · ALERT SIGNAL', 28, 256);
    x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = 2; x.strokeRect(28, 284, 380, 90);
    x.beginPath(); for (let i = 0; i <= 120; i++) { const u = i / 120, td = tod - 12 + u * 24, y = 284 + 82 - 74 * alert(((td % 24) + 24) % 24); i ? x.lineTo(28 + u * 380, y) : x.moveTo(28 + u * 380, y); }
    x.strokeStyle = '#7fe3ff'; x.lineWidth = 3; x.stroke();
    const yy = 284 + 82 - 74 * alert(tod); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(28 + 190, yy, 8, 0, 7); x.fill();
    x.strokeStyle = 'rgba(255,255,255,.35)'; x.setLineDash([4, 5]); x.beginPath(); x.moveTo(218, 284); x.lineTo(218, 374); x.stroke(); x.setLineDash([]);
    x.restore();
    if (night) { const n = val('nightOn', t, 1) * (tod >= 21 ? Math.min(1, (tod - 21) / 2) : tod < 6 ? Math.min(1, (6 - tod) / 1.5) : 0); night.style.opacity = (0.55 * n).toFixed(3); }
  }
  function draw(t) {
    mats.forEach(m => m.uniforms.uT.value = t);
    // ---- head
    const ho = val('headOp', t, 1); hMat.uniforms.uOp.value = ho; eye.material.opacity = ho;
    const eo = val('eye', t, 1); lid.visible = eo < 0.98; lid.scale.set(1.1, 1 - eo, 1.1); lid.rotation.x = 0; lid.material.opacity = 0.95 * ho;
    brMat.uniforms.uOp.value = val('brainOp', t, 1); gyMat.opacity = 0.4 * val('brainOp', t, 1);
    const dim = val('dim', t, 0); brMat.uniforms.uRim.value.setRGB(0.85 * (1 - 0.6 * dim), 0.65 * (1 - 0.6 * dim), 1 - 0.6 * dim);
    const ad = val('aden', t, 0), aa = aden.geometry.attributes.position.array, na = Math.floor(Math.min(1, ad) * NA);
    for (let i = 0; i < NA; i++) { const b = ABASE[i]; aa[i * 3] = b.x + 0.02 * Math.sin(t * 0.7 + i); aa[i * 3 + 1] = b.y + 0.02 * Math.sin(t * 0.6 + i * 1.3); aa[i * 3 + 2] = b.z + 0.02 * Math.cos(t * 0.5 + i); }
    aden.geometry.attributes.position.needsUpdate = true; aden.geometry.setDrawRange(0, na); aden.material.opacity = Math.min(1, ad * 3) * val('adenOp', t, 1);
    pfc.material.opacity = val('pfc', t, 0) * (0.45 + 0.1 * Math.sin(t * 3));
    const am = val('amyg', t, 0); amyg.material.opacity = Math.min(1, am) * (0.5 + 0.2 * Math.sin(t * (4 + 6 * Math.max(0, am - 1)))); amyg.scale.setScalar(1 + 0.9 * am); amygCore.material.opacity = Math.min(1, am);
    const lk = val('link', t, 0), lw = val('linkWeak', t, 0); linkM.material.opacity = lk * (0.75 - 0.55 * lw) * (lw > 0.5 ? 0.6 + 0.4 * Math.sin(t * 9) : 1);
    const la = linkP.geometry.attributes.position.array; for (let i = 0; i < 14; i++) { const u = (t * (0.5 - 0.35 * lw) + i / 14) % 1, p = LINK.getPointAt(u); la[i * 3] = p.x; la[i * 3 + 1] = p.y; la[i * 3 + 2] = p.z + 0.02; }
    linkP.geometry.attributes.position.needsUpdate = true; linkP.material.opacity = lk * (1 - 0.75 * lw);
    const hp = val('hippo', t, 0), hpw = val('hipWeak', t, 0); hipM.material.opacity = hp * (0.7 - 0.45 * hpw);
    const ma = memP.geometry.attributes.position.array, mem = val('mem', t, 0), mf = val('memFail', t, 0);
    for (let i = 0; i < 24; i++) { const u = (t * 0.35 + i / 24) % 1, tgt = HIPPO.getPointAt((i * 0.37) % 1), src = V3(-1.2 + 0.4 * hash(i), 0.8 + 0.4 * hash(i + 5), 0.9);
      const fail = hash(i + 11) < 0.4 * mf; const u2 = fail ? Math.min(u, 0.6) : u; const p = src.clone().lerp(tgt, ease.s(u2)); ma[i * 3] = p.x; ma[i * 3 + 1] = p.y; ma[i * 3 + 2] = p.z; }
    memP.geometry.attributes.position.needsUpdate = true; memP.material.opacity = mem * (1 - 0.3 * mf);
    thal.material.opacity = val('thal', t, 0) * (0.45 + 0.15 * Math.sin(t * 3));
    const gy = val('glym', t, 0), ga = glyP.geometry.attributes.position.array;
    for (let i = 0; i < 260; i++) { const c = GYRI[i % 18], u = (t * 0.06 * (0.6 + hash(i)) + hash(i + 7)) % 1, p = c.getPointAt(u); ga[i * 3] = p.x * 1.02; ga[i * 3 + 1] = p.y * 1.02 - 0.15 * ((t * 0.2 + hash(i)) % 1) * gy; ga[i * 3 + 2] = p.z * 1.02; }
    glyP.geometry.attributes.position.needsUpdate = true; glyP.material.opacity = gy;
    const ay = val('amy', t, 0), ao = val('amyOut', t, 0), ya = amyP.geometry.attributes.position.array;
    for (let i = 0; i < 90; i++) { const b = AMB[i], dr = ao * (1 + hash(i)) ; ya[i * 3] = b.x + dr * 0.5 * (hash(i + 4) - 0.5); ya[i * 3 + 1] = b.y - dr * 1.2; ya[i * 3 + 2] = b.z + 0.01 * Math.sin(t * 2 + i); }
    amyP.geometry.attributes.position.needsUpdate = true; amyP.geometry.setDrawRange(0, Math.floor(90 * Math.min(1, ay))); amyP.material.opacity = Math.min(1, ay * 2) * (1 - ao);
    const wp = val('warp', t, 0), gh = val('ghost', t, 0);
    HEAD.scale.set(1 + 0.06 * wp * Math.sin(t * 1.7), 1 + 0.07 * wp * Math.sin(t * 1.3 + 1), 1);
    ghosts.forEach((m, i) => { const a = i / 7 * Math.PI * 2 + t * 0.15, r = 1.9 + 0.3 * Math.sin(t * 0.7 + i); m.position.set(0.1 + r * Math.cos(a), 0.4 + 1.25 * Math.sin(a) + 0.2 * Math.sin(t + i), 0.6 + 0.4 * Math.sin(i));
      m.rotation.set(t * 0.4 + i, t * 0.6 + i * 2, 0); const s = gh * (0.8 + 0.5 * Math.sin(t * 1.1 + i * 1.7)); m.scale.setScalar(Math.max(0.001, s)); m.material.uniforms.uOp.value = Math.min(1, gh) * 0.9; m.visible = gh > 0.01; });
    // ---- body
    bMat.uniforms.uOp.value = 0.9 * val('bodyOp', t, 1);
    bbrain.material.opacity = 0.35 * val('bbrain', t, 0) * (0.8 + 0.2 * Math.sin(t * 3));
    const gr = val('ghrelin', t, 0), lp = val('leptin', t, 0), so = val('stomach', t, 0);
    stom.material.uniforms.uOp.value = so * 1.4; stomG.material.opacity = 0.18 * gr * (0.8 + 0.2 * Math.sin(t * 5)); stomG.scale.setScalar(0.6 + 0.5 * gr);
    fat.material.uniforms.uOp.value = val('fat', t, 0) * 1.2;
    const gpa = ghP.geometry.attributes.position.array, lpa = lpP.geometry.attributes.position.array;
    for (let i = 0; i < 30; i++) { const u = (t * 0.35 + i / 30) % 1, p = G2B.getPointAt(u), q = L2B.getPointAt((t * 0.35 + i / 30 + 0.5) % 1); gpa[i * 3] = p.x; gpa[i * 3 + 1] = p.y; gpa[i * 3 + 2] = p.z; lpa[i * 3] = q.x; lpa[i * 3 + 1] = q.y; lpa[i * 3 + 2] = q.z; }
    ghP.geometry.attributes.position.needsUpdate = true; lpP.geometry.attributes.position.needsUpdate = true;
    ghP.geometry.setDrawRange(0, Math.round(30 * Math.min(1, gr))); lpP.geometry.setDrawRange(0, Math.round(30 * Math.min(1, lp)));
    ghP.material.opacity = Math.min(1, gr) * val('hormOp', t, 1); lpP.material.opacity = Math.min(1, lp) * val('hormOp', t, 1);
    const ab = val('abody', t, 0), abn = Math.round(28 * Math.min(1, ab)); abMat.opacity = Math.min(1, val('abOp', t, 0));
    abs.forEach((g, i) => { g.visible = i < abn; const a = i / 28 * Math.PI * 2 + t * 0.2; g.position.set(1.4 * Math.cos(a) * (0.8 + 0.2 * hash(i)), 1.3 + 1.2 * Math.sin(a * 2 + i) * 0.6, 0.6 + 0.3 * Math.sin(a));
      g.rotation.z = a + t * 0.5; g.scale.setScalar(1.6); });
    // ---- synapse
    const sa = val('synA', t, 0), dk = val('dock', t, 0), cf = val('caff', t, 0);
    adMat.opacity = Math.min(1, sa * 3);
    adM.forEach((m, i) => { const vis = i < Math.round(NAD * Math.min(1, sa)); m.visible = vis; if (!vis) return;
      const fx = V3(-2.8 + 5.6 * hash(i * 5), 0.35 + 1.6 * hash(i * 5 + 1), -0.9 + 1.8 * hash(i * 5 + 2)).add(V3(0.12 * Math.sin(t * 0.9 + i), 0.1 * Math.sin(t * 1.1 + i * 2), 0.08 * Math.cos(t + i)));
      let p = fx; if (i < RX.length) { const rp = RX[i].clone().add(V3(0, 0.12, 0)), blocked = cf > 0.5; const d = blocked ? Math.min(dk, 0.75) : dk;
        p = fx.clone().lerp(rp, ease.s(Math.min(1, d))); if (blocked && dk > 0.7) p.add(V3(0, 0.35 * (dk - 0.7) / 0.3 + 0.05 * Math.sin(t * 6 + i), 0)); }
      m.position.copy(p); m.rotation.set(t + i, t * 0.7 + i, 0); });
    cfM.forEach((m, i) => { m.visible = cf > 0.01; const from = V3(-3.2 + 0.8 * i, 2.2 + 0.3 * hash(i), 0.4); const p = from.lerp(RX[i].clone().add(V3(0, 0.12, 0)), ease.s(Math.min(1, cf))); m.position.copy(p); m.rotation.set(t * 0.5 + i, t * 0.3, 0); });
    cfMat.opacity = Math.min(1, cf * 2);
    recs.forEach((r, i) => { const docked = cf < 0.5 && i < Math.round(NAD * sa) && dk > 0.9; r.gl.material.opacity = docked ? 0.35 * (0.7 + 0.3 * Math.sin(t * 4 + i)) * val('recGlow', t, 1) : 0; });
    // ---- cells
    const gp = val('gap', t, 0), sp = 0.95 + 0.4 * gp;
    cMat.uniforms.uOp.value = val('cellOp', t, 1);
    cells.forEach(({ m, i, j }) => { m.position.set((i - 2) * sp + 0.15 * (j % 2), (j - 1.5) * sp * 0.95, 0); m.rotation.set(i, j, 0); m.scale.setScalar(1 - 0.12 * gp); });
    const fo = val('flow', t, 0), fa = flP.geometry.attributes.position.array;
    for (let i = 0; i < 220; i++) { const lane = i % 3, u = (t * 0.25 * (0.7 + 0.6 * hash(i)) + hash(i + 3)) % 1; fa[i * 3] = -2.8 + 5.6 * u; fa[i * 3 + 1] = (lane - 1) * sp * 0.95 + 0.06 * Math.sin(u * 20 + i); fa[i * 3 + 2] = 0.35 * (hash(i + 9) - 0.5); }
    flP.geometry.attributes.position.needsUpdate = true; flP.material.opacity = fo;
    const ca = caP.geometry.attributes.position.array, cy = val('camy', t, 0), cw = val('cwash', t, 0);
    for (let i = 0; i < 40; i++) { const bx = -2 + 4 * hash(i + 40), by = ((i % 3) - 1) * sp * 0.95; ca[i * 3] = bx + cw * (1.5 + 3 * hash(i)) + 0.02 * Math.sin(t * 3 + i); ca[i * 3 + 1] = by + 0.03 * Math.sin(t * 2 + i); ca[i * 3 + 2] = 0.2 * (hash(i + 7) - 0.5); }
    caP.geometry.attributes.position.needsUpdate = true; caP.material.opacity = cy * (1 - Math.min(1, cw * 0.8));
    // anchors (world)
    HEAD.updateMatrixWorld();
    const W2 = v => v.clone().applyMatrix4(BR.matrixWorld);
    ANCH.pfc.copy(W2(PFC)).add(V3(0, 0.05, 0.1)); ANCH.amyg.copy(W2(AMY)).add(V3(0, 0, 0.1)); ANCH.hippo.copy(W2(HIPPO.getPointAt(0.6))).add(V3(0, -0.02, 0.1)); ANCH.thal.copy(W2(THAL)).add(V3(0, 0.05, 0.1));
    ANCH.brain.copy(W2(V3(0.2, 0.55, 0.4))); ANCH.aden.copy(W2(V3(-0.2, 0.25, 0.5))); ANCH.link.copy(W2(LINK.getPointAt(0.5))).add(V3(0, 0, 0.1)); ANCH.eye.copy(eye.position).applyMatrix4(HEAD.matrixWorld);
    ANCH.receptor.copy(RX[5]).add(SY.position).add(V3(0, 0.1, 0)); ANCH.caffeine.copy(RX[2]).add(SY.position).add(V3(0, 0.15, 0)); ANCH.adeno.set(120 + 0.5, 1.6, 0.3);
    ANCH.cell.set(150 + (1 - 2) * sp, 0.5 * sp, 0.3); ANCH.fluid.set(150 + 0.6, 0.95 * sp, 0.3); ANCH.amyloid.set(150 - 1.2, 0, 0.3);
    // camera (+ hallucination roll / fov wobble)
    const cam = val('cam', t, [0.3, 0.05, 9, 0, 0, 0]); const tgt = V3(cam[3], cam[4], cam[5]);
    C.position.set(tgt.x + cam[2] * Math.cos(cam[1]) * Math.sin(cam[0]), tgt.y + cam[2] * Math.sin(cam[1]), tgt.z + cam[2] * Math.cos(cam[1]) * Math.cos(cam[0]));
    C.up.set(Math.sin(0.06 * wp * Math.sin(t * 0.9)), 1, 0); C.fov = 30 + 2.5 * wp * Math.sin(t * 1.4); C.lookAt(tgt); C.updateProjectionMatrix();
    R.render(S, C);
    anchEls.forEach(e2 => { const a = ANCH[e2.dataset.anchor]; if (!a) return; const v = a.clone().project(C);
      e2.style.left = ((v.x + 1) / 2 * W).toFixed(1) + 'px'; e2.style.top = ((1 - v.y) / 2 * H).toFixed(1) + 'px'; });
    gctx.clearRect(0, 0, glow.width, glow.height); gctx.drawImage(cv, 0, 0, glow.width, glow.height);
    const op = val('glOp', t, 1); cv.style.opacity = op; glow.style.opacity = op * 0.9;
    drawHud(t);
    if (blinkEl) blinkEl.style.opacity = Math.min(1, Math.max(0, val('blink', t, 0))).toFixed(3);
  }
  window.addEventListener('hf-seek', e => draw(e.detail.time));
  draw(window.__hfThreeTime || 0);
}
if (document.getElementById('org-gl')) init(); else document.addEventListener('DOMContentLoaded', init);
})();
