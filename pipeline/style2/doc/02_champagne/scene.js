// Documentary Short 02 "A Champagne Cork Hits Your Eye at 50 mph". Three sets, one world:
//  A (origin): party: an opener holds a real champagne bottle (green glass, foil, wire cage, mushroom cork) aimed at a friend's face;
//     table with an ice bucket, flutes, string lights, bokeh; cork flight (barrel cam, bullet cam), the friend's POV, the safe way to open.
//  B (x=60): giant medical-animation eyeball (veined sclera, fibrous iris + pupil, clear cornea with catchlights) and a giant cork: approach, impact, dent.
//  C (x=120): the eye cut in half, standing upright (cornea up, optic nerve down): cornea, iris, lens, ciliary body, vitreous, retina, choroid,
//     sclera, optic nerve; then bleeding, a retinal tear and a rupture line (stylised, no gore).
// Camera tracking modes (key 'trk', applied in after()): 1 bullet cam on the cork, 2 POV from the friend's hit eye, 3 barrel cam down the bottle axis.
window.SCENE_CFG = { env: 'none', mood: 'docwarm', fog: 0x120a06, fogNear: 6, fogFar: 30, exposure: 1.0 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, C, V3, val, hash, tex, dotTex } = K, A = K.anchors, D = window.KIT_DOC(K), PI = Math.PI;
  D.studio(1.1, { top: '#3a2a1a', mid: '#140c08', bot: '#050302' });
  K.hemi.intensity = 0.35; K.key.intensity = 1.1; K.rim.intensity = 1.5;
  const sky = (top, hor, low) => tex(256, 1024, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(0.52, hor); g.addColorStop(1, low); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const dome = (r, t, pos) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false })); m.position.copy(pos); m.renderOrder = -10; S.add(m); return m; };
  const Y = V3(0, 1, 0), qA = new THREE.Quaternion(), qB = new THREE.Quaternion();
  const V2 = p => p.map(q => new THREE.Vector2(Math.max(0, q[0]), q[1]));

  // ================= shared: cork, eye =================
  const corkCol = D.colorMap(256, (u, v) => { const n = D.vnoise(46); const f = D.fbm(n, u * 22, v * 22, 3); const sp = n(u * 110 + 3, v * 110 + 9) > 0.8 ? 0.55 : 1; const c = (138 + 92 * f) * sp; return [c, c * 0.76, c * 0.5]; });
  const corkNrm = D.normalMap(256, (u, v) => D.fbm(D.vnoise(47), u * 40, v * 40, 3), 6);
  const corkGeo = new THREE.LatheGeometry(V2([[0, 0], [0.0088, 0], [0.009, 0.003], [0.0092, 0.018], [0.0115, 0.0225], [0.0153, 0.0265], [0.0157, 0.032], [0.015, 0.037], [0.0125, 0.0412], [0.006, 0.0433], [0, 0.0436]]), 56);
  const corkMat = new THREE.MeshStandardMaterial({ map: corkCol, normalMap: corkNrm, roughness: 0.92 }), capMat = D.metal(0xd8b04e, 0.28);
  function makeCork() { const g = new THREE.Group(); g.add(new THREE.Mesh(corkGeo, corkMat)); const cp = new THREE.Mesh(new THREE.CylinderGeometry(0.0128, 0.0128, 0.0012, 40), capMat); cp.position.y = 0.0438; g.add(cp); return g; }
  const sclT = tex(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f5f0ea'); g.addColorStop(0.35, '#f1e8e0'); g.addColorStop(1, '#e2bfb2'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.lineCap = 'round';
    for (let i = 0; i < 70; i++) { let px = hash(i + 11) * w, py = h * (0.3 + 0.6 * hash(i + 12)), lw = 2.4 + 2.6 * hash(i + 13);
      x.strokeStyle = `rgba(${150 + 45 * hash(i + 14) | 0},${22 + 22 * hash(i + 15) | 0},${28 + 16 * hash(i + 16) | 0},${0.3 + 0.35 * hash(i + 17)})`;
      for (let k = 0; k < 16 && py > 3; k++) { const nx = px + (hash(i * 31 + k) - 0.5) * 44, ny = py - (8 + 24 * hash(i * 17 + k)); x.lineWidth = lw; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke();
        if (hash(i * 13 + k) > 0.68) { let bx = nx, by = ny, bw = lw * 0.6; for (let m = 0; m < 4; m++) { const qx = bx + (hash(i * 7 + k * 3 + m) - 0.5) * 40, qy = by - 12 * hash(i + k + m + 5); x.lineWidth = bw; x.beginPath(); x.moveTo(bx, by); x.lineTo(qx, qy); x.stroke(); bx = qx; by = qy; bw *= 0.72; } }
        px = nx; py = ny; lw *= 0.85; } } });
  const sclN = D.normalMap(256, (u, v) => D.fbm(D.vnoise(51), u * 12, v * 12, 3), 1.2, 3);
  const irisT = tex(1024, 1024, (x, w, h) => { const cx = w / 2, cy = h / 2, R0 = w / 2;
    x.fillStyle = '#0a141b'; x.fillRect(0, 0, w, h);
    const g = x.createRadialGradient(cx, cy, R0 * 0.2, cx, cy, R0); g.addColorStop(0, '#3b2a18'); g.addColorStop(0.22, '#7a5426'); g.addColorStop(0.4, '#4f8098'); g.addColorStop(0.75, '#3a6a84'); g.addColorStop(0.93, '#1c3444'); g.addColorStop(1, '#09131a');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R0, 0, 7); x.fill();
    for (let i = 0; i < 2600; i++) { const a = hash(i * 1.3) * 6.2832, r0 = R0 * (0.24 + 0.14 * hash(i + 5)), r1 = R0 * (0.6 + 0.38 * hash(i + 6)), wob = (hash(i + 7) - 0.5) * 0.09;
      x.strokeStyle = `hsla(${190 + 24 * hash(i + 9)},${30 + 28 * hash(i + 10)}%,${42 + 38 * hash(i + 8)}%,${0.1 + 0.2 * hash(i + 11)})`; x.lineWidth = 0.8 + 2.4 * hash(i + 12);
      x.beginPath(); x.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); x.quadraticCurveTo(cx + Math.cos(a + wob) * (r0 + r1) / 2, cy + Math.sin(a + wob) * (r0 + r1) / 2, cx + Math.cos(a + wob * 2) * r1, cy + Math.sin(a + wob * 2) * r1); x.stroke(); }
    for (let i = 0; i < 60; i++) { const a = hash(i + 300) * 6.2832, r = R0 * (0.38 + 0.34 * hash(i + 301)); x.fillStyle = `rgba(8,16,22,${0.22 + 0.3 * hash(i + 302)})`; x.beginPath(); x.ellipse(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 6 + 14 * hash(i + 303), 3 + 6 * hash(i + 304), a, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(205,150,80,.55)'; x.lineWidth = 7; x.beginPath(); for (let k = 0; k <= 72; k++) { const a = k / 72 * 6.2832, r = R0 * (0.37 + 0.03 * Math.sin(a * 9 + 1)); const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r; k ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke();
    const lg = x.createRadialGradient(cx, cy, R0 * 0.8, cx, cy, R0); lg.addColorStop(0, 'rgba(5,10,14,0)'); lg.addColorStop(1, 'rgba(5,10,14,.96)'); x.fillStyle = lg; x.fillRect(0, 0, w, h);
    x.fillStyle = '#030303'; x.beginPath(); x.arc(cx, cy, R0 * 0.25, 0, 7); x.fill(); });
  const hiT = tex(256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); const r = 36; x.fillStyle = 'rgba(255,255,255,1)'; x.shadowColor = 'rgba(255,255,255,1)'; x.shadowBlur = 40;
    x.beginPath(); x.moveTo(60 + r, 70); x.arcTo(196, 70, 196, 186, r); x.arcTo(196, 186, 60, 186, r); x.arcTo(60, 186, 60, 70, r); x.arcTo(60, 70, 196, 70, r); x.fill(); });
  function makeEye(R, seg) {
    const g = new THREE.Group();
    const sg = new THREE.SphereGeometry(R, seg, Math.round(seg * 0.75), 0, 2 * PI, 0.5, PI - 0.5); sg.rotateX(PI / 2);
    const scl = new THREE.Mesh(sg, D.wet(0xffffff, 0.32, { map: sclT, normalMap: sclN, clearcoatRoughness: 0.06 })); g.add(scl);
    const iris = new THREE.Mesh(new THREE.CircleGeometry(0.479 * R, seg), new THREE.MeshStandardMaterial({ map: irisT, roughness: 0.55 })); iris.position.z = 0.862 * R; g.add(iris);
    const pup = new THREE.Mesh(new THREE.CircleGeometry(0.125 * R, Math.max(24, seg >> 1)), new THREE.MeshBasicMaterial({ color: 0x020202 })); pup.position.z = 0.865 * R; g.add(pup);
    const cg = new THREE.SphereGeometry(0.721 * R, seg, Math.round(seg * 0.4), 0, 2 * PI, 0, 0.729); cg.rotateX(PI / 2); cg.translate(0, 0, 0.339 * R);
    const corn = new THREE.Mesh(cg, new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, clearcoat: 1, clearcoatRoughness: 0, transparent: true, opacity: 0.2, envMapIntensity: 3, depthWrite: false })); g.add(corn);
    const hl = (x, y, s, op) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: hiT, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      m.position.set(x, y, 0.339 * R + Math.sqrt(Math.max(0, (0.721 * R) ** 2 - x * x - y * y)) + 0.006 * R); g.add(m); return m; };
    const h1 = hl(-0.19 * R, 0.22 * R, 0.24 * R, 0.85), h2 = hl(0.22 * R, -0.15 * R, 0.08 * R, 0.45);
    g.userData = { scl, iris, pup, corn, h1, h2, cg, sg, cg0: cg.attributes.position.array.slice(), sg0: sg.attributes.position.array.slice(), R };
    return g;
  }
  function dentEye(e, d) { const u = e.userData; if (u.dLast === d) return; u.dLast = d; const R = u.R, s2 = (0.3 * R) ** 2;
    [[u.cg, u.cg0, 0.55], [u.sg, u.sg0, 0.55]].forEach(([geo, b, k]) => { const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const r2 = b[i] * b[i] + b[i + 1] * b[i + 1]; p[i + 2] = b[i + 2] - (b[i + 2] > 0 ? d * k * R / 3 * Math.exp(-r2 / s2) : 0); } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); });
    u.iris.position.z = 0.862 * R - d * 0.1 * R / 3; u.pup.position.z = u.iris.position.z + 0.003 * R; }

  // ================= SET A: party =================
  const A0 = new THREE.Group(); S.add(A0);
  const domeA = dome(45, sky('#0c0705', '#2a1a10', '#080504'), V3(0, 0, 0));
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), D.matte(0x1c130d, 0.55)); floor.rotation.x = -PI / 2; A0.add(floor);
  const bokeh = []; for (let i = 0; i < 90; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: [0xffc070, 0xffe2a0, 0xff9a60, 0xfff0d0, 0x9fd0ff][i % 5], transparent: true, opacity: 0.3 + 0.5 * hash(i + 3), blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    const a = 6.2832 * hash(i + 21), r = 4.5 + 9 * hash(i + 22); sp.position.set(Math.cos(a) * r, 0.5 + 3.6 * hash(i + 23), Math.sin(a) * r - 1); sp.scale.setScalar(0.3 + 0.9 * hash(i + 24)); A0.add(sp); bokeh.push(sp); }
  // string lights behind the table
  const bulbM = new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false }); const wire = [];
  for (let i = 0; i < 34; i++) { const u = i / 33, x = -2.6 + 5.6 * u, y = 2.55 - 0.45 * Math.sin(PI * ((u * 2) % 1)), z = -2.7; wire.push(V3(x, y + 0.03, z));
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), bulbM); b.position.set(x, y, z); A0.add(b);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xffb860, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false })); gl.scale.setScalar(0.35); gl.position.copy(b.position); A0.add(gl); }
  A0.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wire), 120, 0.004, 4), D.matte(0x111111, 0.5)));
  // table behind the two people
  const woodT = D.colorMap(256, (u, v) => { const f = D.fbm(D.vnoise(41), u * 3, v * 40, 3); const c = 55 + 50 * f; return [c * 1.2, c * 0.74, c * 0.44]; }, 2);
  const table = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.06, 0.85), D.wet(0xffffff, 0.35, { map: woodT, clearcoat: 0.7 })); table.position.set(-0.1, 0.77, -0.86); A0.add(table);
  const cloth = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.5, 0.88), D.matte(0x2a0f12, 0.9)); cloth.position.set(-0.1, 0.52, -0.86); A0.add(cloth);
  const warm = new THREE.PointLight(0xffb060, 10, 8, 1.6); warm.position.set(-1.0, 2.1, 0.9); A0.add(warm);
  const warm2 = new THREE.PointLight(0xff9050, 7, 7, 1.6); warm2.position.set(1.6, 1.5, -1.4); A0.add(warm2);
  const cool = new THREE.PointLight(0x7fc8ff, 6, 7, 1.6); cool.position.set(0.6, 2.2, -2.0); A0.add(cool);
  // ice bucket with ice
  const brushN = D.normalMap(256, (u, v) => D.fbm(D.vnoise(61), u * 2, v * 120, 2) * 0.6 + (D.vnoise(62)(u * 60, v * 60) > 0.86 ? 0.5 : 0), 2.5, 1);
  const bucket = new THREE.Group(); bucket.position.set(-0.35, 0.8, -0.78); A0.add(bucket);
  bucket.add(new THREE.Mesh(new THREE.LatheGeometry(V2([[0, 0.004], [0.1, 0], [0.104, 0.01], [0.125, 0.22], [0.121, 0.22], [0.1, 0.012], [0, 0.012]]), 64), D.metal(0xdfe4ea, 0.3, { normalMap: brushN, side: THREE.DoubleSide })));
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.006, 10, 64), D.metal(0xe8ecf0, 0.2)); lip.rotation.x = PI / 2; lip.position.y = 0.22; bucket.add(lip);
  const iceM = new THREE.MeshPhysicalMaterial({ color: 0xe6f6ff, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.6, envMapIntensity: 2.2 });
  for (let i = 0; i < 16; i++) { const geo = new THREE.BoxGeometry(0.034, 0.03, 0.034, 3, 3, 3); const p = geo.attributes.position; for (let k = 0; k < p.count; k++) { const v = V3(p.getX(k), p.getY(k), p.getZ(k)); v.lerp(v.clone().setLength(0.024), 0.35); p.setXYZ(k, v.x, v.y, v.z); } geo.computeVertexNormals();
    const ic = new THREE.Mesh(geo, iceM); const a = hash(i + 70) * 6.283, r = 0.03 + 0.07 * hash(i + 71); ic.position.set(Math.cos(a) * r, 0.17 + 0.05 * hash(i + 72), Math.sin(a) * r); ic.rotation.set(hash(i + 73) * 3, hash(i + 74) * 3, hash(i + 75) * 3); bucket.add(ic); }
  // flutes
  const fluteGlass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.03, clearcoat: 1, transparent: true, opacity: 0.22, envMapIntensity: 2.6, side: THREE.DoubleSide, depthWrite: false });
  const fluteWine = new THREE.MeshStandardMaterial({ color: 0xe8c25a, roughness: 0.15, transparent: true, opacity: 0.7, emissive: new THREE.Color(0x3a2a06) });
  const fluteGeo = new THREE.LatheGeometry(V2([[0, 0], [0.034, 0], [0.034, 0.003], [0.004, 0.006], [0.0032, 0.09], [0.01, 0.1], [0.026, 0.13], [0.031, 0.17], [0.032, 0.22]]), 40);
  const wineGeo = new THREE.LatheGeometry(V2([[0, 0.096], [0.009, 0.1], [0.025, 0.13], [0.029, 0.17], [0.0295, 0.18], [0, 0.18]]), 32);
  [[0.25, -0.62], [0.42, -0.95], [-0.72, -0.98], [-0.55, -0.62]].forEach(([x, z], i) => { const f = new THREE.Group(); f.position.set(x, 0.8, z); f.add(new THREE.Mesh(fluteGeo, fluteGlass)); if (i !== 3) f.add(new THREE.Mesh(wineGeo, fluteWine)); A0.add(f); });
  const fizzP = D.points(90, { size: 0.004, color: 0xfff6d8, opacity: 0.8, place: (i, t, o) => { const f = [[0.25, -0.62], [0.42, -0.95], [-0.72, -0.98]][i % 3]; const u = (t * 0.5 + hash(i)) % 1; o[0] = f[0] + (hash(i + 1) - 0.5) * 0.03; o[1] = 0.905 + 0.07 * u; o[2] = f[1] + (hash(i + 2) - 0.5) * 0.03; } });
  // the champagne bottle (axis +y, base at y = 0)
  const bottle = new THREE.Group(); A0.add(bottle);
  const bprof = [[0, 0.006], [0.03, 0.001], [0.043, 0.002], [0.0455, 0.012], [0.0455, 0.2], [0.044, 0.215], [0.038, 0.24], [0.028, 0.265], [0.019, 0.288], [0.0158, 0.31], [0.0155, 0.338], [0.0172, 0.342], [0.0176, 0.35], [0.0166, 0.355], [0.0092, 0.355]];
  const glassM = new THREE.MeshPhysicalMaterial({ color: 0x1b3a1c, roughness: 0.06, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.9, envMapIntensity: 2.4 });
  bottle.add(new THREE.Mesh(new THREE.LatheGeometry(V2(bprof), 72), glassM));
  const labelT = tex(1024, 320, (x, w, h) => { x.fillStyle = '#f3ead2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#b8902e'; x.lineWidth = 8; x.strokeRect(22, 22, w - 44, h - 44);
    x.fillStyle = '#2a2014'; x.font = 'italic 700 92px Georgia, serif'; x.textAlign = 'center'; x.fillText('Maison Lumen', w / 2, 160); x.font = '600 34px Georgia, serif'; x.fillStyle = '#7a5a1e'; x.fillText('BRUT  ·  RÉSERVE', w / 2, 230); });
  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.0459, 0.0459, 0.085, 64, 1, true, -1.2, 2.4), D.matte(0xffffff, 0.55, { map: labelT })); label.position.y = 0.1; bottle.add(label);
  const foilN = D.normalMap(256, (u, v) => D.fbm(D.vnoise(44), u * 14, v * 14, 3), 5, 1);
  bottle.add(new THREE.Mesh(new THREE.LatheGeometry(V2(bprof.filter(p => p[1] >= 0.262 && p[1] <= 0.351).map(p => [p[0] * 1.05 + 0.0006, p[1]])), 72), D.metal(0xd6ad4c, 0.3, { normalMap: foilN, side: THREE.DoubleSide })));
  const LIP = 0.355, corkG = makeCork(); bottle.add(corkG); corkG.position.y = LIP - 0.022;
  const cage = new THREE.Group(); cage.position.y = LIP; bottle.add(cage); const wireM = D.metal(0xd4d8de, 0.22);
  for (let k = 0; k < 4; k++) { const a = PI / 4 + k * PI / 2, c = Math.cos(a), s = Math.sin(a);
    const cv = new THREE.CatmullRomCurve3([V3(0.0118 * c, 0.0222, 0.0118 * s), V3(0.0157 * c, 0.013, 0.0157 * s), V3(0.0166 * c, 0.003, 0.0166 * s), V3(0.0179 * c, -0.006, 0.0179 * s)]);
    cage.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 16, 0.00055, 5), wireM)); }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.0178, 0.0007, 6, 48), wireM); ring.rotation.x = PI / 2; ring.position.y = -0.006; cage.add(ring);
  // towel (safe opening)
  const twG = new THREE.CylinderGeometry(0.024, 0.07, 0.13, 48, 10, true); { const p = twG.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), a = Math.atan2(z, x), h = (0.065 - y) / 0.13;
    const r = Math.hypot(x, z) * (1 + 0.16 * h * Math.sin(a * 7 + 1.3) + 0.08 * h * Math.sin(a * 13)); p.setXYZ(k, Math.cos(a) * r, y - 0.02 * h * Math.sin(a * 3) ** 2, Math.sin(a) * r); } twG.computeVertexNormals(); }
  const towel = new THREE.Group(); towel.add(new THREE.Mesh(twG, D.matte(0xf3f0e9, 0.95, { side: THREE.DoubleSide })));
  const twTop = new THREE.Mesh(new THREE.SphereGeometry(0.027, 24, 12, 0, 2 * PI, 0, PI / 2), D.matte(0xf3f0e9, 0.95)); twTop.position.y = 0.065; twTop.scale.y = 0.6; towel.add(twTop);
  towel.position.y = 0.318; towel.visible = false; bottle.add(towel);
  // glass humans: the friend (victim) and the opener, each with two real eyes
  const victim = D.glassPerson({ noEars: true, noNose: true, glass: { color: 0xffd8a8, fill: 0x2a1a10, alpha: 0.1, rimA: 0.8, power: 2.0 } }); A0.add(victim.g); victim.g.scale.setScalar(0.9); victim.g.position.set(1.4, 0, 0.194); victim.g.rotation.y = -PI / 2;
  const opener = D.glassPerson({ noEars: true, noNose: true, glass: { color: 0xffd8a8, fill: 0x2a1a10, alpha: 0.08, rimA: 0.55, power: 2.0 } }); A0.add(opener.g); opener.g.scale.setScalar(0.9); opener.g.position.set(-0.55, 0, 0.1); opener.g.rotation.y = PI / 2;
  const eyesOn = P => [-1, 1].map(s => { const e = makeEye(0.045, 32); e.position.set(s * 0.12, 0.03, 0.283); P.head.add(e); return e; });
  const vEyes = eyesOn(victim); eyesOn(opener); const vEye = vEyes[1];
  // spray, CO2 mist, cork in flight
  const flyCork = makeCork(); A0.add(flyCork); flyCork.visible = false;
  const aimA = V3(0.931, 0.342, 0.119).normalize(), baseA = V3(-0.34, 1.08, 0.086), aimB = V3(0.3, 0.72, -0.62).normalize(), baseB = V3(-0.276, 1.033, 0.195);
  const st = { k: 0, dir: aimA.clone(), from: V3(), to: V3(), pos: V3(), eyeW: V3(), tip: V3() };
  const sprayFn = (i, o) => { const k = st.k, v = 0.15 + 0.6 * hash(i), a = hash(i + 3) * 6.283, sp = 0.2 * hash(i + 4) * k, d = st.dir;
    const px = -d.z, pz = d.x; o[0] = st.tip.x + d.x * 1.2 * k * v + px * Math.cos(a) * sp; o[1] = st.tip.y + d.y * 1.2 * k * v + Math.sin(a) * sp - 0.35 * k * k * v; o[2] = st.tip.z + d.z * 1.2 * k * v + pz * Math.cos(a) * sp; };
  const spray = D.points(420, { size: 0.007, color: 0xfff4dc, opacity: 0, normal: true, place: (i, t, o) => sprayFn(i, o) });
  const mist = D.points(140, { size: 0.045, color: 0xf2f6ff, opacity: 0, normal: true, place: (i, t, o) => { const k = Math.min(st.k, 0.4) * 2.5, d = st.dir, u = hash(i), r = 0.012 + 0.05 * k * hash(i + 1);
    o[0] = st.tip.x + d.x * 0.09 * k * u + (hash(i + 2) - 0.5) * r; o[1] = st.tip.y + d.y * 0.09 * k * u + 0.04 * k * hash(i + 4) + (hash(i + 3) - 0.5) * r; o[2] = st.tip.z + d.z * 0.09 * k * u + (hash(i + 5) - 0.5) * r; } });
  const confetti = D.points(320, { size: 0.016, color: 0xffd070, opacity: 0.85, place: (i, t, o) => { const u = (t * 0.1 + hash(i)) % 1; o[0] = (hash(i + 1) - 0.5) * 5 + 0.2 * Math.sin(t + i); o[1] = 3.2 - 3.2 * u; o[2] = (hash(i + 2) - 0.5) * 4 - 0.6; } });

  // ================= SET B: giant eyeball (x = 60) =================
  const B0 = new THREE.Group(); B0.position.set(60, 0, 0); S.add(B0);
  const domeB = dome(40, sky('#080a0e', '#120d0a', '#020203'), V3(60, 0, 0));
  const kB = new THREE.PointLight(0xffe2c0, 160, 80, 1.5); kB.position.set(-10, 9, 14); B0.add(kB);
  const rB = new THREE.PointLight(0x5fc4ff, 190, 80, 1.5); rB.position.set(9, 5, -9); B0.add(rB);
  const fB = new THREE.PointLight(0xffa860, 50, 60, 1.5); fB.position.set(7, -6, 10); B0.add(fB);
  const flashB = new THREE.PointLight(0xffffff, 0, 30, 1.5); flashB.position.set(0, 0, 7); B0.add(flashB);
  const bigEye = makeEye(3, 128); B0.add(bigEye);
  const bigCork = makeCork(); B0.add(bigCork); const CS = 150;
  { const cc = corkCol.clone(), cn = corkNrm.clone(); [cc, cn].forEach(x => { x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(3, 3); x.needsUpdate = true; });
    const mB = new THREE.MeshStandardMaterial({ map: cc, normalMap: cn, color: 0xffe2c0, roughness: 0.96 }); bigCork.children[0].material = mB; }
  const fB2 = new THREE.PointLight(0xffcf9a, 70, 60, 1.5); fB2.position.set(14, 0, 6); B0.add(fB2);
  bigCork.scale.setScalar(CS);
  const shock = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), D.glass({ color: 0xbfe6ff, fill: 0x000000, alpha: 0, rimA: 0.9, power: 2.6, add: true })); shock.position.set(0, 0, 3.15); B0.add(shock);
  const dustB = D.points(260, { size: 0.05, color: 0xffe8cc, opacity: 0.45, parent: B0, place: (i, t, o) => { o[0] = (hash(i) - 0.5) * 22 + 0.2 * Math.sin(t * 0.3 + i); o[1] = (hash(i + 1) - 0.5) * 22 + 0.15 * t; o[2] = (hash(i + 2) - 0.5) * 20 - 2; } });
  const dB = V3(0, -0.02, -1).normalize(), impB = V3(0, 0, 3.18);

  // ================= SET C: eye cut in half (x = 120), upright: optical axis = +y =================
  const C0 = new THREE.Group(); C0.position.set(120, 0, 0); S.add(C0);
  const domeC = dome(40, sky('#06080c', '#0d1118', '#020304'), V3(120, 0, 0));
  const kC = new THREE.PointLight(0xffe0c0, 150, 60, 1.5); kC.position.set(10, 6, 8); C0.add(kC);
  const rC = new THREE.PointLight(0x5fc4ff, 120, 60, 1.5); rC.position.set(-6, 4, -10); C0.add(rC);
  const fC = new THREE.PointLight(0xffb080, 60, 60, 1.5); fC.position.set(8, -6, -4); C0.add(fC);
  const EYW = new THREE.Group(); C0.add(EYW); const EY = new THREE.Group(); EYW.add(EY);
  const arcP = (r, a0, a1, n, cy = 0) => { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([r * Math.sin(a), cy + r * Math.cos(a)]); } return p; };
  const lathe = (pts, mat, seg = 72, p0 = PI, pl = PI) => { const m = new THREE.Mesh(new THREE.LatheGeometry(V2(pts), seg, p0, pl), mat); EY.add(m); return m; };
  const cutFace = (pts, mat, dx = 0.004) => { const mk = s => { const sh = new THREE.Shape(); pts.forEach((p, i) => i ? sh.lineTo(s * p[0], p[1]) : sh.moveTo(s * p[0], p[1])); return sh; };
    const g = new THREE.ShapeGeometry([mk(1), mk(-1)], 48); g.rotateY(PI / 2); const m = new THREE.Mesh(g, mat); m.position.x = dx; EY.add(m); return m; };
  const shell = (rO, rI, a0, mat, cut) => { const P = arcP(rO, a0, PI, 72).concat(arcP(rI, PI, a0, 72)); lathe(P, mat); cutFace(P, cut); return P; };
  const flat = (c, e = 0, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, emissive: new THREE.Color(e), side: THREE.DoubleSide }, o));
  const retT = tex(1024, 1024, (x, w, h) => { x.fillStyle = '#e98a5c'; x.fillRect(0, 0, w, h); const g = x.createLinearGradient(0, 0, 0, h * 0.5); g.addColorStop(0, '#f0a070'); g.addColorStop(1, '#e27c50'); x.fillStyle = g; x.fillRect(0, 0, w, h * 0.5);
    x.fillStyle = 'rgba(255,230,150,.9)'; x.fillRect(0, h * 0.48, w, h * 0.02); x.lineCap = 'round';
    for (let i = 0; i < 30; i++) { let px = w * (i + 0.5) / 30, py = h * 0.49, lw = 7; x.strokeStyle = i % 2 ? 'rgba(150,20,28,.85)' : 'rgba(110,14,40,.85)';
      for (let k = 0; k < 12; k++) { const nx = px + (hash(i * 19 + k) - 0.5) * 40, ny = py - h * 0.04 * (0.6 + 0.6 * hash(i * 23 + k)); x.lineWidth = lw; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke();
        if (hash(i * 5 + k) > 0.6) { x.lineWidth = lw * 0.5; x.beginPath(); x.moveTo(nx, ny); x.lineTo(nx + (hash(i + k) - 0.5) * 70, ny - 30 * hash(i * 3 + k)); x.stroke(); } px = nx; py = ny; lw *= 0.84; } } });
  const R = 3;
  shell(R, 2.86, 0.5, D.wet(0xf2e8dc, 0.45, { side: THREE.DoubleSide, normalMap: sclN }), flat(0xf3ebe0, 0x1a1612, { roughness: 0.75 }));
  shell(2.86, 2.8, 0.62, flat(0x5e1c15, 0x1a0503), flat(0x6a2018, 0x200604));
  const retP = arcP(2.8, 0.78, PI, 72).concat(arcP(2.72, PI, 0.78, 72));
  lathe(retP, D.wet(0xffffff, 0.4, { map: retT, side: THREE.DoubleSide, emissive: new THREE.Color(0x3a1206), clearcoat: 0.6 })); cutFace(retP, flat(0xf08c60, 0x3a1206));
  const rcR = 0.721 * R, rcY = 0.339 * R, cornP = arcP(rcR, 0, 0.729, 40, rcY).concat(arcP(rcR - 0.15, 0.729, 0, 40, rcY));
  lathe(cornP, new THREE.MeshPhysicalMaterial({ color: 0xcfefff, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 2.5 }));
  cutFace(cornP, flat(0xd8f2ff, 0x0c2632, { transparent: true, opacity: 0.75 }), 0.006);
  const irP = [[0.36, 2.46], [1.42, 2.44], [1.42, 2.56], [0.36, 2.57]]; lathe(irP, flat(0x3c6a82, 0x061018)); cutFace(irP, flat(0x2c5468, 0x061018), 0.006);
  const irF = new THREE.RingGeometry(0.36, 1.42, 96, 1, PI / 2, PI); irF.rotateX(-PI / 2); irF.translate(0, 2.575, 0); EY.add(new THREE.Mesh(irF, new THREE.MeshStandardMaterial({ map: irisT, roughness: 0.55, side: THREE.DoubleSide })));
  const lensP = []; for (let i = 0; i <= 48; i++) { const a = PI * i / 48; lensP.push([1.14 * Math.sin(a), 1.98 + 0.46 * Math.cos(a)]); }
  lathe(lensP, new THREE.MeshPhysicalMaterial({ color: 0xfff0c0, roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.55, emissive: new THREE.Color(0x30280a), side: THREE.DoubleSide, depthWrite: false }));
  const lensT = tex(512, 256, (x, w, h) => { for (let k = 10; k >= 0; k--) { x.fillStyle = `hsl(${44 - k * 1.5},${70 - k * 2}%,${62 + k * 2.6}%)`; x.beginPath(); x.ellipse(w / 2, h / 2, w / 2 * (k + 1) / 11, h / 2 * (k + 1) / 11, 0, 0, 7); x.fill(); } });
  lensT.repeat.set(1 / 2.28, 1 / 0.92); lensT.offset.set(0.5, -1.52 / 0.92);
  cutFace(lensP, flat(0xffffff, 0x2a2208, { map: lensT }), 0.008);
  const cilP = [[1.42, 2.48], [2.03, 2.0], [1.45, 2.14]]; lathe(cilP, flat(0x7a2c20, 0x1c0604)); cutFace(cilP, flat(0x8a3424, 0x200804), 0.006);
  const zon = new THREE.Group(); EY.add(zon); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const a = V3(0.012, 2.04 + 0.05 * i, s * (1.47 - 0.02 * i)), b = V3(0.012, 1.95 + 0.03 * i, s * 1.14); zon.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), new THREE.LineBasicMaterial({ color: 0xffe9c0, transparent: true, opacity: 0.6 }))); }
  const vitP = arcP(2.72, 0.78, PI, 72); cutFace(vitP.concat([[0, 1.95]]), new THREE.MeshBasicMaterial({ color: 0x9fd0ff, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide }), 0.002);
  const nerveP = [[0, -2.9], [0.56, -2.9], [0.56, -5.2], [0.48, -5.45], [0, -5.5]];
  lathe(nerveP, flat(0xe6cfae, 0x1a1208)); cutFace(nerveP, flat(0xead6b6, 0x1c140a, { roughness: 0.8 }));
  const art = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 2.5), new THREE.MeshBasicMaterial({ color: 0xb0222c, side: THREE.DoubleSide })); art.rotation.y = PI / 2; art.position.set(0.01, -4.15, 0); EY.add(art);
  // damage: vitreous bleeding, anterior chamber bleeding, retinal tear flap, rupture line
  const bc = V3(-1.9, -0.3, -0.2);
  const bleed = D.points(700, { size: 0.75, color: 0x6a0810, opacity: 0, normal: true, parent: EY, place: (i, t, o) => { const k = val('bleed', t, 0), a = hash(i) * 6.283, b = Math.acos(2 * hash(i + 1) - 1), r = (0.2 + 1.5 * Math.cbrt(hash(i + 2))) * (0.25 + 0.75 * k);
    let x = bc.x + r * Math.sin(b) * Math.cos(a) * 0.8, y = bc.y + r * Math.cos(b) * 0.9 + 0.25 * k * Math.sin(t * 0.7 + i), z = bc.z + r * Math.sin(b) * Math.sin(a);
    const L = Math.hypot(x, y, z); if (L > 2.62) { x *= 2.62 / L; y *= 2.62 / L; z *= 2.62 / L; } o[0] = Math.min(-0.06, x); o[1] = y; o[2] = z; } });
  const hyph = D.points(320, { size: 0.3, color: 0x8a0c12, opacity: 0, normal: true, parent: EY, place: (i, t, o) => { const k = val('hyph', t, 0), r = 1.25 * Math.sqrt(hash(i)), ph = PI * (1.05 + 0.9 * hash(i + 1));
    o[0] = Math.min(-0.04, r * Math.sin(ph)); o[2] = r * Math.cos(ph); o[1] = 2.6 + Math.min(0.32 * k * hash(i + 2), Math.max(0, 1.017 + Math.sqrt(Math.max(0, (rcR - 0.17) ** 2 - r * r)) - 2.62)); } });
  const flapG = new THREE.LatheGeometry(V2(arcP(2.79, 1.6, 2.35, 20).concat(arcP(2.71, 2.35, 1.6, 20))), 22, 1.02 * PI, 0.36 * PI);
  const H = V3(2.75 * Math.sin(1.6) * Math.sin(1.2 * PI), 2.75 * Math.cos(1.6), 2.75 * Math.sin(1.6) * Math.cos(1.2 * PI)); flapG.translate(-H.x, -H.y, -H.z);
  const flapPiv = new THREE.Group(); flapPiv.position.copy(H); EY.add(flapPiv);
  const flap = new THREE.Mesh(flapG, D.wet(0xffffff, 0.4, { map: retT, side: THREE.DoubleSide, emissive: new THREE.Color(0x5a1408), clearcoat: 0.6 })); flapPiv.add(flap);
  const flapAx = V3(Math.cos(1.2 * PI), 0, -Math.sin(1.2 * PI)).normalize();
  const tearGlow = new THREE.Mesh(new THREE.LatheGeometry(V2(arcP(2.705, 1.6, 2.35, 20)), 22, 1.02 * PI, 0.36 * PI), new THREE.MeshBasicMaterial({ color: 0xff3020, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending })); EY.add(tearGlow);
  const crackT = tex(256, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.lineCap = 'round'; x.lineJoin = 'round'; const P = [[w / 2, 6]]; for (let k = 1; k < 14; k++) P.push([w / 2 + (hash(k + 3) - 0.5) * 110, 6 + k * 38]);
    const draw = (lw, c, blur) => { x.shadowColor = c; x.shadowBlur = blur; x.strokeStyle = c; x.lineWidth = lw; x.beginPath(); P.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke();
      for (let k = 2; k < 13; k += 3) { x.lineWidth = lw * 0.5; x.beginPath(); x.moveTo(P[k][0], P[k][1]); x.lineTo(P[k][0] + (hash(k + 9) - 0.5) * 120, P[k][1] + 40 * hash(k + 11)); x.stroke(); } };
    draw(26, 'rgba(255,70,40,.75)', 30); draw(9, 'rgba(20,0,0,1)', 0); });
  const crack = new THREE.Mesh(new THREE.LatheGeometry(V2(arcP(2.705, 1.9, 2.75, 30)), 30, 1.55 * PI, 0.35 * PI), new THREE.MeshBasicMaterial({ map: crackT, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })); EY.add(crack);
  const dustC = D.points(200, { size: 0.05, color: 0xcfe6ff, opacity: 0.35, parent: C0, place: (i, t, o) => { o[0] = (hash(i) - 0.5) * 20; o[1] = (hash(i + 1) - 0.5) * 20 + 0.12 * t; o[2] = (hash(i + 2) - 0.5) * 20; } });
  const labPts = { l_cornea: V3(0, 2.9, 0), l_lens: V3(0, 1.98, 0.35), l_retina: V3(0, 0.9, -2.62), l_nerve: V3(0, -4.4, 0.3) };

  ['eye', 'neck', 'cork'].forEach(k => A[k] = V3()); Object.keys(labPts).forEach(k => A[k] = V3());
  const tmp = V3(), tmp2 = V3();
  return {
    update(t) {
      // ---------- set A: bottle pose ----------
      const safe = val('bsafe', t, 0) > 0.5, ax = safe ? aimB : aimA;
      bottle.position.copy(safe ? baseB : baseA); qA.setFromUnitVectors(Y, ax); qB.setFromAxisAngle(Y, val('bspin', t, 0) + (safe ? 0.4 : -0.6)); bottle.quaternion.copy(qA).multiply(qB);
      const bulge = val('bulge', t, 0), popped = val('popped', t, 0) > 0.5;
      corkG.visible = !popped; corkG.position.y = LIP - 0.022 + 0.0035 * bulge + 0.0007 * bulge * Math.sin(t * 47);
      cage.scale.set(1, 1 + 0.12 * bulge, 1); cage.rotation.x = popped ? 0.3 : 0; cage.position.y = LIP + (popped ? 0.004 : 0);
      towel.visible = val('towelk', t, 0) > 0.5;
      bottle.updateMatrixWorld(true);
      // opener holds the bottle (hands on the body and the shoulder / towel)
      opener.g.updateMatrixWorld(true);
      const h0 = opener.g.worldToLocal(bottle.localToWorld(V3(0.01, safe ? 0.33 : 0.25, 0.0))), h1 = opener.g.worldToLocal(bottle.localToWorld(V3(0, 0.09, 0.02)));
      D.stand(opener, { lean: 0.06, look: safe ? 0.35 : 0.22, turn: safe ? -0.25 : 0, hand: [h0, h1] });
      // victim: stands, then covers the hit eye
      const cov = val('cover', t, 0), vpose = { lean: 0.03 + 0.1 * cov, look: -0.06 + 0.31 * cov, tilt: 0.08 * cov };
      D.stand(victim, vpose);
      if (cov > 0.001) { victim.g.updateMatrixWorld(true); const eL = victim.g.worldToLocal(vEye.getWorldPosition(V3())).add(V3(0.01, -0.02, 0.1));
        D.stand(victim, Object.assign({ hand: [null, V3(0.42, 0.66, 0.08).lerp(eL, cov)] }, vpose)); }
      victim.g.visible = val('vv', t, 1) > 0.5;
      victim.g.updateMatrixWorld(true); vEye.getWorldPosition(st.eyeW);
      // cork flight (clock k: real time in the pop, slow in the replay)
      st.k = val('fly', t, 0); st.dir.copy(aimA);
      st.from.copy(bottle.localToWorld(V3(0, LIP - 0.022, 0))); st.tip.copy(bottle.localToWorld(V3(0, LIP, 0)));
      st.to.copy(st.eyeW).addScaledVector(aimA, -0.044);
      st.pos.copy(st.from).lerp(st.to, st.k); st.pos.y += 0.02 * Math.sin(PI * st.k);
      flyCork.visible = popped && !safe && st.k > 0.0005 && st.k < 0.999;
      if (flyCork.visible) { flyCork.position.copy(st.pos); qA.setFromUnitVectors(Y, aimA); qB.setFromAxisAngle(Y, st.k * 70); flyCork.quaternion.copy(qA).multiply(qB); tmp.set(1, 0, 0).applyQuaternion(qA); qB.setFromAxisAngle(tmp, 0.12 * Math.sin(st.k * 30)); flyCork.quaternion.premultiply(qB); }
      spray.mat.opacity = popped && !safe ? 0.9 * Math.min(1, st.k * 12) * (1 - D.smooth(0.45, 0.6, st.k)) : 0; if (spray.mat.opacity > 0.01) spray.update(t);
      mist.mat.opacity = popped && !safe ? 0.3 * Math.min(1, st.k * 10) * (1 - D.smooth(0.5, 0.62, st.k)) : 0.18 * val('mistk', t, 0); if (mist.mat.opacity > 0.01) mist.update(t);
      fizzP.update(t); confetti.update(t); bokeh.forEach((b, i) => { b.material.opacity = (0.3 + 0.5 * hash(i + 3)) * (0.75 + 0.25 * Math.sin(t * 1.3 + i)); });
      // ---------- set B: giant eye and cork ----------
      const ap = val('ap', t, 0), reb = val('reb', t, 0);
      bigCork.visible = ap > 0.001; bigCork.position.copy(impB).addScaledVector(dB, -CS * 0.0438 - (1 - ap) * 6.5 - reb * 3.5); bigCork.position.y -= 3 * reb * reb; bigCork.position.x += 1.2 * reb;
      qA.setFromUnitVectors(Y, dB); qB.setFromAxisAngle(Y, t * 9); bigCork.quaternion.copy(qA).multiply(qB); if (reb > 0) { tmp.set(1, 0, 0); qB.setFromAxisAngle(tmp, reb * 1.6); bigCork.quaternion.premultiply(qB); }
      const dn = val('dent', t, 0), sq = val('squash', t, 0); dentEye(bigEye, Math.round(dn * 200) / 200); bigEye.scale.set(1 + 0.06 * sq, 1 + 0.06 * sq, 1 - 0.12 * sq);
      bigEye.userData.pup.scale.setScalar(val('pupil', t, 1)); bigEye.rotation.set(0.05 * Math.sin(t * 0.7), 0.08 * Math.sin(t * 0.5), 0);
      const sh = val('shock', t, 0); shock.visible = sh > 0.002 && sh < 0.998; shock.scale.setScalar(0.4 + 6 * sh); shock.material.uniforms.uO.value = 0.9 * (1 - sh);
      flashB.intensity = 45 * val('flashb', t, 0); dustB.update(t);
      // ---------- set C: cross-section ----------
      EYW.rotation.y = val('erot', t, 0); EYW.rotation.z = 0.04 * Math.sin(t * 0.4);
      const bl = val('bleed', t, 0); bleed.mat.opacity = 0.3 * Math.min(1, bl * 3); if (bleed.mat.opacity > 0.01) bleed.update(t);
      const hy = val('hyph', t, 0); hyph.mat.opacity = 0.45 * Math.min(1, hy * 3); if (hyph.mat.opacity > 0.01) hyph.update(t);
      const fl = val('detach', t, 0); flapPiv.quaternion.setFromAxisAngle(flapAx, 0.75 * fl); tearGlow.material.opacity = 0.9 * fl * (0.75 + 0.25 * Math.sin(t * 9));
      crack.material.opacity = val('crack', t, 0) * (0.8 + 0.2 * Math.sin(t * 11)); dustC.update(t);
      const set = val('set', t, 0), si = Math.round(set); A0.visible = domeA.visible = si === 0; B0.visible = domeB.visible = si === 1; C0.visible = domeC.visible = si === 2;
      if (set < 0.5) { S.fog.near = 6; S.fog.far = 30; } else { S.fog.near = 60; S.fog.far = 160; }
      A.eye.copy(st.eyeW); A.neck.copy(st.tip); A.cork.copy(st.pos);
      EY.updateMatrixWorld(true); Object.keys(labPts).forEach(k => A[k].copy(EY.localToWorld(labPts[k].clone())));
    },
    after(t) {
      const m = Math.round(val('trk', t, 0)), n1 = Math.sin(t * 1.3) * 0.6 + Math.sin(t * 2.9 + 1) * 0.3, n2 = Math.sin(t * 1.7 + 2) * 0.6 + Math.sin(t * 3.7) * 0.25;
      if (m === 1) { // bullet cam: behind and beside the spinning cork, looking ahead to the face
        const d = st.dir, side = V3(-d.z, 0, d.x).normalize(), up = V3(0, 1, 0), w = val('orb', t, 0), c = st.pos.clone().addScaledVector(d, 0.03);
        const off = up.clone().multiplyScalar(0.06 * Math.cos(w)).addScaledVector(side, 0.06 * Math.sin(w)).addScaledVector(d, -0.16);
        C.position.copy(c).add(off); C.lookAt(tmp.copy(c).addScaledVector(d, 0.12)); }
      else if (m === 2) { // POV from the hit eye
        victim.head.getWorldDirection(tmp2); C.position.copy(st.eyeW).addScaledVector(tmp2, 0.03); C.position.x += 0.004 * n1; C.position.y += 0.004 * n2;
        const p = val('povt', t, [0, 1.3, 0]); C.lookAt(p[0] + 0.01 * n2, p[1], p[2]); C.rotation.z += 0.01 * n1 + val('roll', t, 0); }
      else if (m === 3) { // barrel cam: on the bottle axis, looking down at the cork
        const bd = val('bd', t, 0.4); C.position.copy(st.tip).addScaledVector(aimA, bd); C.position.y += 0.06; C.position.z += 0.04; C.position.x += 0.003 * n1; C.position.z += 0.003 * n2; C.lookAt(tmp.copy(st.tip).addScaledVector(aimA, 0.01)); }
      else if (m === 4) { // the cork's view: from just above the cork, looking at the friend's face
        C.position.copy(st.tip).addScaledVector(aimA, -0.03); C.position.y += 0.06; C.lookAt(tmp.copy(st.eyeW).add(V3(-0.03, -0.07, 0))); }
      else if (m === 5) { // on the friend's face
        victim.head.getWorldPosition(tmp2); const o = val('voff', t, [-0.8, 0.05, 0.5]); C.position.set(tmp2.x + o[0] + 0.006 * n1, tmp2.y + o[1] + 0.005 * n2, tmp2.z + o[2]); C.lookAt(tmp2.x, tmp2.y - 0.22, tmp2.z); }
      else if (m === 6) { // on the bottle in the opener's hands
        const c = bottle.localToWorld(V3(0, 0.24, 0)), o = val('boff', t, [0.5, 0.1, 0.55]); C.position.set(c.x + o[0] + 0.006 * n1, c.y + o[1] + 0.005 * n2, c.z + o[2]); C.lookAt(c.x, c.y + 0.03, c.z); }
    }
  };
};
