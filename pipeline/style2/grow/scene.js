// "What If You Grew 1 cm Every Second?" Five little worlds, each built at its own scale so Leo always fills the frame:
// A) a pastel house front door (bonk), B) a park with a giraffe, C) a town with a 6-story building and tiny Ava (legs
// crack; the 1-cube vs 8-cube square-cube diagram), D) a city with a supertall tower, E) a mountain range with Everest
// and a sea of clouds. Leo grows inside each world; Ava stays 1.6 m. "I'll stand up slowly" loops back to the door.
window.SCENE_CFG = { env: 'none', mood: 'sunny', fog: 0xdff0ff, fogNear: 14, fogFar: 46, exposure: 1.05 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, dotTex, tex } = K, A = K.anchors;
  const U = 1.45 / 1.7;               // host scale 0.72 ~ 1.45 units tall for 1.7 m
  const F = [U, 3.2 / 5.6, 3.4 / 19.7, 3.4 / 866, 3.6 / 8849];   // world units per metre in each set
  const sets = [0, 1, 2, 3, 4].map(() => { const g = new THREE.Group(); g.visible = false; S.add(g); return g; });
  const ground = (g, col) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), clay(col, 0.95)); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; g.add(m); };
  const box = (g, w, h, d, col, x, y, z, r = 0.8) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), clay(col, r)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  const winTex = (cols, rows, base, win) => tex(256, 256, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); x.fillStyle = win;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) x.fillRect((c + 0.25) * w / cols, (r + 0.25) * h / rows, w / cols * 0.5, h / rows * 0.5); });
  // ---------- A: house front door ----------
  { const g = sets[0]; ground(g, 0x9fd88a);
    const wall = 0xffd6e0, dw = 2.03 * F[0], dh = 0.95 * F[0];
    box(g, 3.2, dw + 0.9, 0.3, wall, -1.6 - dh / 2 - 0.0, (dw + 0.9) / 2, -0.4); box(g, 3.2, dw + 0.9, 0.3, wall, 1.6 + dh / 2, (dw + 0.9) / 2, -0.4);
    box(g, dh, 0.9, 0.3, wall, 0, dw + 0.45, -0.4);
    const frm = 0xffffff; box(g, 0.08, dw, 0.34, frm, -dh / 2 - 0.04, dw / 2, -0.4); box(g, 0.08, dw, 0.34, frm, dh / 2 + 0.04, dw / 2, -0.4); box(g, dh + 0.16, 0.08, 0.34, frm, 0, dw + 0.04, -0.4);
    const door = box(g, dh * 0.95, dw * 0.98, 0.06, 0x1fa3a3, -dh * 0.75, dw / 2, -0.05); door.rotation.y = -1.2; door.position.x = -dh / 2 + 0.05; door.position.z = -0.3 + 0.0;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(4.6, 1.6, 4), clay(0xb85a6a, 0.8)); roof.rotation.y = Math.PI / 4; roof.position.set(0, dw + 0.9 + 0.8, -1.6); roof.scale.set(1.2, 1, 0.5); g.add(roof);
    [-2.2, 2.2].forEach(x => { const w = box(g, 0.8, 0.7, 0.05, 0xbfe9ff, x, 1.25, -0.23, 0.2); });
    for (let i = 0; i < 9; i++) box(g, 0.08, 0.6, 0.08, 0xffffff, -3.6 + i * 0.25, 0.3, 1.6);
    box(g, 2.3, 0.06, 0.06, 0xffffff, -2.6, 0.5, 1.6);
    const tr = new THREE.Mesh(new THREE.SphereGeometry(0.9, 18, 14), clay(0x5fb85a, 0.8)); tr.position.set(3.4, 2.0, 0.4); g.add(tr); box(g, 0.2, 1.4, 0.2, 0x8a5a3a, 3.4, 0.7, 0.4);
    const path = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 3), clay(0xe8dcc8, 0.9)); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.01, 1.2); g.add(path); }
  // ---------- B: park with a giraffe ----------
  const giraffe = new THREE.Group(); { const g = sets[1]; ground(g, 0xc8d870);
    const spotT = tex(256, 256, (x, w, h) => { x.fillStyle = '#f2c060'; x.fillRect(0, 0, w, h); x.fillStyle = '#a8602a';
      for (let i = 0; i < 40; i++) { x.beginPath(); x.ellipse(w * hash(i), h * hash(i + 1), 14 + 10 * hash(i + 2), 10 + 8 * hash(i + 3), hash(i + 4) * 3, 0, 7); x.fill(); } });
    const gm = new THREE.MeshStandardMaterial({ map: spotT, roughness: 0.7 }), H = 5.5 * F[1], s = H / 5.5;
    const bd = new THREE.Mesh(new THREE.SphereGeometry(0.9 * s, 20, 16), gm); bd.scale.set(1.5, 1, 0.9); bd.position.y = 2.6 * s; giraffe.add(bd);
    const nk = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * s, 0.38 * s, 2.4 * s, 14), gm); nk.position.set(0.9 * s, 3.8 * s, 0); nk.rotation.z = -0.35; giraffe.add(nk);
    const hd = new THREE.Mesh(new THREE.CapsuleGeometry(0.22 * s, 0.5 * s, 8, 12), gm); hd.rotation.z = Math.PI / 2 - 0.3; hd.position.set(1.45 * s, 5.05 * s, 0); giraffe.add(hd);
    [[-0.8, 0.35], [0.8, 0.35], [-0.8, -0.35], [0.8, -0.35]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.1 * s, 0.12 * s, 2.3 * s, 10), gm); l.position.set(x * s, 1.15 * s, z * s); giraffe.add(l); });
    [-0.08, 0.08].forEach(z => { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.04 * s, 0.05 * s, 0.3 * s, 8), clay(0x8a5a2a)); o.position.set(1.3 * s, 5.4 * s, z * s); giraffe.add(o); });
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05 * s, 8, 6), clay(0x1d140f, 0.3)); eye.position.set(1.55 * s, 5.15 * s, 0.17 * s); giraffe.add(eye);
    giraffe.position.set(-1.9, 0, -0.6); giraffe.rotation.y = 0.35; g.add(giraffe);
    for (let i = 0; i < 3; i++) { const t2 = new THREE.Group(); const tk = box(t2, 0.12, 1.6, 0.12, 0x7a5a3a, 0, 0.8, 0); const cn = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.7, 0.35, 12), clay(0x5f9a3a, 0.8)); cn.position.y = 1.7; t2.add(cn);
      t2.position.set(2.8 + i * 1.6, 0, -3 - i * 1.5); g.add(t2); } }
  // ---------- C: town with a 6-story building ----------
  const cubes = new THREE.Group(); { const g = sets[2]; ground(g, 0xa8d890);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(40, 0.9), clay(0x6a6a7a, 0.9)); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, 1.4); g.add(road);
    const bh = 19.7 * F[2], bt = winTex(4, 6, '#ffe0a8', '#5fb8d0');
    const b6 = new THREE.Mesh(new THREE.BoxGeometry(1.5, bh, 1.2), [clay(0xffd28a), clay(0xffd28a), clay(0xe8a86a), clay(0xffd28a), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.8 }), clay(0xffd28a)]);
    b6.position.set(1.5, bh / 2, -0.8); b6.castShadow = true; g.add(b6);
    const HC = [0xffb3c1, 0xbfe9e6, 0xfff1c9, 0xc9b0e0];
    for (let i = 0; i < 12; i++) { const h = (6 + 4 * hash(i)) * F[2], w = 0.55 + 0.3 * hash(i + 2); const x = -5 + i * 0.95 + (i > 6 ? 1.5 : 0); if (Math.abs(x - 1.5) < 1.1) continue;
      box(g, w, h, 0.6, HC[i % 4], x, h / 2, -1.6 - 0.8 * hash(i + 4));
      const r = new THREE.Mesh(new THREE.ConeGeometry(w * 0.75, 0.25, 4), clay(0x8a5a6a)); r.rotation.y = Math.PI / 4; r.position.set(x, h + 0.12, -1.6 - 0.8 * hash(i + 4)); g.add(r); }
    for (let i = 0; i < 5; i++) { const c = box(g, 0.25, 0.1, 0.12, [0xe8352e, 0x2f6fb8, 0xffd34d][i % 3], -3 + i * 1.6, 0.07, 1.3 + (i % 2) * 0.25, 0.5); }
    // square-cube diagram: 1 cube vs a 2x2x2 block, and 1 bone disc vs 4
    const cm = clay(0xff7a59, 0.5), cm2 = clay(0x1fa3a3, 0.5), c1 = 0.22;
    const one = new THREE.Mesh(new THREE.BoxGeometry(c1, c1, c1), cm); one.position.set(-0.45, 0, 0); cubes.add(one);
    for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(c1 * 0.96, c1 * 0.96, c1 * 0.96), cm); m.position.set(0.25 + (i & 1) * c1, ((i >> 1) & 1) * c1 - c1 / 2, ((i >> 2) & 1) * c1 - c1 / 2); cubes.add(m); }
    const d1 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 20), cm2); d1.rotation.x = Math.PI / 2; d1.position.set(-0.45, -0.42, 0); cubes.add(d1);
    for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 20), cm2); m.rotation.x = Math.PI / 2; m.position.set(0.25 + (i & 1) * 0.2, -0.42 + ((i >> 1) & 1) * 0.2 - 0.1, 0); cubes.add(m); }
    cubes.position.set(-1.25, 1.2, 1.4); g.add(cubes); }
  // ---------- D: city with a supertall tower ----------
  { const g = sets[3]; ground(g, 0x8fb8a0);
    const th = 828 * F[3], tw = winTex(2, 30, '#dfe8f0', '#7fb0d0'), tm = new THREE.MeshStandardMaterial({ map: tw, roughness: 0.4, metalness: 0.2 });
    const tower = new THREE.Group(); const tiers = [[0.42, 0.25], [0.34, 0.22], [0.27, 0.2], [0.2, 0.15], [0.13, 0.1], [0.07, 0.05]]; let y = 0;
    tiers.forEach(([r, f]) => { const h = th * f; const m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.9, r, h, 6), tm); m.position.y = y + h / 2; m.castShadow = true; tower.add(m); y += h; });
    const sp = new THREE.Mesh(new THREE.ConeGeometry(0.035, th - y + 0.02, 8), clay(0xdfe8f0, 0.3)); sp.position.y = y + (th - y) / 2; tower.add(sp);
    tower.position.set(1.4, 0, -0.6); g.add(tower);
    for (let i = 0; i < 160; i++) { const h = (30 + 220 * hash(i) ** 2) * F[3] * 1.6; const x = (hash(i + 1) - 0.5) * 9, z = -0.5 - 5 * hash(i + 2) + (Math.abs(x) < 0.6 ? -1 : 0);
      if (Math.abs(x - 1.4) < 0.45 && Math.abs(z + 0.6) < 0.45) continue; box(g, 0.12 + 0.12 * hash(i + 3), h, 0.12 + 0.1 * hash(i + 4), [0xe8e0f0, 0xffd6c0, 0xc8e0ff, 0xf0f0e0][i % 4], x, h / 2, z, 0.7); }
    for (let i = 0; i < 14; i++) { const cl = new THREE.Mesh(new THREE.SphereGeometry(0.35 + 0.3 * hash(i), 14, 10), clay(0xffffff, 0.95, { transparent: true, opacity: 0.85 })); cl.scale.set(2, 0.5, 1); cl.position.set((hash(i + 5) - 0.5) * 9, 1.1 + 0.4 * hash(i + 6), -1.5 - 3 * hash(i + 7)); g.add(cl); } }
  // ---------- E: mountains, Everest, sea of clouds ----------
  const breath = []; { const g = sets[4]; ground(g, 0x8a8f9a);
    const mk = (x, z, h, r) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7, 3), clay(0x7a7f8f, 0.9)); m.position.set(x, h / 2, z); m.castShadow = true; g.add(m);
      const sn = new THREE.Mesh(new THREE.ConeGeometry(r * 0.38, h * 0.38, 7, 1), clay(0xffffff, 0.7)); sn.position.set(x, h * 0.81 + 0.005, z); g.add(sn); };
    mk(1.6, -0.9, 3.6, 1.6); mk(3.6, -2.4, 2.9, 1.5); mk(-2.4, -2.6, 2.6, 1.6); mk(-4.4, -1.8, 2.0, 1.2); mk(4.8, -0.4, 2.2, 1.2);
    for (let i = 0; i < 40; i++) { const cl = new THREE.Mesh(new THREE.SphereGeometry(0.5 + 0.5 * hash(i), 14, 10), clay(0xffffff, 0.95)); cl.scale.set(1.8, 0.45, 1.2); cl.position.set((hash(i + 1) - 0.5) * 12, 1.0 + 0.25 * hash(i + 2), (hash(i + 3) - 0.6) * 6); g.add(cl); }
    for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), clay(0xffffff, 0.9, { transparent: true, opacity: 0 })); g.add(p); breath.push(p); } }
  // ---------- leg cracks (zigzags) ----------
  const crackM = new THREE.LineBasicMaterial({ color: 0x2b2140, transparent: true, opacity: 0 });
  const cracks = [0, 1, 2, 3].map(i => { const pts = []; for (let k = 0; k < 6; k++) pts.push(V3((k % 2 ? 0.04 : -0.04) * (1 + hash(i + k)), -k * 0.06, 0)); const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), crackM); S.add(l); return l; });
  // ---------- hosts ----------
  const D = window.KIT_DUO(K, {
    leo: { shirt: 0x5fb85a, sleeve: 0x5fb85a, pants: 0x2f3e66, hair: 0x5a3a22, hairStyle: 'short', shoes: 0xff7a59 },
    ava: { shirt: 0xff9ec2, sleeve: 0xff9ec2, pants: 0x2b2b3a, hair: 0x1d140f, hairStyle: 'pony', glasses: true, shoes: 0x1fa3a3 },
  });
  ['door', 'giraffe', 'bldg', 'cubes', 'tower', 'everest', 'leohead', 'ava', 'leo'].forEach(k => A[k] = V3());
  return {
    update(t) {
      const st = Math.round(val('set', t, 0)); sets.forEach((g, i) => g.visible = i === st);
      const Hm = val('hm', t, 1.7), f = F[st], Lu = Hm * f;            // Leo height in world units for this set
      const ls = 0.72 * Lu / 1.45, as = 0.72 * 1.6 * f / 1.45;          // host scales
      const lAsk = val('l_ask', t, 0), wow = val('l_wow', t, 0), ouch = val('ouch', t, 0);
      let lg = D.blend(null, lAsk > 0.01 ? D.G.explain(t) : null, lAsk); if (wow > 0.5 || ouch > 0.5) lg = D.G.head();
      const lx = [0, 0.3, -0.2, -0.6, -0.9][st], lz = [-0.4, 0.2, 0.3, 0.6, 0.8][st];
      D.pose(D.leo, t, { x: lx, y: 0, z: lz, ry: [0.15, -0.25, 0.1, 0.15, 0.2][st], scale: ls, mood: (wow > 0.5 || ouch > 0.5) ? 'wow' : undefined, hand: lg.hand, pole: lg.pole, crouch: 0.25 * ouch });
      const ae = val('a_exp', t, 0), ap = val('a_point', t, 0); let ag = D.blend(null, ae > 0.01 ? D.G.explain(t + 1) : null, ae); if (ap > 0.01) ag = D.blend(ag, D.G.point(-1, 0.8), ap);
      const ax = [1.0, 1.0, 0.55, 0.3, 0.3][st], az = [0.35, 0.8, 0.9, 1.2, 1.2][st];
      D.ava.W.visible = st < 3; D.pose(D.ava, t, { x: ax, y: 0, z: az, ry: -0.35, scale: as, hand: ag.hand, pole: ag.pole });
      // cracks on Leo's shins
      const ck = val('crack', t, 0); crackM.opacity = ck; cracks.forEach((l, i) => { l.visible = ck > 0.01; const side = i < 2 ? -1 : 1;
        l.position.set(lx + side * 0.12 * ls + (i % 2) * 0.03 * ls * side, (0.55 - (i % 2) * 0.18) * ls, lz + 0.14 * ls); l.scale.setScalar(ls * 1.2); });
      // diagram
      const cb = val('cubes', t, 0); cubes.visible = cb > 0.01; cubes.scale.setScalar(Math.max(0.001, cb)); cubes.rotation.y = 0.3 + 0.1 * Math.sin(t);
      giraffe.children[2].rotation.z = Math.PI / 2 - 0.3 + 0.08 * Math.sin(t * 1.3);
      // thin air: breath puffs at the summit
      const br = val('breath', t, 0); breath.forEach((p, i) => { const ph = (t * 0.8 + i / 3) % 1; p.position.set(lx + 0.15 * ls + ph * 0.3, Lu * 0.9 + ph * 0.1, lz + 0.25 * ls); p.scale.setScalar((0.5 + ph) * ls * 0.5); p.material.opacity = br * (1 - ph) * 0.8; });
      A.leohead.set(lx, Lu * 0.92, lz); A.leo.set(lx, Lu * 0.55, lz); A.ava.set(ax, 1.6 * f * 1.02, az);
      A.door.set(0, 2.03 * F[0], -0.3); A.giraffe.set(-1.9 + 0.6, 5.5 * F[1], -0.6); A.bldg.set(1.5, 19.7 * F[2], -0.8); A.cubes.set(-1.25, 1.55, 1.4); A.tower.set(1.4, 828 * F[3], -0.6); A.everest.set(1.6, 3.6, -0.9);
    }
  };
};
