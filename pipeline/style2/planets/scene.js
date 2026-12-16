// "What If All the Planets Crashed Together at Once?" Leo & Ava stand on a little asteroid under a purple nebula. The 8
// planets (procedural clay textures, the real NASA Earth) orbit in a ring, then smash into one banded giant. Then: 80 mini
// Jupiters stack up (what a star needs), a ghost Jupiter shows it is the same size, a giant clamp squeezes it, and the
// camera pulls back to a Sun ten times wider. "Okay, but seriously..." brings the ring back for the loop.
window.SCENE_CFG = { env: 'none', mood: 'space', fog: 0x120a24, fogNear: 60, fogFar: 160, exposure: 1.12 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, dotTex, tex } = K, A = K.anchors;
  const T = window.T, END = T.dur;
  const wd = (line, w, n = 1) => { let c = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++c === n) return x.start; } return 0; };
  const CY = 3.3, T_CRASH = wd(1, 'crashed'), T_HIT = T_CRASH + 0.75;
  const sm = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  // ---------------- procedural planet textures ----------------
  const bands = (cols, turb = 0.04, spot = null) => tex(1024, 512, (x, w, h) => {
    for (let y = 0; y < h; y++) { const v = y / h, k = Math.floor(v * cols.length * 3 + 6 * turb * Math.sin(v * 40)) % cols.length; x.fillStyle = cols[k]; x.fillRect(0, y, w, 1); }
    for (let i = 0; i < 900; i++) { const yy = hash(i) * h, xx = hash(i + 7) * w; x.fillStyle = `rgba(255,255,255,${0.05 * hash(i + 3)})`; x.beginPath(); x.ellipse(xx, yy, 30 + 60 * hash(i + 9), 3 + 4 * hash(i + 5), 0, 0, 6.283); x.fill(); }
    if (spot) { x.fillStyle = spot; x.beginPath(); x.ellipse(w * 0.62, h * 0.64, 70, 34, 0, 0, 6.283); x.fill(); }
  });
  const speck = (base, dots, n = 400, r = 14) => tex(1024, 512, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { x.fillStyle = dots[i % dots.length]; x.globalAlpha = 0.25 + 0.4 * hash(i + 2); x.beginPath(); x.arc(hash(i) * w, hash(i + 11) * h, r * (0.3 + hash(i + 5)), 0, 6.283); x.fill(); }
    x.globalAlpha = 1;
  });
  const L = new THREE.TextureLoader(), earthT = L.load('assets/earth-day.jpg'); if (THREE.SRGBColorSpace) earthT.colorSpace = THREE.SRGBColorSpace;
  const P = [
    { n: 'mercury', r: 0.16, map: speck('#9a948c', ['#6d6862', '#c2bcb3'], 500, 10) },
    { n: 'venus', r: 0.3, map: bands(['#e9d39a', '#f2e2b4', '#dcc386', '#efd9a2'], 0.2) },
    { n: 'earth', r: 0.32, map: earthT },
    { n: 'mars', r: 0.22, map: speck('#c2582f', ['#8e3a1c', '#e07a48', '#6e2c16'], 450, 22) },
    { n: 'jupiter', r: 1.0, map: bands(['#d9b48a', '#f1dcc0', '#b9825a', '#efe2cf', '#c9976b', '#e6c8a2'], 0.06, '#c4572f') },
    { n: 'saturn', r: 0.84, map: bands(['#e8d3a0', '#f3e6c4', '#d8bd84', '#ead7a8'], 0.03), ring: true },
    { n: 'uranus', r: 0.48, map: bands(['#9fe0e6', '#a8e6ea', '#93d6de'], 0.01) },
    { n: 'neptune', r: 0.46, map: bands(['#3f6fe0', '#4f7fee', '#3561cf', '#5a88f2'], 0.02, '#26408f') },
  ];
  const ringT = tex(512, 16, (x, w) => { for (let i = 0; i < w; i++) { const v = i / w; x.fillStyle = `rgba(${220 - 30 * Math.sin(v * 30)},${200 - 30 * Math.sin(v * 30)},${160},${0.15 + 0.7 * Math.abs(Math.sin(v * 9 + 1)) * (v > 0.08 ? 1 : 0)})`; x.fillRect(i, 0, 1, 16); } });
  const planets = P.map((p, i) => {
    const g = new THREE.Group(); S.add(g);
    const m = new THREE.Mesh(new THREE.SphereGeometry(p.r, 64, 40), new THREE.MeshStandardMaterial({ map: p.map, roughness: 0.75 })); m.castShadow = true; g.add(m);
    if (p.ring) { const rg = new THREE.RingGeometry(p.r * 1.3, p.r * 2.2, 96, 1); const uv = rg.attributes.uv, pos = rg.attributes.position;
      for (let k = 0; k < uv.count; k++) { const rr = Math.hypot(pos.getX(k), pos.getY(k)); uv.setXY(k, (rr - p.r * 1.3) / (p.r * 0.9), 0.5); }
      const ring = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: ringT, transparent: true, side: THREE.DoubleSide, roughness: 0.8, depthWrite: false })); ring.rotation.x = -1.2; ring.rotation.y = 0.3; g.add(ring); }
    g.userData = { m, a0: (i / P.length) * Math.PI * 2 + 0.3 };
    return g;
  });
  // the merged giant: Jupiter-sized, its bands mixing every planet's colours
  const MR = 1.05;
  const merged = new THREE.Mesh(new THREE.SphereGeometry(MR, 72, 48), new THREE.MeshStandardMaterial({ roughness: 0.7,
    map: bands(['#d9b48a', '#4f7fee', '#efe2cf', '#c2582f', '#a8e6ea', '#e8d3a0', '#b9825a', '#3f6fe0', '#f1dcc0'], 0.12, '#c4572f'), emissive: new THREE.Color(0xff6a2a), emissiveIntensity: 0 }));
  merged.castShadow = true; S.add(merged);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xffb060, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); S.add(glow);
  const shock = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 96), new THREE.MeshBasicMaterial({ color: 0xffe2b0, transparent: true, opacity: 0 })); S.add(shock);
  const debG = new THREE.BufferGeometry(); const dn = 160; debG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(dn * 3), 3));
  const debris = new THREE.Points(debG, new THREE.PointsMaterial({ size: 0.16, map: dotTex, color: 0xffd9a0, transparent: true, opacity: 0, depthWrite: false })); S.add(debris);
  // 80 mini Jupiters (what a real star needs), a ghost Jupiter for size, a clamp, the Sun
  const mini = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 20, 14), new THREE.MeshStandardMaterial({ map: P[4].map, roughness: 0.75 }), 80); S.add(mini);
  const ghost = new THREE.Mesh(new THREE.SphereGeometry(1.0, 64, 40), new THREE.MeshStandardMaterial({ map: P[4].map, roughness: 0.75 })); S.add(ghost);
  const clamp = new THREE.Group(); S.add(clamp);
  const jawM = clay(0x7d8aa8, 0.35, { metalness: 0.4 }), jaws = [-1, 1].map(s => { const j = new THREE.Group(); clamp.add(j);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.7, 1.2), jawM); pad.castShadow = true; j.add(pad);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), jawM); arm.position.set(s * 0.4, 0.95, 0); j.add(arm); j.userData.s = s; return j; });
  const bar = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.3, 0.3), clay(0x5b6680, 0.4, { metalness: 0.4 })); bar.position.y = 1.1; clamp.add(bar);
  const sunT = tex(1024, 512, (x, w, h) => { x.fillStyle = '#ffb43b'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2500; i++) { x.fillStyle = hash(i) > 0.5 ? 'rgba(255,240,170,.35)' : 'rgba(230,110,20,.3)'; x.beginPath(); x.arc(hash(i + 1) * w, hash(i + 2) * h, 2 + 7 * hash(i + 3), 0, 6.283); x.fill(); } });
  const sun = new THREE.Mesh(new THREE.SphereGeometry(10.3, 96, 64), new THREE.MeshBasicMaterial({ map: sunT, fog: false })); S.add(sun);
  const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xffa040, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); sunGlow.scale.setScalar(34); S.add(sunGlow);
  // the asteroid and the hosts
  const rockG = new THREE.IcosahedronGeometry(1.4, 2); const rp = rockG.attributes.position;
  for (let i = 0; i < rp.count; i++) { const v = V3(rp.getX(i), rp.getY(i), rp.getZ(i)); const k = 1 + 0.16 * (hash(i * 3.1) - 0.5); v.multiplyScalar(k); if (v.y > 0.55) v.y = 0.55 + (v.y - 0.55) * 0.15; rp.setXYZ(i, v.x, v.y, v.z); }
  rockG.computeVertexNormals();
  const rock = new THREE.Mesh(rockG, clay(0x7a6a8a, 0.9, { flatShading: true })); rock.position.y = -0.62; rock.scale.set(1.25, 1, 0.9); rock.receiveShadow = true; S.add(rock);
  const D = window.KIT_DUO(K, {
    leo: { shirt: 0x8a5cf6, pants: 0x2b2b3a, hair: 0x3a2618, hairStyle: 'short' },
    ava: { shirt: 0xffc23b, pants: 0x3b3355, hair: 0x1d140f, hairStyle: 'pony', glasses: true, bun: true },
    leoExtra: (Pp) => { const h = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.03, 8, 32), clay(0xff6fb5, 0.5)); h.rotation.x = Math.PI / 2; h.position.y = 0.42; Pp.head.add(h); },
  });
  const starG = new THREE.BufferGeometry(); const sn = 600, sp = new Float32Array(sn * 3);
  for (let i = 0; i < sn; i++) { const u = hash(i * 3) * 2 - 1, th = hash(i * 7) * 6.283, r = 80; sp[i * 3] = r * Math.sqrt(1 - u * u) * Math.cos(th); sp[i * 3 + 1] = r * u; sp[i * 3 + 2] = r * Math.sqrt(1 - u * u) * Math.sin(th) - 30; }
  starG.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  S.add(new THREE.Points(starG, new THREE.PointsMaterial({ size: 0.35, map: dotTex, color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false, fog: false })));
  ['center', 'merged', 'grid', 'ghost', 'sun', 'leo', 'ava'].forEach(k => A[k] = V3());
  return {
    update(t) {
      const back = val('restore', t, 0);                // 1 = the ring of 8 planets is back (end of the loop)
      const fly = back > 0.5 ? 0 : sm((t - T_CRASH) / (T_HIT - T_CRASH));
      const gone = back > 0.5 ? 0 : (t >= T_HIT ? 1 : 0);
      // ---- the ring of planets
      planets.forEach((g, i) => {
        const u = g.userData, a = u.a0 + t * 0.35, rr = 1.95 * (1 - fly * fly);
        g.position.set(Math.cos(a) * rr, CY + 0.35 * (1 - fly) + Math.sin(a) * rr * 0.9, Math.sin(a * 2 + i) * 0.25 * (1 - fly));
        u.m.rotation.y = t * 0.4 + i; g.visible = gone < 0.5; g.scale.setScalar(0.74 * (1 - 0.35 * fly));
      });
      // ---- the merged giant
      const mx = val('mx', t, 0), my = val('my', t, 0), squeeze = val('squeeze', t, 0), pop = Math.exp(-Math.max(0, t - T_HIT) * 5);
      merged.visible = gone > 0.5; merged.position.set(mx, CY + my, 0); merged.rotation.y = t * 0.3;
      const sq = 1 - 0.12 * squeeze * (0.6 + 0.4 * Math.sin(t * 9) ** 2);
      merged.scale.set((1 + 0.18 * pop) * sq, (1 + 0.18 * pop) * (2 - sq), 1 + 0.18 * pop);
      merged.material.emissiveIntensity = 0.9 * Math.exp(-Math.max(0, t - T_HIT) * 0.9) * gone;
      glow.visible = gone > 0.5; glow.position.copy(merged.position); glow.scale.setScalar(3.4 + 2 * pop); glow.material.opacity = 0.55 * Math.exp(-Math.max(0, t - T_HIT) * 1.2) * gone;
      const sh = Math.max(0, t - T_HIT); shock.position.copy(merged.position); shock.scale.setScalar(1 + sh * 9); shock.material.opacity = gone * Math.max(0, 0.9 - sh * 1.3); shock.visible = shock.material.opacity > 0.01;
      { const arr = debG.attributes.position.array, sd = Math.max(0, t - T_HIT);
        for (let i = 0; i < dn; i++) { const th = hash(i) * 6.283, ph = Math.acos(2 * hash(i + 3) - 1), v = 2 + 4 * hash(i + 7), d = MR + v * sd * Math.exp(-sd * 0.4);
          arr[i * 3] = mx + d * Math.sin(ph) * Math.cos(th); arr[i * 3 + 1] = CY + d * Math.cos(ph); arr[i * 3 + 2] = d * Math.sin(ph) * Math.sin(th); }
        debG.attributes.position.needsUpdate = true; debris.material.opacity = gone * Math.max(0, 1 - sd / 1.8); debris.visible = debris.material.opacity > 0.01; }
      // ---- 80 mini Jupiters stack up on the right (10 x 8), one by one
      const nMini = Math.round(val('mini', t, 0)), dummy = new THREE.Object3D();
      for (let i = 0; i < 80; i++) { const c = i % 8, r = Math.floor(i / 8), on = i < nMini;
        const k = on ? Math.min(1, (val('mini', t, 0) - i) * 2.5) : 0;
        dummy.position.set(-0.05 + c * 0.34, CY - 1.6 + r * 0.34, 0); dummy.scale.setScalar(Math.max(0.0001, k)); dummy.rotation.y = t * 0.5 + i; dummy.updateMatrix(); mini.setMatrixAt(i, dummy.matrix); }
      mini.instanceMatrix.needsUpdate = true; mini.visible = nMini > 0;
      // ---- ghost Jupiter (same size), the clamp, the Sun
      const gh = val('ghost', t, 0); ghost.visible = gh > 0.01; ghost.position.set(0, CY - 1.2, 0); ghost.scale.setScalar(Math.max(0.001, gh)); ghost.rotation.y = t * 0.3;
      const cl = val('clamp', t, 0); clamp.visible = cl > 0.01; clamp.position.set(mx, CY - 0.05, 0);
      jaws.forEach(j => { const open = 2.6 - 1.35 * cl - 0.12 * squeeze * Math.sin(t * 9) ** 2; j.position.x = j.userData.s * open; });
      bar.scale.x = 1;
      const su = val('sun', t, 0); sun.visible = su > 0.01; sun.position.set(0, CY - 12.6, -6); sun.rotation.y = t * 0.05; sun.scale.setScalar(Math.max(0.001, su));
      sunGlow.visible = sun.visible; sunGlow.position.set(0, CY - 12.6, -8); sunGlow.material.opacity = 0.7 * su;
      // ---- hosts on the asteroid
      const lg = D.blend(null, val('l_ask', t, 0) > 0.01 ? D.G.explain(t) : null, val('l_ask', t, 0));
      const wow = val('l_wow', t, 0);
      D.pose(D.leo, t, { x: -0.36, y: 0.0, z: 0.1, ry: 0.3, scale: 0.55, mood: wow > 0.5 ? 'wow' : undefined, look: -0.25 * val('l_up', t, 0),
        hand: wow > 0.5 ? D.G.cheer().hand : lg.hand, pole: wow > 0.5 ? D.G.cheer().pole : lg.pole });
      const ag = D.blend(null, val('a_point', t, 0) > 0.01 ? D.G.point(1, 0.45) : (val('a_exp', t, 0) > 0.01 ? D.G.explain(t + 1) : null), Math.max(val('a_point', t, 0), val('a_exp', t, 0)));
      D.pose(D.ava, t, { x: 0.36, y: 0.0, z: 0.1, ry: -0.3, scale: 0.55, look: -0.25 * val('l_up', t, 0), hand: ag.hand, pole: ag.pole });
      A.center.set(0, CY, 0); A.merged.set(mx, CY + my + MR * 0.7, 0); A.grid.set(1.1, CY + 1.5, 0); A.ghost.set(0.7, CY - 1.2, 0); A.sun.set(0, CY - 2.5, -6);
      A.leo.set(-0.36, 1.1, 0.1); A.ava.set(0.36, 1.1, 0.1);
    }
  };
};
