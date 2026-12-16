// "What If All of Earth's History Fit Into One Day?" A giant 24-hour clock lies on the floor of a dark stage (the dial goes
// night -> day -> night). The red hand sweeps as Ava talks and each era pops up at its hour: lava at midnight, cells before
// 4 am, oxygen bubbles at noon, a fish after 8 pm, a dinosaur from 10:46 pm until a meteor at 11:40 pm, a tiny human at
// 11:59:54. "Run it again..." spins the hand back to midnight (the loop).
window.SCENE_CFG = { env: 'none', mood: 'golden', fog: 0x1a1424, fogNear: 30, fogFar: 70, exposure: 1.1 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, glowMat, dotTex, tex } = K, A = K.anchors;
  const T = window.T, END = T.dur;
  const RD = 2.8, sm = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  const at = (h, r = 2.05) => { const a = h / 24 * Math.PI * 2; return V3(Math.sin(a) * r, 0, -Math.cos(a) * r); };
  // ---------------- the dial ----------------
  const dialT = tex(2048, 2048, (x, w, h) => {
    const cx = w / 2, cy = h / 2;
    const g = x.createConicGradient(-Math.PI / 2, cx, cy);
    g.addColorStop(0, '#1b2350'); g.addColorStop(0.22, '#ff9f6a'); g.addColorStop(0.5, '#ffe7a0'); g.addColorStop(0.78, '#ff8a5c'); g.addColorStop(1, '#1b2350');
    x.fillStyle = '#2b2140'; x.fillRect(0, 0, w, h);
    x.beginPath(); x.arc(cx, cy, w * 0.49, 0, 6.283); x.fillStyle = g; x.fill();
    x.beginPath(); x.arc(cx, cy, w * 0.3, 0, 6.283); x.fillStyle = 'rgba(255,248,236,.92)'; x.fill();
    for (let i = 0; i < 96; i++) { const a = i / 96 * 6.283 - Math.PI / 2, big = i % 4 === 0, r0 = w * (big ? 0.415 : 0.445), r1 = w * 0.475;
      x.strokeStyle = '#2b2140'; x.lineWidth = big ? 12 : 5; x.beginPath(); x.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); x.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); x.stroke(); }
    x.fillStyle = '#2b2140'; x.font = '900 92px Rubik, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let hh = 0; hh < 24; hh += 2) { const a = hh / 24 * 6.283 - Math.PI / 2; x.fillText(String(hh === 0 ? 24 : hh), cx + Math.cos(a) * w * 0.355, cy + Math.sin(a) * w * 0.355); }
  });
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(RD, RD * 1.02, 0.18, 128), [clay(0x2b2140, 0.6), new THREE.MeshStandardMaterial({ map: dialT, roughness: 0.55 }), clay(0x2b2140, 0.6)]);
  dial.position.y = -0.09; dial.rotation.y = Math.PI / 2; dial.receiveShadow = true; S.add(dial);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), clay(0x241a33, 0.95)); floor.rotation.x = -Math.PI / 2; floor.position.y = -0.19; floor.receiveShadow = true; S.add(floor);
  const spot = new THREE.SpotLight(0xfff0dd, 40, 30, 0.6, 0.5, 1.2); spot.position.set(0, 10, 3); spot.target.position.set(0, 0, 0); S.add(spot); S.add(spot.target);
  // the hand: a red arrow from the centre, plus a hub
  const hand = new THREE.Group(); S.add(hand);
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, RD * 0.82), clay(0xe8352e, 0.35)); shaft.position.set(0, 0.07, -RD * 0.41); shaft.castShadow = true; hand.add(shaft);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.36, 4), clay(0xe8352e, 0.35)); tip.rotation.x = -Math.PI / 2; tip.position.set(0, 0.07, -RD * 0.85); hand.add(tip);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 32), clay(0xffd34d, 0.3)); hub.position.y = 0.08; hand.add(hub);
  const trail = new THREE.Mesh(new THREE.RingGeometry(0.45, RD * 0.97, 128, 1, 0, 0.001), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
  trail.rotation.x = -Math.PI / 2; trail.position.y = 0.012; S.add(trail);
  // ---------------- the eras ----------------
  const pop = (g, k) => { g.visible = k > 0.001; g.scale.setScalar(Math.max(0.001, k)); };
  const volcano = new THREE.Group(); volcano.position.copy(at(0.5, 1.15)); S.add(volcano);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.55, 24), clay(0x5a3a2a, 0.9)); cone.position.y = 0.27; cone.castShadow = true; volcano.add(cone);
  const lava = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 14), new THREE.MeshStandardMaterial({ color: 0xff5a1f, emissive: 0xff3a00, emissiveIntensity: 1.6 })); lava.position.y = 0.55; volcano.add(lava);
  const cells = new THREE.Group(); cells.position.copy(at(3.7, 2.0)); S.add(cells);
  for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.11 + 0.05 * hash(i), 20, 14), clay(0x7fe3a0, 0.3, { transparent: true, opacity: 0.85 }));
    c.position.set((hash(i + 3) - 0.5) * 0.5, 0.15 + 0.1 * hash(i + 5), (hash(i + 7) - 0.5) * 0.5); const n = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), clay(0x2f8a46, 0.5)); c.add(n); cells.add(c); }
  const bubbles = new THREE.Group(); bubbles.position.copy(at(12, 2.0)); S.add(bubbles);
  const bub = []; for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.07 + 0.06 * hash(i + 21), 18, 12), clay(0x9fd8ff, 0.15, { transparent: true, opacity: 0.7 })); bubbles.add(b); bub.push(b); }
  const fish = new THREE.Group(); fish.position.copy(at(20.2, 2.0)); S.add(fish);
  const fb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), clay(0xff8a3c, 0.45)); fb.scale.set(1.5, 0.8, 0.6); fish.add(fb);
  const ft = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.24, 4), clay(0xff8a3c, 0.45)); ft.rotation.z = Math.PI / 2; ft.position.x = -0.38; fish.add(ft);
  const fe = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), clay(0x2b2140, 0.4)); fe.position.set(0.2, 0.05, 0.1); fish.add(fe);
  const dino = new THREE.Group(); dino.position.copy(at(23.2, 2.0)); S.add(dino);
  const dm = clay(0x5fbf6a, 0.6);
  const db = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16), dm); db.scale.set(1.45, 0.9, 0.85); db.position.y = 0.42; db.castShadow = true; dino.add(db);
  const dn = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.5, 8, 12), dm); dn.position.set(0.42, 0.78, 0); dn.rotation.z = -0.7; dino.add(dn);
  const dh = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), dm); dh.scale.set(1.4, 0.9, 0.9); dh.position.set(0.66, 1.03, 0); dino.add(dh);
  const dtl = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.7, 12), dm); dtl.rotation.z = Math.PI / 2 + 0.25; dtl.position.set(-0.68, 0.36, 0); dino.add(dtl);
  [[-0.2, 0.14], [0.2, 0.14], [-0.2, -0.14], [0.2, -0.14]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.2, 6, 10), dm); l.position.set(x, 0.15, z); dino.add(l); });
  const de = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), clay(0x2b2140, 0.4)); de.position.set(0.76, 1.07, 0.07); dino.add(de);
  const meteor = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1, 1), new THREE.MeshStandardMaterial({ color: 0x7a5a40, emissive: 0xff7a20, emissiveIntensity: 1.2, flatShading: true })); S.add(meteor);
  const mglow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xffa050, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); S.add(mglow);
  const human = K.person({ skin: 0xf2c6a2, shirt: 0xe8352e, pants: 0x34495e, hair: 0x3a2618, hairStyle: 'short' }); const hg = new THREE.Group(); hg.add(human.g); hg.position.copy(at(23.9985, 2.45)); S.add(hg);
  human.eyes(true); window.KIT_MASCOT.stand(K, human, {});
  // ---------------- the hosts, at the front edge (outside the dial) ----------------
  const D = window.KIT_DUO(K, {
    leo: { shirt: 0x2fb39a, pants: 0x2b2b3a, hair: 0x5a3a22, hairStyle: 'curly' },
    ava: { shirt: 0xe84a8a, pants: 0x34304a, hair: 0x1d140f, hairStyle: 'pony', glasses: true },
    avaExtra: (P) => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.025, 8, 20), clay(0xffd34d, 0.3)); w.position.set(-0.08, 0, 0.0); P.hand[0].add(w); },
  });
  ['dial', 'mid', 'cells', 'oxy', 'fish', 'dino', 'human', 'leo', 'ava'].forEach(k => A[k] = V3());
  return {
    update(t) {
      const hr = val('hour', t, 0), ang = hr / 24 * Math.PI * 2;
      hand.rotation.y = -ang; hub.rotation.y = t;
      trail.geometry.dispose(); trail.geometry = new THREE.RingGeometry(0.45, RD * 0.97, 128, 1, Math.PI / 2 - ang, Math.max(0.001, ang)); trail.visible = ang > 0.002;
      const show = (h0, len = 0.25) => sm((hr - h0) / len);
      pop(volcano, show(0.0, 0.08) * (1 - val('rewind', t, 0))); lava.scale.setScalar(1 + 0.25 * Math.sin(t * 8)); lava.material.emissiveIntensity = 1.4 + 0.6 * Math.sin(t * 5);
      pop(cells, show(3.5, 0.2)); cells.children.forEach((c, i) => { c.position.y = 0.15 + 0.06 * Math.sin(t * 2 + i); });
      pop(bubbles, show(11.6, 0.4)); bub.forEach((b, i) => { const ph = (t * 0.35 + hash(i)) % 1; b.position.set((hash(i + 1) - 0.5) * 0.5, 0.1 + ph * 0.9, (hash(i + 2) - 0.5) * 0.5); b.material.opacity = 0.7 * (1 - ph); });
      pop(fish, show(20.0, 0.3)); fish.position.y = Math.max(0, Math.sin(t * 3.2)) * 0.25; fish.rotation.z = Math.cos(t * 3.2) * 0.4;
      // dinosaur: from 22:46 until the meteor at 23:40
      const dIn = show(22.7, 0.05), T_MET = val('meteor', t, -1), mt = T_MET < 0 ? -1 : t - T_MET;
      pop(dino, dIn * (hr < 23.98 ? 1 : 0)); dino.rotation.y = -0.6 + 0.08 * Math.sin(t * 1.5); dh.rotation.z = 0.15 * Math.sin(t * 2);
      if (mt > 0) { dino.rotation.z = -Math.min(1.45, mt * 3.5); dino.position.y = -Math.min(0.3, Math.max(0, mt - 0.4) * 0.3); }
      else { dino.rotation.z = 0; dino.position.y = 0; }
      const mf = T_MET < 0 ? 2 : (t - (T_MET - 0.5)) / 0.5; const from = V3(-3.5, 5, -4.5), to = at(23.2, 2.0).add(V3(0, 0.4, 0));
      meteor.visible = mf > 0 && mf < 1; meteor.position.copy(from.clone().lerp(to, Math.max(0, Math.min(1, mf)))); meteor.rotation.set(t * 5, t * 3, 0);
      mglow.visible = meteor.visible || (mt > 0 && mt < 0.6); mglow.position.copy(mt > 0 ? to : meteor.position); mglow.scale.setScalar(mt > 0 ? 1.6 + mt * 4 : 0.8); mglow.material.opacity = mt > 0 ? Math.max(0, 0.9 - mt * 1.5) : 0.8;
      // the tiny human at 11:59:54
      pop(hg, show(23.9978, 0.0005) * 0.13); hg.rotation.y = Math.PI - 0.3;
      // hosts
      const lg = D.blend(null, val('l_ask', t, 0) > 0.01 ? D.G.explain(t) : null, val('l_ask', t, 0)), wow = val('l_wow', t, 0);
      D.pose(D.leo, t, { x: -0.42, y: 0.0, z: 3.35, ry: 0.25, scale: 0.85, mood: wow > 0.5 ? 'wow' : undefined, hand: wow > 0.5 ? D.G.head().hand : lg.hand, pole: wow > 0.5 ? D.G.head().pole : lg.pole });
      const ag = D.blend(null, val('a_point', t, 0) > 0.01 ? D.G.point(-1, -0.2) : (val('a_exp', t, 0) > 0.01 ? D.G.explain(t + 1) : null), Math.max(val('a_point', t, 0), val('a_exp', t, 0)));
      D.pose(D.ava, t, { x: 0.42, y: 0.0, z: 3.35, ry: -0.25, scale: 0.85, hand: ag.hand, pole: ag.pole });
      A.dial.set(0, 0, 0); A.mid.copy(at(0, 2.5)); A.cells.copy(at(3.7, 2.0)).setY(0.4); A.oxy.copy(at(12, 2.0)).setY(0.9); A.fish.copy(at(20.2, 2.0)).setY(0.4);
      A.dino.copy(at(23.2, 2.0)).setY(1.1); A.human.copy(at(23.9985, 2.45)).setY(0.25); A.leo.set(-0.42, 1.8, 3.35); A.ava.set(0.42, 1.8, 3.35);
    }
  };
};
