// Holographic 3D heart with its electrical system, for Mind Scope Shorts. Driven only by time (hf-seek).
// window.HEART = { keys: {prop: [[t, v, ease?], ...]}, restarts: [t0, ...] } must be set before this script.
(function () {
function init() {
  const W = 1080, H = 1920, GW = 810, GH = 1440;
  const cv = document.getElementById('org-gl'), glow = document.getElementById('org-glow'), gctx = glow.getContext('2d');
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(GW, GH, false); R.setClearColor(0x000000, 0);
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(30, W / H, 0.1, 200);
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const K = window.HEART.keys, RESTARTS = window.HEART.restarts || [0];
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
  const bump = (x, a, b) => (x <= a || x >= b) ? 0 : Math.sin(Math.PI * (x - a) / (b - a));

  // ---------- materials ----------
  const holoVS = `varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal);
    vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }`;
  const holoFS = `uniform vec3 uCol; uniform vec3 uRim; uniform float uOp; uniform float uT; uniform float uFlash;
    varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){ float f = 1.0-abs(dot(normalize(vN),normalize(vV))); float rim = pow(f,2.0);
      float scan = 0.85+0.15*sin(vW.y*24.0 - uT*3.0);
      vec3 c = uCol*(0.22+uFlash*0.9) + uRim*rim*1.2; float a = (0.10 + rim*0.85 + uFlash*0.25)*uOp*scan;
      gl_FragColor = vec4(c*scan, a); }`;
  function holo(col, rim, op) {
    return new THREE.ShaderMaterial({ vertexShader: holoVS, fragmentShader: holoFS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uCol: { value: new THREE.Color(col) }, uRim: { value: new THREE.Color(rim) }, uOp: { value: op }, uT: { value: 0 }, uFlash: { value: 0 } } });
  }
  const LIVE = { col: new THREE.Color(0xb3243f), rim: new THREE.Color(0xff7d96) }, DEAD = { col: new THREE.Color(0x2a3442), rim: new THREE.Color(0x7d8ea3) };
  const muscle = holo(0xb3243f, 0xff7d96, 1), atrium = holo(0xb3243f, 0xff9db0, 0.85), vessel = holo(0x9c1f36, 0xff8a9e, 0.9), vein = holo(0x2a4f9c, 0x8fb4ff, 0.8);
  const condVS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
  const condFS = `uniform float uHead; uniform float uAmp; uniform float uBase; uniform vec3 uCol; varying vec2 vUv;
    void main(){ float d = vUv.x - uHead; float pulse = exp(-d*d*180.0); float trail = (d < 0.0 ? exp(d*5.0) : 0.0)*0.35;
      float b = uBase + uAmp*(pulse*1.6 + trail); gl_FragColor = vec4(uCol*b, clamp(b,0.0,1.0)); }`;
  function condMat() {
    return new THREE.ShaderMaterial({ vertexShader: condVS, fragmentShader: condFS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uHead: { value: -1 }, uAmp: { value: 0 }, uBase: { value: 0.12 }, uCol: { value: new THREE.Color(0xffe27a) } } });
  }
  S.add(new THREE.AmbientLight(0x6a86a8, 1.2));

  // ---------- anatomy ----------
  const heart = new THREE.Group(); S.add(heart);
  const vent = new THREE.Group(), atria = new THREE.Group(); heart.add(vent, atria);
  function ell(sx, sy, sz, x, y, z, rz, mat, parent) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 56, 40), mat); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.rotation.z = rz || 0; (parent || heart).add(m); return m;
  }
  // ventricles: one heart-shaped lathe body (wide base, pointed apex tilted to the viewer's right) + a soft right-ventricle bulge
  const prof = [[0.001, -2.45], [0.32, -2.25], [0.75, -1.75], [1.12, -1.05], [1.36, -0.3], [1.42, 0.25], [1.28, 0.72], [0.88, 1.02], [0.001, 1.08]];
  const LV = new THREE.Mesh(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 64), muscle);
  LV.scale.set(1.08, 1, 0.86); LV.rotation.z = 0.36; LV.position.set(0.15, -0.35, 0); vent.add(LV);
  const RV = ell(0.95, 1.25, 0.7, -0.55, -0.35, 0.45, 0.25, atrium, vent);
  const RA = ell(0.82, 0.9, 0.82, -1.08, 0.85, 0.12, 0.1, atrium, atria);
  const LA = ell(0.78, 0.68, 0.78, 0.7, 0.95, -0.58, -0.1, atrium, atria);
  function tube(pts, r, mat, parent) { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V3(...p))), 64, r, 20), mat); (parent || heart).add(m); return m; }
  tube([[0.15, 0.5, 0], [0.22, 1.5, 0.1], [0.1, 2.45, 0.05], [-0.4, 2.75, -0.25], [-0.75, 2.2, -0.75], [-0.8, 0.8, -1.0], [-0.8, -0.6, -1.05]], 0.34, vessel);
  tube([[-0.2, 0.6, 0.6], [-0.15, 1.5, 0.62], [0.05, 2.05, 0.45], [0.75, 2.15, 0.2]], 0.29, vein);
  tube([[0.05, 2.05, 0.45], [-0.55, 2.2, 0.35]], 0.2, vein);
  tube([[-1.15, 1.3, 0.1], [-1.15, 2.2, 0.1], [-1.15, 3.0, 0.1]], 0.26, vein);
  tube([[-1.05, 0.2, -0.05], [-1.05, -0.6, -0.15], [-1.05, -1.3, -0.25]], 0.26, vein);
  for (const [a, b] of [[[0.45, 2.55, 0.0], [0.55, 3.4, 0.0]], [[0.05, 2.7, -0.1], [0.05, 3.5, -0.1]], [[-0.35, 2.75, -0.25], [-0.45, 3.5, -0.3]]]) tube([a, b], 0.13, vessel);
  // coronary arteries on the surface
  const coroMat = new THREE.MeshBasicMaterial({ color: 0xff4d6d, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false });
  tube([[-0.05, 0.55, 1.05], [-0.05, -0.3, 1.25], [0.25, -1.2, 1.0], [0.6, -1.9, 0.6]], 0.025, coroMat, vent);
  tube([[-0.05, 0.55, 1.05], [0.55, 0.45, 0.95], [1.25, -0.2, 0.6], [1.45, -0.9, 0.1]], 0.022, coroMat, vent);
  tube([[-0.6, 0.45, 0.95], [-1.15, -0.2, 0.75], [-1.2, -0.9, 0.4]], 0.022, coroMat, vent);

  // ---------- electrical system ----------
  const SA = V3(-1.05, 1.45, 0.62), AV = V3(-0.25, 0.48, 0.42), HIS = V3(-0.05, 0.05, 0.46);
  const cond = [];
  function cpath(pts, r, t0, dur, group) {
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, r, 8), condMat()); heart.add(m);
    cond.push({ m, t0, dur, group }); return m;
  }
  cpath([SA, V3(-0.75, 1.05, 0.68), V3(-0.45, 0.7, 0.58), AV], 0.04, 0.0, 0.09, 'atr');
  cpath([SA, V3(-0.4, 1.35, 0.2), V3(0.3, 1.2, -0.3), V3(0.8, 1.0, -0.4)], 0.03, 0.0, 0.1, 'atr');
  cpath([AV, HIS], 0.05, 0.16, 0.04, 'his');
  cpath([HIS, V3(0.25, -0.6, 0.5), V3(0.6, -1.4, 0.35), V3(0.85, -2.05, 0.1)], 0.045, 0.2, 0.07, 'lb');
  cpath([HIS, V3(-0.35, -0.7, 0.75), V3(-0.3, -1.4, 0.6), V3(0.1, -1.95, 0.4)], 0.045, 0.2, 0.07, 'rb');
  for (let i = 0; i < 12; i++) { // Purkinje fibres fanning up the ventricle walls
    const side = i % 2 ? 1 : -1, a = hash(i) * 1.2, h = 0.6 + hash(i + 7) * 1.4;
    const start = side > 0 ? V3(0.85, -2.05, 0.1) : V3(0.1, -1.95, 0.4);
    const pts = [start];
    for (let j = 1; j <= 4; j++) {
      const u = j / 4, ang = (side > 0 ? 0.2 : 1.9) + (a - 0.6) * 1.6 * u;
      pts.push(V3(start.x + Math.cos(ang) * 0.75 * u * (side > 0 ? 1 : -0.9) + (side > 0 ? -0.15 : 0.1) * u, start.y + h * u * 0.9, start.z + Math.sin(ang) * 0.55 * u));
    }
    cpath(pts, 0.022, 0.26, 0.07, 'pk');
  }
  const saGlow = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff2a8, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
  saGlow.position.copy(SA); heart.add(saGlow);

  // ---------- VF sparks ----------
  const NS = 520, sg = new THREE.BufferGeometry(), sp = new Float32Array(NS * 3), sph = new Float32Array(NS), sfr = new Float32Array(NS);
  vent.updateMatrixWorld(true);
  const rAt = y => { for (let k = 1; k < prof.length; k++) if (y <= prof[k][1]) { const a = prof[k - 1], b = prof[k]; return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); } return 0; };
  for (let i = 0; i < NS; i++) {
    const y = -2.3 + hash(i + 9) * 2.9, th = hash(i + 3) * 6.283, r = rAt(y) * 1.02;
    const v = LV.localToWorld(V3(r * Math.cos(th), y, r * Math.sin(th))); vent.worldToLocal(v);
    sp.set([v.x, v.y, v.z], i * 3); sph[i] = hash(i + 17) * 6.283; sfr[i] = 9 + hash(i + 29) * 22;
  }
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('ph', new THREE.BufferAttribute(sph, 1)); sg.setAttribute('fr', new THREE.BufferAttribute(sfr, 1));
  const sparkMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uAmp: { value: 0 } },
    vertexShader: `attribute float ph; attribute float fr; uniform float uT; varying float vA;
      void main(){ vA = pow(max(0.0, sin(uT*fr + ph)), 10.0); vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = (10.0 + 26.0*vA) * (8.0 / -mv.z); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform float uAmp; varying float vA; void main(){ vec2 c = gl_PointCoord-0.5; float d = 1.0-smoothstep(0.0,0.5,length(c));
      gl_FragColor = vec4(vec3(1.0,0.9,0.5)*d, d*vA*uAmp); }` });
  vent.add(new THREE.Points(sg, sparkMat));

  // ---------- drawing ----------
  const ANCH = { sa: SA, lv: V3(0.9, -0.9, 0.6), vent: V3(0.2, -1.1, 0.9), av: AV, heart: V3(-0.2, -0.2, 1.1) };
  function lastRestart(t) { let r = -1e9; for (const x of RESTARTS) if (x <= t) r = Math.max(r, x); return r; }
  function draw(t) {
    const beat = val('beat', t, 0), vf = val('vf', t, 0), dead = val('dead', t, 0), cpr = val('cpr', t, 0), jolt = val('jolt', t, 0), flash = val('flash', t, 0);
    const P = 0.8, t0 = lastRestart(t), ph = t0 > -1e8 ? ((t - t0) % P + P) % P : 9;
    // colours: live red <-> dead grey-blue
    for (const m of [muscle, atrium, vessel]) {
      m.uniforms.uCol.value.copy(LIVE.col).lerp(DEAD.col, dead); m.uniforms.uRim.value.copy(LIVE.rim).lerp(DEAD.rim, dead);
      m.uniforms.uT.value = t; m.uniforms.uFlash.value = flash;
    }
    muscle.uniforms.uOp.value = 1 - 0.35 * dead; atrium.uniforms.uOp.value = 0.85 - 0.3 * dead; vessel.uniforms.uOp.value = 0.9 - 0.3 * dead;
    vein.uniforms.uT.value = t;
    // conduction wave
    const pkFlash = beat * Math.exp(-Math.pow((ph - 0.3) / 0.06, 2));
    cond.forEach((c, i) => {
      const u = c.m.material.uniforms;
      let head = (ph - c.t0) / c.dur;
      let amp = beat;
      if (vf > 0.01) { // chaotic: fragments light up at random
        const k = Math.floor(t * 14 + i * 3.1); const hv = hash(k + i * 17);
        head = hv * 1.2; amp = Math.max(amp, vf * (hash(k + 5) > 0.45 ? 0.9 : 0.15));
      }
      u.uHead.value = head; u.uAmp.value = amp * (1 - dead); u.uBase.value = 0.1 + 0.25 * beat + 0.15 * vf - 0.08 * dead;
    });
    saGlow.material.opacity = (0.25 + 0.75 * beat * Math.exp(-ph / 0.07) + 0.3 * val('saHi', t, 0)) * (1 - dead * 0.8);
    saGlow.scale.setScalar(1 + 1.5 * beat * Math.exp(-ph / 0.07) + val('saHi', t, 0));
    sparkMat.uniforms.uT.value = t; sparkMat.uniforms.uAmp.value = vf;
    // motion: beat squeeze, VF quiver, CPR compressions, shock jolt
    const sqA = beat * 0.05 * bump(ph, 0.04, 0.18), sqV = beat * 0.075 * bump(ph, 0.22, 0.48);
    const q = vf * 0.018 * (Math.sin(t * 41) + Math.sin(t * 67 + 1.3)) / 2;
    const cp = cpr * 0.11 * Math.max(0, Math.sin(t * 2 * Math.PI / 0.545));
    atria.scale.setScalar(1 - sqA);
    vent.scale.set(1 - sqV + q - cp * 0.6, 1 - sqV * 0.7 - q - cp, 1 - sqV + q);
    muscle.uniforms.uFlash.value = flash + pkFlash * 0.35;
    heart.scale.setScalar(1 + jolt * 0.06);
    const cam = val('cam', t, [0.35, 0.05, 15, 0, 0, 0]);
    const sh = val('shake', t, 0) + jolt * 0.8, sx = sh * 0.09 * Math.sin(t * 91), sy = sh * 0.09 * Math.cos(t * 77);
    const tgt = V3(cam[3] + sx, cam[4] + sy, cam[5]);
    C.position.set(tgt.x + cam[2] * Math.cos(cam[1]) * Math.sin(cam[0]), tgt.y + cam[2] * Math.sin(cam[1]), tgt.z + cam[2] * Math.cos(cam[1]) * Math.cos(cam[0]));
    C.lookAt(tgt); C.updateProjectionMatrix();
    heart.rotation.y = val('spin', t, 0);
    R.render(S, C);
    heart.updateMatrixWorld(true);
    document.querySelectorAll('[data-anchor]').forEach(el => {
      const a = ANCH[el.dataset.anchor]; if (!a) return;
      const v = heart.localToWorld(a.clone()); v.project(C);
      el.style.left = ((v.x + 1) / 2 * W).toFixed(1) + 'px'; el.style.top = ((1 - v.y) / 2 * H).toFixed(1) + 'px';
    });
    gctx.clearRect(0, 0, glow.width, glow.height); gctx.drawImage(cv, 0, 0, glow.width, glow.height);
    const op = val('glOp', t, 1); cv.style.opacity = op; glow.style.opacity = op * 0.9;
  }
  window.addEventListener('hf-seek', e => draw(e.detail.time));
  window.__orgDraw = draw;
  draw(window.__hfThreeTime || 0);
}
if (document.getElementById('org-gl')) init(); else document.addEventListener('DOMContentLoaded', init);
})();
