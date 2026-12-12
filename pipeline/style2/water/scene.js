// Water intoxication: marathon finish, runner (YOU), x-ray kidneys + brain/skull, micro worlds (blood vessel, cells).
window.SCENE_CFG = { env: 'marathon', mood: 'sunny', fog: 0xcfe8ff, fogNear: 14, fogFar: 60, exposure: 1.02 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, glowMat, tex, dotTex, orient, cap, person, ik, setOp } = K, A = K.anchors;
  const Q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));
  // ---------- standing / jogging pose ----------
  function stand(P, o = {}) {
    const J = { fwd: V3(0, 0, 1) }, bob = o.bob || 0, tilt = o.tilt || 0;
    J.hip = V3(0, 0.88 + bob, 0); J.neckB = V3(Math.sin(tilt) * 0.5, 1.42 + bob, 0); J.head = V3(Math.sin(tilt) * 0.8, 1.74 + bob, 0.02);
    J.headQ = Q(-(o.headBack || 0), 0, -tilt * 1.5);
    const ph = o.jog === undefined ? null : o.jog;
    J.hp = [V3(-0.14, 0.85 + bob, 0), V3(0.14, 0.85 + bob, 0)]; J.kn = []; J.an = [];
    for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1;
      if (ph === null) { J.kn.push(V3(sg * 0.16, 0.46, 0.02)); J.an.push(V3(sg * 0.18, 0.06, 0)); }
      else { const a = Math.sin(ph * 6.283 + s * Math.PI); J.kn.push(V3(sg * 0.15, 0.5 + 0.06 * Math.max(0, a), 0.16 * a + 0.06)); J.an.push(V3(sg * 0.16, 0.08 + 0.12 * Math.max(0, -a), -0.12 * a - 0.08 * Math.max(0, -a))); } }
    J.sh = [V3(-0.33 + J.neckB.x, 1.34 + bob, 0), V3(0.33 + J.neckB.x, 1.34 + bob, 0)]; J.el = []; J.wr = [];
    for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1; let tgt;
      if (o.hand && o.hand[s]) tgt = o.hand[s];
      else if (ph !== null) { const a = Math.sin(ph * 6.283 + s * Math.PI + Math.PI); tgt = V3(sg * 0.36, 1.0 + bob, 0.18 + 0.18 * a); }
      else tgt = V3(sg * 0.4, 0.6, 0.06);
      const pole = (o.hand && o.hand[s]) ? V3(sg * 0.6, -0.6, -0.2) : ph !== null ? V3(sg * 0.2, -0.2, -1) : V3(sg * 0.3, 0, -1);
      const r = ik(J.sh[s], tgt, 0.4, 0.4, pole); J.el.push(r.mid); J.wr.push(r.end); }
    P.pose(J); return J;
  }
  // ---------- YOU: the runner ----------
  const you = person({ skin: 0xe8a77c, shirt: 0xa6e15a, pants: 0x2f3a66, hair: 0x2b1a14, hairStyle: 'curly', band: 0xff5a7a, sleeveless: true, shorts: true, shoes: 0xffffff, bib: '27' });
  const youW = new THREE.Group(); youW.add(you.g); youW.position.set(0, 0, 0.8); S.add(youW);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.055, 0.17, 20), K.cupMat); cup.castShadow = true; you.g.add(cup);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.02, 20), new THREE.MeshStandardMaterial({ color: 0x5ec8ff, roughness: 0.1, transparent: true, opacity: 0.85 })); cup.add(water); water.position.y = 0.05;
  // x-ray: kidneys, ureters, bladder, drips
  const anat = new THREE.Group(); you.g.add(anat);
  const kidM = clay(0xc0485a, 0.45, { emissive: 0x6a1020, emissiveIntensity: 0.3, transparent: true });
  const kid = [-1, 1].map(s => { const k = new THREE.Mesh(new THREE.SphereGeometry(0.07, 28, 20), kidM); k.scale.set(0.8, 1.45, 0.65); k.position.set(s * 0.11, 1.02, -0.09); k.rotation.z = s * 0.25; anat.add(k); return k; });
  const bladM = clay(0xf2c94c, 0.4, { emissive: 0x8a6a10, emissiveIntensity: 0.3, transparent: true });
  const blad = new THREE.Mesh(new THREE.SphereGeometry(0.07, 24, 18), bladM); blad.position.set(0, 0.74, 0.06); anat.add(blad);
  const urs = [-1, 1].map(s => new THREE.CatmullRomCurve3([V3(s * 0.1, 0.96, -0.08), V3(s * 0.09, 0.86, -0.03), V3(s * 0.04, 0.76, 0.04)]));
  urs.forEach(c => anat.add(new THREE.Mesh(new THREE.TubeGeometry(c, 16, 0.009, 8), bladM)));
  const ND = 24, dG = new THREE.BufferGeometry(); dG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(ND * 3), 3));
  const drips = new THREE.Points(dG, new THREE.PointsMaterial({ size: 0.05, map: dotTex, color: 0x6fd0ff, transparent: true, opacity: 0, depthWrite: false })); anat.add(drips);
  const kidGlow = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), glowMat(0xff6a8a)); kidGlow.position.set(0, 1.02, -0.09); anat.add(kidGlow);
  // brain + skull + pressure arrows (head-local)
  const brainG = new THREE.SphereGeometry(0.2, 112, 84), bp = brainG.attributes.position;
  for (let i = 0; i < bp.count; i++) { const v = V3(bp.getX(i), bp.getY(i), bp.getZ(i)), n = v.clone().normalize();
    const g = Math.sin(n.x * 17 + Math.sin(n.y * 8) * 2.2) * Math.sin(n.z * 15 + Math.sin(n.x * 6) * 2.0) + 0.5 * Math.sin(n.y * 27 + n.z * 12);
    const f = (1 + 0.07 * (1 - Math.min(1, Math.abs(g))) - 0.02) * (1 - 0.09 * Math.exp(-Math.pow(n.x / 0.06, 2)) * (n.y > -0.3 ? 1 : 0));
    v.multiplyScalar(f); v.y *= 0.8; v.z *= 1.15; if (v.y < -0.1) v.y = -0.1 + (v.y + 0.1) * 0.4; bp.setXYZ(i, v.x, v.y, v.z); }
  brainG.computeVertexNormals();
  const brainM = clay(0xf4a3b8, 0.5, { emissive: 0xff6f9a, emissiveIntensity: 0.12, transparent: true });
  const brain = new THREE.Mesh(brainG, brainM); brain.position.set(0, 0.07, -0.02); you.head.add(brain);
  const skullM = new THREE.MeshStandardMaterial({ color: 0xfff1dc, roughness: 0.4, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false, emissive: 0xffd9a0, emissiveIntensity: 0.15 });
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.285, 48, 36), skullM); skull.scale.set(1, 0.92, 1.12); skull.position.set(0, 0.06, -0.02); you.head.add(skull);
  const arrM = clay(0xff4a3d, 0.4, { emissive: 0xff3020, emissiveIntensity: 0.5, transparent: true });
  const arrows = []; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; const ar = new THREE.Group(); const cn = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.08, 14), arrM); cn.rotation.x = Math.PI / 2; ar.add(cn);
    ar.userData.d = V3(0, Math.sin(a) * 0.85, Math.cos(a) * 1.1).normalize(); you.head.add(ar); arrows.push(ar); }
  const pressGlow = new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 16), glowMat(0xff5a3d)); pressGlow.position.set(0, 0.06, 0); you.head.add(pressGlow);
  // dizzy stars
  const starShape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.035 : 0.08, a = i / 10 * 6.283 - Math.PI / 2; i ? starShape.lineTo(Math.cos(a) * r, Math.sin(a) * r) : starShape.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const starG = new THREE.ExtrudeGeometry(starShape, { depth: 0.02, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 });
  const stars = [0, 1, 2, 3, 4].map(i => { const m = new THREE.Mesh(starG, clay([0xffd34d, 0xff9fbf, 0x7fd3ff][i % 3], 0.4, { emissive: 0xffc040, emissiveIntensity: 0.25 })); S.add(m); return m; });
  // ---------- volunteer ----------
  const vol = person({ skin: 0x8d5a3c, shirt: 0xff8a2a, pants: 0x3a3a4a, hair: 0x1b1210, hairStyle: 'short', cap: 0x34b3a4, stripes: '#ffe14d' });
  const volW = new THREE.Group(); volW.add(vol.g); volW.position.set(-2.75, 0, 0.6); volW.rotation.y = Math.PI / 2; S.add(volW);
  const vcup = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.038, 0.12, 16), K.cupMat); vol.g.add(vcup);
  // ---------- other runners (background joggers + finish line-up) ----------
  const outfits = [[0xff7a59, 0x2b2140, 0x4a2a1a, 'short'], [0x7fd3ff, 0x34405a, 0xd9a066, 'pony'], [0xffd34d, 0x5a3a7a, 0x1a1210, 'bald'], [0xff9fbf, 0x2f4a3a, 0x6a3a20, 'curly'],
    [0x34b3a4, 0x3a2a2a, 0xe8c07a, 'pony'], [0xb48cff, 0x1f2f4a, 0x2a1a12, 'short'], [0xffffff, 0xff7a59, 0x3a2418, 'curly']];
  const skins = [0xf0c09a, 0xc98a62, 0x8d5a3c, 0xf3c7a4, 0x6b4430, 0xe2a882, 0xd49a72];
  const mk = (i, bib) => person({ skin: skins[i % 7], shirt: outfits[i % 7][0], pants: outfits[i % 7][1], hair: outfits[i % 7][2], hairStyle: outfits[i % 7][3], sleeveless: i % 2 === 0, shorts: true, shoes: [0xffffff, 0xff7a59, 0x2b2140][i % 3], bib: String(bib) });
  const joggers = [0, 1, 2, 3].map(i => { const P = mk(i, 100 + i * 37); const w = new THREE.Group(); w.add(P.g); S.add(w); P.w = w; return P; });
  const line = new THREE.Group(); S.add(line); const lineP = [];
  for (let i = 0; i < 8; i++) { const P = i === 2 ? person({ skin: 0xe8a77c, shirt: 0xa6e15a, pants: 0x2f3a66, hair: 0x2b1a14, hairStyle: 'curly', band: 0xff5a7a, sleeveless: true, shorts: true, shoes: 0xffffff, bib: '27' }) : mk(i + 2, 200 + i * 13);
    const w = new THREE.Group(); w.add(P.g); w.position.set(-1.9 + i * 0.55, 0, -1.0 - (i % 2) * 0.35); w.rotation.y = -0.15 + hash(i) * 0.3; line.add(w); P.w = w; lineP.push(P); }
  const ringM = glowMat(0xffd34d); const ring = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.42, 48), ringM); ring.rotation.x = -Math.PI / 2; line.add(ring);
  // ---------- micro world 1: inside a blood vessel (x = 40) ----------
  const MX = 40; const vessel = new THREE.Group(); vessel.position.set(MX, 0, 0); S.add(vessel);
  const vt = tex(512, 256, (x, w, h) => { x.fillStyle = '#e8606e'; x.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(255,${150 + 80 * hash(i * 1.3)},${160 + 60 * hash(i * 2.7)},${0.12 + 0.15 * hash(i * 3.9)})`; x.beginPath(); x.ellipse(hash(i * 5.1) * w, hash(i * 6.7) * h, 6 + 20 * hash(i * 7.3), 3 + 8 * hash(i * 8.9), hash(i * 9.7) * 3, 0, 7); x.fill(); } });
  vt.wrapS = vt.wrapT = THREE.RepeatWrapping; vt.repeat.set(6, 2);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 8), V3(0.4, 0.2, 2), V3(-0.3, -0.1, -4), V3(0.2, 0.3, -12)]), 64, 1.6, 40, false), clay(0xffffff, 0.55, { map: vt, side: THREE.BackSide, emissive: 0x7a1020, emissiveIntensity: 0.35 }));
  vessel.add(tube);
  const vLight = new THREE.PointLight(0xfff0e0, 6, 14, 1.4); vLight.position.set(0, 0.5, 3); vessel.add(vLight);
  const rbcG = new THREE.TorusGeometry(0.2, 0.11, 14, 28), rbcM = clay(0xd8344a, 0.45, { emissive: 0x5a0a14, emissiveIntensity: 0.3 });
  const rbc = []; for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(rbcG, rbcM); m.scale.z = 0.6; vessel.add(m); m.userData = { x: (hash(i) - 0.5) * 2.0, y: (hash(i + 3) - 0.5) * 1.8, z: 6 - hash(i + 5) * 16, r: hash(i + 8) * 6 }; rbc.push(m); }
  const saltG = new THREE.BoxGeometry(0.11, 0.11, 0.11), saltM = clay(0xffffff, 0.25, { emissive: 0xfff4d0, emissiveIntensity: 0.35 });
  const salt = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(saltG, saltM); vessel.add(m); m.userData = { x: (hash(i + 20) - 0.5) * 1.4, y: (hash(i + 23) - 0.5) * 1.3, z: 4 - hash(i + 25) * 10, r: hash(i + 28) * 6 }; salt.push(m); }
  const dropG = new THREE.SphereGeometry(0.1, 16, 12); const dropM = new THREE.MeshStandardMaterial({ color: 0x5ec8ff, roughness: 0.08, transparent: true, opacity: 0.8, emissive: 0x1a6aaa, emissiveIntensity: 0.25 });
  const drops = []; for (let i = 0; i < 110; i++) { const m = new THREE.Mesh(dropG, dropM); m.scale.set(1, 1.25, 1); vessel.add(m); m.userData = { x: (hash(i + 40) - 0.5) * 2.2, y: (hash(i + 43) - 0.5) * 2.0, z: 6 - hash(i + 45) * 14, s: 0.6 + 0.6 * hash(i + 47) }; drops.push(m); }
  // ---------- micro world 2: cells (x = 80) ----------
  const CX = 80; const cellsW = new THREE.Group(); cellsW.position.set(CX, 0, 0); S.add(cellsW);
  const cbg = new THREE.Mesh(new THREE.SphereGeometry(30, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffe3d6, side: THREE.BackSide, fog: false })); cellsW.add(cbg);
  const cLight = new THREE.PointLight(0xffffff, 5, 20, 1.2); cLight.position.set(1, 3, 5); cellsW.add(cLight);
  const cellM = new THREE.MeshStandardMaterial({ color: 0xc6a8ff, roughness: 0.22, transparent: true, opacity: 0.55, emissive: 0x6a4aa0, emissiveIntensity: 0.15, depthWrite: false });
  const nucM = clay(0x7a4ad0, 0.4, { emissive: 0x3a1a80, emissiveIntensity: 0.25 });
  const cells = []; const cpos = [[0, 0, 0], [-1.7, 1.2, -1.2], [1.8, 1.0, -1.0], [-1.6, -1.4, -0.8], [1.6, -1.5, -1.4], [0.2, 2.4, -2.4], [0.1, -2.6, -2.0]];
  cpos.forEach((p, i) => { const g = new THREE.Group(); g.position.set(...p); cellsW.add(g);
    const mem = new THREE.Mesh(new THREE.SphereGeometry(0.85, 48, 36), cellM); g.add(mem);
    const nu = new THREE.Mesh(new THREE.SphereGeometry(0.3, 28, 20), nucM); nu.position.set(0.15, 0.1, -0.1); g.add(nu);
    for (let j = 0; j < 6; j++) { const sc = new THREE.Mesh(saltG, saltM); sc.position.set((hash(i * 9 + j) - 0.5) * 0.9, (hash(i * 7 + j) - 0.5) * 0.9, (hash(i * 5 + j) - 0.5) * 0.6); sc.scale.setScalar(0.8); g.add(sc); }
    g.userData.ph = hash(i) * 6; cells.push(g); });
  const ND2 = 80, wG = new THREE.BufferGeometry(); wG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(ND2 * 3), 3));
  const inflow = new THREE.Points(wG, new THREE.PointsMaterial({ size: 0.16, map: dotTex, color: 0x5ec8ff, transparent: true, opacity: 0, depthWrite: false })); cellsW.add(inflow);
  A.you = V3(); A.face = V3(); A.kidney = V3(); A.brain = V3(); A.cell = V3(); A.hi = V3(); A.cup = V3(); A.vol = V3();
  const tmp = V3();
  return {
    update(t) {
      const xr = val('xray', t, 0), brOn = val('brainOn', t, 0), drink = val('drink', t, 0), diz = val('dizzy', t, 0), jog = val('youJog', t, 0);
      youW.visible = val('youOn', t, 1) > 0.5; line.visible = val('lineOn', t, 0) > 0.5;
      const wob = diz * Math.sin(t * 3.1) * 0.08;
      // drinking: right hand to mouth, head tips back, cup tilts
      const relaxed = V3(-0.4, 0.6, 0.06), mouth = V3(-0.06, 1.6, 0.36), hr = relaxed.clone().lerp(mouth, drink);
      const J = stand(you, { hand: [hr, val('thumb', t, 0) > 0.5 ? V3(0.3, 1.35, 0.32) : null], headBack: 0.35 * drink * val('chug', t, 0), tilt: wob, jog: jog > 0.5 ? t * 1.6 : undefined, bob: jog > 0.5 ? Math.abs(Math.sin(t * 1.6 * 6.283)) * 0.04 : 0 });
      cup.position.copy(J.wr[0]).add(V3(0.0, 0.06, 0.05)); cup.rotation.set(-drink * (0.6 + 0.7 * val('chug', t, 0)), 0, 0.2 * drink);
      cup.scale.setScalar(val('bigCup', t, 1)); water.visible = drink < 0.95 || val('chug', t, 0) < 0.5;
      you.eyes(val('eyes', t, 1) > 0.5); you.eyesO.forEach(e => e.scale.copy(e.userData.bs || V3(1, 1, 1)).multiplyScalar(1 + 0.5 * val('wide', t, 0)));
      you.mouth.visible = val('ooh', t, 0) < 0.5; you.mouthO.visible = !you.mouth.visible;
      // x-ray
      setOp([you.M.shirt], 1 - 0.8 * xr); const hx = brOn; setOp([you.M.face, you.M.hair], 1 - 0.72 * hx); setOp([you.M.band], 1 - 0.85 * hx);
      anat.visible = xr > 0.01; setOp([kidM, bladM], Math.min(1, xr * 1.3)); kidGlow.material.opacity = 0.35 * xr * val('kidGlow', t, 0);
      const da = dG.attributes.position.array, rate = val('drip', t, 0);
      for (let i = 0; i < ND; i++) { const u = ((i / ND) + t * 0.5) % 1; urs[i % 2].getPointAt(u, tmp); da[i * 3] = tmp.x; da[i * 3 + 1] = tmp.y; da[i * 3 + 2] = tmp.z + 0.02; }
      dG.attributes.position.needsUpdate = true; drips.material.opacity = rate * xr;
      blad.scale.setScalar(1 + 0.4 * val('bladder', t, 0));
      brain.visible = hx > 0.01; brainM.opacity = Math.min(1, hx * 1.2);
      const sw = val('swell', t, 0), pulse = 1 + 0.015 * sw * Math.sin(t * 9);
      brain.scale.setScalar((1 + 0.17 * sw) * pulse); brainM.color.setHSL(0.95 - 0.03 * sw, 0.72, 0.68 - 0.08 * sw);
      skullM.opacity = 0.45 * hx * val('skull', t, 0); skull.visible = skullM.opacity > 0.01;
      const pr = val('press', t, 0);
      arrows.forEach((ar, i) => { const d = ar.userData.d, r = 0.42 - 0.06 * Math.abs(Math.sin(t * 6 + i)); ar.position.set(0, 0.06 + d.y * r, d.z * r); ar.lookAt(ar.parent.localToWorld(V3(0, 0.06, 0.05))); ar.visible = pr * hx > 0.05; ar.scale.setScalar(pr); });
      arrM.opacity = pr; pressGlow.material.opacity = 0.35 * pr * hx * (0.7 + 0.3 * Math.sin(t * 9));
      // stars
      you.head.updateMatrixWorld(true); const hp = V3(0, 0.42, 0).applyMatrix4(you.head.matrixWorld);
      stars.forEach((st, i) => { const a = t * 3 + i / 5 * 6.283; st.position.set(hp.x + Math.cos(a) * 0.36, hp.y + 0.03 * Math.sin(a * 2), hp.z + Math.sin(a) * 0.36); st.rotation.set(0.3, a * 2, 0); st.visible = diz > 0.1; st.scale.setScalar(diz); });
      // volunteer holds out a cup
      stand(vol, { hand: [V3(-0.42, 0.8, 0.1), V3(0.2, 1.15, 0.55 + 0.05 * Math.sin(t * 2))] }); vcup.position.copy(vol.hand[1].position).add(V3(0, 0.08, 0.04));
      // joggers in the background
      const jo = val('joggers', t, 0) > 0.5;
      joggers.forEach((P, i) => { P.w.visible = jo; if (!jo) return; const z = -14 + ((t * 1.1 + i * 3.7) % 14); P.w.position.set(0.7 + (i % 2) * 0.9, 0, z - 2); stand(P, { jog: t * 1.5 + i * 0.3, bob: Math.abs(Math.sin((t * 1.5 + i * 0.3) * 6.283)) * 0.04 }); });
      // line-up
      if (line.visible) { const hiI = 2; lineP.forEach((P, i) => stand(P, { hand: i === hiI ? [V3(-0.3, 1.9, 0.2), null] : null, bob: i === hiI ? 0.04 * Math.abs(Math.sin(t * 5)) * val('hi', t, 0) : 0 }));
        const hw = lineP[hiI].w; ring.position.set(hw.position.x, 0.02, hw.position.z); ringM.opacity = 0.9 * val('hi', t, 0); ring.scale.setScalar(1 + 0.1 * Math.sin(t * 6));
        lineP[hiI].head.updateMatrixWorld(true); A.hi.set(0, 0.5, 0).applyMatrix4(lineP[hiI].head.matrixWorld); }
      // vessel micro world
      const wv = val('waterIn', t, 0), dil = val('dilute', t, 0);
      rbc.forEach(m => { const d = m.userData, z = ((d.z + t * 1.2 + 10) % 16) - 10; m.position.set(d.x, d.y, z); m.rotation.set(d.r + t * 0.5, d.r * 2 + t * 0.3, 0); });
      salt.forEach((m, i) => { const d = m.userData, sp = 1 + 1.4 * dil, z = ((d.z * sp + t * 0.9 + 12) % 16) - 10; m.position.set(d.x * (1 + 0.3 * dil), d.y * (1 + 0.3 * dil), z); m.rotation.set(d.r + t, d.r + t * 0.7, 0); m.visible = i < 40 - 22 * dil; });
      drops.forEach((m, i) => { const d = m.userData, z = ((d.z + t * 1.5 + 10) % 16) - 10; m.position.set(d.x, d.y + 0.05 * Math.sin(t * 3 + i), z); m.visible = i < 110 * wv; m.scale.set(d.s, d.s * 1.25, d.s); });
      // cells micro world
      const sv = val('cellSwell', t, 0), inf = val('inflow', t, 0);
      cells.forEach((g, i) => { const wb = 1 + 0.03 * sv * Math.sin(t * 5 + g.userData.ph); g.scale.set((1 + 0.42 * sv) * wb, (1 + 0.42 * sv) / wb, 1 + 0.42 * sv); });
      cellM.opacity = 0.55 - 0.12 * sv;
      const wa = wG.attributes.position.array;
      for (let i = 0; i < ND2; i++) { const c = cpos[i % cpos.length], u = ((i / ND2) * 3 + t * 0.6) % 1, a = hash(i) * 6.283, b = hash(i + 3) * 3.14, r = 2.0 - 1.3 * u;
        wa[i * 3] = c[0] + Math.cos(a) * Math.sin(b) * r; wa[i * 3 + 1] = c[1] + Math.cos(b) * r; wa[i * 3 + 2] = c[2] + Math.sin(a) * Math.sin(b) * r; }
      wG.attributes.position.needsUpdate = true; inflow.material.opacity = inf;
      // anchors
      you.g.updateMatrixWorld(true);
      A.face.set(0, 0, 0.35).applyMatrix4(you.head.matrixWorld); A.brain.set(0, 0.12, 0.05).applyMatrix4(you.head.matrixWorld);
      A.kidney.copy(kid[1].position).applyMatrix4(you.g.matrixWorld); A.cup.copy(cup.position).applyMatrix4(you.g.matrixWorld);
      A.cell.set(CX + 0.4, 0.5, 0.6); vol.g.updateMatrixWorld(true); A.vol.set(0, 0, 0.35).applyMatrix4(vol.head.matrixWorld);
    }
  };
};
