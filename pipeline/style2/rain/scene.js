// "What If It Didn't Stop Raining for 10 Years?" Leo & Ava on the flat roof of a little house under a striped patio
// umbrella, the street flooded below, a giant rain gauge beside them, a fat grey cloud overhead. The sky runs dry (rain
// stops, the cloud shrinks, the gauge only fills to its 1-inch mark), the ocean refills it (vapour rising), then the
// world swaps to a rainy Triassic jungle (same spot: the hosts now on a boulder) where early dinosaurs move in.
// Back to the roof for "ten years is nothing", and "Okay, but picture it..." pulls back to the opening shot (loop).
window.SCENE_CFG = { env: 'none', mood: 'winter', fog: 0x8796ab, fogNear: 14, fogFar: 48, exposure: 1.05 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, dotTex, tex } = K, A = K.anchors;
  const RY = 1.72; // roof / boulder top
  // ================= town =================
  const town = new THREE.Group(); S.add(town);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), clay(0x5d6a58, 0.95)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; town.add(ground);
  const walls = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.6, 2.0), clay(0xf2d7b0, 0.85)); walls.position.y = 0.8; walls.castShadow = true; walls.receiveShadow = true; town.add(walls);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.12, 2.3), clay(0x8a4a3a, 0.8)); roof.position.y = RY - 0.06; roof.receiveShadow = true; town.add(roof);
  [[-0.7, 1.05], [0.7, 1.05]].forEach(([x, y]) => { const w = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.5, 0.03), clay(0xffe6a0, 0.3, { emissive: new THREE.Color(0xffc060).multiplyScalar(0.5) })); w.position.set(x, y, 1.01); town.add(w); });
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.85, 0.03), clay(0x6b3f22, 0.7)); door.position.set(0, 0.42, 1.01); town.add(door);
  const HC = [0xd9a0a0, 0xa0c8d9, 0xe8d8a0, 0xb0d9a0, 0xc9b0e0, 0xf0b890];
  for (let i = 0; i < 10; i++) { const h = new THREE.Group(); const s = 0.75 + 0.45 * hash(i + 2);
    const b = new THREE.Mesh(new THREE.BoxGeometry(1.7 * s, 1.5 * s, 1.5 * s), clay(HC[i % 6], 0.85)); b.position.y = 0.75 * s; b.castShadow = true; h.add(b);
    const r = new THREE.Mesh(new THREE.ConeGeometry(1.3 * s, 0.9 * s, 4), clay(0x6b4a5a, 0.8)); r.rotation.y = Math.PI / 4; r.position.y = 1.5 * s + 0.45 * s; h.add(r);
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.4 * s, 0.35 * s, 0.03), clay(0xffe6a0, 0.3, { emissive: new THREE.Color(0xffc060).multiplyScalar(0.4) })); w.position.set(0, 0.95 * s, 0.76 * s); h.add(w);
    const side = i % 2 ? 1 : -1, row = Math.floor(i / 2); h.position.set(side * (3.0 + 2.3 * row + 0.6 * hash(i + 9)), 0, -1.8 - 2.6 * hash(i + 7) - row * 0.8); h.rotation.y = side * -0.15; town.add(h); }
  // floating bits in the flood
  const floats = [];
  [[0xe8352e, 'ball'], [0xffd34d, 'duck'], [0x6b3f22, 'crate'], [0x2f6fb8, 'ball'], [0x6b3f22, 'crate']].forEach(([col, kind], i) => {
    const g = new THREE.Group(); let m;
    if (kind === 'ball') m = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 14), clay(col, 0.5));
    else if (kind === 'crate') m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.34), clay(col, 0.8));
    else { m = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), clay(col, 0.5)); b.scale.set(1.3, 0.8, 1); m.add(b);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), clay(col, 0.5)); hd.position.set(0.15, 0.14, 0); m.add(hd);
      const bk = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.09, 8), clay(0xff8a2a, 0.5)); bk.rotation.z = -Math.PI / 2; bk.position.set(0.26, 0.13, 0); m.add(bk); }
    g.add(m); g.userData.p = [(-2.2 + 1.1 * i) + (i > 2 ? 1.6 : 0), 1.6 + 0.5 * hash(i + 3)]; town.add(g); floats.push(g); });
  const FL = 0.48; // flood level
  const flood = new THREE.Mesh(new THREE.PlaneGeometry(80, 80, 60, 60), new THREE.MeshStandardMaterial({ color: 0x4a7aa0, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.88 }));
  flood.rotation.x = -Math.PI / 2; flood.position.y = FL; town.add(flood);
  const ripM = new THREE.MeshBasicMaterial({ color: 0xdfeeff, transparent: true, opacity: 0.5, depthWrite: false });
  const rips = []; for (let i = 0; i < 46; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 28), ripM.clone()); r.rotation.x = -Math.PI / 2; town.add(r); rips.push(r); }
  // giant rain gauge on the roof
  const gauge = new THREE.Group(); gauge.position.set(1.08, RY, 0.5); town.add(gauge);
  const glassM = new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.28, roughness: 0.05, depthWrite: false });
  const tubeG = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.3, 32, 1, true), glassM); tubeG.position.y = 0.7; gauge.add(tubeG);
  const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.2, 0.22, 32, 1, true), glassM); funnel.position.y = 1.46; gauge.add(funnel);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.08, 32), clay(0x2b2140, 0.5)); base.position.y = 0.04; gauge.add(base);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 1, 32), new THREE.MeshStandardMaterial({ color: 0x3f8fe0, transparent: true, opacity: 0.88, roughness: 0.2 })); gauge.add(water);
  for (let i = 1; i < 9; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(i % 4 === 0 ? 0.14 : 0.08, 0.014, 0.01), clay(0x2b2140, 0.4)); m.position.set(0.1, 0.08 + i * 0.14, 0.19); gauge.add(m); }
  const mark = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.016, 8, 40), clay(0xe8352e, 0.3)); mark.rotation.x = Math.PI / 2; mark.position.y = 0.4; gauge.add(mark);
  // vapour rising from the far water
  const vn = 260, vapG = new THREE.BufferGeometry(); vapG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(vn * 3), 3));
  const vapour = new THREE.Points(vapG, new THREE.PointsMaterial({ size: 0.42, map: dotTex, color: 0xf2f8ff, transparent: true, opacity: 0, depthWrite: false })); town.add(vapour);
  // ================= Triassic =================
  const tri = new THREE.Group(); tri.visible = false; S.add(tri);
  const tGround = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), clay(0x55663a, 0.95)); tGround.rotation.x = -Math.PI / 2; tGround.receiveShadow = true; tri.add(tGround);
  const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4, 1), clay(0x7d7468, 0.95)); boulder.scale.set(1.15, 0.9, 1.0); boulder.position.y = RY - 1.26; boulder.castShadow = true; boulder.receiveShadow = true; tri.add(boulder);
  const btop = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.35, 0.14, 12), clay(0x8a8174, 0.95)); btop.position.y = RY - 0.07; btop.receiveShadow = true; tri.add(btop);
  const lake = new THREE.Mesh(new THREE.CircleGeometry(4, 40), new THREE.MeshStandardMaterial({ color: 0x3f7f8f, roughness: 0.1, metalness: 0.15 })); lake.rotation.x = -Math.PI / 2; lake.position.set(3.5, 0.03, -5); tri.add(lake);
  for (let i = 0; i < 26; i++) { const tr = new THREE.Group(); const s = 0.8 + 0.9 * hash(i + 30);
    const tk = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * s, 0.14 * s, 1.8 * s, 8), clay(0x6b4a2a, 0.9)); tk.position.y = 0.9 * s; tr.add(tk);
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.8 * s, 1.8 * s, 10), clay(i % 3 ? 0x2f6a3a : 0x3f7a2f, 0.8)); c1.position.y = 2.2 * s; c1.castShadow = true; tr.add(c1);
    const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.55 * s, 1.3 * s, 10), clay(0x3a7a46, 0.8)); c2.position.y = 3.0 * s; tr.add(c2);
    const a = -0.3 - 2.5 * hash(i + 40), d = 5.5 + 10 * hash(i + 50); tr.position.set(Math.cos(a) * d * (i % 2 ? 1 : -1), 0, Math.sin(a) * d - 1); tri.add(tr); }
  for (let i = 0; i < 30; i++) { const f = new THREE.Group(); for (let k = 0; k < 5; k++) { const l = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.9, 5), clay(0x4f9a3a, 0.8)); l.position.y = 0.35; l.rotation.z = (k - 2) * 0.35; l.rotation.y = k * 1.2; f.add(l); }
    f.position.set((hash(i + 60) - 0.5) * 14, 0, -1.5 - 6 * hash(i + 70)); if (Math.abs(f.position.x) < 1.8 && f.position.z > -2.5) f.position.z -= 2.5; tri.add(f); }
  const mkDino = (col) => { const g = new THREE.Group(), m = clay(col, 0.6), belly = clay(new THREE.Color(col).lerp(new THREE.Color(0xfff0c0), 0.45).getHex(), 0.6);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.6, 24, 16), m); b.scale.set(1.45, 0.9, 0.85); b.position.y = 0.95; b.castShadow = true; g.add(b);
    const bl = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), belly); bl.scale.set(1.3, 0.6, 0.8); bl.position.set(0.05, 0.78, 0.08); g.add(bl);
    const nk = new THREE.Group(); nk.position.set(0.7, 1.25, 0); g.add(nk);
    const n = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 1.0, 8, 12), m); n.position.set(0.3, 0.45, 0); n.rotation.z = -0.6; nk.add(n);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 12), m); h.scale.set(1.45, 0.9, 0.95); h.position.set(0.68, 0.98, 0); nk.add(h);
    [-1, 1].forEach(sd => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), clay(0xffffff, 0.4)); e.position.set(0.78, 1.05, sd * 0.15); nk.add(e);
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), clay(0x1d140f, 0.3)); p.position.set(0.81, 1.05, sd * 0.18); nk.add(p); });
    const tl = new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.6, 12), m); tl.rotation.z = Math.PI / 2 + 0.22; tl.position.set(-1.5, 0.8, 0); g.add(tl);
    const legs = []; [[-0.42, 0.3], [0.42, 0.3], [-0.42, -0.3], [0.42, -0.3]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 6, 10), m); l.position.set(x, 0.33, z); g.add(l); legs.push(l); });
    g.userData = { legs, nk }; return g; };
  const dinos = [[0x6fbf6a, -4.2, -3.2, 0.95], [0x8fae5a, -1.6, -5.4, 0.75], [0x5aa88a, 2.2, -4.0, 0.62], [0xa0b85a, -6.5, -6.5, 0.7]].map(([c, x, z, s], i) => {
    const d = mkDino(c); d.position.set(x, 0, z); d.scale.setScalar(s); d.userData.x0 = x; tri.add(d); return d; });
  // ================= shared: cloud, umbrella, rain =================
  const cloud = new THREE.Group(); cloud.position.set(0, 6.6, -4.5); S.add(cloud);
  const puffs = []; for (let i = 0; i < 18; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.8 + 0.8 * hash(i + 1), 22, 16), clay(i % 3 ? 0x7f8898 : 0x6c7484, 0.95));
    p.position.set((hash(i) - 0.5) * 7, (hash(i + 4) - 0.5) * 1.0, (hash(i + 8) - 0.5) * 2.4); cloud.add(p); puffs.push(p); }
  const umb = new THREE.Group(); umb.position.set(0, RY, 0.15); S.add(umb);
  const canopyT = tex(512, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#ffd34d' : '#e8352e'; x.fillRect(i * w / 8, 0, w / 8, h); } });
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.3, 0.5, 8, 1, true), new THREE.MeshStandardMaterial({ map: canopyT, side: THREE.DoubleSide, roughness: 0.6 })); canopy.position.y = 1.95; canopy.castShadow = true; umb.add(canopy);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), clay(0xffd34d, 0.4)); knob.position.y = 2.24; umb.add(knob);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.95, 8), clay(0x3a2a20, 0.5)); pole.position.set(0, 0.98, -0.32); umb.add(pole);
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.08, 16), clay(0x3a2a20, 0.6)); stand.position.set(0, 0.04, -0.32); umb.add(stand);
  canopy.position.z = -0.32; knob.position.z = -0.32;
  const rn = 1400, rainG = new THREE.BufferGeometry(); rainG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(rn * 6), 3));
  const rain = new THREE.LineSegments(rainG, new THREE.LineBasicMaterial({ color: 0xe6efff, transparent: true, opacity: 0.6, depthWrite: false })); S.add(rain);
  // ================= hosts =================
  const D = window.KIT_DUO(K, {
    leo: { shirt: 0xffd34d, sleeve: 0xffd34d, pants: 0x3b4a6b, hair: 0x5a3a22, hairStyle: 'short', shoes: 0x2f6a3a },
    ava: { shirt: 0x2f6fb8, sleeve: 0x2f6fb8, pants: 0x2b2b3a, hair: 0x1d140f, hairStyle: 'pony', glasses: true, shoes: 0xe8352e },
  });
  ['gauge', 'mark', 'cloud', 'sea', 'dino', 'leo', 'ava'].forEach(k => A[k] = V3());
  return {
    update(t) {
      const set = val('set', t, 0), T2 = set > 0.5; town.visible = !T2; tri.visible = T2;
      // flood + floating bits + ripples
      const pa = flood.geometry.attributes.position;
      for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setZ(i, 0.035 * Math.sin(x * 1.3 + t * 2) + 0.025 * Math.cos(y * 1.7 + t * 1.6)); } pa.needsUpdate = true;
      floats.forEach((g, i) => { const [x, z] = g.userData.p; g.position.set(x + 0.15 * Math.sin(t * 0.5 + i), FL + 0.06 + 0.03 * Math.sin(t * 2 + i * 2), z + 0.1 * Math.cos(t * 0.4 + i)); g.rotation.y = 0.3 * Math.sin(t * 0.3 + i); g.rotation.z = 0.08 * Math.sin(t * 1.7 + i); });
      const rs = val('rain', t, 1);
      rips.forEach((r, i) => { const ph = (t * 1.3 + hash(i + 90)) % 1, cyc = Math.floor(t * 1.3 + hash(i + 90));
        r.position.set((hash(i * 7 + cyc) - 0.5) * 12, FL + 0.03, 3.5 - 9 * hash(i * 3 + cyc + 1)); r.scale.setScalar(0.05 + 0.32 * ph); r.material.opacity = 0.55 * (1 - ph) * rs; r.visible = rs > 0.02; });
      // rain streaks (skip the umbrella and the cloud-free sky)
      const a = rainG.attributes.position.array, top = T2 ? 10 : 6.0 + 0.4 * val('cloud', t, 1);
      for (let i = 0; i < rn; i++) { const x = (hash(i) - 0.5) * 16, z = 4.5 - 14 * hash(i + 3), sp = 10 + 4 * hash(i + 7);
        let y = top - ((t * sp + hash(i + 11) * top) % top);
        if (Math.abs(x) < 1.25 && Math.abs(z + 0.17) < 1.25 && y < RY + 2.2 && y > RY - 0.1) y = -5; // under the umbrella / roof
        a[i * 6] = x; a[i * 6 + 1] = y; a[i * 6 + 2] = z; a[i * 6 + 3] = x + 0.04; a[i * 6 + 4] = y - 0.4; a[i * 6 + 5] = z; }
      rainG.attributes.position.needsUpdate = true; rain.material.opacity = 0.6 * rs; rain.visible = rs > 0.01;
      // gauge fills to the 1-inch ring
      const g = val('gauge', t, 0.06); water.scale.y = Math.max(0.01, g * 0.32); water.position.y = 0.08 + g * 0.16;
      // cloud shrinks when the sky runs dry, grows back when the ocean refills it
      const cs = val('cloud', t, 1); cloud.scale.set(0.35 + 0.65 * cs, 0.45 + 0.55 * cs, 0.35 + 0.65 * cs); cloud.position.x = 0.25 * Math.sin(t * 0.15);
      puffs.forEach((p, i) => { p.position.y = (hash(i + 4) - 0.5) * 1.0 + 0.06 * Math.sin(t * 0.8 + i); });
      const vp = val('vapour', t, 0); { const va = vapG.attributes.position.array;
        for (let i = 0; i < vn; i++) { const ph = (t * 0.35 + hash(i)) % 1; va[i * 3] = (hash(i + 1) - 0.5) * 14 * (1 - 0.6 * ph); va[i * 3 + 1] = FL + 0.2 + ph * 6.0; va[i * 3 + 2] = -13 + ph * 8.5 + (hash(i + 2) - 0.5) * 3; }
        vapG.attributes.position.needsUpdate = true; vapour.material.opacity = 0.75 * vp; vapour.visible = vp > 0.01; }
      // dinosaurs: slow walk to the right, heads bob
      const dw = val('dwalk', t, 0);
      dinos.forEach((d, i) => { d.position.x = d.userData.x0 + dw * (1.0 + 0.3 * i); d.userData.nk.rotation.z = 0.1 * Math.sin(t * 2.2 + i);
        d.userData.legs.forEach((l, k) => { l.rotation.z = 0.35 * Math.sin(t * 5 + (k % 2 ? Math.PI : 0) + (k > 1 ? Math.PI / 2 : 0) + i) * Math.min(1, 0.15 + dw); }); });
      // hosts on the roof (or the boulder)
      const lAsk = val('l_ask', t, 0), wow = val('l_wow', t, 0), lp = val('l_point', t, 0);
      let lg = D.blend(null, lAsk > 0.01 ? D.G.explain(t) : null, lAsk); if (lp > 0.01) lg = D.blend(lg, D.G.point(-1, 0.45), lp); if (wow > 0.5) lg = D.G.head();
      D.pose(D.leo, t, { x: -0.42, y: RY, z: 0.25, ry: 0.3 + 0.25 * lp, scale: 0.72, mood: wow > 0.5 ? 'wow' : undefined, look: 0.1 * lp, hand: lg.hand, pole: lg.pole });
      const ap = val('a_point', t, 0), ae = val('a_exp', t, 0), au = val('a_up', t, 0);
      let ag = D.blend(null, ae > 0.01 ? D.G.explain(t + 1) : null, ae); if (ap > 0.01) ag = D.blend(ag, D.G.point(1, 0.05), ap); if (au > 0.01) ag = D.blend(ag, D.G.point(1, 0.75), au);
      D.pose(D.ava, t, { x: 0.42, y: RY, z: 0.25, ry: -0.3 + 0.35 * ap, scale: 0.72, look: -0.25 * au, hand: ag.hand, pole: ag.pole });
      A.gauge.set(1.08, RY + 0.75, 0.5); A.mark.set(1.28, RY + 0.4, 0.55); A.cloud.set(-1.2, 6.2, -4.5); A.sea.set(-3.0, FL + 0.15, -10); A.dino.set(dinos[0].position.x + 0.9, 1.8, -3.2); A.leo.set(-0.42, RY + 1.4, 0.25); A.ava.set(0.42, RY + 1.4, 0.25);
    }
  };
};
