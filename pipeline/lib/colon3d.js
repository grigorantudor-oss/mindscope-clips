// Holographic colon + colonoscope fly-through + polyp snare (polypectomy). Time-driven (hf-seek).
// window.COL = { keys: {...} } must be set before this script.
(function () {
function init() {
  const W = 1080, H = 1920, GW = 810, GH = 1440;
  const cv = document.getElementById('org-gl'), glow = document.getElementById('org-glow'), gctx = glow.getContext('2d');
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(GW, GH, false); R.setClearColor(0x000000, 0);
  const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(30, W / H, 0.01, 200);
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const K = window.COL.keys;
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
  window.COL.val = val;
  const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const holoVS = `varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal);
    vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }`;
  const holoFS = `uniform vec3 uCol; uniform vec3 uRim; uniform float uOp; uniform float uT; uniform float uIn;
    varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){ float f = 1.0-abs(dot(normalize(vN),normalize(vV))); float rim = pow(f, mix(2.0, 1.4, uIn));
      float scan = 0.85+0.15*sin((vW.y+vW.x*0.5)*20.0 - uT*3.0);
      float d = length(cameraPosition-vW); float fog = mix(1.0, clamp(1.6/(d+0.35), 0.0, 1.0), uIn);
      gl_FragColor = vec4((uCol*mix(0.22,0.6,uIn) + uRim*rim*1.2)*scan*fog, (mix(0.09,0.26,uIn) + rim*0.85)*uOp*scan*fog); }`;
  const holo = (c, r, op) => new THREE.ShaderMaterial({ vertexShader: holoVS, fragmentShader: holoFS, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, uniforms: { uCol: { value: new THREE.Color(c) }, uRim: { value: new THREE.Color(r) }, uOp: { value: op }, uT: { value: 0 }, uIn: { value: 0 } } });
  S.add(new THREE.AmbientLight(0x8090b0, 1.3));
  const L1 = new THREE.DirectionalLight(0xffffff, 2.2); L1.position.set(4, 6, 8); S.add(L1);
  const Lc = new THREE.PointLight(0xffffff, 0, 3); S.add(Lc);     // scope headlight
  const Lz = new THREE.PointLight(0x9fe9ff, 0, 2); S.add(Lz);     // zap light

  const dotTex = (() => { const c2 = document.createElement('canvas'); c2.width = c2.height = 64; const x = c2.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); const tx = new THREE.CanvasTexture(c2); return tx; })();
  // ---- colon path (front view: viewer's left = patient's right). u=0 at the anus, u=1 at the cecum.
  const PTS = [[0.12, -3.85, 0.35], [0.16, -3.05, 0.15], [0.35, -2.45, 0.3], [0.95, -2.12, 0.55], [1.55, -2.42, 0.35], [2.02, -2.02, 0.1], [2.2, -1.2, 0],
    [2.25, 0.4, -0.1], [2.18, 2.0, 0], [1.92, 2.72, 0.1], [1.2, 2.38, 0.35], [0.3, 1.78, 0.5], [-0.6, 1.88, 0.45], [-1.45, 2.32, 0.3], [-2.0, 2.58, 0.1],
    [-2.25, 1.7, 0], [-2.3, 0.1, 0], [-2.2, -1.4, 0], [-1.95, -2.28, 0.15]];
  const CUR = new THREE.CatmullRomCurve3(PTS.map(p => V3(...p)), false, 'centripetal');
  const LEN = CUR.getLength(), NS = 640, NR = 40, RAD = 0.36, FOLD = 0.42;
  const FR = CUR.computeFrenetFrames(NS, false);
  const frameAt = u => { const i = Math.max(0, Math.min(NS, Math.round(u * NS))); return { T: FR.tangents[i], N: FR.normals[i], B: FR.binormals[i] }; };
  function baseR(u, ang) {
    const s = u * LEN, ph = (s / FOLD) % 1;
    let r = RAD * (0.8 + 0.28 * Math.pow(Math.sin(Math.PI * ph), 0.6));
    if (u > 0.93) r *= 1 + (u - 0.93) * 5;                      // cecum pouch
    if (u < 0.06) r *= 0.75 + u * 4;                            // narrow anal canal
    for (let k = 0; k < 3; k++) { let d = Math.abs(((ang - k * 2.094 + 9.42) % 6.283) - 3.1415); d = 3.1415 - d; r *= 1 - 0.07 * Math.exp(-d * d / 0.03); } // 3 taeniae bands
    return r;
  }
  const cen = [], dirs = [], br = [];
  const cg = new THREE.BufferGeometry(), cpos = new Float32Array((NS + 1) * (NR + 1) * 3), idx = [];
  for (let i = 0; i <= NS; i++) {
    const u = i / NS, c = CUR.getPointAt(u); cen.push(c);
    for (let j = 0; j <= NR; j++) {
      const a = j / NR * Math.PI * 2, d = FR.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(FR.binormals[i], Math.sin(a));
      dirs.push(d); br.push(baseR(u, a));
    }
  }
  for (let i = 0; i < NS; i++) for (let j = 0; j < NR; j++) { const a = i * (NR + 1) + j, b = a + NR + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  cg.setAttribute('position', new THREE.BufferAttribute(cpos, 3)); cg.setIndex(idx);
  const cMat = holo(0xa0263f, 0xff7d96, 1);
  const colon = new THREE.Mesh(cg, cMat); S.add(colon);
  // fold rings (haustral folds)
  const rings = [];
  for (let s = FOLD * 0.02; s < LEN; s += FOLD) {
    const u = s / LEN; if (u < 0.05 || u > 0.97) continue;
    const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 6, 48), new THREE.MeshBasicMaterial({ color: 0xff9fb4, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
    const f = frameAt(u); m.position.copy(CUR.getPointAt(u)); m.quaternion.setFromUnitVectors(V3(0, 0, 1), f.T); m.userData = { u, r: baseR(u, 1) * 0.97 };
    S.add(m); rings.push(m);
  }
  // appendix
  const apx = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-1.85, -2.45, 0.1), V3(-1.75, -2.85, 0.15), V3(-1.5, -3.1, 0.2)]), 20, 0.07, 10), cMat); S.add(apx);
  let lastAir = -1;
  function shape(air, t) {
    const q = Math.round(air * 400) / 400; if (q === lastAir) return; lastAir = q;
    for (let i = 0, n = 0; i <= NS; i++) {
      const c = cen[i];
      for (let j = 0; j <= NR; j++, n++) {
        const a = j / NR * 6.2832, k = (0.3 + 0.7 * q) * (1 + (1 - q) * 0.45 * Math.sin(3 * a + i * 0.04)), r = br[n] * k, d = dirs[n];
        cpos[n * 3] = c.x + d.x * r; cpos[n * 3 + 1] = c.y + d.y * r; cpos[n * 3 + 2] = c.z + d.z * r;
      }
    }
    cg.attributes.position.needsUpdate = true; cg.computeVertexNormals(); cg.computeBoundingSphere();
    rings.forEach(m => m.scale.setScalar(m.userData.r * (0.3 + 0.7 * q)));
  }
  // ---- scope (outside view): bright tube revealed along the path
  const scopeG = new THREE.TubeGeometry(CUR, NS, 0.075, 10, false);
  const scope = new THREE.Mesh(scopeG, new THREE.MeshBasicMaterial({ color: 0x7fe3ff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false })); S.add(scope);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), new THREE.MeshBasicMaterial({ color: 0xbff4ff })); S.add(tip);
  // ---- polyp
  const UP = 0.62, fp = frameAt(UP), AP = 0.5;               // angle around the wall (0 = +N)
  const pDir = fp.N.clone().multiplyScalar(Math.cos(AP)).addScaledVector(fp.B, Math.sin(AP)).normalize();
  const PB = CUR.getPointAt(UP).addScaledVector(pDir, baseR(UP, AP) * 0.9), PAX = pDir.clone().negate();
  const pMat = new THREE.MeshStandardMaterial({ color: 0xff7f6a, emissive: 0xb02a2a, emissiveIntensity: 0.35, roughness: 0.5, transparent: true });
  const polyp = new THREE.Group(); S.add(polyp);
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.05, 0.14, 16), pMat); stalk.position.y = 0.07; polyp.add(stalk);
  const hg = new THREE.SphereGeometry(0.105, 28, 20), hp = hg.attributes.position;
  for (let i = 0; i < hp.count; i++) { const v = V3(hp.getX(i), hp.getY(i), hp.getZ(i)); v.multiplyScalar(1 + 0.12 * Math.sin(v.x * 40) * Math.sin(v.z * 37) + 0.06 * Math.sin(v.y * 50)); hp.setXYZ(i, v.x, v.y, v.z); }
  hg.computeVertexNormals();
  const head = new THREE.Mesh(hg, pMat); head.position.y = 0.19; head.scale.set(1, 0.9, 1); polyp.add(head);
  polyp.position.copy(PB); polyp.quaternion.setFromUnitVectors(V3(0, 1, 0), PAX);
  const seal = new THREE.Mesh(new THREE.CircleGeometry(0.06, 24), new THREE.MeshBasicMaterial({ color: 0xffd36a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  seal.position.copy(PB).addScaledVector(PAX, 0.012); seal.quaternion.setFromUnitVectors(V3(0, 0, 1), PAX); S.add(seal);
  // extra polyps for the outside "many" shot
  const extra = [[0.2, 2.2], [0.4, 4.0], [0.82, 1.2], [0.33, 0.6]].map(([u, a], i) => {
    const f = frameAt(u), d = f.N.clone().multiplyScalar(Math.cos(a)).addScaledVector(f.B, Math.sin(a));
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffc24b, emissive: 0xb07010, emissiveIntensity: 0.9, transparent: true }));
    m.position.copy(CUR.getPointAt(u)).addScaledVector(d, baseR(u, a) * 1.02); S.add(m);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.02, 6, 40), new THREE.MeshBasicMaterial({ color: 0x7dffb8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.position.copy(m.position); S.add(ring); return { m, ring, i };
  });
  // ---- snare: sheath + wire loop + sparks
  const sheath = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 1, 12), new THREE.MeshStandardMaterial({ color: 0x4a6a88, emissive: 0x10283c, emissiveIntensity: 0.4, metalness: 0.5, roughness: 0.4 })); S.add(sheath);
  const loopMat = new THREE.MeshBasicMaterial({ color: 0x7fe3ff });
  const loop = new THREE.Mesh(new THREE.TorusGeometry(1, 0.065, 8, 64), loopMat); S.add(loop);
  const NSP = 90, spG = new THREE.BufferGeometry(); spG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NSP * 3), 3));
  const sparks = new THREE.Points(spG, new THREE.PointsMaterial({ map: dotTex, color: 0xbff4ff, size: 0.035, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); S.add(sparks);
  // floating particles (air) for inside shots
  const NA = 260, aG = new THREE.BufferGeometry(), aP = new Float32Array(NA * 3); aG.setAttribute('position', new THREE.BufferAttribute(aP, 3));
  const air = new THREE.Points(aG, new THREE.PointsMaterial({ map: dotTex, color: 0xbfe9ff, size: 0.022, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); S.add(air);

  const ANCH = { entry: CUR.getPointAt(0.0), polyp: PB.clone().addScaledVector(PAX, 0.19), tip: V3(0, 0, 0), loop: V3(0, 0, 0), colon: CUR.getPointAt(0.55) };
  const anchEls = Array.from(document.querySelectorAll('[data-anchor]'));
  const depthEl = document.getElementById('depth'), cntEl = document.getElementById('cnt-n');
  function draw(t) {
    const inside = val('mode', t, 0) > 0.5, airV = val('air', t, 1);
    cMat.uniforms.uT.value = t; cMat.uniforms.uIn.value = inside ? 1 : 0;
    shape(airV, t);
    rings.forEach(m => { m.material.opacity = inside ? 0.55 : 0.28; });
    // scope outside
    const sc = val('scope', t, 0);
    scope.visible = !inside && sc > 0.002; tip.visible = !inside;
    scopeG.setDrawRange(0, Math.floor(sc * NS) * 10 * 6);
    tip.position.copy(CUR.getPointAt(Math.min(1, Math.max(0, sc)))); tip.scale.setScalar(1 + 0.25 * Math.sin(t * 8));
    ANCH.tip.copy(tip.position);
    if (cntEl) cntEl.textContent = (sc * 5).toFixed(1);
    // polyp states
    const hi = val('polypHi', t, 0), cut = val('cut', t, 0), zap = val('zap', t, 0);
    pMat.emissiveIntensity = 0.35 + 1.2 * hi + 0.8 * zap;
    head.position.copy(V3(0, 0.19, 0)); stalk.visible = true;
    // snare geometry
    const snare = val('snare', t, 0), lasso = val('lasso', t, 0), tight = val('tight', t, 0);
    const cu = val('cu', t, 0.1), f = frameAt(cu), cpos0 = CUR.getPointAt(cu), yaw = val('yaw', t, 0);
    const camUp = f.N.clone(), side0 = f.T.clone().cross(camUp).normalize();
    const dA = CUR.getPointAt(Math.min(1, cu + 0.03)).sub(cpos0).normalize(), dB = CUR.getPointAt(Math.max(0, cu - 0.03)).sub(cpos0).normalize(), cy = Math.cos(yaw);
    const fwd = dA.multiplyScalar(Math.max(0, cy)).addScaledVector(dB, Math.max(0, -cy)).addScaledVector(side0, Math.sin(yaw)).normalize();
    const camRight = fwd.clone().cross(camUp).normalize();
    const sheathTip = cpos0.clone().addScaledVector(fwd, 0.2).addScaledVector(camUp, -0.1).addScaledVector(camRight, 0.06);
    const openR = 0.17, hTop = 0.34, hStalk = 0.075;
    let lr = 0.015 + (openR - 0.015) * Math.max(0, Math.min(1, (snare - 0.35) / 0.55)), lc;
    const above = PB.clone().addScaledVector(PAX, hTop);
    if (lasso <= 0) lc = sheathTip.clone().lerp(above, ease.s(Math.min(1, snare)));
    else lc = PB.clone().addScaledVector(PAX, hTop + (hStalk - hTop) * lasso);
    lr = lr - (lr - 0.03) * tight;
    // after the cut: head + loop retreat toward the scope
    const pull = cut;
    if (pull > 0) { lc.lerp(sheathTip, pull * 0.7); }
    loop.visible = inside && snare > 0.01; sheath.visible = loop.visible;
    loop.position.copy(lc); loop.quaternion.setFromUnitVectors(V3(0, 0, 1), PAX); loop.scale.set(lr, lr, 0.35);
    loopMat.color.setRGB(0.5 + 0.5 * zap, 0.89 + 0.11 * zap, 1);
    const attach = lc.clone().addScaledVector(PAX.clone().cross(camRight).normalize(), 0).add(sheathTip.clone().sub(lc).projectOnPlane(PAX).setLength(lr));
    const sv = attach.clone().sub(sheathTip), sl = sv.length();
    sheath.position.copy(sheathTip).addScaledVector(sv, 0.5); sheath.scale.set(1, Math.max(0.001, sl), 1); sheath.quaternion.setFromUnitVectors(V3(0, 1, 0), sv.normalize());
    ANCH.loop.copy(lc).addScaledVector(camRight, lr);
    // head detaches with the loop after the cut
    if (cut > 0) {
      const hw = polyp.worldToLocal(lc.clone().addScaledVector(PAX, 0.06));
      head.position.lerp(hw, Math.min(1, cut * 1.3));
      head.scale.setScalar(Math.max(0.01, 1 - Math.max(0, cut - 0.75) * 4));
    }
    stalk.scale.set(1 - 0.4 * tight * (1 - cut), cut > 0 ? Math.max(0.15, 1 - cut) : 1, 1 - 0.4 * tight * (1 - cut));
    seal.material.opacity = Math.min(1, cut * 2) * (0.5 + 0.5 * zap);
    // sparks
    const sa = spG.attributes.position.array, fr = Math.floor(t * 30), sc0 = PB.clone().addScaledVector(PAX, hStalk);
    for (let i = 0; i < NSP; i++) {
      const a = hash(i + fr * 13) * 6.283, r = 0.03 + 0.14 * hash(i * 3 + fr), h = (hash(i * 7 + fr) - 0.3) * 0.12;
      const d = camRight.clone().multiplyScalar(Math.cos(a)).addScaledVector(camRight.clone().cross(PAX).normalize(), Math.sin(a));
      const p = sc0.clone().addScaledVector(d, r).addScaledVector(PAX, h); sa[i * 3] = p.x; sa[i * 3 + 1] = p.y; sa[i * 3 + 2] = p.z;
    }
    spG.attributes.position.needsUpdate = true; sparks.material.opacity = inside ? zap * (0.6 + 0.4 * hash(fr)) : 0;
    Lz.position.copy(sc0); Lz.intensity = inside ? zap * (2 + 2 * hash(fr + 5)) : 0;
    // extra polyps (outside)
    const many = val('many', t, 0), clear = val('clear', t, 0);
    extra.forEach(e => {
      const c0 = Math.max(0, Math.min(1, (clear - e.i * 0.18) / 0.4));
      e.m.visible = !inside && many > 0.01 && c0 < 0.99; e.m.scale.setScalar(Math.max(0.01, many * (1 - c0)) * (1 + 0.15 * Math.sin(t * 6 + e.i)));
      e.ring.visible = !inside && c0 > 0 && c0 < 1; e.ring.material.opacity = Math.sin(Math.PI * c0) * 0.9; e.ring.scale.setScalar(0.5 + 1.6 * c0);
      e.ring.quaternion.copy(C.quaternion);
    });
    polyp.visible = val('polypOn', t, 1) > 0.5;
    pMat.opacity = inside ? Math.max(0, Math.min(1, 1 - (cpos0.distanceTo(PB) - 1.7) / 0.8)) : 1;
    // air particles
    const ap = val('airP', t, 0);
    for (let i = 0; i < NA; i++) {
      const u = (cu + (hash(i) * 0.08 + t * 0.004 * (0.5 + hash(i + 3))) % 0.08), ff = frameAt(Math.min(1, u)), a = hash(i + 9) * 6.283, r = 0.3 * Math.sqrt(hash(i + 17));
      const p = CUR.getPointAt(Math.min(1, u)).addScaledVector(ff.N, Math.cos(a) * r).addScaledVector(ff.B, Math.sin(a) * r);
      aP[i * 3] = p.x; aP[i * 3 + 1] = p.y; aP[i * 3 + 2] = p.z;
    }
    aG.attributes.position.needsUpdate = true; air.material.opacity = inside ? 0.8 * ap : 0;
    // camera
    if (inside) {
      C.fov = 74;
      const look = val('look', t, 0), ahead = cpos0.clone().addScaledVector(fwd, 0.6);
      const tgt = ahead.lerp(ANCH.polyp.clone().addScaledVector(PAX, -0.08), look);
      const bob = 0.02 * Math.sin(t * 1.7);
      C.position.copy(cpos0).addScaledVector(camUp, -0.06 + bob).addScaledVector(camRight, 0.02 * Math.cos(t * 1.3));
      C.up.copy(camUp); C.lookAt(tgt);
      Lc.position.copy(C.position); Lc.intensity = 1.3;
    } else {
      C.fov = 30; C.up.set(0, 1, 0); Lc.intensity = 0;
      const cam = val('cam', t, [0.2, 0.05, 18, 0, -0.3, 0]);
      const tgt = V3(cam[3], cam[4], cam[5]);
      C.position.set(tgt.x + cam[2] * Math.cos(cam[1]) * Math.sin(cam[0]), tgt.y + cam[2] * Math.sin(cam[1]), tgt.z + cam[2] * Math.cos(cam[1]) * Math.cos(cam[0]));
      C.lookAt(tgt);
    }
    C.updateProjectionMatrix();
    R.render(S, C);
    anchEls.forEach(el => {
      const a = ANCH[el.dataset.anchor]; if (!a) return;
      const v = a.clone().project(C);
      el.style.left = ((v.x + 1) / 2 * W).toFixed(1) + 'px'; el.style.top = ((1 - v.y) / 2 * H).toFixed(1) + 'px';
    });
    if (depthEl) depthEl.textContent = String(Math.round(cu * 150)).padStart(3, '0');
    gctx.clearRect(0, 0, glow.width, glow.height); gctx.drawImage(cv, 0, 0, glow.width, glow.height);
    const op = val('glOp', t, 1); cv.style.opacity = op; glow.style.opacity = op * 0.9;
  }
  window.addEventListener('hf-seek', e => draw(e.detail.time));
  draw(window.__hfThreeTime || 0);
}
if (document.getElementById('org-gl')) init(); else document.addEventListener('DOMContentLoaded', init);
})();
