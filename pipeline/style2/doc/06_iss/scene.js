// Documentary Short 06 "You Are Alive to Watch the Space Station Fall From the Sky". Sets:
//  A (origin): low Earth orbit: real-texture Earth (radius 2000, ISS altitude ~140), sun with flare, stars, a procedural ISS
//     (truss, 8 solar array wings, radiators, modules, cupola), football-field overlay, reentry plasma + fragmentation.
//  B (x=9000): schematic Earth (radius 10) with orbit traces and the lowering spiral.
//  C (cupola interior, at the ISS): astronaut (glass human) at the cupola windows looking down at Earth.
//  D (y=-12000): the ocean at night under the stars; burning fragments streak across the sky and fall beyond the horizon.
window.SCENE_CFG = { env: 'none', mood: 'docspace', fog: 0x000000, fogNear: 1e6, fogFar: 2e6, exposure: 1.0 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, C, V3, val, hash, tex, dotTex } = K, A = K.anchors, D = window.KIT_DOC(K), PI = Math.PI;
  D.studio(1.0, { top: '#20304a', mid: '#05070c', bot: '#010203', key: 'rgba(255,240,220,1)', rim: 'rgba(120,180,255,1)' });
  K.hemi.intensity = 0.12; K.key.intensity = 0.2; K.rim.intensity = 0.3; C.near = 0.2; C.far = 30000; C.updateProjectionMatrix();
  const spr = (c, s, op = 0.9, map = dotTex) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: c, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.scale.setScalar(s); return m; };
  const SUN = V3(0.75, 0.35, -0.55).normalize(), SUNV = V3(0.75, 0.05, -0.66).normalize();
  const sunL = new THREE.DirectionalLight(0xfff4e6, 2.4); sunL.position.copy(SUN).multiplyScalar(1000); S.add(sunL); S.add(sunL.target);
  const groups = {};

  // ================= A: orbit =================
  const A0 = new THREE.Group(); S.add(A0); groups.A = A0;
  const RE = 2000, EC = V3(0, -RE - 140, 0);
  const earth = D.earth(RE, { night: 1.0, clouds: 0.9 }); earth.position.copy(EC); A0.add(earth); earth.userData.atm.scale.setScalar(1.02 / 1.06);
  const cdT = D.colorMap(512, (u, v) => { const f = D.fbm(D.vnoise(21), u * 16, v * 16, 4), c = Math.max(0, f - 0.5) * 2.2; return [255, 255, 255].map(x => x * Math.min(1, c)); }, 1);
  cdT.wrapS = cdT.wrapT = THREE.RepeatWrapping; cdT.repeat.set(30, 15);
  const cloudD = new THREE.Mesh(new THREE.SphereGeometry(RE * 1.0045, 160, 120), new THREE.MeshLambertMaterial({ alphaMap: cdT, color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false })); earth.add(cloudD);
  const limb = new THREE.Mesh(new THREE.SphereGeometry(RE * 1.007, 128, 96), D.glass({ color: 0x6ab8ff, fill: 0x000000, power: 3.0, alpha: 0.0, rimA: 1.0, side: THREE.BackSide, add: true })); earth.add(limb);
  const starsA = D.points(2500, { size: 1.5, atten: false, color: 0xe8eeff, opacity: 0.85, place: (i, t, o) => { const a = hash(i * 1.7) * 6.2832, b = Math.acos(2 * hash(i * 2.3) - 1); o[0] = C.position.x + 20000 * Math.sin(b) * Math.cos(a); o[1] = C.position.y + 20000 * Math.cos(b); o[2] = C.position.z + 20000 * Math.sin(b) * Math.sin(a); } });
  const sun = spr(0xfff6e0, 900, 1); const sunH = spr(0xffd8a0, 4200, 0.35); A0.add(sun, sunH);
  // ---------- the ISS (1 unit = 1 m), flight direction +z, Earth below ----------
  const iss = new THREE.Group(); A0.add(iss); const parts = [];
  const trussT = tex(256, 64, (x, w, h) => { x.fillStyle = '#3a3e46'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c8ccd4'; x.lineWidth = 5; for (let i = 0; i < 8; i++) { x.strokeRect(i * 32 + 2, 2, 28, 60); x.beginPath(); x.moveTo(i * 32 + 2, 2); x.lineTo(i * 32 + 30, 62); x.stroke(); } }); trussT.wrapS = THREE.RepeatWrapping; trussT.repeat.set(12, 1);
  const trussM = new THREE.MeshStandardMaterial({ map: trussT, metalness: 0.6, roughness: 0.45 });
  const solT = tex(256, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#6a4a22'); g.addColorStop(0.5, '#8a6230'); g.addColorStop(1, '#5a3c1c'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(20,14,8,.85)'; x.lineWidth = 2; for (let i = 0; i < 16; i++) { x.beginPath(); x.moveTo(i * 16, 0); x.lineTo(i * 16, h); x.stroke(); } for (let j = 0; j < 64; j++) { x.beginPath(); x.moveTo(0, j * 8); x.lineTo(w, j * 8); x.stroke(); } x.fillStyle = '#c8ccd4'; x.fillRect(w / 2 - 3, 0, 6, h); });
  const solM = new THREE.MeshStandardMaterial({ map: solT, metalness: 0.55, roughness: 0.32, side: THREE.DoubleSide, emissive: new THREE.Color(0x1a0e04) });
  const mliT = tex(256, 256, (x, w, h) => { x.fillStyle = '#e9e6de'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(120,115,105,.5)'; x.lineWidth = 2; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(i * w / 6, 0); x.lineTo(i * w / 6, h); x.stroke(); x.beginPath(); x.moveTo(0, i * h / 6); x.lineTo(w, i * h / 6); x.stroke(); } for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(150,140,120,${0.1 * hash(i)})`; x.fillRect(hash(i + 1) * w, hash(i + 2) * h, 6, 2); } });
  const modM = new THREE.MeshStandardMaterial({ map: mliT, roughness: 0.75, metalness: 0.05 }), radM = new THREE.MeshStandardMaterial({ color: 0xf4f4f2, roughness: 0.5, side: THREE.DoubleSide }), dkM = D.metal(0x9aa0a8, 0.35);
  const part = (name) => { const g = new THREE.Group(); g.userData = { name, v: V3(), w: V3() }; iss.add(g); parts.push(g); return g; };
  const tL = part('trussL'), tR = part('trussR'), core = part('core'), rus = part('rus');
  [[tL, -1], [tR, 1]].forEach(([g, s]) => { const tr = new THREE.Mesh(new THREE.BoxGeometry(50, 2.6, 2.6), trussM); tr.position.x = s * 25; g.add(tr);
    for (const x of [36, 46]) for (const z of [-1, 1]) { const w = new THREE.Group(); w.position.set(s * x, 0, z * 1.5); g.add(w); const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 34, 6), dkM); mast.rotation.x = PI / 2; mast.position.z = z * 17; w.add(mast);
      [-1, 1].forEach(k => { const bl = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.08, 33), solM); bl.position.set(k * 2.6, 0, z * 17.5); w.add(bl); }); }
    const rad = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 13), radM); rad.rotation.z = PI / 2; rad.position.set(s * 14, -7.5, 0); g.add(rad); const rad2 = rad.clone(); rad2.position.x = s * 18; g.add(rad2); });
  const cyl = (g, r, L, x, y, z, ax) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 40, 1), modM); if (ax === 'z') m.rotation.x = PI / 2; if (ax === 'x') m.rotation.z = PI / 2; m.position.set(x, y, z); g.add(m);
    [-1, 1].forEach(e => { const c = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 12, 0, 2 * PI, 0, PI / 2), modM); c.scale.y = 0.35; if (ax === 'z') { c.rotation.x = e * PI / 2; c.position.set(x, y, z + e * L / 2); } else if (ax === 'x') { c.rotation.z = -e * PI / 2; c.position.set(x + e * L / 2, y, z); } else { c.rotation.x = e > 0 ? 0 : PI; c.position.set(x, y + e * L / 2, z); } g.add(c); }); return m; };
  cyl(core, 2.1, 8.5, 0, -3, 5, 'z'); cyl(core, 2.2, 6, 0, -3, 12.5, 'z'); cyl(core, 2.2, 6, 6.5, -3, 12.5, 'x'); cyl(core, 2.1, 9, -6.5, -3, 12.5, 'x'); cyl(core, 2.2, 5, 0, -3, -2.5, 'z'); cyl(core, 2.2, 5, -4.5, -3, -2.5, 'x');
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.5, 1.4, 7), modM); cup.position.set(-4.5, -5.8, -2.5); core.add(cup);
  cyl(rus, 2.0, 12, 0, -3, -11, 'z'); cyl(rus, 2.1, 13, 0, -3, -24, 'z');
  [-1, 1].forEach(s => { const p = new THREE.Mesh(new THREE.BoxGeometry(14, 0.08, 3.5), solM); p.position.set(s * 9.5, -3, -26); rus.add(p); });
  const issLights = []; [[0, -0.8, 9], [-6, -0.8, 12.5], [0, -0.9, -24], [-4.5, -6.6, -2.5]].forEach(([x, y, z]) => { const s = spr(0xffffff, 1.2, 0.0); s.position.set(x, y, z); iss.add(s); issLights.push(s); });
  // football field overlay (109.7 m x 48.8 m incl. end zones), seen from above
  const fT = tex(512, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(120,255,160,1)'; x.lineWidth = 5; x.strokeRect(4, 4, w - 8, h - 8); for (let i = 1; i < 12; i++) { const X = i * w / 12; x.globalAlpha = i === 1 || i === 11 ? 1 : 0.55; x.beginPath(); x.moveTo(X, 4); x.lineTo(X, h - 4); x.stroke(); } });
  const field = new THREE.Mesh(new THREE.PlaneGeometry(109.7, 48.8), new THREE.MeshBasicMaterial({ map: fT, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); field.rotation.x = -PI / 2; field.position.set(0, 4, -4); A0.add(field);
  // reentry: plasma sheath, bow glow, trail
  const plasma = new THREE.Group(); iss.add(plasma); const plM = D.glass({ color: 0xffa060, fill: 0x000000, power: 1.4, alpha: 0.0, rimA: 1.0, add: true });
  const bow = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), plM); bow.scale.set(70, 22, 40); bow.position.z = 18; plasma.add(bow);
  const plG = spr(0xff8a40, 160, 0); plasma.add(plG); plG.position.z = 20;
  const trail = D.points(1600, { size: 1.8, color: 0xffb060, opacity: 0, parent: A0, place: (i, t, o) => { const p = parts[i % parts.length], u = hash(i + 7), back = 4 + 160 * u; p.getWorldPosition(o.v || (o.v = V3())); const q = o.v; o[0] = q.x + (hash(i + 1) - 0.5) * 30 * (0.3 + u); o[1] = q.y + (hash(i + 2) - 0.5) * 16 * (0.3 + u) + 0.0; o[2] = q.z - back; } });
  const glowP = parts.map(p => { const g = spr(0xffa050, 60, 0); A0.add(g); return g; });

  // ================= B: schematic Earth (x = 9000) =================
  const B0 = new THREE.Group(); B0.position.set(9000, 0, 0); S.add(B0); groups.B = B0;
  const e2 = D.earth(10, { night: 0.8, clouds: 0.85 }); B0.add(e2); e2.userData.atm.scale.setScalar(1.03 / 1.06);
  const lB = new THREE.DirectionalLight(0xffffff, 2.2); lB.position.set(9000 + 30, 15, 25); lB.target.position.set(9000, 0, 0); S.add(lB); S.add(lB.target);
  const orbs = D.points(3000, { size: 0.09, color: 0x8fd0ff, opacity: 0, parent: B0, place: (i, t, o) => { const k = Math.floor(i / 150), a = (i % 150) / 150 * 2 * PI, inc = 0.9, node = k * 0.42; const r = 10.65;
    const x = r * Math.cos(a), y0 = r * Math.sin(a); const y = y0 * Math.cos(inc), z = y0 * Math.sin(inc); o[0] = x * Math.cos(node) - z * Math.sin(node); o[1] = y; o[2] = x * Math.sin(node) + z * Math.cos(node); } });
  const spiral = D.points(900, { size: 0.16, color: 0xffc070, opacity: 0, parent: B0, place: (i, t, o) => { const u = i / 900, a = u * 2 * PI * 4, low = val('lower', t, 0), r = 10.65 - 0.6 * low * u - (u > 0.85 ? 3 * (u - 0.85) * low : 0); const inc = 0.9, x = r * Math.cos(a), y0 = r * Math.sin(a); o[0] = x; o[1] = y0 * Math.cos(inc); o[2] = y0 * Math.sin(inc); if (u > low * 1.05) o[0] = 9e5; } });
  const dot = spr(0xffffff, 0.6, 1); B0.add(dot); dot.material.fog = false;
  const starsB = D.points(800, { size: 1.5, atten: false, color: 0xffffff, opacity: 0.8, parent: B0, place: (i, t, o) => { const a = hash(i * 1.1) * 6.28, b = Math.acos(2 * hash(i * 2.9) - 1); o[0] = 400 * Math.sin(b) * Math.cos(a); o[1] = 400 * Math.cos(b); o[2] = 400 * Math.sin(b) * Math.sin(a); } });

  // ================= C: cupola interior (attached to the ISS) =================
  const C0 = new THREE.Group(); iss.add(C0); groups.C = C0; C0.position.set(-4.5, -3, -2.5);
  const panT = tex(512, 256, (x, w, h) => { x.fillStyle = '#e8e8e4'; x.fillRect(0, 0, w, h); for (let i = 0; i < 18; i++) { x.fillStyle = ['#d0d2d6', '#c4c8ce', '#dcdcd6'][i % 3]; x.fillRect((i % 6) * 85 + 4, Math.floor(i / 6) * 85 + 4, 78, 78); x.fillStyle = ['#2a6cff', '#e8342a', '#2ad86a', '#f2c230'][i % 4]; x.fillRect((i % 6) * 85 + 12, Math.floor(i / 6) * 85 + 12, 8, 8); } x.strokeStyle = '#1a1a1a'; x.lineWidth = 3; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(0, 30 + i * 30); x.bezierCurveTo(w / 3, 60 + i * 20, 2 * w / 3, i * 25, w, 40 + i * 28); x.stroke(); } });
  const inM = new THREE.MeshStandardMaterial({ map: panT, roughness: 0.7, side: THREE.BackSide });
  const collar = new THREE.Mesh(new THREE.RingGeometry(1.5, 2.6, 7, 1), inM); collar.material.side = THREE.DoubleSide; collar.rotation.x = PI / 2; collar.position.y = -2.25; C0.add(collar);
  const cupFrame = new THREE.Group(); cupFrame.position.y = -2.4; C0.add(cupFrame); const frM = D.metal(0xc8ccd2, 0.35);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.3, 7, 1, true), new THREE.MeshStandardMaterial({ color: 0xd8dadc, side: THREE.DoubleSide })); cupFrame.add(ring);
  const top = new THREE.Mesh(new THREE.CircleGeometry(0.8, 7), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, roughness: 0, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false })); top.rotation.x = PI / 2; top.position.y = -1.3; cupFrame.add(top);
  for (let k = 0; k < 7; k++) { const a = k / 7 * 2 * PI, b = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.4, 0.08), frM); b.position.set(Math.cos(a) * 1.15, -0.65, Math.sin(a) * 1.15); b.lookAt(Math.cos(a) * 0.8 + C0.position.x * 0, -1.3, Math.sin(a) * 0.8); cupFrame.add(b); }
  const ast = D.glassPerson({ noEars: true, noNose: true, glass: { color: 0xcfe6ff, fill: 0x101a2a, alpha: 0.12, rimA: 0.9, power: 2.0 } }); C0.add(ast.g); ast.g.scale.setScalar(0.9); ast.g.position.set(0.05, -2.0, -1.62); ast.g.rotation.set(PI / 2 - 0.25, 0, 0.15);
  [-1, 1].forEach(s => { const e = D.eye(0.045, 32); e.position.set(s * 0.12, 0.03, 0.283); ast.head.add(e); });
  D.stand(ast, { lean: 0.05, look: 0.2, hand: [V3(-0.5, 1.45, 0.45), V3(0.5, 1.55, 0.4)] });
  const inL = new THREE.PointLight(0xfff2e0, 8, 8, 1.6); inL.position.set(0.3, -1.6, 0.2); C0.add(inL); const outL = new THREE.PointLight(0xbfd8ff, 30, 12, 1.6); outL.position.set(1.5, -5.5, 2.5); C0.add(outL);

  // ================= E: inside a module, an astronaut at a round window (x = -9000) =================
  const E0 = new THREE.Group(); E0.position.set(-9000, 0, 0); S.add(E0); groups.E = E0;
  const wsh = new THREE.Shape(); wsh.moveTo(-10, -10); wsh.lineTo(10, -10); wsh.lineTo(10, 10); wsh.lineTo(-10, 10); wsh.lineTo(-10, -10); const hole = new THREE.Path(); hole.absarc(0, 0, 1.6, 0, 2 * PI, true); wsh.holes.push(hole);
  const panT2 = panT.clone(); panT2.wrapS = panT2.wrapT = THREE.RepeatWrapping; panT2.repeat.set(0.15, 0.3); panT2.needsUpdate = true;
  const wall = new THREE.Mesh(new THREE.ShapeGeometry(wsh, 64), new THREE.MeshStandardMaterial({ map: panT2, roughness: 0.7, side: THREE.DoubleSide })); E0.add(wall);
  const wfr = new THREE.Mesh(new THREE.TorusGeometry(1.66, 0.13, 20, 96), D.metal(0xc8ccd2, 0.3)); wfr.position.z = 0.05; E0.add(wfr); const wfr2 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.06, 12, 96), D.metal(0x9aa0a8, 0.3)); wfr2.position.z = 0.12; E0.add(wfr2);
  for (let k = 0; k < 12; k++) { const a = k / 12 * 2 * PI, b = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 10), D.metal(0x8a9098, 0.3)); b.rotation.x = PI / 2; b.position.set(Math.cos(a) * 1.85, Math.sin(a) * 1.85, 0.12); E0.add(b); }
  const pane = new THREE.Mesh(new THREE.CircleGeometry(1.6, 64), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.06, envMapIntensity: 2, depthWrite: false })); pane.position.z = -0.05; E0.add(pane);
  const e3 = D.earth(33, { night: 0.5, clouds: 0.9 }); e3.position.set(0, -36.2, -62); E0.add(e3); e3.userData.atm.scale.setScalar(1.025 / 1.06);
  const lE = new THREE.DirectionalLight(0xfff2e0, 2.6); lE.position.set(-9000 + 40, 20, -30); lE.target.position.set(-9000, -30, -60); S.add(lE); S.add(lE.target);
  const starsE = D.points(900, { size: 1.5, atten: false, color: 0xffffff, opacity: 0.85, parent: E0, place: (i, t, o) => { const a = -PI / 2 + (hash(i * 1.3) - 0.5) * 1.4, b = (hash(i * 2.7)) * 0.9; o[0] = 300 * Math.sin(a + PI / 2) * Math.cos(b) * 0 + (hash(i * 3.1) - 0.5) * 300; o[1] = 5 + 200 * hash(i * 1.9); o[2] = -300; } });
  const astE = D.glassPerson({ noEars: true, noNose: true, glass: { color: 0xcfe6ff, fill: 0x101a2a, alpha: 0.12, rimA: 0.95, power: 1.9 } }); E0.add(astE.g); astE.g.scale.setScalar(0.9); astE.g.position.set(-0.15, -1.55, 1.25); astE.g.rotation.set(0.12, PI + 0.25, 0.05);
  const inE = new THREE.PointLight(0xffe2c0, 9, 8, 1.6); inE.position.set(1.2, 1.6, 2.6); E0.add(inE); const rimE = new THREE.PointLight(0x9ac8ff, 8, 6, 1.6); rimE.position.set(-0.8, 0, 0.6); E0.add(rimE);

  // ================= D: ocean at night (y = -12000) =================
  const D0 = new THREE.Group(); D0.position.set(0, -12000, 0); S.add(D0); groups.D = D0;
  const WV = [[1, 0.3, 50, 0.6, 0.35], [0.7, -0.6, 26, 0.3, 0.4], [-0.2, 1, 14, 0.15, 0.5], [0.9, 0.8, 7, 0.07, 0.5]];
  const rings = []; { let r = 0.3; while (r < 6000) { rings.push(r); r = r * 1.05 + 0.04; } }
  const NS = 200, og = new THREE.BufferGeometry(), op = new Float32Array((rings.length * NS + 1) * 3), oi = [];
  for (let k = 0; k < rings.length; k++) for (let j = 0; j < NS; j++) { const a = j / NS * 2 * PI, q = (1 + k * NS + j) * 3; op[q] = Math.cos(a) * rings[k]; op[q + 2] = Math.sin(a) * rings[k]; }
  for (let j = 0; j < NS; j++) oi.push(0, 1 + (j + 1) % NS, 1 + j); for (let k = 0; k < rings.length - 1; k++) for (let j = 0; j < NS; j++) { const a = 1 + k * NS + j, b = 1 + k * NS + (j + 1) % NS, c = a + NS, d = b + NS; oi.push(a, b, c, b, d, c); }
  og.setAttribute('position', new THREE.BufferAttribute(op, 3)); og.setIndex(oi);
  const GER = `uniform vec4 uW[4]; uniform float uQ[4]; uniform float uT; void wave(vec2 p, inout vec3 o, inout vec3 n){ for(int i=0;i<4;i++){ vec2 d=normalize(uW[i].xy); float k=6.2831853/uW[i].z, A=uW[i].w, w=sqrt(9.81*k), th=k*dot(d,p)-w*uT; float c=cos(th), s=sin(th); o.x+=uQ[i]*A*d.x*c; o.z+=uQ[i]*A*d.y*c; o.y+=A*s; n.x-=d.x*k*A*c; n.z-=d.y*k*A*c; n.y-=uQ[i]*k*A*s; } }`;
  const oceanM = new THREE.ShaderMaterial({ uniforms: { uW: { value: WV.map(w => new THREE.Vector4(w[0], w[1], w[2], w[3])) }, uQ: { value: WV.map(w => w[4]) }, uT: { value: 0 }, uC: { value: new THREE.Vector2() }, uY: { value: -12000 }, uGlow: { value: new THREE.Vector4(0, 0, 0, 0) } },
    vertexShader: GER + `uniform vec2 uC; uniform float uY; varying vec3 vW; void main(){ vec2 p = position.xz + uC; vec3 o = vec3(0.), n = vec3(0.,1.,0.); wave(p, o, n); o *= 1.0 - smoothstep(800.0, 4000.0, length(position.xz)); vW = vec3(p.x + o.x, uY + o.y, p.y + o.z); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
    fragmentShader: GER + `uniform float uY; uniform vec4 uGlow; varying vec3 vW; void main(){ vec3 o=vec3(0.), N=vec3(0.,1.,0.); wave(vW.xz, o, N); N=normalize(N); vec3 V=normalize(cameraPosition - vW); float dist=length(cameraPosition-vW);
      float F = 0.02 + 0.98*pow(1.0-max(dot(N,V),0.0), 5.0); vec3 R = reflect(-V, N); vec3 sky = mix(vec3(0.05,0.07,0.12), vec3(0.008,0.012,0.03), smoothstep(0.0, 0.4, R.y));
      vec3 gd = normalize(uGlow.xyz - vW); float gg = max(dot(R, gd), 0.0); sky += vec3(1.0,0.62,0.3)*uGlow.w*(pow(gg, 300.0)*6.0 + pow(gg, 30.0)*0.5);
      vec3 col = mix(vec3(0.004,0.012,0.02), sky, F); col = mix(col, vec3(0.05,0.07,0.12), 1.0 - exp(-dist/2500.0)); gl_FragColor = vec4(col, 1.0); }` });
  const ocean = new THREE.Mesh(og, oceanM); ocean.frustumCulled = false; D0.add(ocean); ocean.position.y = 12000;
  const skyD = D.dome(8000, D.sky('#010208', '#0a1020', '#0c1426'), V3(0, -12000, 0)); D0.add(skyD); skyD.position.set(0, 0, 0);
  const starsD = D.points(2200, { size: 1.6, atten: false, color: 0xe8eeff, opacity: 0.9, parent: D0, place: (i, t, o) => { const a = hash(i * 1.3) * 6.2832, b = Math.acos(0.04 + 0.96 * hash(i * 2.1)); o[0] = C.position.x + 6000 * Math.sin(b) * Math.cos(a); o[1] = 6000 * Math.cos(b); o[2] = C.position.z + 6000 * Math.sin(b) * Math.sin(a); } });
  const NF = 14, frags = []; for (let i = 0; i < NF; i++) { const h = spr([0xfff0d0, 0xffc080, 0xff9a50][i % 3], 40 + 50 * hash(i + 3), 1); h.material.fog = false; D0.add(h); const tr = D.points(60, { size: 9 + 10 * hash(i + 4), color: 0xffa050, opacity: 0.7, parent: D0, place: (j, t, o) => { const p = fragPos(i, t - j * 0.035); o[0] = p.x; o[1] = p.y; o[2] = p.z; } }); frags.push([h, tr]); }
  function fragPos(i, t) { const k = val('fall', t, 0), sp = 0.75 + 0.5 * hash(i + 10), d = Math.max(0, k * sp - 0.05 * hash(i + 11)); const s0 = V3(-2400 + 300 * hash(i + 12), 1500 + 250 * hash(i + 13), -3000 - 300 * hash(i + 14)), dir = V3(1, -0.42 - 0.08 * hash(i + 15), -0.15 + 0.1 * hash(i + 16)).normalize();
    return s0.addScaledVector(dir, d * 5200); }

  A.ff = V3(); A.issS = V3();
  const tmp = V3(), q = new THREE.Quaternion();
  return {
    update(t) {
      const set = Math.round(val('set', t, 0)); A0.visible = set === 0; B0.visible = set === 1; C0.visible = false; D0.visible = set === 3; E0.visible = set === 4; lB.visible = set === 1; lE.visible = set === 4;
      e3.rotation.y = 1.2 + t * 0.01; e3.userData.cl.rotation.y = t * 0.012; starsE.update(t); astE.head.rotation.x += 0;
      D.stand(astE, { lean: 0.05, look: 0.12 + 0.03 * Math.sin(t * 0.6), turn: 0.05 * Math.sin(t * 0.4), hand: [V3(-0.42, 0.7, 0.1), V3(0.35, 1.55, 0.62)] });
      // Earth spin and orientation
      earth.rotation.set(val('elat', t, 0.6), val('elon', t, 2.2) + t * 0.004, 0.2); earth.userData.cl.rotation.y = t * 0.002; cloudD.rotation.y = t * 0.002;
      earth.userData.mat.emissiveIntensity = val('night', t, 0.6);
      sun.position.copy(C.position).addScaledVector(SUNV, 15000); sunH.position.copy(sun.position); sun.visible = sunH.visible = set === 0; sunL.intensity = 2.4 * val('sunk', t, 1);
      starsA.update(t);
      // ISS pose / descent / reentry
      iss.position.set(0, -val('alt', t, 0), 0); iss.rotation.set(val('irx', t, 0), val('iry', t, 0), val('irz', t, 0));
      const fr = val('frag', t, 0), pk = val('plasma', t, 0);
      parts.forEach((p, i) => { const s = [V3(-1, 0.25, -0.4), V3(1, 0.15, -0.6), V3(0.1, -0.3, -0.2), V3(-0.2, -0.1, -1)][i]; p.position.copy(s).multiplyScalar(fr * (18 + 10 * i)); p.rotation.set(fr * (0.6 + 0.3 * i), fr * 0.4 * (i % 2 ? 1 : -1), fr * 0.5 * (i - 1.5));
        p.getWorldPosition(tmp); glowP[i].position.copy(tmp).add(V3(0, 0, 6)); glowP[i].material.opacity = 0.85 * fr * pk; glowP[i].scale.setScalar(50 + 30 * Math.sin(t * 9 + i)); });
      plasma.visible = pk > 0.01; plM.uniforms.uO.value = pk * (0.85 + 0.15 * Math.sin(t * 13)); plG.material.opacity = 0.55 * pk * (1 - fr * 0.7); bow.scale.set(70 + 10 * Math.sin(t * 7), 22, 40);
      trail.mat.opacity = 0.8 * pk; if (pk > 0.01) trail.update(t);
      solM.emissive.setRGB(0.1 + 0.9 * pk, 0.05 + 0.35 * pk, 0.02 * pk); modM.emissive = modM.emissive || new THREE.Color(); modM.emissive.setRGB(0.6 * pk, 0.22 * pk, 0.05 * pk);
      issLights.forEach((s, i) => { s.material.opacity = val('ilights', t, 0) * (Math.sin(t * 4 + i * 2) > 0.6 ? 1 : 0.15); });
      field.material.opacity = val('field', t, 0) * 0.9; cup.visible = set !== 2;
      A.issS.copy(iss.position); A.ff.set(55, 4, 20);
      // schematic Earth
      e2.rotation.y = t * 0.08; e2.userData.cl.rotation.y = t * 0.1; const ok = val('orbs', t, 0); orbs.mat.opacity = 0.7 * ok; if (ok > 0.01) orbs.update(t);
      const low = val('lower', t, 0); spiral.mat.opacity = low > 0.001 ? 0.9 : 0; if (low > 0.001) spiral.update(t);
      { const a = t * 1.6, r = 10.65 - 0.6 * low, inc = 0.9; dot.position.set(r * Math.cos(a), r * Math.sin(a) * Math.cos(inc), r * Math.sin(a) * Math.sin(inc)); if (low > 0.001) { const u = Math.min(1, low * 1.05), aa = u * 2 * PI * 4, rr = 10.65 - 0.6 * low * u - (u > 0.85 ? 3 * (u - 0.85) * low : 0); dot.position.set(rr * Math.cos(aa), rr * Math.sin(aa) * Math.cos(inc), rr * Math.sin(aa) * Math.sin(inc)); } }
      starsB.update(t);
      // ocean night
      oceanM.uniforms.uT.value = t; oceanM.uniforms.uC.value.set(C.position.x, C.position.z); starsD.update(t);
      const fk = val('fall', t, 0); let gl = null; frags.forEach(([h, tr], i) => { const p = fragPos(i, t); h.position.copy(p); const vis = fk > 0.001 && p.y > 0; h.visible = vis; tr.mat.opacity = vis ? 0.7 : 0; if (vis) tr.update(t); if (vis && !gl) gl = p; });
      if (gl) oceanM.uniforms.uGlow.value.set(gl.x, gl.y - 12000, gl.z, 1); else oceanM.uniforms.uGlow.value.w = 0;
    },
    after(t) {
      const m = Math.round(val('trk', t, 0));
      if (m === 1) { // chase the ISS: offset 'coff' relative to the station position
        const o = val('coff', t, [60, 20, 90]), l = val('clook', t, [0, -5, 0]); C.position.set(iss.position.x + o[0], iss.position.y + o[1], iss.position.z + o[2]); C.lookAt(iss.position.x + l[0], iss.position.y + l[1], iss.position.z + l[2]); }
      else if (m === 2) { // inside the cupola
        C0.updateMatrixWorld(true); const p = C0.localToWorld(V3(1.6, -5.4, 2.0)), l = C0.localToWorld(V3(0.0, -2.5, -0.2)); C.position.copy(p); C.lookAt(l); }
      else if (m === 3) { // ocean POV at the water surface
        const p = val('opv', t, [0, 4, 0, 0.2, 60]); C.position.set(p[0], -12000 + p[1], p[2]); C.lookAt(p[0] + Math.sin(p[3]) * 100, -12000 + p[1] + Math.tan(p[4] * 0) + 100 * Math.tan(0.12), p[2] - Math.cos(p[3]) * 100); C.fov = p[4]; C.updateProjectionMatrix(); }
    }
  };
};
