// "What If All Oxygen Disappeared for 5 Seconds?" Leo & Ava on a round concrete plaza at the end of a pier: sea all
// around, a row of white/teal/coral block buildings on the shore behind. Floating 3D donut charts (65% of you, 46% of the
// ground), buildings that collapse block by block into dust, a sea that drains while hydrogen bubbles float up, a
// barometer whose needle drops a fifth, ear-pop rings. "Let's try that again" rewinds everything to the opening frame.
window.SCENE_CFG = { env: 'none', mood: 'sunny', fog: 0xd3ecff, fogNear: 16, fogFar: 52, exposure: 1.06 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, dotTex, tex } = K, A = K.anchors;
  const PY = 0.3; // plaza top
  // ---------------- sea, seabed, shore ----------------
  const bed = new THREE.Mesh(new THREE.PlaneGeometry(90, 90, 40, 40), clay(0xd9c49a, 0.95)); bed.rotation.x = -Math.PI / 2; bed.position.y = -1.3; bed.receiveShadow = true; S.add(bed);
  { const p = bed.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.25 * Math.sin(p.getX(i) * 0.7) * Math.cos(p.getY(i) * 0.5)); bed.geometry.computeVertexNormals(); }
  const rocks = []; for (let i = 0; i < 26; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2 + 0.35 * hash(i + 3), 0), clay([0x8a7f72, 0x6f8f7a, 0xb07a6a][i % 3], 0.9));
    r.position.set(2 + 10 * hash(i + 5), -1.15, -3 + 10 * hash(i + 9)); if (i % 2) r.position.x *= -1; r.rotation.set(hash(i), hash(i + 1) * 3, 0); S.add(r); rocks.push(r); }
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(90, 90, 70, 70), new THREE.MeshStandardMaterial({ color: 0x2f9fc8, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.9 }));
  sea.rotation.x = -Math.PI / 2; S.add(sea);
  const land = new THREE.Mesh(new THREE.BoxGeometry(40, 1.6, 14), clay(0xe8dcc8, 0.9)); land.position.set(0, PY - 0.8, -10.5); land.receiveShadow = true; S.add(land);
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.5, 1.6, 48), clay(0xeee6da, 0.85)); plaza.position.y = PY - 0.8; plaza.receiveShadow = true; plaza.castShadow = true; S.add(plaza);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.06, 8, 64), clay(0x1fa3a3, 0.5)); rim.rotation.x = Math.PI / 2; rim.position.y = PY + 0.02; S.add(rim);
  const walk = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.6, 2.4), clay(0xeee6da, 0.85)); walk.position.set(0, PY - 0.8, -3.5); walk.receiveShadow = true; S.add(walk);
  // bollards + lamp on the plaza
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.2; if (Math.abs(Math.sin(a)) > 0.9 && Math.cos(a) > 0) continue;
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.35, 12), clay(0x1fa3a3, 0.5)); b.position.set(2.15 * Math.cos(a), PY + 0.17, 2.15 * Math.sin(a)); b.castShadow = true; S.add(b); }
  // ---------------- block buildings (they crumble) ----------------
  const blocks = [], BS = 0.42, HC = [0xffffff, 0xf7efe2, 0xbfe9e6, 0xffd2c2, 0xfff1c9];
  const bldgs = [[-5.2, -5.6, 3, 7], [-3.2, -6.4, 3, 10], [-1.0, -5.9, 3, 6], [1.3, -6.6, 4, 12], [3.6, -5.8, 3, 8], [5.6, -6.3, 3, 9], [-6.9, -7.4, 3, 11], [7.4, -7.6, 3, 7]];
  const geo = new THREE.BoxGeometry(BS * 0.98, BS * 0.98, BS * 0.98);
  bldgs.forEach(([bx, bz, cols, rows], bi) => { const col = HC[bi % HC.length], m = clay(col, 0.8), win = clay(0x5fb8d0, 0.25, { metalness: 0.1 });
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) for (let d = 0; d < 2; d++) {
      const isWin = d === 1 && r % 2 === 1 && c % 2 === 0 && r < rows - 1;
      const b = new THREE.Mesh(geo, isWin ? win : m); b.castShadow = true; b.receiveShadow = true;
      const x0 = bx + (c - (cols - 1) / 2) * BS, y0 = PY + BS / 2 + r * BS, z0 = bz + (d - 0.5) * BS;
      b.position.set(x0, y0, z0); S.add(b);
      const k = blocks.length;
      blocks.push({ m: b, p0: V3(x0, y0, z0), p1: V3(x0 + (hash(k) - 0.5) * cols * BS * 1.6, PY + BS * 0.35 + hash(k + 7) * Math.min(1.6, rows * BS * 0.18), z0 + (hash(k + 3) - 0.3) * 2.2),
        r1: V3(hash(k + 1) * 4, hash(k + 2) * 4, hash(k + 5) * 4), del: (r / rows) * 0.25 + hash(k + 11) * 0.35 });
    } });
  const dn = 700, dustG = new THREE.BufferGeometry(); dustG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(dn * 3), 3));
  const dust = new THREE.Points(dustG, new THREE.PointsMaterial({ size: 0.55, map: dotTex, color: 0xe8dcc8, transparent: true, opacity: 0, depthWrite: false })); S.add(dust);
  // ---------------- hydrogen bubbles ----------------
  const bubM = new THREE.MeshPhysicalMaterial({ color: 0xdff6ff, transparent: true, opacity: 0.55, roughness: 0.05, clearcoat: 1, depthWrite: false });
  const bubs = []; for (let i = 0; i < 150; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.14 + 0.24 * hash(i + 40), 16, 12), bubM); b.visible = false; S.add(b); bubs.push(b); }
  // ---------------- donut charts ----------------
  const mkDonut = (frac, col) => { const g = new THREE.Group();
    const a = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.17, 20, 64, Math.PI * 2 * frac), clay(col, 0.45)); a.rotation.z = Math.PI / 2; g.add(a);
    const b = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.12, 16, 64, Math.PI * 2 * (1 - frac)), clay(0xd9d4cc, 0.7)); b.rotation.z = Math.PI / 2 + Math.PI * 2 * frac; g.add(b);
    const o = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 16), clay(col, 0.4)); g.add(o); g.scale.setScalar(0.001); S.add(g); return g; };
  const chartBody = mkDonut(0.65, 0x1fa3a3), chartGround = mkDonut(0.46, 0xff7a59);
  // ---------------- barometer ----------------
  const baro = new THREE.Group(); baro.position.set(1.75, PY + 1.55, 0.35); baro.rotation.y = -0.35; S.add(baro);
  const face = tex(512, 512, (x, w, h) => { x.fillStyle = '#fffaf0'; x.beginPath(); x.arc(256, 256, 250, 0, 7); x.fill();
    x.lineCap = 'round'; for (let i = 0; i <= 30; i++) { const a = Math.PI * (0.75 + 1.5 * i / 30), r0 = i % 5 ? 200 : 180; x.strokeStyle = i >= 21 ? '#1fa3a3' : '#2b2140'; x.lineWidth = i % 5 ? 6 : 12;
      x.beginPath(); x.moveTo(256 + r0 * Math.cos(a), 256 + r0 * Math.sin(a)); x.lineTo(256 + 230 * Math.cos(a), 256 + 230 * Math.sin(a)); x.stroke(); }
    x.fillStyle = '#2b2140'; x.font = '900 64px Rubik, Arial'; x.textAlign = 'center'; x.fillText('AIR', 256, 370); x.font = '800 40px Rubik, Arial';
    x.fillText('70%', 128, 455); x.fillText('100%', 395, 455); });
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.08, 48), [clay(0x2b2140, 0.4), new THREE.MeshStandardMaterial({ map: face, roughness: 0.5 }), clay(0x2b2140, 0.4)]);
  dial.rotation.set(Math.PI / 2, Math.PI / 2, 0); baro.add(dial);
  const bez = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.05, 10, 48), clay(0xffd34d, 0.35, { metalness: 0.3 })); baro.add(bez);
  const needle = new THREE.Group(); needle.position.z = 0.06; baro.add(needle);
  const nd = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.42, 0.03), clay(0xe8352e, 0.4)); nd.position.y = 0.19; needle.add(nd);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16), clay(0x2b2140, 0.4)); hub.rotation.x = Math.PI / 2; needle.add(hub);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.3, 10), clay(0x2b2140, 0.5)); post.position.y = -0.95; baro.add(post);
  // ear-pop rings
  const popM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const pops = [0, 1, 2, 3].map(() => { const r = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.2, 32), popM.clone()); S.add(r); return r; });
  // ---------------- hosts ----------------
  const D = window.KIT_DUO(K, {
    leo: { shirt: 0xff7a59, sleeve: 0xff7a59, pants: 0x2f3e66, hair: 0x5a3a22, hairStyle: 'short', shoes: 0xffffff },
    ava: { shirt: 0x1fa3a3, sleeve: 0x1fa3a3, pants: 0x2b2b3a, hair: 0x1d140f, hairStyle: 'pony', glasses: true, shoes: 0xffd34d },
  });
  ['chart', 'ground', 'build', 'sea', 'baro', 'leo', 'ava'].forEach(k => A[k] = V3());
  return {
    update(t) {
      // sea drains (hydrogen floats off), rocks show
      const sl = val('sea', t, 1); sea.position.y = -1.45 + 1.3 * sl; sea.material.opacity = 0.25 + 0.65 * Math.min(1, sl * 3); sea.visible = sl > 0.02;
      const pa = sea.geometry.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setZ(i, 0.05 * Math.sin(x * 0.9 + t * 1.6) + 0.04 * Math.cos(y * 1.1 + t * 1.3)); } pa.needsUpdate = true;
      const hy = val('hyd', t, 0);
      bubs.forEach((b, i) => { const ph = (t * (0.35 + 0.25 * hash(i)) + hash(i + 2)) % 1, a = hash(i + 4) * 6.283, d = 2.9 + 8 * hash(i + 6);
        b.position.set(Math.cos(a) * d, -1.0 + ph * 8 * hy + 0.1 * Math.sin(t * 3 + i), Math.sin(a) * d * 0.8 + 1); if (b.position.z < -3.2) b.position.z = -3.2 + (b.position.z + 3.2) * -0.3;
        b.visible = hy > 0.02 && hash(i + 8) < hy * 1.2; b.scale.setScalar(0.6 + 0.6 * ph); });
      // buildings crumble block by block into rubble + dust
      const cr = val('crumble', t, 0);
      blocks.forEach(B => { const u = Math.max(0, Math.min(1, (cr - B.del) / 0.4)); const f = u * u;
        B.m.position.lerpVectors(B.p0, B.p1, f); B.m.position.y += Math.sin(u * Math.PI) * 0.3 * (1 - f);
        B.m.rotation.set(B.r1.x * f, B.r1.y * f, B.r1.z * f); B.m.scale.setScalar(1 - 0.35 * f); });
      const dAmt = Math.max(0, Math.min(1, cr * 2.2)) * val('dustfade', t, 1);
      { const da = dustG.attributes.position.array; for (let i = 0; i < dn; i++) { const ph = (t * 0.12 + hash(i)) % 1;
          da[i * 3] = -8 + 16 * hash(i + 1) + 0.4 * Math.sin(t * 0.5 + i); da[i * 3 + 1] = PY + 0.2 + (4.5 * hash(i + 2) + ph * 1.2) * Math.min(1, cr * 1.5); da[i * 3 + 2] = -4.5 - 3.5 * hash(i + 3); }
        dustG.attributes.position.needsUpdate = true; dust.material.opacity = 0.75 * dAmt; dust.visible = dAmt > 0.01; }
      // donut charts pop in, spin slowly
      const c1 = val('chart1', t, 0), c2 = val('chart2', t, 0);
      chartBody.scale.setScalar(Math.max(0.001, c1 * 0.55)); chartBody.position.set(-1.55, PY + 1.75 + 0.05 * Math.sin(t * 2), -0.1); chartBody.rotation.set(0, 0.45 + 0.15 * Math.sin(t * 0.8), 0); chartBody.visible = c1 > 0.01;
      chartGround.scale.setScalar(Math.max(0.001, c2 * 0.6)); chartGround.position.set(1.25, PY + 0.62 + 0.04 * Math.sin(t * 2 + 1), 0.9); chartGround.rotation.set(-0.15, -0.3, 0); chartGround.visible = c2 > 0.01;
      // barometer: 100% -> 79%
      const bv = val('baro', t, 0), bp = val('press', t, 1); baro.scale.setScalar(Math.max(0.001, bv * 0.8)); baro.visible = bv > 0.01;
      const pct = 0.79 + 0.21 * bp, th = Math.PI * (0.75 + 1.5 * (pct - 0.7) / 0.3); needle.rotation.z = Math.atan2(-Math.cos(th), -Math.sin(th)) + 0.03 * Math.sin(t * 40) * (bp < 0.98 && bp > 0.02 ? 1 : 0);
      // ear pops
      const ep = val('pop', t, 0);
      pops.forEach((r, i) => { const host = i < 2 ? -0.42 : 0.42, side = i % 2 ? 1 : -1, u = (ep + (i % 2) * 0.08) % 1.0001;
        r.position.set(host + side * 0.19, PY + 1.48, 0.3); r.rotation.y = side * Math.PI / 2; r.scale.setScalar(0.4 + 2.2 * u); r.material.opacity = ep > 0.001 && ep < 0.999 ? 0.9 * (1 - u) : 0; });
      // hosts
      const lAsk = val('l_ask', t, 0), wow = val('l_wow', t, 0), lh = val('l_hands', t, 0);
      let lg = D.blend(null, lAsk > 0.01 ? D.G.explain(t) : null, lAsk); if (lh > 0.01) lg = D.blend(lg, D.G.hold(1.05), lh); if (wow > 0.5) lg = D.G.head();
      D.pose(D.leo, t, { x: -0.42, y: PY, z: 0.3, ry: 0.28 - 0.25 * lh, scale: 0.72, mood: wow > 0.5 ? 'wow' : undefined, look: -0.25 * lh, hand: lg.hand, pole: lg.pole });
      const ap = val('a_point', t, 0), ae = val('a_exp', t, 0), aw = val('a_wow', t, 0);
      let ag = D.blend(null, ae > 0.01 ? D.G.explain(t + 1) : null, ae); if (ap > 0.01) ag = D.blend(ag, D.G.point(1, 0.2), ap); if (aw > 0.5) ag = D.G.head();
      D.pose(D.ava, t, { x: 0.42, y: PY, z: 0.3, ry: -0.28 + 0.3 * ap, scale: 0.72, mood: aw > 0.5 ? 'wow' : undefined, hand: ag.hand, pole: ag.pole });
      A.chart.set(-1.55, PY + 2.15, -0.1); A.ground.set(1.25, PY + 0.95, 0.9); A.build.set(1.3, PY + 4.6, -6.6); A.sea.set(4.0, 0.6, 0.5); A.baro.set(1.75, PY + 2.15, 0.35);
      A.leo.set(-0.42, PY + 1.45, 0.3); A.ava.set(0.42, PY + 1.45, 0.3);
    }
  };
};
