// Stop eating for 3 days: sunny kitchen (day/night window, wall clock, DAY calendar on the fridge), one young man (YOU).
// X-ray: liver with stored sugar cubes, stomach (hunger waves), belly fat, thigh muscle, brain glowing blue (sugar) -> orange (ketones).
window.SCENE_CFG = { env: 'kitchen', mood: 'kitchen', fog: 0xcdb7ee, fogNear: 8, fogFar: 22, exposure: 1.1 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, glowMat, dotTex, person, ik, setOp } = K, A = K.anchors;
  const Q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));
  const rotV = (v, q) => v.clone().applyQuaternion(q);
  function sit(P, o = {}) {
    const lean = o.lean || 0.08, J = { fwd: V3(0, 0, 1) };
    J.hip = V3(0, 0.6, -0.02);
    J.hp = [V3(-0.14, 0.58, 0), V3(0.14, 0.58, 0)]; J.kn = [V3(-0.15, 0.55, 0.42), V3(0.15, 0.55, 0.42)]; J.an = [V3(-0.16, 0.1, 0.46), V3(0.16, 0.1, 0.46)];
    J.neckB = J.hip.clone().add(V3(0, 0.54 * Math.cos(lean), 0.54 * Math.sin(lean)));
    J.headQ = Q(lean + (o.look || 0), o.turn || 0, -(o.tilt || 0)); J.head = J.neckB.clone().add(rotV(V3(0, 0.32, 0), J.headQ));
    J.mouth = J.head.clone().add(rotV(V3(0, -0.14, 0.3), J.headQ));
    J.sh = [J.neckB.clone().add(V3(-0.33, -0.08, -0.02)), J.neckB.clone().add(V3(0.33, -0.08, -0.02))]; J.el = []; J.wr = [];
    for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1; let tgt = V3(sg * 0.2, 0.84, 0.42), pole = V3(sg * 0.6, -0.5, -0.4);
      if (o.hand && o.hand[s]) tgt = typeof o.hand[s] === 'function' ? o.hand[s](J) : o.hand[s];
      if (o.pole && o.pole[s]) pole = o.pole[s];
      const r = ik(J.sh[s], tgt, 0.4, 0.4, pole); J.el.push(r.mid); J.wr.push(r.end); }
    P.pose(J); return J;
  }
  function standP(P, o = {}) {
    const J = { fwd: V3(0, 0, 1) };
    J.hip = V3(0, 0.88, 0); J.neckB = V3(0, 1.42, 0.02); J.headQ = Q(o.look || 0, o.turn || 0, 0); J.head = J.neckB.clone().add(rotV(V3(0, 0.32, 0), J.headQ));
    J.mouth = J.head.clone().add(rotV(V3(0, -0.14, 0.3), J.headQ));
    J.hp = [V3(-0.14, 0.85, 0), V3(0.14, 0.85, 0)]; J.kn = [V3(-0.15, 0.46, 0.02), V3(0.15, 0.46, 0.02)]; J.an = [V3(-0.15, 0.06, 0), V3(0.15, 0.06, 0)];
    J.sh = [V3(-0.33, 1.34, 0), V3(0.33, 1.34, 0)]; J.el = []; J.wr = [];
    for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1; const tgt = (o.hand && o.hand[s]) || V3(sg * 0.42, 0.62, 0.08);
      const r = ik(J.sh[s], tgt, 0.4, 0.4, V3(sg * 0.4, -0.2, -1)); J.el.push(r.mid); J.wr.push(r.end); }
    P.pose(J); return J;
  }
  // ---------- the faster ----------
  const me = person({ skin: 0xb67a52, shirt: 0x2f8fd8, pants: 0x8c8fa6, hair: 0x1b1210, hairStyle: 'curly', shoes: 0xffffff });
  const meW = new THREE.Group(); meW.add(me.g); S.add(meW); K.chair(0, -0.02, 0);
  me.eyes(true);
  // ---------- anatomy ----------
  const livM = clay(0x9a3a32, 0.45, { emissive: 0x5a1010, emissiveIntensity: 0.3, transparent: true });
  const liver = new THREE.Mesh(new THREE.SphereGeometry(0.1, 32, 24), livM); liver.scale.set(2.3, 1.15, 1.3); liver.rotation.z = -0.25; liver.position.set(-0.08, -0.04, 0.07); me.torso.add(liver);
  const stoM = clay(0xf58aa8, 0.4, { emissive: 0xc02a5a, emissiveIntensity: 0.2, transparent: true });
  const stomach = new THREE.Mesh(new THREE.SphereGeometry(0.075, 28, 20), stoM); stomach.scale.set(1.3, 0.85, 0.9); stomach.rotation.z = 0.5; stomach.position.set(0.12, -0.05, 0.1); me.torso.add(stomach);
  const sugM = clay(0xeaf7ff, 0.25, { emissive: 0x6ab8ff, emissiveIntensity: 0.6, transparent: true });
  const cubes = []; for (let i = 0; i < 16; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.026, 0.026), sugM); c.position.set(-0.2 + 0.24 * hash(i * 1.3), -0.06 + 0.07 * hash(i * 2.1), 0.17 + 0.04 * hash(i * 3.7)); c.rotation.set(hash(i) * 3, hash(i * 5) * 3, 0); c.userData.k = hash(i * 7.7); me.torso.add(c); cubes.push(c); }
  const fatM = clay(0xffd54a, 0.4, { emissive: 0xc08a10, emissiveIntensity: 0.25, transparent: true });
  const fats = []; for (let i = 0; i < 12; i++) { const a = -1.1 + 2.2 * (i / 11); const f = new THREE.Mesh(new THREE.SphereGeometry(0.045 + 0.02 * hash(i * 4.1), 18, 14), fatM);
    f.position.set(Math.sin(a) * 0.24, -0.24 - 0.05 * hash(i * 3.3), Math.cos(a) * 0.17); me.torso.add(f); fats.push(f); }
  const musM = clay(0xe8414a, 0.4, { emissive: 0x8a1020, emissiveIntensity: 0.3, transparent: true });
  const muscle = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.2, 8, 20), musM); me.thigh[1].add(muscle);
  const fibers = []; for (let i = 0; i < 5; i++) { const fb = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.28, 6), clay(0xffb0b0, 0.4, { transparent: true })); fb.position.set(-0.05 + 0.025 * i, 0, 0.07); muscle.add(fb); fibers.push(fb); }
  const brM = clay(0xff9fbf, 0.45, { emissive: 0xc04a7a, emissiveIntensity: 0.25, transparent: true });
  const brain = new THREE.Group(); brain.position.set(0, 0.07, -0.02); me.head.add(brain);
  [-1, 1].forEach(s => { const h = new THREE.Mesh(new THREE.SphereGeometry(0.13, 32, 24), brM); h.scale.set(0.82, 0.85, 1.15); h.position.x = s * 0.07; brain.add(h); });
  const bGlow = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 18), glowMat(0x5ab8ff)); brain.add(bGlow);
  const blue = new THREE.Color(0x5ab8ff), orange = new THREE.Color(0xff8a2a);
  // particle streams in world space
  function stream(n, color, size) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ size, map: dotTex, color, transparent: true, opacity: 0, depthWrite: false })); S.add(p); return { g, p, n }; }
  const sugS = stream(36, 0xbfe6ff, 0.05), ketS = stream(40, 0xffa040, 0.06), fatS = stream(24, 0xffe070, 0.05), musS = stream(20, 0xff6a6a, 0.045);
  const tmp = V3();
  function flow(st, curve, amt, t, speed, jit) { const a = st.g.attributes.position.array;
    for (let i = 0; i < st.n; i++) { const u = ((i / st.n) + t * speed) % 1; curve.getPointAt(u, tmp);
      a[i * 3] = tmp.x + jit * Math.sin(i * 7 + t * 9); a[i * 3 + 1] = tmp.y + jit * Math.cos(i * 3 + t * 7); a[i * 3 + 2] = tmp.z + jit * Math.sin(i * 5 + t * 11); }
    st.g.attributes.position.needsUpdate = true; st.p.material.opacity = Math.min(1, amt); st.p.visible = amt > 0.01; }
  const tabM = []; K.table.traverse(o => { if (o.isMesh) tabM.push(o.material); });
  ['liver', 'stomach', 'fat', 'muscle', 'brain', 'face', 'scale'].forEach(k => A[k] = V3());
  return {
    update(t) {
      const stand = val('stand', t, 0) > 0.5, hold = val('hold', t, 0), shrug = val('shrug', t, 0), wide = val('wide', t, 0), sip = val('sip', t, 0), hh = val('headH', t, 0);
      let J;
      if (stand) { meW.position.set(1.75, 0.06, 0.55); J = standP(me, { look: 0.25 }); }
      else { meW.position.set(0, 0, 0);
        const stomachT = V3(0.07, 0.9, 0.22), rest = [V3(-0.36, 0.84, 0.36), V3(0.36, 0.84, 0.36)];
        J = sit(me, { lean: 0.08 + 0.05 * hold, look: -0.1 * shrug + 0.12 * hold, tilt: 0.1 * shrug + 0.03 * Math.sin(t * 1.2),
          hand: [hh > 0.01 ? (j => rest[0].clone().lerp(j.head.clone().add(V3(-0.3, 0.02, 0.05)), hh)) : shrug > 0.01 ? rest[0].clone().lerp(V3(-0.5, 1.02, 0.36), shrug) : hold > 0.01 ? rest[0].clone().lerp(stomachT.clone().add(V3(-0.1, 0.02, 0)), hold) : null,
                 hh > 0.01 ? (j => rest[1].clone().lerp(j.head.clone().add(V3(0.3, 0.02, 0.05)), hh)) : shrug > 0.01 ? rest[1].clone().lerp(V3(0.5, 1.02, 0.36), shrug) : sip > 0.01 ? (j => V3(0.1, 0.86, 0.5).lerp(j.mouth.clone().add(V3(0.04, -0.04, 0.1)), sip)) : hold > 0.01 ? rest[1].clone().lerp(stomachT, hold) : null],
          pole: [shrug > 0.01 ? V3(-0.6, -0.8, 0) : null, shrug > 0.01 ? V3(0.6, -0.8, 0) : null] }); }
      me.eyesO.forEach(e => { if (e.userData.bs) e.scale.copy(e.userData.bs).multiplyScalar(1 + 0.45 * wide); });
      me.mouth.visible = wide < 0.5; me.mouthO.visible = wide >= 0.5;
      // glass of water follows the right hand while sipping
      me.g.updateMatrixWorld(true);
      if (sip > 0.01 && !stand) { me.hand[1].getWorldPosition(tmp); K.glass.position.set(tmp.x - 0.02, tmp.y - 0.08, tmp.z - 0.72 + 0.03); K.glass.rotation.x = -0.6 * sip; }
      else { K.glass.position.set(0.27, 0.8, -0.2); K.glass.rotation.x = 0; }
      // world: day/night, clock, calendar
      const sun = val('sun', t, 1), hr = val('clock', t, 10);
      K.winNight.opacity = 1 - sun; K.lampL.intensity = 5 * (1 - sun) + 0.6;
      K.hemi.intensity = 0.55 + 0.65 * sun; K.key.intensity = 0.9 + 1.7 * sun; K.key.color.setHex(sun > 0.5 ? 0xfff0d8 : 0xbfd0ff);
      K.clockH.rotation.z = -hr / 12 * Math.PI * 2; K.clockM.rotation.z = -hr * Math.PI * 2;
      const dn = Math.round(val('day', t, 3)); K.calMat.map = K.dayTex[Math.max(0, Math.min(2, dn - 1))];
      K.scaleScr.emissiveIntensity = 0.3 + 1.2 * val('scr', t, 0);
      // x-ray
      const xr = val('xray', t, 0), xh = val('xrayH', t, 0), xl = val('xrayL', t, 0);
      setOp([me.M.shirt, me.M.sleeve], 1 - 0.82 * xr); setOp([me.M.face, me.M.hair], 1 - 0.74 * xh); setOp([me.M.skin], 1 - 0.55 * Math.max(xr * 0.6, xh));
      setOp([me.M.pants], 1 - 0.8 * Math.max(xl, xr * 0.5));
      setOp(tabM, 1 - 0.85 * Math.max(xr, xl));
      setOp([livM, stoM, fatM, sugM], Math.min(1, xr * 1.25)); [liver, stomach].concat(fats, cubes).forEach(m => m.visible = xr > 0.02);
      setOp([musM], Math.min(1, xl * 1.25)); muscle.visible = xl > 0.02; fibers.forEach(f => { f.visible = xl > 0.02; f.material.opacity = xl; });
      setOp([brM], Math.min(1, xh * 1.25)); brain.visible = xh > 0.02;
      // stored sugar drains; hunger growls; fat shrinks; muscle glows
      const store = val('store', t, 1); cubes.forEach(c => { const on = c.userData.k < store; c.visible = c.visible && on; c.scale.setScalar(on ? 1 : 0.01); });
      const gr = val('growl', t, 0), wob = gr * (0.5 + 0.5 * Math.sin(t * 22));
      stomach.scale.set(1.7 * (1 + 0.18 * wob), 1.1 * (1 + 0.14 * wob), 1.15); stoM.emissiveIntensity = 0.2 + 0.9 * gr;
      const fb = val('fatburn', t, 0); fats.forEach((f, i) => f.scale.setScalar(1 - 0.35 * fb + 0.06 * fb * Math.sin(t * 6 + i)));
      musM.emissiveIntensity = 0.3 + 0.8 * val('musglow', t, 0) * (0.6 + 0.4 * Math.sin(t * 10));
      livM.emissiveIntensity = 0.3 + 0.7 * val('livglow', t, 0) * (0.7 + 0.3 * Math.sin(t * 8));
      const bf = val('bfuel', t, 0); bGlow.material.color.copy(blue).lerp(orange, bf); bGlow.material.opacity = xh * (0.3 + 0.15 * Math.sin(t * 5)) * val('bglow', t, 1);
      brM.emissive.copy(new THREE.Color(0xc04a7a)).lerp(orange, 0.5 * bf);
      // streams
      const T2W = (o, v) => v.clone().applyMatrix4(o.matrixWorld);
      const livW = T2W(me.torso, V3(-0.08, -0.03, 0.1)), brW = T2W(me.head, V3(0, 0.07, 0));
      const up = new THREE.CatmullRomCurve3([livW, T2W(me.torso, V3(-0.02, 0.15, 0.1)), T2W(me.torso, V3(0, 0.42, 0.06)), T2W(me.head, V3(0, -0.4, 0.02)), brW]);
      flow(sugS, up, val('sugarflow', t, 0) * Math.max(xr, xh), t, 0.35, 0.012);
      flow(ketS, up, val('ketoflow', t, 0) * Math.max(xr, xh), t, 0.3, 0.015);
      flow(fatS, new THREE.CatmullRomCurve3([T2W(me.torso, V3(0.2, -0.27, 0.14)), T2W(me.torso, V3(0.05, -0.2, 0.17)), T2W(me.torso, V3(-0.05, -0.1, 0.14)), livW]), val('fatflow', t, 0) * xr, t, 0.5, 0.01);
      flow(musS, new THREE.CatmullRomCurve3([T2W(me.thigh[1], V3(0, 0, 0.05)), T2W(me.pelvis, V3(0.1, 0.2, 0.2)), T2W(me.torso, V3(0, -0.2, 0.14)), livW]), val('musflow', t, 0) * Math.max(xl, xr), t, 0.45, 0.01);
      // anchors
      A.liver.copy(T2W(me.torso, V3(-0.16, -0.02, 0.14))); A.stomach.copy(T2W(me.torso, V3(0.14, -0.07, 0.14))); A.fat.copy(T2W(me.torso, V3(0.2, -0.27, 0.16)));
      A.muscle.copy(T2W(me.thigh[1], V3(0.05, 0, 0.06))); A.brain.copy(T2W(me.head, V3(0.1, 0.16, 0.05))); A.face.set(0, 0, 0.35).applyMatrix4(me.head.matrixWorld);
      K.scaleG.updateMatrixWorld(true); A.scale.copy(T2W(K.scaleG, V3(0, 0.07, 0.15)));
    }
  };
};
