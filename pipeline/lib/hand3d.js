// Holographic x-ray hands (character shot) + finger-joint cross-section (capsule, fluid, gas bubble). Time-driven (hf-seek).
// window.HND = { keys: {...} } must be set before this script.
(function () {
function init() {
  const W = 1080, H = 1920, GW = 810, GH = 1440;
  const cv = document.getElementById('org-gl'), glow = document.getElementById('org-glow'), gctx = glow.getContext('2d');
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(GW, GH, false); R.setClearColor(0x000000, 0);
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(30, W / H, 0.05, 300);
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const K = window.HND.keys;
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
  const holo = (c, r, op) => new THREE.ShaderMaterial({ vertexShader: holoVS, fragmentShader: holoFS, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, uniforms: { uCol: { value: new THREE.Color(c) }, uRim: { value: new THREE.Color(r) }, uOp: { value: op }, uT: { value: 0 } } });
  const dotTex = (() => { const c2 = document.createElement('canvas'); c2.width = c2.height = 64; const x = c2.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c2); })();
  S.add(new THREE.AmbientLight(0x8090b0, 1.2));
  const L1 = new THREE.DirectionalLight(0xffffff, 2.0); L1.position.set(3, 5, 8); S.add(L1);
  const L2 = new THREE.DirectionalLight(0x7fc8ff, 0.8); L2.position.set(-5, -2, 3); S.add(L2);
  const mats = [];
  const seg = (a, b, r, mat, cap = true) => { const d = b.clone().sub(a), l = d.length();
    const m = new THREE.Mesh(cap ? new THREE.CapsuleGeometry(r, Math.max(0.001, l), 6, 14) : new THREE.CylinderGeometry(r, r, l, 14), mat);
    m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return m; };

  // ---------- hands (local: wrist at origin, fingers +y, back of hand facing +z) ----------
  const boneMat = new THREE.MeshStandardMaterial({ color: 0xeadfcb, emissive: 0x403020, emissiveIntensity: 0.4, roughness: 0.5, transparent: true });
  // finger table: [x at MCP, MCP y, angle, lengths]
  const FING = [[0.36, 1.08, 0.12, [0.5, 0.3, 0.22]], [0.12, 1.14, 0.03, [0.56, 0.34, 0.24]], [-0.12, 1.1, -0.05, [0.52, 0.32, 0.23]], [-0.35, 1.0, -0.14, [0.42, 0.25, 0.2]]];
  function makeHand(side, skinCol, skinRim) {
    // side = -1 for a LEFT hand seen from the back (thumb to the viewer's right), +1 for a RIGHT hand
    const g = new THREE.Group(), sk = holo(skinCol, skinRim, 1); mats.push(sk);
    const sx = -side; // mirror so the thumb is on the correct side
    const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), sk); palm.scale.set(0.52, 0.6, 0.16); palm.position.set(0, 0.6, 0); g.add(palm);
    const wrist = seg(V3(0, -0.9, 0), V3(0, 0.15, 0), 0.34, sk, false); wrist.scale.set(1, 1, 0.55); g.add(wrist);
    const joints = [], movers = [];
    // carpals
    for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07 + 0.02 * hash(i), 12, 10), boneMat); m.position.set(((i % 4) - 1.5) * 0.14 * sx, 0.12 + Math.floor(i / 4) * 0.13, 0); g.add(m); }
    g.add(seg(V3(-0.12, -0.9, 0), V3(-0.12, 0.05, 0), 0.06, boneMat)); g.add(seg(V3(0.14, -0.9, 0), V3(0.14, 0.05, 0), 0.07, boneMat));
    FING.forEach((f, k) => {
      const [x0, y0, ang, L] = f, x = x0 * sx, dir = V3(-Math.sin(ang) * sx, Math.cos(ang), 0);
      const base = V3(x * 0.55, 0.32, 0), mcp = V3(x, y0, 0.02);
      g.add(seg(base, mcp, 0.05, boneMat));
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), boneMat); head.position.copy(mcp); g.add(head);
      const fg = new THREE.Group(); fg.position.copy(mcp); g.add(fg); movers.push({ fg, dir: dir.clone(), k });
      let p = V3(0, 0, 0);
      L.forEach((l, j) => { const q = p.clone().addScaledVector(dir, l); fg.add(seg(p.clone().addScaledVector(dir, 0.06), q.clone().addScaledVector(dir, -0.04), 0.042 - j * 0.006, boneMat));
        fg.add(seg(p, q, 0.105 - j * 0.012, sk)); p = q; });
      joints.push(mcp);
    });
    // thumb
    const tb = V3(0.3 * sx, 0.16, 0.05), tdir = V3(0.55 * sx, 0.83, 0.1).normalize();
    let p = tb.clone(); [0.42, 0.32, 0.24].forEach((l, j) => { const q = p.clone().addScaledVector(tdir, l); g.add(seg(p, q, 0.12 - j * 0.012, sk)); if (j > 0) g.add(seg(p.clone().addScaledVector(tdir, 0.05), q.clone().addScaledVector(tdir, -0.04), 0.045, boneMat)); p = q; });
    // knuckle rings (for highlight / check)
    const rings = joints.map(j => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.018, 8, 40), new THREE.MeshBasicMaterial({ color: 0x5dffa8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
      r.position.copy(j).add(V3(0, 0, 0.12)); g.add(r); return r; });
    S.add(g); return { g, sk, movers, joints, rings };
  }
  const HL = makeHand(-1, 0x8a3a20, 0xffb08a), HR = makeHand(1, 0x1d4f6e, 0x7fe3ff);
  HL.g.position.set(-1.0, -0.9, 0); HL.g.rotation.z = 0.05; HR.g.position.set(1.0, -0.9, 0); HR.g.rotation.z = -0.05;
  const flashRing = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.16, 48), new THREE.MeshBasicMaterial({ color: 0xffc24b, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  S.add(flashRing);

  // ---------- joint cross-section (separate set at x=40) ----------
  const JX = V3(40, 0, 0), J = new THREE.Group(); J.position.copy(JX); S.add(J);
  const jBone = new THREE.MeshStandardMaterial({ color: 0xeadfcb, emissive: 0x3a2a18, emissiveIntensity: 0.35, roughness: 0.55 });
  const cart = new THREE.MeshStandardMaterial({ color: 0xcfefff, emissive: 0x2a6a8a, emissiveIntensity: 0.5, roughness: 0.3, transparent: true, opacity: 0.9 });
  const meta = new THREE.Group(); J.add(meta);
  const mshaft = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 2.4, 32), jBone); mshaft.position.y = -1.45; meta.add(mshaft);
  const mh = new THREE.Mesh(new THREE.SphereGeometry(0.42, 40, 28), jBone); mh.position.y = -0.3; meta.add(mh);
  const mc = new THREE.Mesh(new THREE.SphereGeometry(0.44, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.42), cart); mc.position.y = -0.3; meta.add(mc);
  const prox = new THREE.Group(); J.add(prox);
  const prof = [[0.0, 0.16], [0.18, 0.15], [0.3, 0.1], [0.38, 0.0], [0.4, 0.12], [0.34, 0.45], [0.3, 2.6]].map(([r, y]) => new THREE.Vector2(r, y));
  prox.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 40), jBone));
  const pc = new THREE.Mesh(new THREE.LatheGeometry([[0.0, 0.12], [0.18, 0.11], [0.3, 0.06], [0.39, -0.03]].map(([r, y]) => new THREE.Vector2(r, y)), 40), cart); prox.add(pc);
  const capM = holo(0x2a6b8a, 0x8fe9ff, 1), fluM = holo(0x1a5fa0, 0x6fc8ff, 0.9); mats.push(capM, fluM);
  const capsule = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), capM); J.add(capsule);
  const fluid = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), fluM); J.add(fluid);
  const ligs = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 10), new THREE.MeshBasicMaterial({ color: 0xffb3c4, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); J.add(m); return { m, s }; });
  const bubMat = new THREE.MeshStandardMaterial({ color: 0xe6fbff, emissive: 0x7fe3ff, emissiveIntensity: 0.9, roughness: 0.1, metalness: 0.2, transparent: true });
  const bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 24), bubMat); J.add(bubble);
  const NG = 70, gG = new THREE.BufferGeometry(); gG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NG * 3), 3));
  const gas = new THREE.Points(gG, new THREE.PointsMaterial({ map: dotTex, color: 0xbff4ff, size: 0.07, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); J.add(gas);
  const shock = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), new THREE.MeshBasicMaterial({ color: 0xbff4ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); J.add(m); return m; });
  const arrows = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.3, 20), new THREE.MeshBasicMaterial({ color: 0xffc24b, transparent: true, opacity: 0 })); J.add(m); return { m, s }; });

  const ANCH = { lhand: V3(), rhand: V3(), lknuck: V3(), capsule: V3(), fluid: V3(), bubble: V3() };
  const anchEls = Array.from(document.querySelectorAll('[data-anchor]'));
  function draw(t) {
    mats.forEach(m => m.uniforms.uT.value = t);
    HL.g.updateMatrixWorld(); HR.g.updateMatrixWorld();
    // hands
    const crack = val('crackL', t, 0), lglow = val('lGlow', t, 0), hOn = val('hands', t, 1);
    HL.movers.forEach(m => { const amt = m.k === 0 ? crack : 0; m.fg.position.copy(HL.joints[m.k]).addScaledVector(m.dir, 0.07 * amt); });
    HL.sk.uniforms.uOp.value = hOn * (1 + 0.6 * lglow); HR.sk.uniforms.uOp.value = hOn * (1 - 0.25 * lglow);
    boneMat.opacity = hOn; HL.g.visible = HR.g.visible = hOn > 0.01;
    const red = val('redJ', t, 0), chk = val('check', t, 0);
    [HL, HR].forEach((h, hi) => h.rings.forEach((r, i) => { const c0 = Math.max(0, Math.min(1, (chk - hi * 0.25 - i * 0.08) / 0.4));
      const on = Math.max(red, c0); r.material.opacity = on * (0.6 + 0.4 * Math.sin(t * 6 + i)); r.material.color.setHex(red > c0 ? 0xff4b5e : 0x5dffa8); r.scale.setScalar(1 + 0.4 * (1 - c0) * (chk > 0 ? 1 : 0)); }));
    const fr = val('pop', t, 0); flashRing.position.copy(HL.joints[0]).applyMatrix4(HL.g.matrixWorld).add(V3(0, 0, 0.2));
    flashRing.material.opacity = Math.sin(Math.PI * Math.min(1, fr)) * 0.7; flashRing.scale.setScalar(0.6 + fr * 1.8); flashRing.quaternion.copy(C.quaternion);
    // joint
    const pull = val('pull', t, 0), capOn = val('cap', t, 0), fluOn = val('flu', t, 0), bub = val('bub', t, 0), diss = val('diss', t, 0);
    const gap = 0.02 + 0.32 * pull;
    prox.position.y = gap - 0.02 + 0.0 * pull;
    capsule.scale.set(0.66, 0.78 + 0.22 * pull, 0.66); capsule.position.y = gap * 0.45; capM.uniforms.uOp.value = capOn;
    fluid.scale.set(0.5, 0.2 + 0.18 * pull, 0.5); fluid.position.y = -0.12 + gap * 0.55; fluM.uniforms.uOp.value = fluOn * (0.8 + 0.3 * pull);
    ligs.forEach(({ m, s }) => { const a = V3(0.43 * s, -0.4, 0), b = V3(0.39 * s, gap + 0.35, 0), d = b.clone().sub(a); m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(1, d.length(), 1 - 0.3 * pull); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); m.material.opacity = 0.55 * capOn; });
    const bc = V3(0, -0.02 + gap * 0.55, 0.0), br = 0.2 * Math.max(0, bub) * (1 - diss);
    bubble.position.copy(bc); bubble.scale.setScalar(Math.max(0.001, br)); bubble.visible = br > 0.003; bubMat.opacity = 0.95;
    const ga = gG.attributes.position.array;
    for (let i = 0; i < NG; i++) { const a = hash(i) * 6.283, e = (hash(i + 3) - 0.5) * 2, r = 0.06 + diss * (0.15 + 0.3 * hash(i + 7));
      ga[i * 3] = bc.x + Math.cos(a) * r * Math.sqrt(1 - e * e * 0.5); ga[i * 3 + 1] = bc.y + e * r * 0.5; ga[i * 3 + 2] = bc.z + Math.sin(a) * r; }
    gG.attributes.position.needsUpdate = true; gas.material.opacity = Math.sin(Math.PI * Math.min(1, diss)) * 0.9;
    const sh = val('shock', t, 0);
    shock.forEach((m, i) => { const u = sh - i * 0.15; m.position.copy(bc); m.quaternion.copy(C.quaternion); m.scale.setScalar(0.1 + 1.1 * Math.max(0, u)); m.material.opacity = u > 0 && u < 1 ? (1 - u) * 0.8 : 0; });
    const ar = val('arrows', t, 0);
    arrows.forEach(({ m, s }) => { m.position.set(0, s > 0 ? 0.95 + 0.25 * pull : -1.5 - 0.1 * pull, 0.5); m.rotation.z = s > 0 ? 0 : Math.PI; m.material.opacity = ar; m.scale.setScalar(1 + 0.15 * Math.sin(t * 8)); });
    // anchors
    HL.g.updateMatrixWorld(); HR.g.updateMatrixWorld();
    ANCH.lhand.set(0, 2.1, 0).applyMatrix4(HL.g.matrixWorld); ANCH.rhand.set(0, 2.1, 0).applyMatrix4(HR.g.matrixWorld);
    ANCH.lknuck.copy(HL.joints[0]).applyMatrix4(HL.g.matrixWorld);
    ANCH.capsule.set(0.66, 0.5 + gap * 0.45, 0).add(JX); ANCH.fluid.set(-0.4, -0.05 + gap * 0.5, 0.2).add(JX); ANCH.bubble.copy(bc).add(JX).add(V3(0.1, 0.12, 0));
    // camera
    const cam = val('cam', t, [0, 0.08, 12, 0, 0.2, 0]);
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
