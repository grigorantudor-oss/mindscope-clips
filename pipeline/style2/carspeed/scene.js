// "What If Your Car Never Stopped Speeding Up?" Leo drives, Ava rides shotgun in a red convertible on an endless
// synthwave desert highway at dusk (striped sun on the horizon, neon grid ground, cacti and poles). The world scrolls past
// faster and faster: a passenger jet alongside, smoking tires, a vapour cone + shock ring at the sound barrier, the car
// glowing hot at Mach 3, then the road drops away and the car is in orbit over a curved Earth. "Press the gas" loops back.
window.SCENE_CFG = { env: 'none', mood: 'golden', fog: 0xb0508a, fogNear: 22, fogFar: 95, exposure: 1.05 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, dotTex, tex } = K, A = K.anchors;
  // ================= road world =================
  const world = new THREE.Group(); S.add(world);
  const gridT = tex(512, 512, (x, w, h) => { x.fillStyle = '#2a1450'; x.fillRect(0, 0, w, h); x.strokeStyle = '#ff4fd8'; x.lineWidth = 6;
    for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * w / 8, 0); x.lineTo(i * w / 8, h); x.stroke(); x.beginPath(); x.moveTo(0, i * h / 8); x.lineTo(w, i * h / 8); x.stroke(); } });
  gridT.wrapS = gridT.wrapT = THREE.RepeatWrapping; gridT.repeat.set(24, 40);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 400), new THREE.MeshStandardMaterial({ map: gridT, roughness: 0.9, emissive: new THREE.Color(0x3a0f5a), emissiveIntensity: 0.6 }));
  ground.rotation.x = -Math.PI / 2; ground.position.z = -150; world.add(ground);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 400), clay(0x2b2238, 0.85)); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, -150); road.receiveShadow = true; world.add(road);
  [-2.0, 2.0].forEach(x => { const e = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 400), new THREE.MeshBasicMaterial({ color: 0xff7ad9 })); e.rotation.x = -Math.PI / 2; e.position.set(x, 0.015, -150); world.add(e); });
  const DSP = 6, dashes = []; for (let i = 0; i < 26; i++) { const d = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 2.2), new THREE.MeshBasicMaterial({ color: 0xffd34d, transparent: true }));
    d.rotation.x = -Math.PI / 2; world.add(d); dashes.push(d); }
  const solid = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 400), new THREE.MeshBasicMaterial({ color: 0xffd34d, transparent: true, opacity: 0 })); solid.rotation.x = -Math.PI / 2; solid.position.set(0, 0.02, -150); world.add(solid);
  // the striped synthwave sun + mountains
  const sunT = tex(512, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#fff27a'); g.addColorStop(0.5, '#ff9a4a'); g.addColorStop(1, '#ff3f8e');
    x.fillStyle = g; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 4, 0, 7); x.fill(); x.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 7; i++) { const y = h * 0.55 + i * h * 0.065; x.fillRect(0, y, w, 6 + i * 3.2); } });
  const sun = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ map: sunT, transparent: true, fog: false })); sun.position.set(0, 6.5, -110); world.add(sun);
  for (let i = 0; i < 16; i++) { const h = 4 + 8 * hash(i + 3); const m = new THREE.Mesh(new THREE.ConeGeometry(5 + 6 * hash(i), h, 4), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x3a1660 : 0x4c1d74, fog: false }));
    const side = i % 2 ? 1 : -1; m.position.set(side * (14 + 30 * hash(i + 8)), h / 2 - 0.5, -95 + 8 * hash(i + 5)); m.rotation.y = hash(i) * 3; world.add(m); }
  // roadside cacti + light poles (recycled as the world scrolls)
  const props = []; for (let i = 0; i < 18; i++) { const g = new THREE.Group(), side = i % 2 ? 1 : -1;
    if (i % 3 === 0) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 4, 8), clay(0x3a2a50, 0.5)); p.position.y = 2; g.add(p);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.08), clay(0x3a2a50, 0.5)); arm.position.set(-side * 0.4, 3.95, 0); g.add(arm);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffe9a0 })); lamp.position.set(-side * 0.8, 3.85, 0); g.add(lamp);
    } else { const m = clay(0x2f8a5a, 0.7); const tr = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 1.4, 6, 12), m); tr.position.y = 0.9; g.add(tr);
      const a1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.5, 6, 10), m); a1.position.set(0.32, 1.2, 0); g.add(a1);
      const a2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.4, 6, 10), m); a2.position.set(-0.3, 1.0, 0); g.add(a2); g.scale.setScalar(0.8 + 0.6 * hash(i)); }
    g.userData = { x: side * (3.0 + 5 * hash(i + 4)), z0: -i * 6.5 }; world.add(g); props.push(g); }
  // ================= the car =================
  const car = new THREE.Group(); S.add(car);
  const red = clay(0xe8352e, 0.35, { emissive: new THREE.Color(0xff5a00), emissiveIntensity: 0 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.45, 3.3), red); body.position.y = 0.55; body.castShadow = true; car.add(body);
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.18, 1.0), red); hood.position.set(0, 0.82, 1.1); hood.rotation.x = 0.06; car.add(hood);
  const trunk = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.2, 0.8), red); trunk.position.set(0, 0.84, -1.25); car.add(trunk);
  [-1, 1].forEach(sd => { const door = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.24, 1.5), red); door.position.set(sd * 0.8, 0.88, -0.1); car.add(door); });
  const glass = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.22, 0.04), new THREE.MeshPhysicalMaterial({ color: 0xcfefff, transparent: true, opacity: 0.35, roughness: 0.05 }));
  glass.position.set(0, 0.98, 0.66); glass.rotation.x = -0.55; car.add(glass);
  const bump = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.14, 0.12), clay(0xdedede, 0.3, { metalness: 0.5 })); bump.position.set(0, 0.42, 1.68); car.add(bump);
  const lights = [-0.6, 0.6].map(x => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.06, 16), new THREE.MeshBasicMaterial({ color: 0xfff6c0 })); l.rotation.x = Math.PI / 2; l.position.set(x, 0.62, 1.66); car.add(l); return l; });
  [-0.6, 0.6].forEach(x => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.04), new THREE.MeshBasicMaterial({ color: 0xff2a4a })); l.position.set(x, 0.7, -1.67); car.add(l); });
  const wheels = []; [[-0.86, 1.05], [0.86, 1.05], [-0.86, -1.05], [0.86, -1.05]].forEach(([x, z]) => { const w = new THREE.Group(); w.position.set(x, 0.33, z);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.26, 24), clay(0x1d1a22, 0.8)); tire.rotation.z = Math.PI / 2; w.add(tire);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.27, 16), clay(0xd8d8d8, 0.3, { metalness: 0.6 })); cap.rotation.z = Math.PI / 2; w.add(cap);
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.22), clay(0x9a9a9a, 0.4)); w.add(spoke); w.userData.spin = [cap, spoke]; car.add(w); wheels.push(w); });
  const wheelR = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 24), clay(0x2b2140, 0.5)); wheelR.position.set(-0.38, 0.9, 0.3); wheelR.rotation.x = -1.2; car.add(wheelR);
  // tire smoke, heat embers
  const sn = 160, smG = new THREE.BufferGeometry(); smG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(sn * 3), 3));
  const smoke = new THREE.Points(smG, new THREE.PointsMaterial({ size: 0.7, map: dotTex, color: 0xe8e0f0, transparent: true, opacity: 0, depthWrite: false })); S.add(smoke);
  const en = 120, emG = new THREE.BufferGeometry(); emG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(en * 3), 3));
  const embers = new THREE.Points(emG, new THREE.PointsMaterial({ size: 0.16, map: dotTex, color: 0xffa040, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); S.add(embers);
  // speed streaks
  const ln = 160, lnG = new THREE.BufferGeometry(); lnG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(ln * 6), 3));
  const streaks = new THREE.LineSegments(lnG, new THREE.LineBasicMaterial({ color: 0xffe6ff, transparent: true, opacity: 0, depthWrite: false })); S.add(streaks);
  // vapour cone + shock ring (sound barrier)
  const coneM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const vcone = new THREE.Mesh(new THREE.ConeGeometry(2.4, 4.6, 48, 1, true), coneM); vcone.rotation.x = -Math.PI / 2; vcone.position.set(0, 0.8, -0.6); S.add(vcone);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 8, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); ring.position.set(0, 0.8, 0.2); S.add(ring);
  // passenger jet alongside
  const jet = new THREE.Group(); jet.scale.setScalar(1.3); S.add(jet); const wh = clay(0xf4f4f8, 0.4);
  const fus = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 3.8, 8, 20), wh); fus.rotation.x = Math.PI / 2; jet.add(fus);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.08, 0.9), wh); wing.position.set(0, -0.1, 0.1); wing.rotation.y = 0; jet.add(wing);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 0.6), clay(0x1fa3a3, 0.4)); tail.position.set(0, 0.5, -2.05); jet.add(tail);
  const stab = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 0.45), wh); stab.position.set(0, 0.1, -2.05); jet.add(stab);
  [-1.3, 1.3].forEach(x => { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.6, 14), clay(0xc8c8d0, 0.35)); e.rotation.x = Math.PI / 2; e.position.set(x, -0.3, 0.35); jet.add(e); });
  for (let i = 0; i < 8; i++) { const w = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), clay(0x2b2140, 0.3)); w.position.set(0.33, 0.1, 1.2 - i * 0.3); jet.add(w); }
  // ================= orbit set =================
  const orbit = new THREE.Group(); orbit.visible = false; S.add(orbit);
  const spaceBg = new THREE.Mesh(new THREE.SphereGeometry(90, 24, 16), new THREE.MeshBasicMaterial({ color: 0x0b0a24, side: THREE.BackSide, fog: false })); orbit.add(spaceBg);
  const stG = new THREE.BufferGeometry(), sp = new Float32Array(900 * 3); for (let i = 0; i < 900; i++) { const u = hash(i) * 2 - 1, a = hash(i + 1) * 6.283, r = 80;
    sp[i * 3] = r * Math.sqrt(1 - u * u) * Math.cos(a); sp[i * 3 + 1] = r * u; sp[i * 3 + 2] = r * Math.sqrt(1 - u * u) * Math.sin(a); }
  stG.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  orbit.add(new THREE.Points(stG, new THREE.PointsMaterial({ size: 0.35, color: 0xffffff, fog: false })));
  const earthT = tex(1024, 512, (x, w, h) => { x.fillStyle = '#1f6fb8'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { x.fillStyle = i % 4 ? '#3f9a4f' : '#c9a86a'; x.beginPath(); x.ellipse(w * hash(i), h * (0.2 + 0.6 * hash(i + 2)), 30 + 90 * hash(i + 3), 20 + 50 * hash(i + 4), hash(i + 5) * 3, 0, 7); x.fill(); }
    x.fillStyle = 'rgba(255,255,255,0.75)'; for (let i = 0; i < 60; i++) { x.beginPath(); x.ellipse(w * hash(i + 50), h * hash(i + 51), 20 + 60 * hash(i + 52), 6 + 12 * hash(i + 53), 0.3, 0, 7); x.fill(); } });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(9, 64, 48), new THREE.MeshStandardMaterial({ map: earthT, roughness: 0.7, fog: false })); earth.position.set(0, -10.2, -2); orbit.add(earth);
  const atm = new THREE.Mesh(new THREE.SphereGeometry(9.35, 64, 48), new THREE.MeshBasicMaterial({ color: 0x7fc8ff, transparent: true, opacity: 0.28, fog: false, side: THREE.BackSide })); atm.position.copy(earth.position); orbit.add(atm);
  // ================= hosts =================
  const D = window.KIT_DUO(K, {
    leo: { shirt: 0xffd34d, sleeve: 0xffd34d, pants: 0x2f3e66, hair: 0x5a3a22, hairStyle: 'short', shoes: 0x2b2140 },
    ava: { shirt: 0x9a5aff, sleeve: 0x9a5aff, pants: 0x2b2b3a, hair: 0x1d140f, hairStyle: 'pony', glasses: true, shoes: 0xff4fd8 },
  });
  [D.leo, D.ava].forEach(h => { S.remove(h.W); car.add(h.W); });
  ['car', 'wheel', 'jet', 'speed', 'leo', 'ava'].forEach(k => A[k] = V3());
  return {
    update(t) {
      const set = val('set', t, 0), OR = set > 0.5; world.visible = !OR; orbit.visible = OR;
      const dist = val('dist', t, 0), vis = val('vfx', t, 0);
      // road scroll: dashes + props recycle; at high speed the dashes blur into a solid line
      dashes.forEach((d, i) => { const z = ((i * DSP + dist) % (26 * DSP)); d.position.set(0, 0.02, 6 - z); d.material.opacity = 1 - 0.85 * vis; });
      solid.material.opacity = 0.85 * vis; gridT.offset.y = dist / 10;
      props.forEach((g, i) => { const z = ((-g.userData.z0 + dist) % (18 * 6.5)); g.position.set(g.userData.x, 0, 8 - z); });
      // car: wheels spin, slight bounce, heat glow, tilt in orbit
      const spin = val('dist', t, 0) * 2.2; wheels.forEach(w => { w.userData.spin.forEach(m => m.rotation.x = -spin); });
      car.position.set(0, 0.012 * Math.sin(t * 23) * Math.min(1, vis + 0.2), 0); car.rotation.set(OR ? -0.08 : 0, 0, OR ? 0.04 * Math.sin(t) : 0);
      const heat = val('heat', t, 0); red.emissiveIntensity = 0.9 * heat; red.color.setHex(heat > 0.01 ? 0xe8352e : 0xe8352e);
      lights.forEach(l => l.material.color.setHex(0xfff6c0));
      // tire smoke at the wheels
      const sm = val('smoke', t, 0); { const a = smG.attributes.position.array; for (let i = 0; i < sn; i++) { const ph = (t * 1.6 + hash(i)) % 1, w = wheels[i % 4];
          a[i * 3] = w.position.x + (hash(i + 3) - 0.5) * 0.6 * (1 + ph * 2); a[i * 3 + 1] = 0.2 + ph * 1.4; a[i * 3 + 2] = w.position.z - ph * 4.5; }
        smG.attributes.position.needsUpdate = true; smoke.material.opacity = 0.7 * sm; smoke.visible = sm > 0.01; }
      { const a = emG.attributes.position.array; for (let i = 0; i < en; i++) { const ph = (t * 1.3 + hash(i)) % 1;
          a[i * 3] = (hash(i + 2) - 0.5) * 1.9; a[i * 3 + 1] = 0.5 + ph * 1.8; a[i * 3 + 2] = (hash(i + 4) - 0.5) * 3.2 - ph * 1.5; }
        emG.attributes.position.needsUpdate = true; embers.material.opacity = heat; embers.visible = heat > 0.01; }
      // speed streaks
      const sk = val('streak', t, 0); { const a = lnG.attributes.position.array; for (let i = 0; i < ln; i++) {
          const side = i % 2 ? 1 : -1, x = side * (1.4 + 5 * hash(i)), y = 0.2 + 4.2 * hash(i + 1), L = 1.5 + 6 * sk, z = 10 - ((t * 60 + hash(i + 2) * 60) % 60);
          a[i * 6] = x; a[i * 6 + 1] = y; a[i * 6 + 2] = z; a[i * 6 + 3] = x; a[i * 6 + 4] = y; a[i * 6 + 5] = z - L; }
        lnG.attributes.position.needsUpdate = true; streaks.material.opacity = 0.7 * sk; streaks.visible = sk > 0.01 && !OR; }
      // sound barrier: vapour cone + expanding ring
      const vc = val('vcone', t, 0), rg = val('ring', t, 0);
      coneM.opacity = 0.2 * vc; vcone.visible = vc > 0.01; vcone.scale.set(1 + 0.05 * Math.sin(t * 30), 1, 1 + 0.05 * Math.sin(t * 30));
      ring.scale.setScalar(0.5 + 9 * rg); ring.material.opacity = rg > 0.001 && rg < 0.999 ? 0.9 * (1 - rg) : 0;
      // jet
      const jt = val('jet', t, 0); jet.visible = jt > 0.01; jet.position.set(3.3, 2.7 + 0.12 * Math.sin(t * 1.3), -15 + 14 * jt); jet.rotation.set(0, 0, 0.04 * Math.sin(t));
      // hosts sit in the car (legs hidden by the body); Leo's hands on the wheel unless he asks
      const lAsk = val('l_ask', t, 0), wow = val('l_wow', t, 0);
      let lg = D.blend(D.G.hold(0.95), lAsk > 0.01 ? D.G.explain(t) : null, lAsk * 0.6); if (wow > 0.5) lg = D.G.cheer();
      D.pose(D.leo, t, { x: -0.38, y: 0.26, z: -0.05, ry: 0.05, scale: 0.66, mood: wow > 0.5 ? 'wow' : undefined, hand: lg.hand, pole: lg.pole });
      const ap = val('a_point', t, 0), aj = val('a_jet', t, 0), ae = val('a_exp', t, 0), aw = val('a_wow', t, 0);
      let ag = D.blend(null, ae > 0.01 ? D.G.explain(t + 1) : null, ae); if (ap > 0.01) ag = D.blend(ag, D.G.point(1, -0.3), ap); if (aj > 0.01) ag = D.blend(ag, D.G.point(1, 0.6), aj); if (aw > 0.5) ag = D.G.head();
      D.pose(D.ava, t, { x: 0.38, y: 0.26, z: -0.05, ry: -0.05, scale: 0.66, mood: aw > 0.5 ? 'wow' : undefined, hand: ag.hand, pole: ag.pole });
      A.car.set(0, 1.6, 0); A.wheel.set(0.86, 0.7, 1.05); A.jet.set(3.3, 3.1, -15 + 14 * jt); A.speed.set(0, 2.2, -2); A.leo.set(-0.38, 1.5, 0); A.ava.set(0.38, 1.5, 0);
    }
  };
};
