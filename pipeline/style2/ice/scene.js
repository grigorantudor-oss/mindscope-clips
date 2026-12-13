// Fall through the ice: frozen lake, snowfall, a man in a red parka in the ice hole.
// Cross-section mode shows his body under the water; x-ray shows lungs (gasp, fast breathing, water pulled in); heat view; cold limbs.
window.SCENE_CFG = { env: 'lake', mood: 'winter', fog: 0xcfe0f0, fogNear: 12, fogFar: 45, exposure: 1.05 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, glowMat, dotTex, person, ik, setOp } = K, A = K.anchors;
  const Q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));
  const rotV = (v, q) => v.clone().applyQuaternion(q);
  function standP(P, o = {}) {
    const J = { fwd: V3(0, 0, 1) }, lean = o.lean || 0;
    J.hip = V3(0, 0.88, 0); J.neckB = J.hip.clone().add(V3(0, 0.54 * Math.cos(lean), 0.54 * Math.sin(lean) + 0.02));
    J.headQ = Q(lean * 0.4 + (o.look || 0), o.turn || 0, o.tilt || 0); J.head = J.neckB.clone().add(rotV(V3(0, 0.32, 0), J.headQ));
    J.mouth = J.head.clone().add(rotV(V3(0, -0.14, 0.3), J.headQ));
    const k = o.kick || 0;
    J.hp = [V3(-0.14, 0.85, 0), V3(0.14, 0.85, 0)];
    J.kn = [V3(-0.15, 0.46, 0.06 - 0.22 * k), V3(0.15, 0.46, 0.06 + 0.22 * k)]; J.an = [V3(-0.15, 0.08, -0.05 - 0.3 * k - 0.15 * Math.abs(o.kickB || 0)), V3(0.15, 0.08, -0.05 + 0.3 * k - 0.15 * Math.abs(o.kickB || 0))];
    J.sh = [J.neckB.clone().add(V3(-0.33, -0.08, -0.02)), J.neckB.clone().add(V3(0.33, -0.08, -0.02))]; J.el = []; J.wr = [];
    for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1; const tgt = (o.hand && o.hand[s]) || V3(sg * 0.42, 0.62, 0.08);
      const r = ik(J.sh[s], tgt, 0.4, 0.4, (o.pole && o.pole[s]) || V3(sg * 0.5, -0.3, -1)); J.el.push(r.mid); J.wr.push(r.end); }
    P.pose(J); return J;
  }
  // ---------- the man ----------
  const me = person({ skin: 0xf0c3a0, shirt: 0xd9363e, sleeve: 0xd9363e, pants: 0x2b3a5c, hair: 0x6b3d22, hairStyle: 'short', shoes: 0x6b4a33 });
  const beanieM = clay(0xf2b84b, 0.85);
  const bean = new THREE.Mesh(new THREE.SphereGeometry(0.37, 36, 18, 0, Math.PI * 2, 0, 1.15), beanieM); bean.rotation.x = -0.18; bean.position.y = 0.04; me.head.add(bean);
  const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.345, 0.055, 12, 40), beanieM); cuff.rotation.x = Math.PI / 2 - 0.18; cuff.position.set(0, 0.17, -0.02); me.head.add(cuff);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), clay(0xffffff, 0.95)); pom.position.set(0, 0.42, -0.08); me.head.add(pom);
  const meW = new THREE.Group(), proneG = new THREE.Group(), rollG = new THREE.Group();
  meW.add(me.g); proneG.add(meW); rollG.add(proneG); S.add(rollG);
  me.eyes(true);
  const skin0 = new THREE.Color(0xf0c3a0), coldC = new THREE.Color(0x9db4d6);
  // ---------- anatomy ----------
  const lungM = clay(0xff9fb2, 0.45, { emissive: 0xd04a6a, emissiveIntensity: 0.25, transparent: true });
  const lungs = []; [-1, 1].forEach(s => { const l = new THREE.Mesh(new THREE.SphereGeometry(0.11, 28, 20), lungM); l.scale.set(0.85, 1.35, 0.8); l.position.set(s * 0.12, 0.08, 0.02); me.torso.add(l); lungs.push(l); });
  const trM = clay(0xffc0cc, 0.4, { transparent: true });
  const trachea = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.36, 12), trM); trachea.position.set(0, 0.36, 0.03); me.torso.add(trachea);
  const heatG = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 18), glowMat(0xff8a2a)); heatG.scale.set(0.9, 1.5, 0.7); me.torso.add(heatG);
  // particles (world space)
  function stream(n, color, size) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ size, map: dotTex, color, transparent: true, opacity: 0, depthWrite: false })); S.add(p); return { g, p, n }; }
  const puffS = stream(30, 0xffffff, 0.16), waterS = stream(30, 0x5ec8ff, 0.05), heatS = stream(70, 0xff9a3c, 0.07), bubS = stream(26, 0xdff6ff, 0.05), splS = stream(40, 0xe6f6ff, 0.05);
  const tmp = V3();
  const T2W = (o, v) => v.clone().applyMatrix4(o.matrixWorld);
  ['face', 'lungs', 'arm', 'leg', 'edge', 'body'].forEach(k => A[k] = V3());
  return {
    update(t) {
      K.snowAt(t);
      const prone = val('prone', t, 0) > 0.5, gaspK = val('gasp', t, 0), calm = val('calm', t, 0), arms = val('arms', t, 0), kickA = val('kickL', t, 0), flail = val('flail', t, 0), worry = val('worry', t, 0);
      const bob = Math.sin(t * 2.2) * 0.025 * (1 - arms);
      const dunk = val('dunk', t, 0);
      let J;
      if (!prone) {
        rollG.position.set(0, 0, 0); rollG.rotation.set(0, 0, 0); proneG.rotation.set(0, 0, 0);
        meW.rotation.y = val('face', t, Math.PI); meW.position.set(0, -1.17 + bob - 0.55 * dunk + 0.25 * arms, -0.05 * arms);
        const sw = Math.sin(t * (6 + 8 * flail)) * (0.1 + 0.25 * flail);
        const tread = [V3(-0.55, 1.17 + sw, 0.2), V3(0.55, 1.17 - sw, 0.2)];
        const onIce = [V3(-0.3, 1.2, 0.78), V3(0.3, 1.2, 0.78)];
        J = standP(me, { lean: 0.55 * arms, look: -0.42 * gaspK + 0.1 * calm - 0.25 * arms, tilt: 0.04 * Math.sin(t * 1.3), kick: kickA * Math.sin(t * 14), kickB: kickA,
          hand: [tread[0].clone().lerp(onIce[0], arms), tread[1].clone().lerp(onIce[1], arms)], pole: [V3(-0.6, -0.4, 0), V3(0.6, -0.4, 0)] });
      } else {
        const sl = val('slide', t, 0), rl = val('rollB', t, 0);
        proneG.rotation.set(Math.PI / 2, 0, 0); meW.rotation.set(0, 0, 0); meW.position.set(0, 0, 0);
        rollG.position.set(-1.25 * rl, 0.17, -0.75 + 1.65 * sl); rollG.rotation.set(0, 0, -rl * Math.PI * 2);
        J = standP(me, { look: -0.5, kick: kickA * Math.sin(t * 14), hand: [V3(-0.3, 2.05, 0.05), V3(0.3, 2.05, 0.05)], pole: [V3(-0.6, 0, -1), V3(0.6, 0, -1)] });
      }
      me.eyesO.forEach(e => { if (e.userData.bs) e.scale.copy(e.userData.bs).multiplyScalar(1 + 0.4 * Math.max(gaspK, worry)); });
      me.mouth.visible = gaspK < 0.4 && flail < 0.4; me.mouthO.visible = !me.mouth.visible;
      me.mouthO.scale.setScalar(1 + 0.6 * gaspK);
      // cold limbs, heat view, x-ray
      const cold = val('cold', t, 0); me.M.skin.color.copy(skin0).lerp(coldC, cold);
      const xs = val('xsec', t, 0), xr = val('xray', t, 0), heat = val('heat', t, 0);
      K.iceM.opacity = 1 - 0.72 * xs; K.deepM.opacity = 0.42 * xs; K.holeW.opacity = 0.92 - 0.6 * xs; K.crackM.opacity = 1 - 0.6 * xs;
      setOp([me.M.shirt, me.M.sleeve], 1 - 0.8 * xr); setOp([lungM, trM], Math.min(1, xr * 1.3)); lungs.forEach(l => l.visible = xr > 0.02); trachea.visible = xr > 0.02;
      const rate = val('brate', t, 1), amp = 0.06 + 0.18 * gaspK;
      const br = Math.sin(t * rate * Math.PI * 2) * amp + 0.25 * gaspK;
      lungs.forEach(l => { l.scale.set(0.85 * (1 + br * 0.6), 1.35 * (1 + br * 0.5), 0.8 * (1 + br * 0.5)); });
      lungM.emissiveIntensity = 0.25 + 0.6 * gaspK + 0.4 * val('flood', t, 0);
      heatG.visible = heat > 0.01; heatG.material.opacity = heat * (0.45 + 0.1 * Math.sin(t * 4));
      me.g.updateMatrixWorld(true);
      // breath clouds from the mouth (rate follows breathing)
      const mouthW = T2W(me.head, V3(0, -0.14, 0.32));
      { const a = puffS.g.attributes.position.array, pz = val('puffs', t, 1) * (prone ? 0 : 1) * (1 - dunk);
        for (let i = 0; i < puffS.n; i++) { const u = ((i / puffS.n) + t * 0.35 * rate) % 1; const dir = T2W(me.head, V3(0, -0.2, 0.9)).sub(mouthW).normalize();
          a[i * 3] = mouthW.x + dir.x * u * 0.5 + 0.05 * Math.sin(i * 3); a[i * 3 + 1] = mouthW.y + u * 0.25 + dir.y * u * 0.3; a[i * 3 + 2] = mouthW.z + dir.z * u * 0.5 + 0.05 * Math.cos(i * 5); }
        puffS.g.attributes.position.needsUpdate = true; puffS.p.material.opacity = 0.55 * pz; puffS.p.visible = pz > 0.01; puffS.p.material.size = 0.12 + 0.1 * gaspK; }
      // water pulled into the lungs during the dunk-gasp
      { const fl = val('flood', t, 0), lungW = T2W(me.torso, V3(0, 0.1, 0.05)), a = waterS.g.attributes.position.array;
        for (let i = 0; i < waterS.n; i++) { const u = ((i / waterS.n) + t * 0.6) % 1; const p0 = T2W(me.head, V3(0.1 * Math.sin(i), -0.14, 0.6)), p1 = mouthW, p2 = T2W(me.torso, V3(0, 0.38, 0.05));
          const q = u < 0.4 ? p0.clone().lerp(p1, u / 0.4) : u < 0.7 ? p1.clone().lerp(p2, (u - 0.4) / 0.3) : p2.clone().lerp(lungW, (u - 0.7) / 0.3);
          a[i * 3] = q.x; a[i * 3 + 1] = q.y; a[i * 3 + 2] = q.z; }
        waterS.g.attributes.position.needsUpdate = true; waterS.p.material.opacity = fl; waterS.p.visible = fl > 0.01; }
      // bubbles when the head is under
      { const a = bubS.g.attributes.position.array; for (let i = 0; i < bubS.n; i++) { const u = ((i / bubS.n) + t * 0.8) % 1; a[i * 3] = mouthW.x + 0.06 * Math.sin(i * 7 + t * 5); a[i * 3 + 1] = Math.min(-0.02, mouthW.y + u * 0.8); a[i * 3 + 2] = mouthW.z + 0.05 * Math.cos(i * 3); }
        bubS.g.attributes.position.needsUpdate = true; bubS.p.material.opacity = dunk; bubS.p.visible = dunk > 0.01; }
      // heat leaving the body into the water
      { const hf = val('heatflow', t, 0), a = heatS.g.attributes.position.array, c = T2W(me.torso, V3(0, -0.05, 0));
        for (let i = 0; i < heatS.n; i++) { const u = ((i / heatS.n) * 3 + t * 0.5) % 1, ang = hash(i * 2.1) * 6.283, el = (hash(i * 3.3) - 0.5) * 1.4;
          const r = 0.25 + u * 1.1; a[i * 3] = c.x + Math.cos(ang) * r; a[i * 3 + 1] = Math.min(-0.08, c.y + el * r * 0.8); a[i * 3 + 2] = c.z + Math.sin(ang) * r; }
        heatS.g.attributes.position.needsUpdate = true; heatS.p.material.opacity = hf * 0.9; heatS.p.visible = hf > 0.01; }
      // splashes while kicking / flailing
      { const sp = Math.max(kickA, flail * 0.8), a = splS.g.attributes.position.array, base = prone ? V3(0, 0, -0.2) : V3(0, 0, 0);
        for (let i = 0; i < splS.n; i++) { const u = ((i / splS.n) * 2 + t * 1.6) % 1, ang = hash(i * 4.4) * 6.283;
          a[i * 3] = base.x + Math.cos(ang) * (0.3 + 0.35 * u); a[i * 3 + 1] = 0.02 + Math.sin(u * Math.PI) * 0.35; a[i * 3 + 2] = base.z + Math.sin(ang) * (0.3 + 0.35 * u) * 0.8; }
        splS.g.attributes.position.needsUpdate = true; splS.p.material.opacity = sp * 0.85; splS.p.visible = sp > 0.01; }
      A.face.copy(T2W(me.head, V3(0.15, 0.05, 0.34))); A.lungs.copy(T2W(me.torso, V3(0.14, 0.12, 0.1))); A.arm.copy(T2W(me.hand[1], V3(0, 0, 0)));
      A.leg.copy(T2W(me.shin[1], V3(0, 0, 0.05))); A.edge.set(0, 0.02, 0.9); A.body.copy(T2W(me.torso, V3(0, 0, 0.15)));
    }
  };
};
