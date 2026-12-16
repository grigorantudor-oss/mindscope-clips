// "What If All 8 Billion of Us Moved to Mars?" Leo & Ava in space helmets on a red Mars plain under a butterscotch sky,
// a silver rocket behind them. A horizon full of rockets (80 million launches), a rocket crossing the sky (7 months), Leo's
// low-gravity jump (38%), Leo takes his helmet off -> the water on his tongue and in his eyes bubbles, helmet back on,
// frost (-60 C). "So, who's packing first?" puts everything back for the loop.
window.SCENE_CFG = { env: 'none', mood: 'golden', fog: 0xd9a27a, fogNear: 14, fogFar: 60, exposure: 1.08 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, dotTex, tex } = K, A = K.anchors;
  const T = window.T, END = T.dur;
  // ---------------- Mars ground, rocks, hills ----------------
  const groundT = tex(1024, 1024, (x, w, h) => { x.fillStyle = '#b5532c'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { x.fillStyle = ['rgba(140,55,25,.35)', 'rgba(215,120,70,.3)', 'rgba(95,40,20,.3)'][i % 3]; x.beginPath(); x.arc(hash(i) * w, hash(i + 9) * h, 2 + 16 * hash(i + 4) ** 3, 0, 6.283); x.fill(); } });
  groundT.wrapS = groundT.wrapT = THREE.RepeatWrapping; groundT.repeat.set(10, 10);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 160, 1, 1), clay(0xffffff, 0.95, { map: groundT })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; S.add(ground);
  for (let i = 0; i < 26; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12 + 0.35 * hash(i + 1), 0), clay(0x7a3a20, 0.9, { flatShading: true }));
    const a = hash(i + 3) * 6.283, d = 2.2 + 9 * hash(i + 5); r.position.set(Math.cos(a) * d, 0.05, -Math.abs(Math.sin(a) * d) + 1.5); r.rotation.set(hash(i), hash(i + 2) * 3, 0); r.castShadow = true; S.add(r); }
  [[-14, -30, 9], [10, -34, 12], [26, -40, 10], [-30, -42, 14]].forEach(([x, z, s]) => { const h = new THREE.Mesh(new THREE.SphereGeometry(s, 32, 16), clay(0xc0693d, 0.95)); h.scale.y = 0.28; h.position.set(x, -0.5, z); S.add(h); });
  // ---------------- rockets ----------------
  const mkRocket = (sc) => { const g = new THREE.Group(); const m = clay(0xdfe3ea, 0.25, { metalness: 0.6 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 3.2, 32), m); body.position.y = 1.8; body.castShadow = true; g.add(body);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.0, 32), m); nose.position.y = 3.9; g.add(nose);
    for (let k = 0; k < 3; k++) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.8, 0.6), clay(0x3b4a6b, 0.4)); const a = k * 2.094; f.position.set(Math.cos(a) * 0.45, 0.55, Math.sin(a) * 0.45); f.rotation.y = -a; g.add(f); }
    const win = new THREE.Mesh(new THREE.CircleGeometry(0.14, 24), clay(0x7fc8ff, 0.1)); win.position.set(0, 2.7, 0.425); g.add(win);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.4, 20), new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.9 })); flame.rotation.x = Math.PI; flame.position.y = -0.55; g.add(flame); g.userData.flame = flame;
    g.scale.setScalar(sc); return g; };
  const rocket = mkRocket(0.9); rocket.position.set(1.45, 0, -3.3); S.add(rocket); rocket.userData.flame.visible = false;
  const flyer = mkRocket(0.5); S.add(flyer);
  const fleetG = new THREE.Group(); S.add(fleetG);
  const fleet = []; for (let i = 0; i < 70; i++) { const r = mkRocket(0.32); r.userData.flame.visible = false; r.position.set((i % 14 - 6.5) * 2.1 + (hash(i) - 0.5), 0, -14 - Math.floor(i / 14) * 5); fleetG.add(r); fleet.push(r); }
  // ---------------- Leo & Ava in helmets ----------------
  const glass = () => new THREE.MeshPhysicalMaterial({ color: 0xdff4ff, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0, clearcoat: 1, depthWrite: false });
  let leoHelm = null, avaHelm = null, bubbles = [];
  const D = window.KIT_DUO(K, {
    leo: { shirt: 0xf2f2f2, sleeve: 0xf2f2f2, pants: 0xe0e0e0, hair: 0x5a3a22, hairStyle: 'short', shoes: 0x4a4a55 },
    ava: { shirt: 0xf2f2f2, sleeve: 0xf2f2f2, pants: 0xe0e0e0, hair: 0x1d140f, hairStyle: 'pony', glasses: true, shoes: 0x4a4a55 },
    leoExtra: (P) => { leoHelm = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 24), glass()); P.head.add(leoHelm);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.07, 10, 32), clay(0xff7a3c, 0.5)); ring.rotation.x = Math.PI / 2; ring.position.y = -0.38; leoHelm.add(ring);
      for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), clay(0xffffff, 0.1, { transparent: true, opacity: 0.85 })); P.head.add(b); bubbles.push(b); }
      const patch = new THREE.Mesh(new THREE.CircleGeometry(0.07, 16), clay(0xff7a3c, 0.6)); patch.position.set(-0.2, 0.25, 0.2); patch.lookAt(-0.6, 0.6, 1.2); P.torso.add(patch); },
    avaExtra: (P) => { avaHelm = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 24), glass()); P.head.add(avaHelm);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.07, 10, 32), clay(0x3fb8a0, 0.5)); ring.rotation.x = Math.PI / 2; ring.position.y = -0.38; avaHelm.add(ring); },
  });
  const thermo = new THREE.Group(); S.add(thermo);
  const tube = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 1.0, 8, 16), clay(0xffffff, 0.1, { transparent: true, opacity: 0.6 })); tube.position.y = 0.75; thermo.add(tube);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 14), clay(0x3fa8ff, 0.3)); bulb.position.y = 0.1; thermo.add(bulb);
  const merc = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 12), clay(0x3fa8ff, 0.3)); thermo.add(merc);
  ['leo', 'leoFace', 'ava', 'rocket', 'fleet', 'flyer', 'thermo'].forEach(k => A[k] = V3());
  return {
    update(t) {
      // low-gravity jump (38%): a slow, high hop
      const jt = val('jump', t, 0), jy = jt > 0 ? 1.25 * Math.sin(Math.PI * Math.min(1, jt)) : 0;
      const off = val('helmOff', t, 0), frost = val('frost', t, 0), boil = val('boil', t, 0);
      const lg = D.blend(null, val('l_ask', t, 0) > 0.01 ? D.G.explain(t) : null, val('l_ask', t, 0)), wow = val('l_wow', t, 0);
      const handsHelm = val('l_hold', t, 0) > 0.5 ? D.G.head() : (wow > 0.5 ? D.G.cheer() : lg);
      D.pose(D.leo, t, { x: -0.38, y: jy, z: 0.2, ry: 0.28, scale: 0.9, mood: wow > 0.5 || boil > 0.3 ? 'wow' : undefined, hand: handsHelm.hand, pole: handsHelm.pole, crouch: jt > 0 && jt < 0.08 ? 0.4 : 0 });
      const ag = D.blend(null, val('a_point', t, 0) > 0.01 ? D.G.point(-1, 0.3) : (val('a_exp', t, 0) > 0.01 ? D.G.explain(t + 1) : null), Math.max(val('a_point', t, 0), val('a_exp', t, 0)));
      D.pose(D.ava, t, { x: 0.38, y: 0, z: 0.2, ry: -0.28, scale: 0.9, hand: ag.hand, pole: ag.pole });
      // Leo's helmet comes off (floats up), bubbles on his tongue and eyes, then back on; frost later
      if (leoHelm) { leoHelm.position.set(0.15 * off, 0.95 * off, -0.1 * off); leoHelm.rotation.z = 0.6 * off; leoHelm.material.opacity = 0.22 + 0.5 * frost; leoHelm.material.color.setRGB(0.87 + 0.13 * frost, 0.96 + 0.04 * frost, 1); }
      bubbles.forEach((b, i) => { const base = i % 3 === 0 ? V3(-0.12, 0.03, 0.32) : i % 3 === 1 ? V3(0.12, 0.03, 0.32) : V3(0, -0.16, 0.31);
        const ph = (t * 1.6 + hash(i) * 3) % 1; b.position.set(base.x + (hash(i + 4) - 0.5) * 0.12, base.y + ph * 0.25, base.z + 0.02); b.scale.setScalar(Math.max(0.001, boil * (0.6 + ph))); b.visible = boil > 0.01; });
      // the parked rocket; the fleet on the horizon; a rocket crossing the sky
      fleetG.visible = val('fleet', t, 0) > 0.01; const fk = val('fleet', t, 0);
      fleet.forEach((r, i) => { const k = Math.max(0.001, Math.min(1, fk * 70 - i * 0.6)); r.scale.setScalar(0.32 * k); });
      const fl = val('fly', t, -1); flyer.visible = fl >= 0 && fl <= 1;
      if (flyer.visible) { flyer.position.set(-7 + 14 * fl, 3 + 2.5 * Math.sin(Math.PI * fl), -9); flyer.rotation.z = -Math.PI / 2 + 0.35 * Math.cos(Math.PI * fl); flyer.userData.flame.scale.setScalar(0.8 + 0.2 * Math.sin(t * 40)); }
      // thermometer: blue column drops
      const th = val('thermo', t, 0); thermo.visible = th > 0.01; thermo.position.set(-1.25, 0.9, 0.6); thermo.scale.setScalar(Math.max(0.001, th));
      const lev = 1 - 0.8 * val('cold', t, 0); merc.scale.y = Math.max(0.05, lev); merc.position.y = 0.25 + 0.5 * lev;
      A.leo.set(-0.38, 1.95 + jy, 0.2); A.leoFace.set(-0.38, 1.55 + jy, 0.5); A.ava.set(0.38, 1.95, 0.2); A.rocket.set(1.45, 3.8, -3.3); A.fleet.set(0, 1.2, -16); A.flyer.copy(flyer.position); A.thermo.set(-1.25, 2.0, 0.6);
    }
  };
};
