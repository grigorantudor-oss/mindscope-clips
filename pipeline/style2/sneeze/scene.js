// Held-in sneeze tears the throat: night library, a man (the sneezer), a reader across the table (YOU reacts), the librarian.
// X-ray: lungs, trachea, throat, nose and mouth; air pushes up, gets blocked, pressure builds, the back of the throat tears, air bubbles leak down.
window.SCENE_CFG = { env: 'library', mood: 'night', fog: 0x1f2b3a, fogNear: 7, fogFar: 22, exposure: 1.15 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, glowMat, dotTex, cap, person, ik, setOp } = K, A = K.anchors;
  const Q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));
  const rotV = (v, q) => v.clone().applyQuaternion(q);
  // ---------- seated pose; hand targets in person-local coordinates ----------
  function sit(P, o = {}) {
    const lean = (o.lean || 0.08), look = o.look || 0, tilt = o.tilt || 0;
    const J = { fwd: V3(0, 0, 1) };
    J.hip = V3(0, 0.6, -0.02);
    J.hp = [V3(-0.14, 0.58, 0), V3(0.14, 0.58, 0)]; J.kn = [V3(-0.15, 0.55, 0.42), V3(0.15, 0.55, 0.42)]; J.an = [V3(-0.16, 0.1, 0.46), V3(0.16, 0.1, 0.46)];
    J.neckB = J.hip.clone().add(V3(0, 0.54 * Math.cos(lean), 0.54 * Math.sin(lean)));
    J.headQ = Q(lean + look, o.turn || 0, -tilt);
    J.head = J.neckB.clone().add(rotV(V3(0, 0.32, 0), J.headQ));
    J.sh = [J.neckB.clone().add(V3(-0.33, -0.08, -0.02)), J.neckB.clone().add(V3(0.33, -0.08, -0.02))]; J.el = []; J.wr = [];
    const hs = 0.86, nose = J.head.clone().add(rotV(V3(0, -0.04, 0.36).multiplyScalar(hs), J.headQ)), mouth = J.head.clone().add(rotV(V3(0, -0.16, 0.33).multiplyScalar(hs), J.headQ));
    J.nose = nose; J.mouth = mouth;
    for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1; let tgt = V3(sg * 0.17, 0.86, 0.42), pole = V3(sg * 0.6, -0.5, -0.4);
      if (o.hand && o.hand[s]) tgt = typeof o.hand[s] === 'function' ? o.hand[s](J) : o.hand[s];
      if (o.pole && o.pole[s]) pole = o.pole[s];
      const r = ik(J.sh[s], tgt, 0.4, 0.4, pole); J.el.push(r.mid); J.wr.push(r.end); }
    P.pose(J); return J;
  }
  function standP(P, o = {}) {
    const J = { fwd: V3(0, 0, 1) };
    J.hip = V3(0, 0.88, 0); J.neckB = V3(0, 1.42, 0.02); J.headQ = Q(o.look || 0, o.turn || 0, 0); J.head = J.neckB.clone().add(rotV(V3(0, 0.32, 0), J.headQ));
    J.hp = [V3(-0.14, 0.85, 0), V3(0.14, 0.85, 0)]; J.kn = [V3(-0.16, 0.46, 0.02), V3(0.16, 0.46, 0.02)]; J.an = [V3(-0.18, 0.06, 0), V3(0.18, 0.06, 0)];
    J.sh = [V3(-0.33, 1.34, 0), V3(0.33, 1.34, 0)]; J.el = []; J.wr = [];
    for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1; const tgt = (o.hand && o.hand[s]) || V3(sg * 0.4, 0.6, 0.06);
      const r = ik(J.sh[s], tgt, 0.4, 0.4, (o.hand && o.hand[s]) ? V3(sg * 0.7, -0.6, -0.2) : V3(sg * 0.3, 0, -1)); J.el.push(r.mid); J.wr.push(r.end); }
    P.pose(J); return J;
  }
  // ---------- people + chairs ----------
  const man = person({ skin: 0xd8a27a, shirt: 0xd9a03a, stripes: '#b07a22', pants: 0x3a3f5a, hair: 0x3a2418, hairStyle: 'short', shoes: 0x5a3a2a });
  const manW = new THREE.Group(); manW.add(man.g); S.add(manW); K.chair(0, -0.02, 0);
  const girl = person({ skin: 0x8d5a3c, shirt: 0x7fd3ff, pants: 0x2b2140, hair: 0x1b1210, hairStyle: 'pony', glasses: true, shoes: 0xffffff });
  const girlW = new THREE.Group(); girlW.add(girl.g); girlW.position.set(1.15, 0, 1.3); girlW.rotation.y = Math.PI; S.add(girlW); K.chair(1.15, 1.32, Math.PI);
  const lib = person({ skin: 0xf3c7a4, shirt: 0xb48cff, pants: 0x5a4a6a, hair: 0xd8d0c8, hairStyle: 'short', bun: true, glasses: true, shoes: 0x2b2140 });
  const libW = new THREE.Group(); libW.add(lib.g); libW.position.set(-1.65, 0, -1.2); libW.rotation.y = 0.5; S.add(libW);
  man.eyes(true); girl.eyes(true); lib.eyes(true);
  const book = new THREE.Group(); S.add(book);
  const bkM = clay(0xe8573f, 0.7), pgM = clay(0xfff6e6, 0.8);
  [-1, 1].forEach(s => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.012, 0.28), bkM); c.position.set(s * 0.1, 0.0, 0); c.rotation.z = -s * 0.12; book.add(c);
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.26), pgM); p.position.set(s * 0.1, 0.014, 0); p.rotation.z = -s * 0.12; book.add(p); });
  book.position.set(0, 0.835, 0.4);
  const gbook = book.clone(); gbook.position.set(1.15, 0.835, 0.95); gbook.rotation.y = Math.PI; S.add(gbook);
  // ---------- anatomy ----------
  const lungM = clay(0xf28aa0, 0.45, { emissive: 0xa02a4a, emissiveIntensity: 0.25, transparent: true });
  const airM = clay(0xc9e9ff, 0.35, { emissive: 0x4a8acc, emissiveIntensity: 0.3, transparent: true });
  const lungs = [-1, 1].map(s => { const l = new THREE.Mesh(new THREE.SphereGeometry(0.1, 32, 24), lungM); l.scale.set(1.15, 2.1, 1.0); l.position.set(s * 0.115, 0.08, 0.0); man.torso.add(l); return l; });
  const tubeAt = (parent, pts, r, m) => { const c = new THREE.CatmullRomCurve3(pts); const me = new THREE.Mesh(new THREE.TubeGeometry(c, 32, r, 12), m); parent.add(me); me.userData.c = c; return me; };
  const trachea = tubeAt(man.torso, [V3(0, 0.12, 0.03), V3(0, 0.3, 0.05), V3(0, 0.46, 0.05)], 0.02, airM);
  [-1, 1].forEach(s => tubeAt(man.torso, [V3(0, 0.13, 0.03), V3(s * 0.05, 0.09, 0.02), V3(s * 0.1, 0.06, 0.0)], 0.016, airM));
  const throatM = clay(0xff9aa8, 0.4, { emissive: 0xc02040, emissiveIntensity: 0.2, transparent: true });
  const throat = tubeAt(man.head, [V3(0, -0.62, 0.02), V3(0, -0.42, -0.05), V3(0, -0.22, -0.12), V3(0, -0.06, -0.12)], 0.036, throatM);
  const nasal = tubeAt(man.head, [V3(0, -0.06, -0.12), V3(0, 0.0, 0.05), V3(0, -0.03, 0.22), V3(0, -0.05, 0.33)], 0.024, throatM);
  const mouthT = tubeAt(man.head, [V3(0, -0.16, -0.1), V3(0, -0.15, 0.08), V3(0, -0.16, 0.28)], 0.026, throatM);
  const pGlow = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 16), glowMat(0xff4a3d)); pGlow.position.set(0, -0.3, -0.1); man.head.add(pGlow);
  // tear (jagged lines) + flash at the back of the throat
  const tearM = new THREE.LineBasicMaterial({ color: 0xff2a1a, transparent: true, opacity: 0 });
  const tears = [0, 1, 2].map(k => { const pts = []; for (let j = 0; j < 7; j++) pts.push(V3(-0.04 + 0.025 * (j % 2) + 0.012 * k, -0.18 - 0.035 * j - 0.02 * k, -0.17 - 0.006 * k));
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), tearM.clone()); man.head.add(l); return l; });
  const tFlash = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), glowMat(0xffd27a)); tFlash.position.set(-0.02, -0.28, -0.17); man.head.add(tFlash);
  // blocked marks on nose + mouth
  const xM = clay(0xff3a2a, 0.4, { emissive: 0xff2010, emissiveIntensity: 0.5, transparent: true });
  const crosses = [V3(0, -0.04, 0.43), V3(0, -0.17, 0.41)].map(p => { const g = new THREE.Group(); [-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.02), xM); b.rotation.z = s * Math.PI / 4; g.add(b); }); g.position.copy(p); man.head.add(g); return g; });
  // air particles (world space, along lungs -> throat -> nose)
  const NA = 40, aG = new THREE.BufferGeometry(); aG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(NA * 3), 3));
  const air = new THREE.Points(aG, new THREE.PointsMaterial({ size: 0.04, map: dotTex, color: 0xd8f2ff, transparent: true, opacity: 0, depthWrite: false })); S.add(air);
  // leaked air bubbles (world space)
  const bubM = new THREE.MeshStandardMaterial({ color: 0xe9f8ff, roughness: 0.1, transparent: true, opacity: 0.8, emissive: 0x5a9ac8, emissiveIntensity: 0.35, depthWrite: false });
  const bubs = []; for (let i = 0; i < 46; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.012 + 0.012 * hash(i * 3.1), 10, 8), bubM); S.add(b); b.userData = { u: hash(i * 1.7), a: hash(i * 2.9) * 6.283, r: 0.05 + 0.12 * hash(i * 4.3), ph: hash(i * 5.1) * 6 }; bubs.push(b); }
  // feeding tube (rebuilt in world space while shown)
  const ftM = clay(0xffffff, 0.3, { emissive: 0xbfd8ff, emissiveIntensity: 0.3 }); let ftube = null;
  // sneeze spray into the elbow
  const NS = 30, sG = new THREE.BufferGeometry(); sG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(NS * 3), 3));
  const spray = new THREE.Points(sG, new THREE.PointsMaterial({ size: 0.03, map: dotTex, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); S.add(spray);
  ['nose', 'mouth', 'throat', 'tear', 'chest', 'gface', 'face', 'lib', 'lungs'].forEach(k => A[k] = V3());
  const tmp = V3();
  return {
    update(t) {
      const pre = val('pre', t, 0), pn = val('pinch', t, 0), pm = val('pinchM', t, 0), puff = val('puff', t, 0), jolt = val('jolt', t, 0), elb = val('elbow', t, 0);
      // the sneezer
      const J = sit(man, { lean: 0.08 + 0.3 * jolt - 0.05 * pre, look: -0.32 * pre * (1 - elb) + 0.35 * elb, turn: 0.35 * elb, tilt: 0.04 * Math.sin(t * 1.3),
        hand: [pn > 0.01 ? (j => V3(-0.17, 0.86, 0.42).lerp(j.nose.clone().add(V3(-0.03, -0.02, 0.05)), pn)) : null,
               elb > 0.01 ? (j => V3(0.17, 0.86, 0.42).lerp(j.head.clone().add(V3(-0.2, -0.12, 0.3)), elb)) : pm > 0.01 ? (j => V3(0.17, 0.86, 0.42).lerp(j.mouth.clone().add(V3(0.03, -0.03, 0.06)), pm)) : null],
        pole: [null, elb > 0.01 ? V3(0.9, -0.2, 0.6) : null] });
      man.head.scale.set(0.86 * (1 + 0.1 * puff), 0.86, 0.86 * (1 + 0.04 * puff));
      man.eyes(val('eyes', t, 1) > 0.5 && pre < 0.5); man.mouth.visible = val('mOpen', t, 0) < 0.5; man.mouthO.visible = !man.mouth.visible;
      // reader across the table + librarian
      const gw = val('gWide', t, 0);
      sit(girl, { lean: 0.1, look: 0.15 - 0.2 * gw, hand: [V3(-0.17, 0.86, 0.42), gw > 0.5 ? V3(0.12, 1.35, 0.3) : V3(0.17, 0.86, 0.42)] });
      girl.eyesO.forEach(e => e.scale.copy(e.userData.bs || V3(1, 1, 1)).multiplyScalar(1 + 0.5 * gw)); girl.mouth.visible = gw < 0.5; girl.mouthO.visible = gw >= 0.5;
      const sh = val('shh', t, 0); standP(lib, { look: 0.15, hand: [sh > 0.01 ? V3(-0.4, 0.6, 0.06).lerp(V3(-0.02, 1.62, 0.3), sh) : null, null] });
      // x-ray materials
      const xr = val('xray', t, 0), xh = val('xrayH', t, 0);
      setOp([man.M.shirt, man.M.sleeve], 1 - 0.8 * xr); setOp([man.M.face, man.M.hair], 1 - 0.72 * Math.max(xr, xh)); setOp([man.M.skin], 1 - 0.6 * Math.max(xr, xh));
      setOp([lungM], Math.min(1, xr * 1.2)); lungs.forEach(l => l.visible = xr > 0.02); trachea.visible = xr > 0.02;
      man.torso.children.forEach(c => { if (c.userData.c && c !== trachea) c.visible = xr > 0.02; });
      setOp([airM], Math.min(1, xr * 1.2)); setOp([throatM], Math.min(1, Math.max(xr, xh) * 1.2)); [throat, nasal, mouthT].forEach(m => m.visible = Math.max(xr, xh) > 0.02);
      const br = val('burst', t, 0); lungs.forEach(l => l.scale.set(1.15 * (1 - 0.3 * br), 2.1 * (1 - 0.25 * br), 1.0 * (1 - 0.3 * br)));
      const pr = val('press', t, 0); throat.scale.set(1 + 0.6 * pr * (1 + 0.1 * Math.sin(t * 20)), 1, 1 + 0.6 * pr); pGlow.material.opacity = 0.45 * pr * Math.max(xr, xh) * (0.75 + 0.25 * Math.sin(t * 12));
      throatM.emissiveIntensity = 0.2 + 0.6 * pr;
      const tr = val('tear', t, 0) * (1 - val('heal', t, 0)); tears.forEach((l, k) => l.material.opacity = Math.max(0, Math.min(1, tr * 1.6 - k * 0.3)) * Math.max(xr, xh));
      const tf = val('tflash', t, 0); tFlash.material.opacity = Math.sin(Math.PI * Math.min(1, tf)) * 0.95 * Math.max(xr, xh); tFlash.scale.setScalar(0.5 + 3 * tf);
      const bl = val('blocked', t, 0); xM.opacity = bl; crosses.forEach(c => { c.visible = bl > 0.02; c.scale.setScalar(0.6 + 0.4 * bl); });
      // air particles
      man.g.updateMatrixWorld(true);
      const T2W = (obj, v) => v.clone().applyMatrix4(obj.matrixWorld);
      const path = new THREE.CatmullRomCurve3([T2W(man.torso, V3(0, 0.08, 0.02)), T2W(man.torso, V3(0, 0.3, 0.05)), T2W(man.torso, V3(0, 0.46, 0.05)), T2W(man.head, V3(0, -0.45, -0.05)), T2W(man.head, V3(0, -0.12, -0.12)), T2W(man.head, V3(0, 0.0, 0.08)), T2W(man.head, V3(0, -0.05, 0.36))]);
      const af = val('airflow', t, 0), aa = aG.attributes.position.array;
      for (let i = 0; i < NA; i++) { let u = ((i / NA) + t * 0.9) % 1; if (val('crowd', t, 0) > 0.5) u = 0.45 + 0.27 * ((i * 0.37 + t * 2.3 + Math.sin(i + t * 9) * 0.1) % 1);
        path.getPointAt(Math.min(0.999, u), tmp); aa[i * 3] = tmp.x + 0.01 * Math.sin(i * 7 + t * 11); aa[i * 3 + 1] = tmp.y; aa[i * 3 + 2] = tmp.z + 0.01 * Math.cos(i * 5 + t * 13); }
      aG.attributes.position.needsUpdate = true; air.material.opacity = af * xr;
      // leaked bubbles: from the tear down the neck to the ribs
      const lk = val('leak', t, 0), tearW = T2W(man.head, V3(-0.02, -0.3, -0.12)), chestW = T2W(man.torso, V3(0, 0.0, 0.14));
      bubs.forEach((b, i) => { const d = b.userData, u = Math.min(1, d.u * lk * 1.15), p = tearW.clone().lerp(chestW, u);
        p.x += Math.cos(d.a) * d.r * (0.3 + u) + 0.006 * Math.sin(t * 6 + d.ph); p.z += Math.sin(d.a) * d.r * 0.5 * (0.3 + u); p.y += 0.006 * Math.sin(t * 5 + d.ph);
        b.position.copy(p); b.visible = lk > 0.01 && d.u < lk * 1.05 && Math.max(xr, xh) > 0.1; b.scale.setScalar(1 + 0.25 * Math.sin(t * 8 + d.ph)); });
      // feeding tube
      const ft = val('ftube', t, 0);
      if (ft > 0.01) { const c = new THREE.CatmullRomCurve3([T2W(man.head, V3(0, -0.05, 0.4)), T2W(man.head, V3(0, 0.0, 0.1)), T2W(man.head, V3(0, -0.12, -0.13)), T2W(man.head, V3(0, -0.5, -0.04)), T2W(man.torso, V3(0.02, 0.3, -0.02)), T2W(man.torso, V3(0.06, -0.25, 0.08))]);
        if (ftube) { ftube.geometry.dispose(); S.remove(ftube); } ftube = new THREE.Mesh(new THREE.TubeGeometry(c, 60, 0.009, 8), ftM); S.add(ftube); ftube.geometry.setDrawRange(0, Math.floor(ftube.geometry.index.count * Math.min(1, ft) / 3) * 3); }
      else if (ftube) ftube.visible = false;
      if (ftube && ft > 0.01) ftube.visible = true;
      // spray into the elbow
      const sp = val('spray', t, 0), sa = sG.attributes.position.array, src = J.mouth.clone().applyMatrix4(man.g.matrixWorld);
      for (let i = 0; i < NS; i++) { const a = hash(i * 3.3) * 6.283, r = 0.02 + 0.12 * sp * hash(i * 1.9); sa[i * 3] = src.x + Math.cos(a) * r - 0.08 * sp; sa[i * 3 + 1] = src.y + Math.sin(a) * r * 0.6; sa[i * 3 + 2] = src.z + 0.05 * sp; }
      sG.attributes.position.needsUpdate = true; spray.material.opacity = sp > 0 && sp < 1 ? (1 - sp) * 0.9 : 0;
      // anchors
      A.nose.copy(J.nose).applyMatrix4(man.g.matrixWorld); A.mouth.copy(J.mouth).applyMatrix4(man.g.matrixWorld);
      A.throat.copy(T2W(man.head, V3(0, -0.42, -0.06))); A.tear.copy(tearW); A.chest.copy(T2W(man.torso, V3(0.12, -0.05, 0.16)));
      A.lungs.copy(T2W(man.torso, V3(0.13, 0.1, 0.05)));
      girl.g.updateMatrixWorld(true); A.gface.set(0, 0, 0.35).applyMatrix4(girl.head.matrixWorld); A.face.set(0, 0, 0.35).applyMatrix4(man.head.matrixWorld);
      lib.g.updateMatrixWorld(true); A.lib.set(0, 0.2, 0.3).applyMatrix4(lib.head.matrixWorld);
    }
  };
};
