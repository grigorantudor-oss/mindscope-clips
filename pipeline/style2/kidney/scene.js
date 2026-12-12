// Kidney transplant: operating room, patient (YOU) on the table, surgeons, nurse with organ cooler,
// x-ray: two old kidneys stay at the back, new kidney goes low in the belly, vessels + ureter connect, urine flows.
window.SCENE_CFG = { env: 'or', mood: 'clinic', fog: 0xd8efe8, fogNear: 10, fogFar: 26, exposure: 1.0 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, glowMat, tex, dotTex, cap, person, ik, setOp } = K, A = K.anchors;
  const Q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));
  // ---------- standing pose with optional hand targets (person-local) ----------
  function stand(P, o = {}) {
    const J = { fwd: V3(0, 0, 1) }, lean = o.lean || 0, bob = o.bob || 0;
    J.hip = V3(0, 0.88, 0); J.neckB = V3(0, 1.42 * Math.cos(lean) + bob, 0.54 * Math.sin(lean)); J.head = J.neckB.clone().add(V3(0, 0.32 * Math.cos(lean + (o.look || 0)), 0.32 * Math.sin(lean + (o.look || 0))));
    J.headQ = Q(lean + (o.look || 0), o.turn || 0, 0);
    J.hp = [V3(-0.14, 0.85, 0), V3(0.14, 0.85, 0)]; J.kn = []; J.an = [];
    const ph = o.walk === undefined ? null : o.walk;
    for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1;
      if (ph === null) { J.kn.push(V3(sg * 0.16, 0.46, 0.02)); J.an.push(V3(sg * 0.18, 0.06, 0)); }
      else { const a = Math.sin(ph * 6.283 + s * Math.PI); J.kn.push(V3(sg * 0.15, 0.47, 0.1 * a + 0.03)); J.an.push(V3(sg * 0.16, 0.07 + 0.06 * Math.max(0, -a), -0.1 * a)); } }
    J.sh = [J.neckB.clone().add(V3(-0.33, -0.08, -0.02)), J.neckB.clone().add(V3(0.33, -0.08, -0.02))]; J.el = []; J.wr = [];
    for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1; const tgt = (o.hand && o.hand[s]) || V3(sg * 0.4, 0.6, 0.06);
      const pole = (o.hand && o.hand[s]) ? V3(sg * 0.7, -0.6, -0.1) : V3(sg * 0.3, 0, -1);
      const r = ik(J.sh[s], tgt, 0.4, 0.4, pole); J.el.push(r.mid); J.wr.push(r.end); }
    P.pose(J); return J;
  }
  // ---------- YOU: patient lying on the table ----------
  const you = person({ skin: 0xf0b48e, shirt: 0xfff3d6, stripes: '#ffb3c6', pants: 0xfff3d6, hair: 0x6a3a22, hairStyle: 'short', hairLen: 1.55, shoes: 0xf0b48e });
  const youW = new THREE.Group(); youW.add(you.g); S.add(youW);
  you.g.rotation.x = -Math.PI / 2; youW.position.set(0, 1.16, 1.0);   // local y -> world -z (head toward -z), local z -> up
  const J0 = { fwd: V3(0, 0, 1), head: V3(0, 1.74, 0.1), neckB: V3(0, 1.42, 0), hip: V3(0, 0.88, 0),
    sh: [V3(-0.33, 1.34, -0.04), V3(0.33, 1.34, -0.04)], el: [V3(-0.47, 1.05, -0.12), V3(0.47, 1.05, -0.12)], wr: [V3(-0.55, 0.78, -0.14), V3(0.55, 0.78, -0.14)],
    hp: [V3(-0.14, 0.85, -0.06), V3(0.14, 0.85, -0.06)], kn: [V3(-0.16, 0.46, -0.1), V3(0.16, 0.46, -0.1)], an: [V3(-0.18, 0.06, -0.1), V3(0.18, 0.06, -0.1)],
    toe: [V3(0, 0.02, 0.1), V3(0, 0.02, 0.1)], headQ: Q(-0.22, 0, 0) };
  you.pose(J0); you.eyes(false);
  const sheetM = clay(0x9ed8b8, 0.85);
  const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.8, 0.36), sheetM); sheet.position.set(0, 0.38, -0.02); sheet.castShadow = true; you.g.add(sheet);
  // ---------- anatomy (patient-local, standing coordinates) ----------
  const anat = new THREE.Group(); you.g.add(anat);
  const bean = new THREE.SphereGeometry(0.07, 32, 24); { const p = bean.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const dent = Math.exp(-Math.pow(y / 0.03, 2)) * Math.max(0, x) * 0.6; p.setX(i, x - dent); } bean.computeVertexNormals(); }
  const oldM = clay(0x9c8aa6, 0.6, { emissive: 0x3a2a4a, emissiveIntensity: 0.25, transparent: true });
  const oldK = [-1, 1].map(s => { const k = new THREE.Mesh(bean, oldM); k.scale.set(s * 0.85, 1.4, 0.7); k.position.set(s * 0.11, 1.03, -0.1); k.rotation.z = s * 0.22; anat.add(k); return k; });
  const newM = clay(0xe8506a, 0.4, { emissive: 0x8a1030, emissiveIntensity: 0.35 });
  const newK = new THREE.Mesh(bean, newM); newK.scale.set(-1.05, 1.6, 0.85); S.add(newK);   // flies in world space, lands in the lower belly
  const newGlow = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 12), glowMat(0xff6a8a)); S.add(newGlow);
  const NEWPOS = V3(-0.13, 0.8, 0.07);
  const artM = clay(0xe23a4a, 0.4, { emissive: 0x7a0a14, emissiveIntensity: 0.3, transparent: true }), veinM = clay(0x4a7ae8, 0.4, { emissive: 0x10206a, emissiveIntensity: 0.3, transparent: true });
  const tube = (pts, r, m) => { const c = new THREE.CatmullRomCurve3(pts); const me = new THREE.Mesh(new THREE.TubeGeometry(c, 48, r, 10), m); anat.add(me); me.userData.c = c; return me; };
  const aorta = tube([V3(0.02, 1.32, -0.12), V3(0.02, 1.1, -0.12), V3(0.02, 0.92, -0.1)], 0.022, artM);
  const ilA = [-1, 1].map(s => tube([V3(0.02, 0.92, -0.1), V3(s * 0.09, 0.84, -0.06), V3(s * 0.14, 0.74, 0.0), V3(s * 0.15, 0.55, 0.0)], 0.017, artM));
  const ivc = tube([V3(-0.04, 1.32, -0.12), V3(-0.04, 1.1, -0.12), V3(-0.04, 0.92, -0.1)], 0.024, veinM);
  const ilV = [-1, 1].map(s => tube([V3(-0.04, 0.92, -0.1), V3(s * 0.11, 0.83, -0.07), V3(s * 0.165, 0.73, -0.02), V3(s * 0.17, 0.55, -0.02)], 0.019, veinM));
  // new connections (grow with drawRange): renal artery/vein to the right iliac vessels, ureter to the bladder
  const conA = tube([V3(-0.1, 0.8, 0.06), V3(-0.12, 0.77, 0.03), V3(-0.14, 0.74, 0.0)], 0.012, artM);
  const conV = tube([V3(-0.12, 0.79, 0.06), V3(-0.15, 0.76, 0.02), V3(-0.165, 0.73, -0.02)], 0.013, veinM);
  const urM = clay(0xf2c94c, 0.4, { emissive: 0x8a6a10, emissiveIntensity: 0.3, transparent: true });
  const blad = new THREE.Mesh(new THREE.SphereGeometry(0.075, 24, 18), urM); blad.position.set(0, 0.7, 0.07); anat.add(blad);
  const ure = tube([V3(-0.12, 0.76, 0.08), V3(-0.09, 0.72, 0.1), V3(-0.05, 0.71, 0.09), V3(-0.02, 0.705, 0.08)], 0.01, urM);
  const grow = (m, f) => { const n = m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count; m.geometry.setDrawRange(0, Math.floor(n * Math.max(0, Math.min(1, f)) / 3) * 3); m.visible = f > 0.01; };
  // particles: blood into the new kidney, urine down the ureter
  const mkPts = (n, col, size) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ size, map: dotTex, color: col, transparent: true, opacity: 0, depthWrite: false })); anat.add(p); return p; };
  const bloodP = mkPts(26, 0xff3b4e, 0.035), urineP = mkPts(18, 0xffd84d, 0.03);
  const sparkM = glowMat(0xffffff); const sparks = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), sparkM.clone()); anat.add(m); return m; });
  // ---------- surgeons + nurse ----------
  const surgA = person({ skin: 0xc98a62, shirt: 0x3fa7a0, pants: 0x3fa7a0, hair: 0x2a1a12, hairStyle: 'bald', cap: 0x3fa7a0, mask: 0xbfe3ff, gloves: 0x9fd0ff, shoes: 0xffffff });
  const surgB = person({ skin: 0xf3c7a4, shirt: 0x7a6ad8, pants: 0x7a6ad8, hair: 0xd9a066, hairStyle: 'bald', cap: 0xff9fbf, mask: 0xbfe3ff, gloves: 0x9fd0ff, shoes: 0xffffff, glasses: true });
  const sAW = new THREE.Group(); sAW.add(surgA.g); sAW.position.set(-0.78, 0, 0.25); sAW.rotation.y = Math.PI / 2; S.add(sAW);
  const sBW = new THREE.Group(); sBW.add(surgB.g); sBW.position.set(0.78, 0, 0.0); sBW.rotation.y = -Math.PI / 2; S.add(sBW);
  surgA.eyes(true); surgB.eyes(true);
  const nurse = person({ skin: 0x8d5a3c, shirt: 0xff9fbf, pants: 0xff9fbf, hair: 0x1b1210, hairStyle: 'pony', cap: 0xffffff, shoes: 0xffffff });
  const nW = new THREE.Group(); nW.add(nurse.g); nW.rotation.y = Math.PI / 2; S.add(nW); nurse.eyes(true);
  const cooler = K.cooler, lid = K.coolerLid;
  const tmp = V3(), tmp2 = V3();
  ['k1', 'k2', 'k3', 'bladder', 'leg', 'face', 'cooler', 'surg'].forEach(k => A[k] = V3());
  return {
    update(t) {
      const xr = val('xray', t, 0), hx = val('headX', t, 0);
      // patient chest breathes; YOU reacts
      const br = 1 + 0.02 * Math.sin(t * 2.2); you.torso.children[0].scale.set(1.12, 1, 0.78 * br);
      const we = val('wake', t, 0); you.eyes(we > 0.5); you.eyesO.forEach(e => e.scale.copy(e.userData.bs || V3(1, 1, 1)).multiplyScalar(1 + 0.5 * Math.max(0, we - 0.5) * 2));
      you.mouth.visible = val('ooh', t, 0) < 0.5; you.mouthO.visible = !you.mouth.visible;
      setOp([you.M.shirt, you.M.pants], 1 - 0.82 * xr); setOp([sheetM], 1 - 0.85 * xr); setOp([you.M.skin], 1 - 0.55 * xr);
      anat.visible = xr > 0.01; setOp([oldM], Math.min(1, xr * 1.2) * (1 - 0.45 * val('dimOld', t, 0)));
      const vv = val('vess', t, 0); setOp([artM, veinM], Math.min(1, xr * vv * 1.2)); [aorta, ivc].concat(ilA, ilV).forEach(m => m.visible = vv * xr > 0.02);
      grow(conA, val('connA', t, 0)); grow(conV, val('connA', t, 0) * 0.98); grow(ure, val('connU', t, 0));
      setOp([urM], Math.min(1, xr * 1.2)); blad.visible = xr > 0.02; blad.scale.setScalar(1 + 0.35 * val('fill', t, 0));
      // nurse walks in with the cooler
      const nw = val('nurse', t, 0); nW.visible = val('nurseOn', t, 0) > 0.5;
      nW.position.set(-3.2 + 2.1 * nw, 0, 0.75); nW.updateMatrixWorld(true);
      const walking = nw > 0.01 && nw < 0.99;
      const boxL = V3(0, 1.02, 0.42); stand(nurse, { walk: walking ? t * 1.6 : undefined, look: 0.2, hand: [V3(-0.2, 1.0, 0.34), V3(0.2, 1.0, 0.34)] });
      cooler.position.copy(boxL.clone().applyMatrix4(nurse.g.matrixWorld)); cooler.rotation.y = nW.rotation.y; cooler.visible = nW.visible;
      lid.rotation.x = -1.2 * val('lid', t, 0); lid.position.set(0, 0.19 + 0.1 * val('lid', t, 0), -0.12 * val('lid', t, 0));
      // new kidney: from the cooler along an arc into the lower belly
      you.g.updateMatrixWorld(true);
      const land = NEWPOS.clone().applyMatrix4(you.g.matrixWorld);
      cooler.updateMatrixWorld(true); const from = V3(0, 0.25, 0).applyMatrix4(cooler.matrixWorld);
      const fly = val('fly', t, 1), kOn = val('newOn', t, 1);
      const mid = from.clone().lerp(land, 0.5).add(V3(0, 0.55, 0));
      const u = Math.min(1, Math.max(0, fly)); const p0 = from.clone().multiplyScalar((1 - u) * (1 - u)).add(mid.clone().multiplyScalar(2 * u * (1 - u))).add(land.clone().multiplyScalar(u * u));
      newK.position.copy(p0); newK.rotation.set(0.6 * (1 - u) * Math.sin(t * 6), (1 - u) * 3.0 + you.g.rotation.y, (1 - u) * 1.2);
      if (u >= 1) { newK.quaternion.copy(you.g.getWorldQuaternion(new THREE.Quaternion())).multiply(Q(0, 0, -0.25)); }
      const pop = val('kpop', t, 0); newK.scale.set(-1.05 * (1 + 0.25 * pop), 1.6 * (1 + 0.25 * pop), 0.85 * (1 + 0.25 * pop));
      const inside = u >= 1; newK.visible = kOn > 0.5 && (!inside || xr > 0.02); newM.transparent = inside; newM.opacity = inside ? Math.min(1, xr * 1.3) : 1;
      newM.emissiveIntensity = 0.3 + 0.5 * val('kGlow', t, 0); newGlow.position.copy(newK.position); newGlow.material.opacity = (0.25 + 0.35 * val('kGlow', t, 0)) * (inside ? xr : 1) * (kOn > 0.5 ? 1 : 0);
      // particles
      const bA = bloodP.geometry.attributes.position.array, cA = conA.userData.c, bf = val('flow', t, 0);
      for (let i = 0; i < 26; i++) { const uu = ((i / 26) + t * 0.6) % 1; const cv2 = i % 3 ? cA : ilA[0].userData.c; cv2.getPointAt(i % 3 ? 1 - uu : uu, tmp); bA[i * 3] = tmp.x; bA[i * 3 + 1] = tmp.y; bA[i * 3 + 2] = tmp.z + 0.01; }
      bloodP.geometry.attributes.position.needsUpdate = true; bloodP.material.opacity = bf * xr;
      const uA = urineP.geometry.attributes.position.array, uf = val('urine', t, 0);
      for (let i = 0; i < 18; i++) { const uu = ((i / 18) + t * 0.45) % 1; ure.userData.c.getPointAt(uu, tmp); uA[i * 3] = tmp.x; uA[i * 3 + 1] = tmp.y; uA[i * 3 + 2] = tmp.z + 0.012; }
      urineP.geometry.attributes.position.needsUpdate = true; urineP.material.opacity = uf * xr;
      const st = val('stitch', t, 0); sparks.forEach((m, i) => { conA.userData.c.getPointAt(Math.min(1, 0.95), tmp); m.position.copy(tmp).add(V3(0.01 * Math.sin(t * 20 + i * 2), 0.01 * Math.cos(t * 17 + i), 0.012)); m.material.opacity = st * xr * (0.5 + 0.5 * Math.sin(t * 30 + i * 2)); m.scale.setScalar(1 + st); });
      // surgeons: hands over the belly, small working motions (fast during the time-lapse)
      const work = val('work', t, 0.3), fast = val('timelapse', t, 0), tw = t * (1 + 14 * fast);
      const belly = land.clone().add(V3(0, 0.22, 0));
      const loc = (w, P) => w.worldToLocal(P.clone());
      sAW.updateMatrixWorld(true); sBW.updateMatrixWorld(true);
      const sOn = val('surgOn', t, 1) > 0.5; sAW.visible = sOn; sBW.visible = sOn;
      stand(surgA, { lean: 0.32, look: 0.35, hand: [loc(sAW, belly.clone().add(V3(0.02 * Math.sin(tw * 2.1) * work, 0.03 * Math.sin(tw * 3.3) * work, -0.06))), loc(sAW, belly.clone().add(V3(0.05, 0.02 + 0.03 * Math.sin(tw * 2.7) * work, 0.1)))] });
      stand(surgB, { lean: 0.3, look: 0.4, hand: [loc(sBW, belly.clone().add(V3(0.1, 0.05 + 0.03 * Math.sin(tw * 2.4 + 1) * work, 0.12))), loc(sBW, belly.clone().add(V3(0.04, 0.04 + 0.02 * Math.sin(tw * 3.1) * work, -0.1)))] });
      // wall clock (time-lapse)
      const hrs = 3.5 * val('clock', t, 0) + 8.0; K.clockH.rotation.z = -hrs / 12 * 6.283; K.clockM.rotation.z = -(hrs % 1) * 6.283;
      // anchors
      A.k1.set(oldK[0].position.x, oldK[0].position.y, oldK[0].position.z).applyMatrix4(you.g.matrixWorld);
      A.k2.set(oldK[1].position.x, oldK[1].position.y, oldK[1].position.z).applyMatrix4(you.g.matrixWorld);
      A.k3.copy(newK.position); A.bladder.copy(blad.position).applyMatrix4(you.g.matrixWorld);
      A.leg.set(-0.15, 0.58, 0.0).applyMatrix4(you.g.matrixWorld); A.face.set(0, 0, 0.35).applyMatrix4(you.head.matrixWorld);
      A.cooler.copy(cooler.position); A.surg.set(0, 0.2, 0.3).applyMatrix4(surgB.head.matrixWorld);
    }
  };
};
