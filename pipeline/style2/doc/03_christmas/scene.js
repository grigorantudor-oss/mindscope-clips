// Documentary Short 03 "Why Christmas Dinner Makes You Sleepy (It's Not the Turkey)". Five sets, one world:
//  A (origin): cosy Christmas dining room at night: roast turkey, sides, candles, tree with lights, fireplace, wall clock,
//     a glass diner with real eyes and eyelids; couch + TV corner for the ending.
//  B (x=60): inside the body (giant glass human): stomach (fills, expands), esophagus, liver, lungs, heart, intestines,
//     vagus nerve carrying "full" signals to the brain.
//  C (x=120): blood vessel fly-through: red cells, glucose molecules, glowing tryptophan.
//  D (x=180): glass head with a folded brain; tryptophan streams in, pineal gland glows, activity dims for sleep.
//  E (x=240): molecule stage: tryptophan -> serotonin -> melatonin (ball and stick).
// Camera tracking ('trk', in after()): 1 fly through the vessel (key 'vs'), 2 on the diner's eyes (key 'eoff').
window.SCENE_CFG = { env: 'none', mood: 'docwarm', fog: 0x140a06, fogNear: 7, fogFar: 26, exposure: 1.0 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, C, V3, val, hash, tex, dotTex } = K, A = K.anchors, D = window.KIT_DOC(K), PI = Math.PI;
  D.studio(1.1, { top: '#3a2414', mid: '#160c07', bot: '#050302' });
  K.hemi.intensity = 0.32; K.key.intensity = 1.0; K.rim.intensity = 1.2;
  const V2 = p => p.map(q => new THREE.Vector2(Math.max(0, q[0]), q[1]));
  const wet = D.wet, matte = D.matte, metal = D.metal, glowSpr = (c, s, op = 0.8) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: c, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); sp.scale.setScalar(s); return sp; };
  const blob = (r, seed, amp = 0.25, det = 3) => { const g = new THREE.IcosahedronGeometry(r, det), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)); v.multiplyScalar(1 + amp * (D.noise3(v.x / r * 1.7 + seed, v.y / r * 1.7, v.z / r * 1.7) - 0.5)); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
  const sets = [];

  // ================= SET A: Christmas dining room =================
  const A0 = new THREE.Group(); S.add(A0); sets.push([A0, D.dome(40, D.sky('#0b0604', '#24150c', '#070403'), V3(0, 0, 0))]);
  const plankT = D.colorMap(512, (u, v) => { const row = Math.floor(v * 10), f = D.fbm(D.vnoise(71 + row), u * 4 + row * 3.1, v * 60, 3), seam = (v * 10) % 1 < 0.03 ? 0.45 : 1; const c = (60 + 55 * f) * seam * (0.85 + 0.3 * hash(row + 5)); return [c * 1.15, c * 0.72, c * 0.45]; }, 3);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), wet(0xffffff, 0.45, { map: plankT, clearcoat: 0.5 })); floor.rotation.x = -PI / 2; A0.add(floor);
  const wallT = tex(512, 512, (x, w, h) => { x.fillStyle = '#1c2a22'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(190,160,90,.12)'; x.lineWidth = 3; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const cx = (i + 0.5) * w / 4 + (j % 2) * w / 8, cy = (j + 0.5) * h / 4; x.beginPath(); x.ellipse(cx, cy, 26, 42, 0, 0, 7); x.stroke(); x.beginPath(); x.ellipse(cx, cy, 10, 20, 0, 0, 7); x.stroke(); } });
  wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping; wallT.repeat.set(6, 3);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), matte(0xffffff, 0.85, { map: wallT })); wall.position.set(0, 2.5, -2.5); A0.add(wall);
  // window with falling snow
  const win = new THREE.Group(); win.position.set(-0.4, 1.55, -2.48); A0.add(win);
  win.add(new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.2), new THREE.MeshBasicMaterial({ color: 0x0c1830 })));
  const frM = matte(0xe8e2d6, 0.6); [[0, 0.62, 1.0, 0.06], [0, -0.62, 1.0, 0.06], [0.47, 0, 0.06, 1.3], [-0.47, 0, 0.06, 1.3], [0, 0, 0.04, 1.2], [0, 0.05, 0.9, 0.04]].forEach(([x, y, w, h]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), frM); b.position.set(x, y, 0.02); win.add(b); });
  const snow = D.points(160, { size: 0.02, color: 0xffffff, opacity: 0.8, parent: win, place: (i, t, o) => { o[0] = (hash(i) - 0.5) * 0.85 + 0.03 * Math.sin(t + i); o[1] = 0.58 - ((t * 0.12 + hash(i + 1)) % 1) * 1.16; o[2] = -0.05; } });
  // fireplace
  const fp = new THREE.Group(); fp.position.set(1.75, 0, -2.32); A0.add(fp); const stoneM = matte(0x8a7a6a, 0.9, { normalMap: D.normalMap(256, (u, v) => D.fbm(D.vnoise(81), u * 8, v * 8, 3), 3, 2) });
  [[-0.55, 0.55, 0.25, 1.1], [0.55, 0.55, 0.25, 1.1], [0, 1.06, 1.35, 0.14]].forEach(([x, y, w, h]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.34), stoneM); b.position.set(x, y, 0); fp.add(b); });
  const fpIn = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.95, 0.3), matte(0x120806, 1, { side: THREE.BackSide })); fpIn.position.set(0, 0.48, -0.02); fp.add(fpIn);
  [[-0.18, 0.08, 0.3], [0.16, 0.09, -0.4]].forEach(([x, y, r]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.6, 12), matte(0x3a2414, 0.9)); l.rotation.z = PI / 2; l.rotation.y = r; l.position.set(x * 0.4, y, 0.02); fp.add(l); });
  const flames = []; for (let i = 0; i < 9; i++) { const f = glowSpr([0xff7a20, 0xffb040, 0xff5010][i % 3], 0.3, 0.8); f.position.set((hash(i + 90) - 0.5) * 0.45, 0.2 + 0.1 * hash(i + 91), 0.05); fp.add(f); flames.push(f); }
  const fireL = new THREE.PointLight(0xff7a2a, 5, 6, 1.6); fireL.position.set(0, 0.45, 0.4); fp.add(fireL);
  // wall clock
  const clk = new THREE.Group(); clk.position.set(0.72, 2.08, -2.47); A0.add(clk);
  clk.add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 48).rotateX(PI / 2), metal(0xb08a40, 0.3)));
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.18, 48), matte(0xffffff, 0.6, { map: tex(256, 256, (x, w, h) => { x.fillStyle = '#f4efe2'; x.fillRect(0, 0, w, h); x.fillStyle = '#2a2014'; for (let k = 0; k < 12; k++) { x.save(); x.translate(w / 2, h / 2); x.rotate(k * PI / 6); x.fillRect(-3, -118, 6, k % 3 ? 14 : 26); x.restore(); } }) })); face.position.z = 0.017; clk.add(face);
  const hH = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.09, 0.006), matte(0x1a1410, 0.5)); hH.geometry.translate(0, 0.04, 0); hH.position.z = 0.022; clk.add(hH);
  const hM = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.14, 0.006), matte(0x1a1410, 0.5)); hM.geometry.translate(0, 0.065, 0); hM.position.z = 0.026; clk.add(hM);
  // Christmas tree
  const tree = new THREE.Group(); tree.position.set(-2.1, 0, -1.6); A0.add(tree); const needleN = D.normalMap(256, (u, v) => (Math.sin(u * 220 + 9 * D.vnoise(83)(u * 30, v * 30)) * 0.5 + 0.5) * 0.7 + 0.3 * D.vnoise(84)(u * 90, v * 90), 4, 2);
  const treeM = matte(0x1c4a2a, 0.8, { normalMap: needleN });
  for (let k = 0; k < 5; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.75 - k * 0.13, 0.7, 40, 4, true), treeM); c.position.y = 0.55 + k * 0.38; tree.add(c); }
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.4, 12), matte(0x4a2e1a, 0.9)); trunk.position.y = 0.2; tree.add(trunk);
  const star = glowSpr(0xffe08a, 0.45, 0.95); star.position.y = 2.45; tree.add(star);
  for (let i = 0; i < 26; i++) { const y = 0.35 + 1.9 * hash(i + 100), rr = (0.72 - 0.33 * (y - 0.35)) * 0.9, a = hash(i + 101) * 6.283; const o = new THREE.Mesh(new THREE.SphereGeometry(0.045, 20, 14), metal([0xc0202a, 0xd8b040, 0x2050c0][i % 3], 0.2)); o.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr); tree.add(o); }
  const fairy = []; for (let i = 0; i < 70; i++) { const y = 0.3 + 2.0 * (i / 70), rr = (0.74 - 0.33 * (y - 0.35)) * 0.95, a = i * 2.4; const f = glowSpr([0xffd890, 0xfff0c0, 0xffb060][i % 3], 0.12, 0.9); f.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr); tree.add(f); fairy.push(f); }
  const treeL = new THREE.PointLight(0xffc070, 3, 4, 1.6); treeL.position.set(0, 1.4, 0.8); tree.add(treeL);
  // bokeh deep background
  const bokeh = []; for (let i = 0; i < 60; i++) { const b = glowSpr([0xffc070, 0xffe2a0, 0xff9a60, 0xff6040][i % 4], 0.2 + 0.5 * hash(i + 24), 0.25 + 0.4 * hash(i + 3)); b.material.fog = false; const a = 6.2832 * hash(i + 21), r = 5 + 8 * hash(i + 22); b.position.set(Math.cos(a) * r, 0.4 + 3 * hash(i + 23), Math.sin(a) * r); A0.add(b); bokeh.push(b); }
  // table, runner, chair
  const woodT = D.colorMap(256, (u, v) => { const f = D.fbm(D.vnoise(41), u * 3, v * 40, 3); const c = 50 + 45 * f; return [c * 1.2, c * 0.72, c * 0.42]; }, 2);
  const table = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 1.0), wet(0xffffff, 0.35, { map: woodT, clearcoat: 0.7 })); table.position.set(0, 0.77, 0); A0.add(table);
  [[-0.82, -0.42], [0.82, -0.42], [-0.82, 0.42], [0.82, 0.42]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.74, 0.06), wet(0xffffff, 0.4, { map: woodT })); l.position.set(x, 0.37, z); A0.add(l); });
  const runner = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.004, 0.36), matte(0x7a1218, 0.85)); runner.position.set(0, 0.802, -0.05); A0.add(runner);
  const chair = new THREE.Group(); chair.position.set(0, 0, 1.02); A0.add(chair); [[0, 0.44, 0, 0.46, 0.05, 0.44], [0, 0.66, 0.2, 0.46, 0.42, 0.05]].forEach(([x, y, z, w, h, d]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wet(0xffffff, 0.4, { map: woodT })); b.position.set(x, y, z); chair.add(b); });
  // porcelain, food
  const porc = wet(0xf7f4ee, 0.18), gold = metal(0xd8b04e, 0.25);
  const plateGeo = new THREE.LatheGeometry(V2([[0, 0], [0.09, 0], [0.1, 0.004], [0.125, 0.013], [0.135, 0.016], [0.132, 0.019], [0.12, 0.016], [0.09, 0.008], [0, 0.008]]), 64);
  const plate = (x, z, s = 1) => { const g = new THREE.Group(); g.position.set(x, 0.8, z); g.scale.setScalar(s); g.add(new THREE.Mesh(plateGeo, porc)); const r = new THREE.Mesh(new THREE.TorusGeometry(0.128, 0.0016, 6, 64), gold); r.rotation.x = PI / 2; r.position.y = 0.017; g.add(r); A0.add(g); return g; };
  const glaze = D.colorMap(512, (u, v) => { const n = D.vnoise(91), f = D.fbm(n, u * 8, v * 8, 4), sp = D.fbm(D.vnoise(92), u * 60, v * 60, 2); let r = 168 + 60 * f, g = 96 + 40 * f, b = 38 + 18 * f; if (sp > 0.66) { r *= 0.72; g *= 0.62; b *= 0.55; } return [r, g, b]; }, 1);
  const glazeN = D.normalMap(256, (u, v) => D.fbm(D.vnoise(93), u * 26, v * 26, 3), 4, 1);
  const turkeyM = new THREE.MeshPhysicalMaterial({ map: glaze, normalMap: glazeN, roughness: 0.34, clearcoat: 0.9, clearcoatRoughness: 0.18, sheen: 0.4, sheenColor: new THREE.Color(0xffb060) });
  const turkey = new THREE.Group(); turkey.position.set(0, 0.8, -0.06); A0.add(turkey);
  const platter = new THREE.Mesh(plateGeo, porc); platter.scale.set(2.3, 1, 1.75); turkey.add(platter);
  const tbG = new THREE.SphereGeometry(1, 72, 54); { const p = tbG.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y > 0) y *= 1 + 0.25 * (1 - Math.abs(x)) ** 2; if (y < -0.3) y = -0.3 - (y + 0.3) * 0.2; const d = 1 + 0.04 * (D.noise3(x * 3, y * 3, z * 3) - 0.5); p.setXYZ(i, x * 0.15 * d, y * 0.11 * d + 0.06, z * 0.19 * d); } tbG.computeVertexNormals(); }
  turkey.add(new THREE.Mesh(tbG, turkeyM));
  const drumG = new THREE.LatheGeometry(V2([[0, 0], [0.016, 0.0], [0.02, 0.03], [0.034, 0.075], [0.042, 0.11], [0.036, 0.14], [0, 0.152]]), 32);
  [-1, 1].forEach(s => { const d = new THREE.Mesh(drumG, turkeyM); d.position.set(s * 0.1, 0.05, -0.12); d.rotation.set(-1.15, 0, s * 0.35); turkey.add(d);
    const bone = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 10), matte(0xf2ead8, 0.5)); bone.position.set(s * 0.065, 0.11, -0.24); turkey.add(bone);
    const frill = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, 0.025, 16, 1, true), matte(0xffffff, 0.8, { side: THREE.DoubleSide })); frill.position.copy(bone.position); frill.rotation.x = -1.15; turkey.add(frill);
    const wg = new THREE.Mesh(blob(0.05, s * 3), turkeyM); wg.scale.set(0.6, 0.55, 1.2); wg.position.set(s * 0.14, 0.06, 0.07); turkey.add(wg); });
  const garn = new THREE.Group(); turkey.add(garn);
  for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283, x = Math.cos(a) * 0.25, z = Math.sin(a) * 0.19; const c = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 8), wet(0xb0101c, 0.2)); c.position.set(x + 0.01 * hash(i), 0.022, z); garn.add(c);
    if (i % 2) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.08, 4), matte(0x2f5a28, 0.7)); l.rotation.z = PI / 2; l.rotation.y = a + 1.2; l.position.set(x * 1.04, 0.02, z * 1.04); garn.add(l); } }
  [[0.2, 0.12], [-0.21, 0.1], [0.18, -0.13]].forEach(([x, z], i) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.008, 24), matte(0xf09a20, 0.5, { emissive: new THREE.Color(0x301000) })); o.position.set(x, 0.022, z); o.rotation.x = 0.3; garn.add(o); });
  const steam = D.points(120, { size: 0.05, color: 0xfff6ee, opacity: 0.12, normal: true, parent: turkey, place: (i, t, o) => { const u = (t * 0.18 + hash(i)) % 1; o[0] = (hash(i + 1) - 0.5) * 0.18 + 0.05 * Math.sin(t * 0.8 + i) * u; o[1] = 0.16 + 0.4 * u; o[2] = (hash(i + 2) - 0.5) * 0.2; } });
  // sides
  const bowlG = new THREE.LatheGeometry(V2([[0, 0], [0.05, 0], [0.075, 0.03], [0.085, 0.06], [0.082, 0.062], [0.07, 0.032], [0.045, 0.008], [0, 0.008]]), 48);
  const bowl = (x, z) => { const g = new THREE.Group(); g.position.set(x, 0.8, z); g.add(new THREE.Mesh(bowlG, porc)); A0.add(g); return g; };
  const mashM = wet(0xf3e6c4, 0.55, { clearcoat: 0.2 }), peaM = wet(0x5a9a2c, 0.35), cranM = wet(0x9a0e1e, 0.15, { transparent: true, opacity: 0.92 }), rollM = new THREE.MeshPhysicalMaterial({ color: 0xc07a32, roughness: 0.5, clearcoat: 0.4 });
  { const b = bowl(-0.5, 0.06), m = new THREE.Mesh(blob(0.07, 5, 0.35), mashM); m.scale.set(1, 0.55, 1); m.position.y = 0.055; b.add(m); }
  { const b = bowl(0.5, 0.02); for (let i = 0; i < 60; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), peaM); const a = hash(i) * 6.283, r = 0.065 * Math.sqrt(hash(i + 1)); p.position.set(Math.cos(a) * r, 0.05 + 0.012 * hash(i + 2), Math.sin(a) * r); b.add(p); } }
  { const b = bowl(-0.28, -0.36); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.068, 0.05, 32), cranM); c.position.y = 0.035; b.add(c); }
  for (let i = 0; i < 5; i++) { const r = new THREE.Mesh(blob(0.035, i * 2, 0.2), rollM); r.scale.set(1, 0.7, 1.15); r.position.set(0.62 + 0.07 * Math.cos(i * 1.3), 0.83, -0.32 + 0.06 * Math.sin(i * 1.3)); A0.add(r); }
  // diner's plate with a full serving + fork
  const dp = plate(0, 0.33), food = new THREE.Group(); dp.add(food);
  { const m = new THREE.Mesh(blob(0.045, 9, 0.35), mashM); m.scale.set(1, 0.6, 1); m.position.set(-0.04, 0.03, 0.02); food.add(m);
    for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.008, 0.05), matte(0xe9d6b8, 0.6)); s.position.set(0.04, 0.016 + 0.006 * i, -0.02 + 0.012 * i); s.rotation.set(0.1, 0.2 * i, 0.12); food.add(s); }
    for (let i = 0; i < 26; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 6), peaM); p.position.set(-0.02 + 0.06 * hash(i + 40), 0.014, 0.05 + 0.03 * hash(i + 41)); food.add(p); }
    for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(blob(0.022, i * 4 + 1, 0.3), new THREE.MeshPhysicalMaterial({ color: 0xd49a3a, roughness: 0.45, clearcoat: 0.5 })); p.position.set(0.06 - 0.03 * i, 0.02, 0.07 - 0.12 * hash(i + 50)); food.add(p); }
    const gv = new THREE.Mesh(new THREE.CircleGeometry(0.05, 32), wet(0x5a2e12, 0.1)); gv.rotation.x = -PI / 2; gv.position.set(0.02, 0.011, 0.0); food.add(gv);
    const cr = new THREE.Mesh(blob(0.018, 3, 0.2), cranM); cr.position.set(-0.07, 0.016, -0.05); food.add(cr); }
  const silver = metal(0xdfe3e8, 0.18);
  const fork = new THREE.Group(); A0.add(fork); { const h = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.004, 0.15), silver); h.position.z = 0.075; fork.add(h); for (let k = 0; k < 4; k++) { const tn = new THREE.Mesh(new THREE.BoxGeometry(0.0025, 0.003, 0.04), silver); tn.position.set(-0.0045 + 0.003 * k, 0, -0.02); fork.add(tn); }
    const bite = new THREE.Mesh(blob(0.013, 11, 0.3), matte(0xe9d6b8, 0.6)); bite.position.set(0, 0.008, -0.02); fork.add(bite); fork.userData.bite = bite; }
  const knife = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.003, 0.2), silver); knife.position.set(0.17, 0.803, 0.36); A0.add(knife);
  // wine glass + candles
  const wineGlass = new THREE.Group(); wineGlass.position.set(0.28, 0.8, 0.32); A0.add(wineGlass);
  wineGlass.add(new THREE.Mesh(new THREE.LatheGeometry(V2([[0, 0], [0.038, 0], [0.038, 0.003], [0.004, 0.007], [0.0035, 0.1], [0.02, 0.11], [0.042, 0.15], [0.044, 0.19], [0.036, 0.225]]), 48), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.03, clearcoat: 1, transparent: true, opacity: 0.2, envMapIntensity: 2.6, side: THREE.DoubleSide, depthWrite: false })));
  const wine = new THREE.Mesh(new THREE.LatheGeometry(V2([[0, 0.104], [0.018, 0.112], [0.038, 0.14], [0.041, 0.158], [0, 0.158]]), 40), new THREE.MeshPhysicalMaterial({ color: 0x5a0610, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.88, emissive: new THREE.Color(0x200004) })); wineGlass.add(wine);
  const candles = []; [[-0.62, -0.28], [0.56, -0.12], [0.3, -0.4]].forEach(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 0.8, z); A0.add(g);
    const hld = new THREE.Mesh(new THREE.LatheGeometry(V2([[0, 0], [0.04, 0], [0.04, 0.01], [0.012, 0.02], [0.012, 0.06], [0.03, 0.07], [0.028, 0.08], [0, 0.08]]), 32), metal(0xc89a48, 0.25)); g.add(hld);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.16 + 0.05 * i, 24), wet(0xf4ecd8, 0.5, { emissive: new THREE.Color(0x2a1a08) })); c.position.y = 0.16 + 0.025 * i; g.add(c);
    const fl = glowSpr(0xffb050, 0.07, 1); fl.position.y = 0.255 + 0.05 * i; g.add(fl); const fl2 = glowSpr(0xff8a30, 0.25, 0.35); fl2.position.copy(fl.position); g.add(fl2);
    const L = new THREE.PointLight(0xffa850, 1.6, 3, 1.8); L.position.copy(fl.position); g.add(L); candles.push([fl, fl2, L]); });
  // couch corner: couch, TV, side table with leftovers
  const fabN = D.normalMap(256, (u, v) => 0.5 + 0.5 * Math.sin(u * 300) * Math.sin(v * 300), 1.5, 4);
  const couchM = matte(0x6a1c20, 0.9, { normalMap: fabN }), couch = new THREE.Group(); couch.position.set(3.2, 0, 1.6); A0.add(couch);
  const rbox = (w, h, d, r) => { const g = new THREE.BoxGeometry(w, h, d, 6, 6, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)), c = V3(Math.max(-w / 2 + r, Math.min(w / 2 - r, v.x)), Math.max(-h / 2 + r, Math.min(h / 2 - r, v.y)), Math.max(-d / 2 + r, Math.min(d / 2 - r, v.z))), dv = v.clone().sub(c); if (dv.length() > 1e-6) dv.setLength(r); v.copy(c).add(dv); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
  [[0, 0.22, 0, 2.0, 0.3, 0.9], [0, 0.6, 0.38, 2.0, 0.6, 0.22], [-1.0, 0.4, 0, 0.22, 0.48, 0.9], [1.0, 0.4, 0, 0.22, 0.48, 0.9], [-0.48, 0.42, -0.05, 0.92, 0.14, 0.8], [0.48, 0.42, -0.05, 0.92, 0.14, 0.8]].forEach(([x, y, z, w, h, d]) => { const b = new THREE.Mesh(rbox(w, h, d, 0.06), couchM); b.position.set(x, y, z); couch.add(b); });
  const pil = new THREE.Mesh(rbox(0.4, 0.36, 0.14, 0.07), matte(0xd8c08a, 0.9, { normalMap: fabN })); pil.position.set(0.72, 0.62, 0.24); pil.rotation.z = 0.25; couch.add(pil);
  const tv = new THREE.Group(); tv.position.set(3.2, 0, -2.15); A0.add(tv);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 0.4), wet(0xffffff, 0.4, { map: woodT })); cab.position.y = 0.225; tv.add(cab);
  const tvBody = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.72, 0.05), matte(0x0a0a0c, 0.4)); tvBody.position.y = 0.88; tv.add(tvBody);
  const tvC = document.createElement('canvas'); tvC.width = 256; tvC.height = 144; const tvX = tvC.getContext('2d'), tvT = new THREE.CanvasTexture(tvC);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.66), new THREE.MeshBasicMaterial({ map: tvT, toneMapped: false })); screen.position.set(0, 0.88, 0.027); tv.add(screen);
  const tvL = new THREE.PointLight(0x7aa8ff, 3, 5, 1.6); tvL.position.set(0, 0.9, 0.6); tv.add(tvL);
  const side = new THREE.Group(); side.position.set(4.6, 0, 1.45); A0.add(side); { const tp = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.04, 40), wet(0xffffff, 0.4, { map: woodT })); tp.position.y = 0.55; side.add(tp); const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.55, 12), matte(0x2a1a10, 0.6)); lg.position.y = 0.27; side.add(lg); }
  const leftP = new THREE.Group(); leftP.position.set(3.62, 0.5, 1.5); A0.add(leftP); leftP.add(new THREE.Mesh(plateGeo, porc)); { const m = new THREE.Mesh(blob(0.035, 21, 0.4), mashM); m.scale.set(1, 0.4, 1); m.position.set(-0.03, 0.014, 0.02); leftP.add(m); const bn = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.07, 4, 8), matte(0xf2ead8, 0.5)); bn.rotation.z = PI / 2; bn.position.set(0.04, 0.014, -0.02); leftP.add(bn); const fk = fork.clone(); fk.remove(fk.children[fk.children.length - 1]); fk.position.set(0.02, 0.018, 0.05); fk.rotation.y = 0.8; leftP.add(fk); }
  const lampL = new THREE.PointLight(0xffb86a, 2.4, 4, 1.6); lampL.position.set(4.6, 1.3, 1.3); A0.add(lampL); const lampG = glowSpr(0xffc070, 0.6, 0.5); lampG.position.copy(lampL.position); A0.add(lampG);
  // the diner (glass human with real eyes + lids)
  const P = D.glassPerson({ noEars: true, noNose: true, glass: { color: 0xffd8a8, fill: 0x2a1a10, alpha: 0.1, rimA: 0.8, power: 2.0 } }); A0.add(P.g); P.g.scale.setScalar(0.9);
  const eyes = [-1, 1].map(s => { const e = D.eye(0.045, 32, { lids: true, lidColor: 0xe0a888 }); e.position.set(s * 0.12, 0.03, 0.283); P.head.add(e); return e; });
  const wl = new THREE.PointLight(0xffd8b0, 1.2, 3, 1.8); wl.position.set(0, 1.5, -0.4); A0.add(wl);

  // ================= SET B: inside the body (giant glass human) =================
  const B0 = new THREE.Group(); B0.position.set(60, 0, 0); S.add(B0); sets.push([B0, D.dome(60, D.sky('#0a0507', '#160a0c', '#030203'), V3(60, 8, 0))]);
  const G = D.glassPerson({ noEars: true, noNose: true, glass: { color: 0xffc8b0, fill: 0x1a0c0c, alpha: 0.04, rimA: 0.45, power: 2.4 } }); B0.add(G.g); G.g.scale.setScalar(10); D.stand(G, { lean: 0, look: 0 });
  const kB = new THREE.PointLight(0xffe0c8, 260, 60, 1.5); kB.position.set(-6, 16, 14); B0.add(kB); const rB = new THREE.PointLight(0x6cc8ff, 200, 60, 1.5); rB.position.set(7, 12, -8); B0.add(rB); const fB = new THREE.PointLight(0xffa070, 120, 40, 1.5); fB.position.set(5, 9, 9); B0.add(fB);
  const rugaeN = D.normalMap(256, (u, v) => 0.5 + 0.5 * Math.sin(v * 40 + 6 * D.vnoise(95)(u * 8, v * 8)), 3, 2);
  const stomM = new THREE.MeshPhysicalMaterial({ color: 0xe07a78, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.15, transparent: true, opacity: 0.62, side: THREE.DoubleSide, normalMap: rugaeN, emissive: new THREE.Color(0x2a0606) });
  const stomC = new THREE.CatmullRomCurve3([V3(0.4, 12.3, 0.15), V3(1.25, 12.05, 0.2), V3(1.55, 11.15, 0.45), V3(1.05, 10.25, 0.65), V3(0.1, 10.2, 0.75), V3(-0.55, 10.6, 0.65)]);
  let sx = 0; const stom = D.varTube(stomC, 90, 40, (u, v, t) => { const bump = Math.pow(Math.sin(PI * Math.pow(u, 0.8)), 1.2) * (1 - 0.35 * u); return 0.26 + 0.72 * bump * (1 + 0.45 * sx) + (u > 0.35 ? 0.05 * Math.sin(u * 18 - t * 4) * bump : 0); }, stomM); B0.add(stom);
  const foodC = ['#8a5a2a', '#e8d8a8', '#5a9a3a', '#9a1a2a', '#c08a3a'].map(c => new THREE.MeshStandardMaterial({ color: new THREE.Color(c), roughness: 0.6 }));
  const chunks = []; for (let i = 0; i < 46; i++) { const m = new THREE.Mesh(blob(0.12 + 0.12 * hash(i + 200), i, 0.5, 2), foodC[i % 5]); const u = 0.15 + 0.6 * hash(i + 201); m.userData = { u, a: hash(i + 202) * 6.283, r: hash(i + 203), sp: 0.5 + hash(i + 204) }; B0.add(m); chunks.push(m); }
  const esoC = new THREE.CatmullRomCurve3([V3(0, 15.6, -0.2), V3(0.05, 14.4, -0.1), V3(0.15, 13.2, 0.0), V3(0.4, 12.35, 0.15)]);
  const eso = D.varTube(esoC, 60, 20, (u, v, t) => 0.16 + 0.12 * Math.exp(-(((u - val('bol', t, -1)) / 0.07) ** 2)), wet(0xd98a84, 0.4, { transparent: true, opacity: 0.8 })); B0.add(eso);
  const liver = new THREE.Mesh(blob(1, 31, 0.25), wet(0x7a2620, 0.3)); liver.scale.set(1.35, 0.7, 0.95); liver.position.set(-1.05, 11.85, 0.15); B0.add(liver);
  const lungM = new THREE.MeshPhysicalMaterial({ color: 0xe8a0a4, roughness: 0.5, transparent: true, opacity: 0.55, clearcoat: 0.4 });
  [-1, 1].forEach(s => { const l = new THREE.Mesh(blob(1, 40 + s, 0.2), lungM); l.scale.set(0.78, 1.05, 0.75); l.position.set(s * 0.92, 13.35, 0); B0.add(l); });
  const heart = new THREE.Mesh(blob(0.48, 51, 0.25), wet(0xb0182a, 0.28)); heart.scale.set(1, 1.15, 0.9); heart.position.set(0.25, 13.1, 0.6); B0.add(heart);
  const siC = []; for (let r = 0; r < 5; r++) { const y = 9.85 - 0.33 * r, dir = r % 2 ? -1 : 1; for (let k = 0; k <= 6; k++) { const x = dir * (-1.25 + 2.5 * k / 6); siC.push(V3(x, y + 0.08 * Math.sin(k * 2.1 + r), 0.45 + 0.25 * Math.sin(k * 1.7 + r * 2))); } }
  const smallInt = D.varTube(new THREE.CatmullRomCurve3(siC), 420, 16, (u, v, t) => 0.17 + 0.05 * Math.max(0, Math.sin(u * 60 - t * 5)), wet(0xe9a2a0, 0.32, { emissive: new THREE.Color(0x200606) })); B0.add(smallInt);
  const colon = D.varTube(new THREE.CatmullRomCurve3([V3(-1.55, 7.9, 0.4), V3(-1.75, 9.2, 0.4), V3(-1.6, 10.05, 0.55), V3(0, 9.95, 0.95), V3(1.6, 10.05, 0.55), V3(1.75, 9.2, 0.4), V3(1.45, 7.95, 0.4)]), 220, 20, (u, v, t) => 0.32 + 0.05 * Math.sin(u * 70), wet(0xd8907e, 0.36)); B0.add(colon);
  const nutr = D.points(260, { size: 0.09, color: 0xffd070, opacity: 0, parent: B0, place: (i, t, o) => { const P2 = smallInt.userData.P, k = Math.floor(hash(i) * (P2.length - 1)), p = P2[k], u = (t * 0.35 + hash(i + 1)) % 1; o[0] = p.x + (hash(i + 2) - 0.5) * 0.3; o[1] = p.y + 0.15 + 0.9 * u; o[2] = p.z + 0.2 * u; } });
  const vagC = new THREE.CatmullRomCurve3([V3(0.9, 12.2, 0.2), V3(0.3, 12.9, 0.05), V3(0.12, 14.2, -0.25), V3(0.05, 15.8, -0.45), V3(0, 16.8, -0.4), V3(0, 17.6, -0.1)]);
  B0.add(new THREE.Mesh(new THREE.TubeGeometry(vagC, 120, 0.045, 8), new THREE.MeshStandardMaterial({ color: 0xffe2a0, emissive: new THREE.Color(0x4a3410), roughness: 0.5 })));
  const pulses = []; for (let i = 0; i < 6; i++) { const p = glowSpr(0xffe6a0, 0.7, 0); B0.add(p); pulses.push(p); }
  const brB = D.brain({ seg: 90 }); brB.scale.setScalar(1.35); brB.position.set(0, 18.0, 0.15); B0.add(brB); const brGlow = glowSpr(0xffd890, 6, 0); brGlow.position.copy(brB.position); B0.add(brGlow);
  const dustB = D.points(200, { size: 0.06, color: 0xffd8c8, opacity: 0.35, parent: B0, place: (i, t, o) => { o[0] = (hash(i) - 0.5) * 12; o[1] = 6 + 14 * hash(i + 1) + 0.1 * t; o[2] = (hash(i + 2) - 0.5) * 8; } });

  // ================= SET C: blood vessel fly-through =================
  const C0 = new THREE.Group(); C0.position.set(120, 0, 0); S.add(C0); sets.push([C0, D.dome(60, D.sky('#1a0204', '#0c0102', '#040001'), V3(140, 0, 0))]);
  const vC = new THREE.CatmullRomCurve3([V3(-2, 0, 0), V3(8, 0.9, -1.2), V3(18, -0.6, 0.6), V3(28, 0.7, -0.5), V3(38, 0, 0.4), V3(46, 0.3, 0)]);
  const cellT = tex(1024, 256, (x, w, h) => { x.fillStyle = '#a01a24'; x.fillRect(0, 0, w, h); for (let i = 0; i < 520; i++) { const cx = hash(i + 7) * w, cy = hash(i + 8) * h, rw = 22 + 26 * hash(i + 9), rh = 8 + 8 * hash(i + 10); x.fillStyle = `rgba(${200 + 40 * hash(i + 11) | 0},${50 + 30 * hash(i + 12) | 0},${60 + 20 * hash(i + 13) | 0},.35)`; x.beginPath(); x.ellipse(cx, cy, rw, rh, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(90,0,10,.35)'; x.beginPath(); x.ellipse(cx, cy, 4, 3, 0, 0, 7); x.fill(); } });
  cellT.wrapS = cellT.wrapT = THREE.RepeatWrapping; cellT.repeat.set(10, 2);
  const vessel = D.varTube(vC, 220, 48, (u, v) => 1.25 + 0.05 * Math.sin(u * 90 + v * 3), new THREE.MeshStandardMaterial({ map: cellT, color: 0xffffff, roughness: 0.42, emissive: new THREE.Color(0x3a0408), side: THREE.DoubleSide })); C0.add(vessel);
  const vFr = vC.computeFrenetFrames(400, false), vAt = u => { const k = Math.max(0, Math.min(400, Math.round(u * 400))); return [vC.getPointAt(Math.max(0, Math.min(1, u))), vFr.normals[k], vFr.binormals[k], vFr.tangents[k]]; };
  const camL = new THREE.PointLight(0xffd0c0, 8, 7, 1.4); C0.add(camL); const camL2 = new THREE.PointLight(0xff5060, 4, 12, 1.4); C0.add(camL2);
  const rbcG = new THREE.LatheGeometry(V2([[0, 0.045], [0.12, 0.06], [0.22, 0.085], [0.27, 0.07], [0.29, 0.0], [0.27, -0.07], [0.22, -0.085], [0.12, -0.06], [0, -0.045]]), 40);
  const rbcM = new THREE.MeshPhysicalMaterial({ color: 0xb0121c, roughness: 0.3, clearcoat: 0.8, emissive: new THREE.Color(0x300206), sheen: 0.5, sheenColor: new THREE.Color(0xff5060) });
  const rbcs = []; for (let i = 0; i < 150; i++) { const m = new THREE.Mesh(rbcG, rbcM); m.userData = { u: hash(i + 300), r: 0.95 * Math.sqrt(hash(i + 301)), a: hash(i + 302) * 6.283, sp: 0.6 + 0.5 * hash(i + 303), rx: hash(i + 304) * 6, ry: hash(i + 305) * 6 }; C0.add(m); rbcs.push(m); }
  const ringAt = [0, 1, 2, 3, 4, 5].map(k => [0.75 * Math.cos(k * PI / 3), 0.75 * Math.sin(k * PI / 3)]);
  const gluAtoms = ringAt.map(([x, y], k) => [k === 0 ? 'O' : 'C', x, y, 0]).concat(ringAt.slice(1).map(([x, y]) => ['O', x * 1.9, y * 1.9, 0.3]));
  const gluBonds = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 6], [2, 7], [3, 8], [4, 9], [5, 10]];
  const glus = []; for (let i = 0; i < 44; i++) { const m = D.molecule(gluAtoms, gluBonds, { glow: 0.25 }); m.scale.setScalar(0.11); m.userData = { u: hash(i + 400), r: 0.8 * Math.sqrt(hash(i + 401)), a: hash(i + 402) * 6.283, sp: 0.5 + 0.5 * hash(i + 403) }; C0.add(m); glus.push(m); }
  // tryptophan / serotonin / melatonin superset (indole core + side chains)
  const r6 = [30, 90, 150, 210, 270, 330].map(a => [1.4 * Math.cos(a * PI / 180), 1.4 * Math.sin(a * PI / 180)]), c5x = 2.175, R5 = 1.191;
  const MA = [...r6.map(p => ['C', p[0], p[1]]), ['C', c5x + R5 * Math.cos(1.2566), R5 * Math.sin(1.2566)], ['C', c5x + R5, 0], ['N', c5x + R5 * Math.cos(1.2566), -R5 * Math.sin(1.2566)],
    ['C', 3.24, 2.346], ['C', 4.64, 2.346], ['N', 5.34, 3.559], ['C', 5.34, 1.133], ['O', 6.74, 1.133], ['O', 5.34, -0.267], ['O', -2.424, 1.4], ['C', -3.636, 0.7], ['C', 6.74, 3.559], ['O', 7.44, 4.772], ['C', 7.44, 2.346]].map(([e, x, y]) => [e, x - 2.0, y - 1.5, 0]);
  const MB = [[0, 1], [1, 2, 2], [2, 3], [3, 4, 2], [4, 5], [5, 0, 2], [0, 6], [6, 7, 2], [7, 8], [8, 5], [6, 9], [9, 10], [10, 11], [10, 12], [12, 13, 2], [12, 14], [2, 15], [15, 16], [11, 17], [17, 18, 2], [17, 19]];
  const MASK = { trp: [...Array(15).fill(1), 0, 0, 0, 0, 0], ser: [...Array(12).fill(1), 0, 0, 0, 1, 0, 0, 0, 0], mel: [...Array(12).fill(1), 0, 0, 0, 1, 1, 1, 1, 1] };
  const trps = []; for (let i = 0; i < 14; i++) { const m = D.molecule(MA, MB, { glow: 0.5 }); m.userData.setMask(MASK.trp); m.scale.setScalar(0.075); const h = glowSpr(0xffb030, 7, 0.0); m.add(h); m.userData.halo = h; m.userData.u = 0.04 + 0.9 * hash(i + 500); m.userData.r = 0.6 * Math.sqrt(hash(i + 501)); m.userData.a = hash(i + 502) * 6.283; m.userData.sp = 0.7 + 0.3 * hash(i + 503); C0.add(m); trps.push(m); }
  const plasma = D.points(500, { size: 0.03, color: 0xffb0a0, opacity: 0.5, parent: C0, place: (i, t, o) => { const [p, N, B] = vAt((hash(i) + t * 0.004) % 1), r = 1.1 * Math.sqrt(hash(i + 1)), a = hash(i + 2) * 6.283; o[0] = p.x + r * (Math.cos(a) * N.x + Math.sin(a) * B.x); o[1] = p.y + r * (Math.cos(a) * N.y + Math.sin(a) * B.y); o[2] = p.z + r * (Math.cos(a) * N.z + Math.sin(a) * B.z); } });

  // ================= SET D: glass head and brain =================
  const D0 = new THREE.Group(); D0.position.set(180, 0, 0); S.add(D0); sets.push([D0, D.dome(40, D.sky('#05060c', '#0a0b16', '#020205'), V3(180, 0, 0))]);
  const kD = new THREE.PointLight(0xffe0d0, 90, 40, 1.5); kD.position.set(-5, 6, 8); D0.add(kD); const rD = new THREE.PointLight(0x7a9cff, 120, 40, 1.5); rD.position.set(6, 3, -6); D0.add(rD);
  const headG = new THREE.Mesh(new THREE.SphereGeometry(2.25, 64, 48), D.glass({ color: 0xbfe0ff, fill: 0x050a14, alpha: 0.05, rimA: 0.7, power: 2.6 })); headG.scale.set(0.95, 1.08, 1.05); headG.position.set(0, 0.2, 0); D0.add(headG);
  const neckG = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.0, 3, 40, 1, true), D.glass({ color: 0xbfe0ff, fill: 0x050a14, alpha: 0.04, rimA: 0.5, power: 2.6 })); neckG.position.set(0, -2.6, -0.3); D0.add(neckG);
  const brMat = new THREE.MeshPhysicalMaterial({ color: 0xdba6a0, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3, transparent: true, opacity: 1, emissive: new THREE.Color(0x000000) });
  const brD = D.brain({ seg: 150, mat: brMat }); brD.scale.setScalar(1.25); brD.position.set(0, 0.35, 0.05); D0.add(brD);
  const pineal = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 18), new THREE.MeshStandardMaterial({ color: 0xffb0d0, emissive: new THREE.Color(0x8040a0), roughness: 0.4 })); pineal.scale.set(0.8, 0.8, 1.2); pineal.position.set(0, 0.15, -0.35); D0.add(pineal);
  const pinGlow = glowSpr(0xa070ff, 1.5, 0); pinGlow.position.copy(pineal.position); D0.add(pinGlow);
  const surf = []; { const ps = []; brD.traverse(m => { if (m.isMesh && m.geometry.attributes.position.count > 5000) ps.push(m); }); brD.updateMatrixWorld(true);
    for (let i = 0; i < 420; i++) { const m = ps[i % ps.length], p = m.geometry.attributes.position, k = Math.floor(hash(i + 600) * p.count); surf.push(m.localToWorld(V3(p.getX(k), p.getY(k), p.getZ(k))).sub(D0.position).multiplyScalar(1.01)); } }
  const sparks = D.points(420, { size: 0.09, color: 0xffe2a0, opacity: 0.9, parent: D0, place: (i, t, o) => { const p = surf[i]; o[0] = p.x; o[1] = p.y; o[2] = p.z; } });
  const trpIn = D.points(320, { size: 0.12, color: 0xffb030, opacity: 0, parent: D0, place: (i, t, o) => { const u = (t * 0.22 + hash(i)) % 1, a = hash(i + 1) * 6.283, sp = 0.15 + 1.1 * u * hash(i + 2);
    o[0] = Math.cos(a) * sp * (0.4 + u); o[1] = -4.2 + 4.8 * u + 0.2 * Math.sin(t + i); o[2] = -0.3 + Math.sin(a) * sp * (0.5 + u); } });
  const melP = D.points(300, { size: 0.14, color: 0xb08aff, opacity: 0, parent: D0, place: (i, t, o) => { const k = val('mel', t, 0), a = hash(i) * 6.283, b = Math.acos(2 * hash(i + 1) - 1), r = 0.2 + 1.9 * k * Math.cbrt(hash(i + 2)); o[0] = pineal.position.x + r * Math.sin(b) * Math.cos(a) * 0.8; o[1] = pineal.position.y + r * Math.cos(b) * 0.7 + 0.05 * Math.sin(t + i); o[2] = pineal.position.z + r * Math.sin(b) * Math.sin(a); } });

  // ================= SET E: molecule stage =================
  const E0 = new THREE.Group(); E0.position.set(240, 0, 0); S.add(E0); sets.push([E0, D.dome(40, D.sky('#07061a', '#0b0a20', '#030208'), V3(240, 0, 0))]);
  const kE = new THREE.PointLight(0xffffff, 60, 40, 1.5); kE.position.set(-4, 5, 8); E0.add(kE); const rE = new THREE.PointLight(0x9a7aff, 80, 40, 1.5); rE.position.set(5, -2, -5); E0.add(rE); const wE = new THREE.PointLight(0xffb060, 40, 30, 1.5); wE.position.set(4, 4, 6); E0.add(wE);
  const mol = D.molecule(MA, MB, { glow: 0.12 }); mol.scale.setScalar(0.36); E0.add(mol);
  const molGlow = glowSpr(0xffffff, 6, 0); E0.add(molGlow);
  const bokE = D.points(160, { size: 0.35, color: 0x9a80ff, opacity: 0.35, parent: E0, place: (i, t, o) => { o[0] = (hash(i) - 0.5) * 24; o[1] = (hash(i + 1) - 0.5) * 30 + 0.2 * Math.sin(t * 0.3 + i); o[2] = -8 - 10 * hash(i + 2); } });
  const lerpMask = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

  ['eye', 'mol', 'trp', 'pin', 'stom'].forEach(k => A[k] = V3());
  const tmp = V3(), tmp2 = V3();
  return {
    update(t) {
      const si = Math.round(val('set', t, 0)); sets.forEach(([g, d], i) => { g.visible = d.visible = i === si; });
      if (si === 0) { S.fog.near = 7; S.fog.far = 26; } else { S.fog.near = 80; S.fog.far = 200; }
      // ---------- A ----------
      const fl = (i, k) => 0.85 + 0.1 * Math.sin(t * (9 + i) + k) + 0.06 * Math.sin(t * (23 + 2 * i) + k * 2);
      candles.forEach(([f, f2, L], i) => { const v = fl(i, i * 3); f.scale.set(0.05 * v, 0.08 * v, 1); f2.material.opacity = 0.3 * v; L.intensity = 1.5 * v; });
      flames.forEach((f, i) => { const v = fl(i, i); f.scale.set(0.28 * v, 0.45 * v, 1); f.position.y = 0.2 + 0.1 * hash(i + 91) + 0.03 * Math.sin(t * 7 + i); }); fireL.intensity = 4.5 * fl(1, 2);
      fairy.forEach((f, i) => { f.material.opacity = 0.55 + 0.45 * Math.sin(t * 2 + i * 1.7); }); steam.update(t); snow.update(t);
      const ck = val('clk', t, 0); hM.rotation.z = -ck * 2 * PI; hH.rotation.z = -ck * 2 * PI / 12 - 2.1;
      tvX.fillStyle = '#0a1830'; tvX.fillRect(0, 0, 256, 144); for (let k = 0; k < 6; k++) { tvX.fillStyle = `hsla(${200 + 40 * Math.sin(t * 0.7 + k)},60%,${40 + 20 * Math.sin(t * 1.3 + k * 2)}%,.8)`; tvX.fillRect((k * 61 + t * 40) % 300 - 40, 20 + k * 18, 90, 14); } tvT.needsUpdate = true; tvL.intensity = 2.6 + 0.6 * Math.sin(t * 3);
      const pm = val('pmode', t, 0) > 0.5, nod = val('nod', t, 0), slump = val('slump', t, 0);
      if (!pm) { P.g.position.set(0, 0, 0.82); P.g.rotation.y = PI; }
      else { P.g.position.set(2.88, 0.06, 1.72); P.g.rotation.y = PI; }
      const fk = val('fork', t, 0), fpos = V3(0.05, 0.84, 0.36).lerp(V3(0.03, 1.13, 0.5), fk); fork.position.copy(fpos); fork.rotation.set(-0.5 * fk, 0.15, 0); fork.userData.bite.visible = val('bite', t, 1) > 0.5;
      P.g.updateMatrixWorld(true);
      const look = 0.25 - 0.3 * fk + nod * (0.25 + 0.2 * Math.sin(t * 2.3)) + (pm ? 0.42 : 0) + 0.3 * slump, lean = pm ? -0.32 : 0.12 - 0.3 * slump;
      const hr = pm ? V3(0.5, 0.52, 0.3) : P.g.worldToLocal(fork.localToWorld(V3(0, 0, 0.1))), hl = pm ? V3(-0.4, 0.58, 0.2) : P.g.worldToLocal(V3(-0.16, 0.83, 0.4));
      D.stand(P, { crouch: 1.55, lean, look, tilt: pm ? 0.32 : 0.12 * slump, hand: [hl, hr] });
      const lid = val('lid', t, 0); eyes.forEach(e => e.userData.setLid(lid));
      // ---------- B ----------
      sx = val('fill', t, 0); stom.userData.update(t); eso.userData.update(t); smallInt.userData.update(t);
      chunks.forEach((m, i) => { const d = m.userData, u = Math.min(0.88, d.u + 0.03 * Math.sin(t * d.sp + i)), [p, N, Bn] = [stomC.getPointAt(u), null, null]; const r = (0.12 + 0.35 * d.r) * (0.7 + 0.5 * sx), a = d.a + t * 0.6 * d.sp;
        m.position.set(p.x + r * Math.cos(a), p.y + r * Math.sin(a) * 0.8, p.z + r * Math.sin(a) * 0.6); m.rotation.set(t * d.sp, t * 0.7, 0); m.visible = hash(i + 205) < 0.35 + 0.65 * sx; });
      heart.scale.setScalar(1 + 0.06 * Math.max(0, Math.sin(t * 7.5)) ** 4);
      const sg = val('sig', t, -1); pulses.forEach((p, i) => { const u = sg - i * 0.08; p.visible = u > 0 && u < 1; if (p.visible) { p.position.copy(vagC.getPointAt(u)); p.material.opacity = 0.9 * Math.sin(PI * u); } });
      brGlow.material.opacity = 0.55 * val('bglow', t, 0); nutr.mat.opacity = 0.8 * val('nut', t, 0); if (nutr.mat.opacity > 0.01) nutr.update(t); dustB.update(t);
      // ---------- C ----------
      const vs = val('vs', t, 0), flow = t * 0.012;
      rbcs.forEach((m, i) => { const d = m.userData, u = (d.u + flow * d.sp) % 1, [p, N, Bn] = vAt(u), r = d.r; m.position.set(p.x + r * (Math.cos(d.a) * N.x + Math.sin(d.a) * Bn.x), p.y + r * (Math.cos(d.a) * N.y + Math.sin(d.a) * Bn.y), p.z + r * (Math.cos(d.a) * N.z + Math.sin(d.a) * Bn.z)); m.rotation.set(d.rx + t * 0.5 * d.sp, d.ry + t * 0.3, 0); });
      glus.forEach((m, i) => { const d = m.userData, u = (d.u + flow * 1.1 * d.sp) % 1, [p, N, Bn] = vAt(u), r = d.r; m.position.set(p.x + r * (Math.cos(d.a) * N.x + Math.sin(d.a) * Bn.x), p.y + r * (Math.cos(d.a) * N.y + Math.sin(d.a) * Bn.y), p.z + r * (Math.cos(d.a) * N.z + Math.sin(d.a) * Bn.z)); m.rotation.set(t * 0.6 + i, t * 0.4, i); });
      const tg = val('trp', t, 0); trps.forEach((m, i) => { const d = m.userData, u = (d.u + flow * 1.2 * d.sp) % 1, [p, N, Bn] = vAt(u), r = d.r; m.position.set(p.x + r * (Math.cos(d.a) * N.x + Math.sin(d.a) * Bn.x), p.y + r * (Math.cos(d.a) * N.y + Math.sin(d.a) * Bn.y), p.z + r * (Math.cos(d.a) * N.z + Math.sin(d.a) * Bn.z)); m.rotation.set(t * 0.5 + i, t * 0.35, i); d.halo.material.opacity = 0.75 * tg; });
      plasma.update(t);
      { const [p] = vAt(vs); camL.position.copy(p); const [p2] = vAt(Math.min(1, vs + 0.06)); camL2.position.copy(p2); }
      { let best = null, bd = 1e9; const [cp] = vAt(vs + 0.025); trps.forEach(m => { const d = m.position.distanceTo(cp); if (d < bd && m.position.x > cp.x - 0.4) { bd = d; best = m; } }); if (best) A.trp.copy(best.position).add(C0.position); }
      // ---------- D ----------
      const act = val('act', t, 1), sl = val('sleepk', t, 0);
      sparks.mat.opacity = 0.9 * act; sparks.mat.color.setHex(sl > 0.5 ? 0x8aa0ff : 0xffe2a0); sparks.mat.size = 0.06 + 0.06 * Math.abs(Math.sin(t * 3));
      trpIn.mat.opacity = 0.85 * val('trpin', t, 0); if (trpIn.mat.opacity > 0.01) trpIn.update(t);
      brMat.opacity = val('bop', t, 1); brMat.transparent = brMat.opacity < 0.99; brMat.depthWrite = !brMat.transparent; brMat.emissive.setRGB(0.12 * sl, 0.08 * sl, 0.25 * sl);
      const mk = val('mel', t, 0); pinGlow.material.opacity = 0.9 * Math.min(1, mk * 2); pinGlow.scale.setScalar(1.2 + 2.5 * mk); melP.mat.opacity = 0.7 * Math.min(1, mk * 2); if (melP.mat.opacity > 0.01) melP.update(t);
      rD.color.setHex(sl > 0.5 ? 0x6a7aff : 0x7a9cff); kD.intensity = 90 - 40 * sl;
      // ---------- E ----------
      const st = val('mstate', t, 0), mA = st < 1 ? lerpMask(MASK.trp, MASK.ser, D.smooth(0, 1, st)) : lerpMask(MASK.ser, MASK.mel, D.smooth(1, 2, st)); mol.userData.setMask(mA);
      mol.rotation.set(0.25 * Math.sin(t * 0.5), t * 0.45, 0.1 * Math.sin(t * 0.3)); const fr2 = st % 1; molGlow.material.opacity = 0.6 * Math.max(0, 1 - Math.abs(fr2 - 0.5) * 3) * (st > 0.05 && st < 1.95 ? 1 : 0); bokE.update(t);
      A.mol.set(240, 2.4, 0); A.pin.copy(pineal.position).add(D0.position); A.stom.set(61.3, 12.6, 1.2);
      eyes[1].getWorldPosition(A.eye);
    },
    after(t) {
      const m = Math.round(val('trk', t, 0)), n1 = Math.sin(t * 1.3) * 0.6 + Math.sin(t * 2.9 + 1) * 0.3, n2 = Math.sin(t * 1.7 + 2) * 0.6 + Math.sin(t * 3.7) * 0.25;
      if (m === 1) { const vs = val('vs', t, 0), [p, N, B] = vAt(vs), [q] = vAt(Math.min(1, vs + 0.03)); C.position.set(p.x + 120 + 0.25 * N.x + 0.12 * n1 * B.x, p.y + 0.25 * N.y + 0.08 * n2, p.z + 0.25 * N.z + 0.12 * n1 * B.z); C.lookAt(q.x + 120, q.y, q.z); C.rotation.z += 0.05 * n1; }
      else if (m === 2) { const e = V3(); eyes[1].getWorldPosition(e); P.head.getWorldDirection(tmp2); const o = val('eoff', t, [0, 0, 0.3]);
        C.position.copy(e).addScaledVector(tmp2, o[2]); C.position.x += o[0] + 0.004 * n1; C.position.y += o[1] + 0.003 * n2; C.lookAt(e); }
    }
  };
};
