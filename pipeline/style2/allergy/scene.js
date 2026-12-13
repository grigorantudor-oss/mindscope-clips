// Throat swells shut (anaphylaxis): retro diner at night, a young man in a red booth with a bitten nut cookie.
// X-ray: airway in the neck narrows as the wall swells; histamine bursts; leaking vessels; lips swell; auto-injector to the outer thigh; epinephrine flow opens the airway; phone call.
window.SCENE_CFG = { env: 'diner', mood: 'diner', fog: 0x2a6f6a, fogNear: 9, fogFar: 24, exposure: 1.1 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, glowMat, dotTex, person, ik, setOp } = K, A = K.anchors;
  const Q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));
  const rotV = (v, q) => v.clone().applyQuaternion(q);
  function sit(P, o = {}) {
    const lean = o.lean || 0.06, J = { fwd: V3(0, 0, 1) };
    J.hip = V3(0, 0.62, -0.04);
    J.hp = [V3(-0.14, 0.6, -0.02), V3(0.14, 0.6, -0.02)]; J.kn = [V3(-0.16, 0.57, 0.4), V3(0.16, 0.57, 0.4)]; J.an = [V3(-0.17, 0.1, 0.46), V3(0.17, 0.1, 0.46)];
    J.neckB = J.hip.clone().add(V3(0, 0.54 * Math.cos(lean), 0.54 * Math.sin(lean)));
    J.headQ = Q(lean + (o.look || 0), o.turn || 0, -(o.tilt || 0)); J.head = J.neckB.clone().add(rotV(V3(0, 0.32, 0), J.headQ));
    J.mouth = J.head.clone().add(rotV(V3(0, -0.14, 0.3), J.headQ));
    J.sh = [J.neckB.clone().add(V3(-0.33, -0.08, -0.02)), J.neckB.clone().add(V3(0.33, -0.08, -0.02))]; J.el = []; J.wr = [];
    for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1; let tgt = V3(sg * 0.26, 0.84, 0.36), pole = V3(sg * 0.6, -0.5, -0.4);
      if (o.hand && o.hand[s]) tgt = typeof o.hand[s] === 'function' ? o.hand[s](J) : o.hand[s];
      if (o.pole && o.pole[s]) pole = o.pole[s];
      const r = ik(J.sh[s], tgt, 0.4, 0.4, pole); J.el.push(r.mid); J.wr.push(r.end); }
    P.pose(J); return J;
  }
  const me = person({ skin: 0xe8b48a, shirt: 0x4a78c2, sleeve: 0x4a78c2, pants: 0x2b2b38, hair: 0x1b1210, hairStyle: 'short', shoes: 0xffffff });
  const meW = new THREE.Group(); meW.add(me.g); S.add(meW);
  me.eyes(true);
  // airway: outer wall (swells) + inner air core (narrows), in the neck; trachea into the chest
  const wallM = clay(0xff6b7a, 0.45, { emissive: 0xc0203a, emissiveIntensity: 0.3, transparent: true });
  const airM = new THREE.MeshBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0.9 });
  const neckWall = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.34, 24), wallM); neckWall.position.set(0, 0.42, 0.05); me.torso.add(neckWall);
  const neckAir = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.36, 18), airM); neckAir.position.copy(neckWall.position); me.torso.add(neckAir);
  const trM = clay(0xffb0bc, 0.4, { transparent: true });
  const trachea = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 12), trM); trachea.position.set(0, 0.12, 0.05); me.torso.add(trachea);
  const lungM = clay(0xff9fb2, 0.45, { emissive: 0xd04a6a, emissiveIntensity: 0.2, transparent: true });
  const lungs = []; [-1, 1].forEach(s => { const l = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 18), lungM); l.scale.set(0.85, 1.3, 0.8); l.position.set(s * 0.12, 0.02, 0.03); me.torso.add(l); lungs.push(l); });
  const throatGlow = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 14), glowMat(0xff3355)); throatGlow.scale.set(1, 1.6, 1); throatGlow.position.copy(neckWall.position); me.torso.add(throatGlow);
  // lips + tongue that swell
  const lipM = clay(0xd9536a, 0.4);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.022, 10, 24), lipM); lip.scale.set(1.3, 0.7, 1); lip.position.set(0, -0.14, 0.3); me.head.add(lip);
  const tongue = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), clay(0xf06a8a, 0.4)); tongue.scale.set(1.2, 0.5, 1); tongue.position.set(0, -0.15, 0.26); me.head.add(tongue);
  // leaking vessels on the torso
  const vesM = clay(0xe02a3a, 0.35, { emissive: 0x801020, emissiveIntensity: 0.3, transparent: true });
  const vessels = [[V3(-0.15, 0.3, 0.2), V3(-0.18, 0.05, 0.24), V3(-0.12, -0.2, 0.22)], [V3(0.15, 0.3, 0.2), V3(0.19, 0.02, 0.24), V3(0.12, -0.22, 0.22)], [V3(-0.05, -0.05, 0.25), V3(0.05, -0.12, 0.26), V3(0.02, -0.3, 0.2)]]
    .map(pts => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.016, 8), vesM); me.torso.add(m); return m; });
  // auto-injector pen (in the right hand) and phone (left hand)
  const pen = new THREE.Group(); me.hand[0].add(pen);
  const pb = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.2, 16), clay(0xff8a2a, 0.4)); pen.add(pb);
  const pc = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.027, 0.05, 16), clay(0x2f8fd8, 0.4)); pc.position.y = 0.12; pen.add(pc);
  const pt = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.026, 0.04, 16), clay(0xffffff, 0.4)); pt.position.y = -0.12; pen.add(pt);
  pen.rotation.set(0.3, 0, Math.PI / 2 + 0.5); pen.position.set(-0.04, -0.06, 0.04); pen.scale.setScalar(1.8);
  const phoneG = new THREE.Group(); me.hand[1].add(phoneG);
  const ph = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.15, 0.012), clay(0x2b2140, 0.3)); phoneG.add(ph);
  const scrM = new THREE.MeshBasicMaterial({ color: 0x5fe0ff }); const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.065, 0.13), scrM); scr.position.z = 0.007; phoneG.add(scr);
  // particles
  function stream(n, color, size) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ size, map: dotTex, color, transparent: true, opacity: 0, depthWrite: false })); S.add(p); return { g, p, n }; }
  const hisS = stream(90, 0xffd84a, 0.05), nutS = stream(24, 0xe8c48a, 0.05), leakS = stream(40, 0xffb0c0, 0.04), epiS = stream(50, 0x5fff9a, 0.055);
  const T2W = (o, v) => v.clone().applyMatrix4(o.matrixWorld), tmp = V3();
  ['throat', 'face', 'thigh', 'vessel', 'body', 'phone'].forEach(k => A[k] = V3());
  return {
    update(t) {
      const sw = val('swell', t, 0), panic = val('panic', t, 0), slump = val('slump', t, 0), inj = val('inject', t, 0), call = val('call', t, 0), bite = val('bite', t, 0), throatH = val('throatH', t, 0);
      K.neonM.opacity = 0.75 + 0.25 * (Math.sin(t * 37) > -0.85 ? 1 : 0.2); K.neonL.intensity = 3.5 * K.neonM.opacity;
      K.jbM.color.setHSL((t * 0.08) % 1, 0.8, 0.6);
      const restR = V3(-0.26, 0.84, 0.36), restL = V3(0.26, 0.84, 0.36);
      const J = sit(me, { lean: 0.06 - 0.14 * slump + 0.1 * inj, look: 0.06 * Math.sin(t * 1.1) - 0.15 * panic + 0.3 * inj, tilt: 0.12 * slump + 0.04 * panic * Math.sin(t * 9),
        hand: [
          inj > 0.01 ? restR.clone().lerp(V3(-0.33, 0.66, 0.24), inj) : throatH > 0.01 ? (j => restR.clone().lerp(j.neckB.clone().add(V3(-0.08, 0.06, 0.16)), throatH)) : bite > 0.01 ? (j => restR.clone().lerp(j.mouth.clone().add(V3(-0.02, -0.02, 0.1)), bite)) : null,
          call > 0.01 ? (j => restL.clone().lerp(j.head.clone().add(V3(0.32, -0.02, 0.05)), call)) : throatH > 0.01 ? (j => restL.clone().lerp(j.neckB.clone().add(V3(0.08, 0.06, 0.16)), throatH)) : null],
        pole: [inj > 0.01 ? V3(-0.8, 0.2, -0.3) : null, null] });
      pen.visible = val('penOn', t, 0) > 0.5; phoneG.visible = call > 0.05;
      phoneG.rotation.set(0, -Math.PI / 2, 0);
      // cookie bite follows the right hand while biting
      if (bite > 0.01) { me.g.updateMatrixWorld(true); me.hand[0].getWorldPosition(tmp); K.cookie.position.copy(V3(0, 0.835, 0.45).lerp(tmp.clone().add(V3(0.04, 0.03, 0.03)), bite)); K.cookie.rotation.x = -1.2 * bite; }
      else { K.cookie.position.set(0, 0.835, 0.45); K.cookie.rotation.x = 0; }
      me.eyesO.forEach(e => { if (e.userData.bs) e.scale.copy(e.userData.bs).multiplyScalar(1 + 0.4 * panic); });
      me.mouth.visible = panic < 0.5 && sw < 0.6; me.mouthO.visible = !me.mouth.visible;
      lip.visible = tongue.visible = sw > 0.05; const ls = 0.4 + 0.75 * sw; lip.scale.set(1.3 * ls, 0.7 * ls * (1 + 0.4 * sw), ls); tongue.scale.set(1.2 * ls, 0.5 * ls, ls);
      const xh = val('xrayH', t, 0), xr = val('xray', t, 0);
      setOp([me.M.face, me.M.hair, me.M.skin], 1 - 0.6 * Math.max(xh, xr * 0.5)); setOp([me.M.shirt, me.M.sleeve], 1 - 0.8 * Math.max(xr, xh * 0.8));
      const ax = Math.max(xr, xh);
      setOp([wallM, trM, lungM], Math.min(1, ax * 1.3)); [neckWall, neckAir, trachea].concat(lungs).forEach(m => m.visible = ax > 0.02); airM.opacity = 0.9 * ax;
      const wallR = 0.045 + 0.04 * sw, airR = Math.max(0.006, 0.034 * (1 - 0.85 * sw)) * (1 + 0.08 * Math.sin(t * 9));
      neckWall.scale.set(wallR, 1, wallR); neckAir.scale.set(airR, 1, airR); wallM.emissiveIntensity = 0.3 + 0.9 * sw;
      throatGlow.visible = ax > 0.02; throatGlow.material.opacity = ax * sw * (0.45 + 0.15 * Math.sin(t * 6));
      setOp([vesM], Math.min(1, xr * 1.3)); vessels.forEach(v => v.visible = xr > 0.02);
      me.g.updateMatrixWorld(true);
      // histamine burst all over the body
      { const h = val('hist', t, 0), a = hisS.g.attributes.position.array;
        for (let i = 0; i < hisS.n; i++) { const u = ((i / hisS.n) * 2 + t * 0.7) % 1, part = i % 3;
          const base = part === 0 ? T2W(me.torso, V3((hash(i) - 0.5) * 0.4, (hash(i * 2) - 0.5) * 0.6, 0.2)) : part === 1 ? T2W(me.head, V3((hash(i) - 0.5) * 0.5, (hash(i * 3) - 0.5) * 0.4, 0.3)) : T2W(me.uArm[i % 2], V3(0, (hash(i * 5) - 0.5) * 0.3, 0.06));
          const d = V3(hash(i * 7) - 0.5, hash(i * 9) - 0.3, hash(i * 11) - 0.2).normalize();
          a[i * 3] = base.x + d.x * u * 0.25; a[i * 3 + 1] = base.y + d.y * u * 0.25; a[i * 3 + 2] = base.z + d.z * u * 0.25; }
        hisS.g.attributes.position.needsUpdate = true; hisS.p.material.opacity = h; hisS.p.visible = h > 0.01; }
      // nut proteins entering (from the mouth down into the body)
      { const nf = val('nuts', t, 0), a = nutS.g.attributes.position.array, m0 = T2W(me.head, V3(0, -0.14, 0.3)), m1 = T2W(me.torso, V3(0, 0.42, 0.06)), m2 = T2W(me.torso, V3(0, -0.1, 0.1));
        for (let i = 0; i < nutS.n; i++) { const u = ((i / nutS.n) + t * 0.4) % 1; const q = u < 0.4 ? m0.clone().lerp(m1, u / 0.4) : m1.clone().lerp(m2, (u - 0.4) / 0.6);
          a[i * 3] = q.x + 0.03 * Math.sin(i * 5 + t * 4); a[i * 3 + 1] = q.y; a[i * 3 + 2] = q.z + 0.03 * Math.cos(i * 3 + t * 5); }
        nutS.g.attributes.position.needsUpdate = true; nutS.p.material.opacity = nf; nutS.p.visible = nf > 0.01; }
      // fluid leaking out of the vessels
      { const lf = val('leak', t, 0), a = leakS.g.attributes.position.array;
        for (let i = 0; i < leakS.n; i++) { const v = vessels[i % 3].geometry.parameters.path.getPointAt(hash(i * 1.3)), u = ((i / leakS.n) * 2 + t * 0.6) % 1;
          const w = T2W(me.torso, v.clone().add(V3((hash(i * 2) - 0.5) * 0.12 * u, -0.05 * u, 0.1 * u))); a[i * 3] = w.x; a[i * 3 + 1] = w.y; a[i * 3 + 2] = w.z; }
        leakS.g.attributes.position.needsUpdate = true; leakS.p.material.opacity = lf; leakS.p.visible = lf > 0.01; }
      // epinephrine from the thigh up to the chest and throat
      { const ef = val('epi', t, 0), a = epiS.g.attributes.position.array, p0 = T2W(me.thigh[0], V3(-0.06, 0, 0)), p1 = T2W(me.pelvis, V3(0, 0.1, 0.1)), p2 = T2W(me.torso, V3(0, 0.0, 0.12)), p3 = T2W(me.torso, V3(0, 0.42, 0.06));
        const cur = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
        for (let i = 0; i < epiS.n; i++) { const u = ((i / epiS.n) + t * 0.45) % 1; cur.getPointAt(u, tmp); a[i * 3] = tmp.x + 0.03 * Math.sin(i * 7); a[i * 3 + 1] = tmp.y; a[i * 3 + 2] = tmp.z + 0.03 * Math.cos(i * 3); }
        epiS.g.attributes.position.needsUpdate = true; epiS.p.material.opacity = ef; epiS.p.visible = ef > 0.01; }
      A.throat.copy(T2W(me.torso, V3(0.06, 0.45, 0.12))); A.face.copy(T2W(me.head, V3(0.12, -0.12, 0.32))); A.thigh.copy(T2W(me.thigh[0], V3(-0.09, 0, 0)));
      A.vessel.copy(T2W(me.torso, V3(0.19, 0.02, 0.26))); A.body.copy(T2W(me.torso, V3(0, 0.1, 0.25))); A.phone.copy(T2W(me.hand[1], V3(0, 0, 0)));
    }
  };
};
