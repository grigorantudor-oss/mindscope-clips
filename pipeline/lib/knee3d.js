// Holographic 3D knee for Mind Scope Shorts. Driven only by time (hf-seek), fully deterministic.
// window.KNEE = { keys: {prop: [[t, value, ease?], ...]}, colors: {...} } is set before this script.
(function () {
function init() {
  const W = 1080, H = 1920;
  const cv = document.getElementById('knee-gl');
  const glow = document.getElementById('knee-glow');
  const gctx = glow.getContext('2d');
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(W, H, false); R.setClearColor(0x000000, 0);
  const S = new THREE.Scene();
  const C = new THREE.PerspectiveCamera(30, W / H, 0.1, 200);
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const K = window.KNEE.keys;

  // ---------- keyframe evaluation ----------
  const ease = {
    s: x => x * x * (3 - 2 * x),
    o: x => 1 - Math.pow(1 - x, 3),
    i: x => x * x * x,
    l: x => x,
    b: x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
    h: x => (x < 1 ? 0 : 1),
  };
  function val(p, t, d) {
    const k = K[p]; if (!k || !k.length) return d;
    if (t <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) {
      if (t <= k[i][0]) {
        const a = k[i - 1], b = k[i], f = (ease[b[2] || 's'])((t - a[0]) / Math.max(1e-6, b[0] - a[0]));
        if (Array.isArray(a[1])) return a[1].map((v, j) => v + (b[1][j] - v) * f);
        return a[1] + (b[1] - a[1]) * f;
      }
    }
    return k[k.length - 1][1];
  }
  const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // ---------- materials ----------
  const holoVS = `varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal);
    vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }`;
  const holoFS = `uniform vec3 uCol; uniform vec3 uRim; uniform float uOp; uniform float uT; uniform float uScan;
    varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){ float f = 1.0-abs(dot(normalize(vN),normalize(vV))); float rim = pow(f,2.2);
      float scan = 0.82+0.18*sin(vW.y*26.0 - uT*3.0); float band = smoothstep(0.0,0.02,fract(vW.y*0.9-uT*0.25))*0.0;
      vec3 c = uCol*0.22 + uRim*rim*1.25; float a = (0.10 + rim*0.85)*uOp*mix(1.0,scan,uScan);
      gl_FragColor = vec4(c*mix(1.0,scan,uScan), a); }`;
  function holo(col, rim, op) {
    return new THREE.ShaderMaterial({ vertexShader: holoVS, fragmentShader: holoFS, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, side: THREE.FrontSide,
      uniforms: { uCol: { value: new THREE.Color(col) }, uRim: { value: new THREE.Color(rim) }, uOp: { value: op }, uT: { value: 0 }, uScan: { value: 1 } } });
  }
  const boneMat = holo(0x2a8fbf, 0x8fe6ff, 1.0);
  const patMat = holo(0x2a8fbf, 0x8fe6ff, 0.8);
  const menMat = holo(0x9aa7b5, 0xe8f4ff, 0.55);
  const tunMat = holo(0xff9a2e, 0xffd27a, 0.0);
  const ligMat = new THREE.MeshStandardMaterial({ color: 0xff6a3d, emissive: 0xff3b1e, emissiveIntensity: 0.55, roughness: 0.45, metalness: 0.05 });
  const pclMat = new THREE.MeshStandardMaterial({ color: 0x9fb4c8, emissive: 0x30485e, emissiveIntensity: 0.4, roughness: 0.6, transparent: true, opacity: 0.55 });
  const graftMat = new THREE.MeshStandardMaterial({ color: 0xfff0e0, emissive: 0xffb28a, emissiveIntensity: 0.35, roughness: 0.5 });
  const screwMat = new THREE.MeshStandardMaterial({ color: 0xd7e3ee, emissive: 0x7aa6c4, emissiveIntensity: 0.35, metalness: 0.85, roughness: 0.28 });
  const drillMat = new THREE.MeshStandardMaterial({ color: 0xe8eef5, emissive: 0x9fd8ff, emissiveIntensity: 0.25, metalness: 0.9, roughness: 0.22 });
  const scopeMat = new THREE.MeshStandardMaterial({ color: 0xcfd8e2, emissive: 0x6c8aa3, emissiveIntensity: 0.3, metalness: 0.8, roughness: 0.3 });
  S.add(new THREE.AmbientLight(0x6a86a8, 1.4));
  const L1 = new THREE.DirectionalLight(0xffffff, 2.4); L1.position.set(4, 6, 8); S.add(L1);
  const L2 = new THREE.DirectionalLight(0x5fc8ff, 1.6); L2.position.set(-6, -2, -4); S.add(L2);

  // ---------- bones ----------
  const knee = new THREE.Group(); S.add(knee);
  function lathe(pts, mat) { return new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), 48), mat); }
  const femur = new THREE.Group(); knee.add(femur);
  femur.add(lathe([[0.001, 9], [0.52, 9], [0.5, 6], [0.5, 3.2], [0.62, 2.0], [0.88, 1.25], [1.02, 0.95], [0.001, 0.9]], boneMat));
  for (const sx of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), boneMat);
    c.scale.set(0.56, 0.62, 0.9); c.position.set(sx * 0.56, 0.62, -0.02); femur.add(c);
  }
  const patella = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), patMat);
  patella.scale.set(0.5, 0.62, 0.22); patella.position.set(0, 0.95, 1.1); knee.add(patella);
  const tibia = new THREE.Group(); knee.add(tibia);
  const plateau = lathe([[0.001, -0.08], [1.08, -0.1], [1.12, -0.3], [1.0, -0.6], [0.001, -0.62]], boneMat);
  plateau.scale.set(1.12, 1, 0.82); tibia.add(plateau);
  tibia.add(lathe([[0.001, -0.5], [0.95, -0.55], [0.78, -1.3], [0.55, -2.4], [0.5, -6], [0.5, -9], [0.001, -9]], boneMat));
  const tub = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), boneMat); tub.scale.set(0.32, 0.5, 0.25); tub.position.set(0, -1.15, 0.72); tibia.add(tub);
  const fib = lathe([[0.001, -0.75], [0.3, -0.8], [0.24, -1.3], [0.2, -9], [0.001, -9]], boneMat); fib.position.set(1.15, 0, -0.42); tibia.add(fib);
  for (const sx of [-1, 1]) { // menisci (C-shaped)
    const m = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.09, 12, 40, Math.PI * 1.55), menMat);
    m.rotation.x = Math.PI / 2; m.rotation.z = sx > 0 ? Math.PI * 0.95 : -Math.PI * 0.5; m.position.set(sx * 0.58, -0.06, 0.0); m.scale.set(1, 1.15, 1); tibia.add(m);
  }

  // ---------- ligaments ----------
  const T = V3(-0.08, -0.12, 0.38), F = V3(0.32, 0.6, -0.4); // ACL footprints (tibia front-centre -> femur back-lateral)
  const DIR = F.clone().sub(T).normalize();
  const side = V3(1, 0, 0).cross(DIR).normalize(), side2 = DIR.clone().cross(side).normalize();
  const aclGroup = new THREE.Group(); knee.add(aclGroup);
  const NF = 22, fibers = [];
  for (let i = 0; i < NF; i++) {
    const ang = (i / NF) * Math.PI * 2, rr = 0.03 + 0.055 * hash(i + 3);
    fibers.push({ ang, rr, a: null, b: null, ma: new THREE.Mesh(new THREE.BufferGeometry(), ligMat), mb: new THREE.Mesh(new THREE.BufferGeometry(), ligMat) });
    aclGroup.add(fibers[i].ma, fibers[i].mb);
  }
  const pcl = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0.02, -0.22, -0.62), V3(-0.05, 0.2, -0.3), V3(-0.28, 0.66, 0.08)]), 20, 0.12, 10), pclMat);
  knee.add(pcl);
  function fiberPts(fb, tw, slide, tear, shrink, k) {
    // fibre runs T -> F with a twist; slide = tibia forward offset applied at the tibial end
    const pts = [];
    for (let j = 0; j <= 10; j++) {
      const u = j / 10, a = fb.ang + u * tw;
      const off = side.clone().multiplyScalar(Math.cos(a) * fb.rr).add(side2.clone().multiplyScalar(Math.sin(a) * fb.rr * 0.8));
      const p = T.clone().lerp(F, u).add(off); p.z += slide * (1 - u);
      pts.push(p);
    }
    return pts;
  }
  function tube(pts, r) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.max(4, pts.length * 2), r, 6); }
  function updateACL(t) {
    const tear = val('tear', t, 0), shrink = val('shrink', t, 0), slide = val('slide', t, 0), show = val('acl', t, 1);
    aclGroup.visible = show > 0.01;
    ligMat.emissiveIntensity = 0.45 + val('aclGlow', t, 0) * 1.3;
    ligMat.opacity = show; ligMat.transparent = show < 0.99;
    for (let i = 0; i < NF; i++) {
      const fb = fibers[i], pts = fiberPts(fb, 1.1, slide, tear, shrink);
      const cut = 0.45 + 0.18 * (hash(i + 11) - 0.5); // ragged tear point per fibre
      const gap = tear * (0.1 + 0.12 * hash(i + 21)) + shrink * 0.28;
      const A = [], B = [];
      for (let j = 0; j <= 10; j++) {
        const u = j / 10; if (u <= cut - gap) A.push(pts[j]); else if (u >= cut + gap) B.push(pts[j]);
      }
      const curl = tear * 0.32 + shrink * 0.12;
      if (tear < 0.001 && shrink < 0.001) { A.length = 0; pts.forEach(p => A.push(p)); B.length = 0; }
      else {
        const cA = T.clone().lerp(F, Math.max(0.05, cut - gap)), cB = T.clone().lerp(F, Math.min(0.95, cut + gap));
        const wob = V3(hash(i) - 0.5, hash(i + 1) - 0.5, hash(i + 2) - 0.5).multiplyScalar(curl);
        A.push(cA.clone().add(wob)); B.unshift(cB.clone().sub(wob));
      }
      fb.ma.geometry.dispose(); fb.mb.geometry.dispose();
      fb.ma.geometry = A.length > 1 ? tube(A, 0.024) : new THREE.BufferGeometry();
      fb.mb.geometry = B.length > 1 ? tube(B, 0.024) : new THREE.BufferGeometry();
    }
    tibia.position.z = slide; tibia.position.y = 0;
  }

  // ---------- surgery parts ----------
  const E = T.clone().addScaledVector(DIR, -0.95), F2 = F.clone().addScaledVector(DIR, 0.75);
  function along(a, b, r, mat, seg) {
    const len = a.distanceTo(b), g = new THREE.CylinderGeometry(r, r, 1, seg || 24, 1, true);
    const m = new THREE.Mesh(g, mat); m.userData = { a: a.clone(), b: b.clone(), len }; return m;
  }
  function place(m, a, b) {
    const len = Math.max(1e-4, a.distanceTo(b)); m.scale.set(1, len, 1);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(V3(0, 1, 0), b.clone().sub(a).normalize());
  }
  const tunnel = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1, 28, 1, true), tunMat); knee.add(tunnel);
  const drill = new THREE.Group(); knee.add(drill);
  const bit = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 3.2, 24), drillMat); bit.position.y = -1.6; drill.add(bit);
  const flute = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => V3(Math.cos(i * 0.9) * 0.14, -i * 0.05, Math.sin(i * 0.9) * 0.14))), 120, 0.03, 6), drillMat);
  drill.add(flute);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.25, 24), drillMat); tip.position.y = 0.12; drill.add(tip);
  const graftG = new THREE.Group(); knee.add(graftG);
  const graftStrands = [];
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.BufferGeometry(), graftMat); graftG.add(m); graftStrands.push(m); }
  const screws = [];
  for (const at of [T.clone().addScaledVector(DIR, -0.5), F.clone().addScaledVector(DIR, 0.42)]) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.55, 24), screwMat));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 30 }, (_, i) => V3(Math.cos(i * 1.2) * 0.145, -0.26 + i * 0.018, Math.sin(i * 1.2) * 0.145))), 90, 0.028, 6), screwMat));
    g.userData.at = at; knee.add(g); screws.push(g);
  }
  const scope = new THREE.Group(); knee.add(scope);
  const SC0 = V3(-2.2, -0.9, 3.2), SC1 = V3(-0.35, -0.02, 0.55);
  const sTube = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 5, 20), scopeMat); sTube.position.y = 2.5; scope.add(sTube);
  const sLight = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), new THREE.MeshBasicMaterial({ color: 0xbff4ff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending }));
  scope.add(sLight);

  // ---------- particles: joint fluid, clot, debris ----------
  function pts(n, col, size) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const m = new THREE.PointsMaterial({ color: col, size, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    const p = new THREE.Points(g, m); knee.add(p); return p;
  }
  const fluid = pts(420, 0x5fd0ff, 0.07), clot = pts(160, 0xff3b4e, 0.1), debris = pts(90, 0xffd27a, 0.08);
  const mid = T.clone().lerp(F, 0.45);
  function updateParticles(t) {
    const fa = val('fluid', t, 0), ca = val('clot', t, 0), cd = val('clotGather', t, 0), da = val('debris', t, 0);
    fluid.material.opacity = fa * 0.85; clot.material.opacity = ca; debris.material.opacity = da;
    let a = fluid.geometry.attributes.position.array;
    for (let i = 0; i < 420; i++) {
      const r = 0.25 + 1.0 * hash(i), th = hash(i + 500) * 6.283 + t * (0.15 + 0.3 * hash(i + 9)), ph = hash(i + 900) * 3.14;
      a[i * 3] = mid.x + r * Math.sin(ph) * Math.cos(th) * 1.2; a[i * 3 + 1] = mid.y + r * Math.cos(ph) * 0.7 + 0.08 * Math.sin(t * 1.3 + i);
      a[i * 3 + 2] = mid.z + r * Math.sin(ph) * Math.sin(th);
    }
    fluid.geometry.attributes.position.needsUpdate = true;
    a = clot.geometry.attributes.position.array;
    for (let i = 0; i < 160; i++) {
      const r0 = 0.9 + 0.6 * hash(i + 70), th = hash(i + 170) * 6.283 + t * 0.4, ph = hash(i + 270) * 3.14;
      const r = r0 * (1 - 0.8 * cd) + 0.05 * Math.sin(t * 3 + i);
      a[i * 3] = mid.x + r * Math.sin(ph) * Math.cos(th); a[i * 3 + 1] = mid.y + r * Math.cos(ph) * 0.8; a[i * 3 + 2] = mid.z + r * Math.sin(ph) * Math.sin(th);
    }
    clot.geometry.attributes.position.needsUpdate = true;
    a = debris.geometry.attributes.position.array;
    const dp = drill.position;
    for (let i = 0; i < 90; i++) {
      const ph = (t * 1.7 + hash(i)) % 1, d = V3(hash(i + 3) - 0.5, hash(i + 4) - 0.2, hash(i + 5) - 0.5).normalize();
      a[i * 3] = dp.x + d.x * ph * 1.4; a[i * 3 + 1] = dp.y + d.y * ph * 1.4 - ph * ph * 0.6; a[i * 3 + 2] = dp.z + d.z * ph * 1.4;
    }
    debris.geometry.attributes.position.needsUpdate = true;
  }

  function updateSurgery(t) {
    const dr = val('drill', t, 0), dShow = val('drillShow', t, 0), tun = val('tunnel', t, 0);
    // tunnel length follows the drill tip from E towards F2
    const tunEnd = E.clone().lerp(F2, Math.max(0.001, tun));
    tunnel.visible = tun > 0.001; place(tunnel, E, tunEnd); tunMat.uniforms.uOp.value = 0.95 * Math.min(1, tun * 4) * val('tunOp', t, 1);
    drill.visible = dShow > 0.01;
    const tipPos = E.clone().addScaledVector(DIR, -0.6).lerp(F2, dr);
    drill.position.copy(tipPos); drill.quaternion.setFromUnitVectors(V3(0, 1, 0), DIR); drill.rotateY(t * 38);
    drill.scale.setScalar(dShow);
    const gp = val('graft', t, 0), gl = val('graftLig', t, 0);
    graftG.visible = gp > 0.001;
    const gA = E.clone().addScaledVector(DIR, 0.05), gB = gA.clone().lerp(F2.clone().addScaledVector(DIR, -0.05), Math.max(0.002, gp));
    for (let i = 0; i < 4; i++) {
      const path = [];
      for (let j = 0; j <= 24; j++) {
        const u = j / 24, p = gA.clone().lerp(gB, u), a = i * 1.5708 + u * 9.0;
        p.add(side.clone().multiplyScalar(Math.cos(a) * 0.06)).add(side2.clone().multiplyScalar(Math.sin(a) * 0.06)); path.push(p);
      }
      graftStrands[i].geometry.dispose(); graftStrands[i].geometry = tube(path, 0.055);
    }
    const c0 = new THREE.Color(0xfff0e0), c1 = new THREE.Color(0xff6a3d);
    graftMat.color.copy(c0).lerp(c1, gl); graftMat.emissive.copy(new THREE.Color(0xffb28a)).lerp(new THREE.Color(0xff3b1e), gl);
    graftMat.emissiveIntensity = 0.35 + val('graftGlow', t, 0) * 1.2;
    const sc = val('screws', t, 0);
    screws.forEach((g, i) => {
      const k = Math.min(1, Math.max(0, sc * 2 - i));
      g.visible = k > 0.001;
      const at = g.userData.at, out = (i === 0 ? -1 : 1) * 1.4 * (1 - k);
      g.position.copy(at).addScaledVector(DIR, out);
      g.quaternion.setFromUnitVectors(V3(0, 1, 0), DIR.clone().multiplyScalar(i === 0 ? 1 : -1)); g.rotateY((1 - k) * 18);
    });
    const so = val('scope', t, 0); scope.visible = so > 0.001;
    const sp = SC0.clone().lerp(SC1, so); scope.position.copy(sp);
    scope.quaternion.setFromUnitVectors(V3(0, 1, 0), SC0.clone().sub(SC1).normalize());
    sLight.material.opacity = 0.4 + 0.5 * so;
  }

  const ANCH = { femur: V3(-0.2, 1.7, 0.6), tibia: V3(-0.2, -1.7, 0.6), acl: T.clone().lerp(F, 0.5), patella: V3(0, 0.95, 1.3),
    tunT: T.clone().addScaledVector(DIR, -0.6), tunF: F.clone().addScaledVector(DIR, 0.5), graft: T.clone().lerp(F, 0.5), scope: V3(-1.0, -0.45, 1.6) };
  function draw(t) {
    [boneMat, patMat, menMat, tunMat].forEach(m => (m.uniforms.uT.value = t));
    const bo = val('bones', t, 1); boneMat.uniforms.uOp.value = bo; patMat.uniforms.uOp.value = bo * 0.8; menMat.uniforms.uOp.value = bo * 0.55;
    pcl.material.opacity = 0.55 * val('pcl', t, 1);
    updateACL(t); updateSurgery(t); updateParticles(t);
    const cam = val('cam', t, [0.5, 0.1, 13, 0, 0.2, 0]); // [theta, phi, dist, tx, ty, tz]
    const sh = val('shake', t, 0), sx = sh * 0.08 * Math.sin(t * 91), sy = sh * 0.08 * Math.cos(t * 77);
    const tgt = V3(cam[3] + sx, cam[4] + sy, cam[5]);
    C.position.set(tgt.x + cam[2] * Math.cos(cam[1]) * Math.sin(cam[0]), tgt.y + cam[2] * Math.sin(cam[1]), tgt.z + cam[2] * Math.cos(cam[1]) * Math.cos(cam[0]));
    C.lookAt(tgt); C.fov = val('fov', t, 30); C.updateProjectionMatrix();
    knee.rotation.y = val('spin', t, 0);
    knee.position.y = val('liftY', t, 0);
    R.render(S, C);
    knee.updateMatrixWorld(true);
    document.querySelectorAll('[data-anchor]').forEach(el => {
      const a = ANCH[el.dataset.anchor]; if (!a) return;
      const v = knee.localToWorld(a.clone()); v.project(C);
      el.style.left = ((v.x + 1) / 2 * W).toFixed(1) + 'px'; el.style.top = ((1 - v.y) / 2 * H).toFixed(1) + 'px';
    });
    gctx.clearRect(0, 0, W, H); gctx.drawImage(cv, 0, 0, W / 4, H / 4);
    cv.style.opacity = val('glOp', t, 1); glow.style.opacity = val('glOp', t, 1) * 0.85;
  }
  window.addEventListener('hf-seek', e => draw(e.detail.time));
  window.__kneeDraw = draw;
  draw(window.__hfThreeTime || 0);
}
if (document.getElementById('knee-gl')) init(); else document.addEventListener('DOMContentLoaded', init);
})();
