// Documentary Short 05 "What If Electrons Vanished for 5 Seconds?" (thought experiment). Two sets:
//  A (origin): a modern city street at night: towers with lit windows, LED billboard, wet road with light reflections, street lights,
//     traffic lights, moving cars, a glass person with a phone. Keys switch the city off in a wave and back on.
//  B (x=60): the micro world: skin cell landscape (y=0), a carbon atom with electron cloud + electrons (y=12), a molecular lattice whose
//     bonds break (y=30), bare nuclei repelling / drifting in chaos (y=50).
// Camera ('trk' in after()): 1 on the person's hand holding the phone (key 'hoff' = offset from the hand).
window.SCENE_CFG = { env: 'none', mood: 'docnight', fog: 0x0a0f1c, fogNear: 30, fogFar: 260, exposure: 1.0 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, C, V3, val, hash, tex, dotTex } = K, A = K.anchors, D = window.KIT_DOC(K), PI = Math.PI;
  D.studio(0.9, { top: '#1a2440', mid: '#0a0e1a', bot: '#030406', key: 'rgba(255,190,120,1)', rim: 'rgba(110,200,255,1)' });
  K.hemi.intensity = 0.25; K.key.intensity = 0.5; K.rim.intensity = 0.8; C.far = 2000; C.updateProjectionMatrix();
  const spr = (c, s, op = 0.9) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: c, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); m.scale.setScalar(s); return m; };
  const sets = [];

  // ================= SET A: city at night =================
  const A0 = new THREE.Group(); S.add(A0); sets.push([A0, D.dome(900, D.sky('#02040a', '#1b1a2a', '#3a2418'), V3(0, 0, 0))]);
  const asphN = D.normalMap(256, (u, v) => D.fbm(D.vnoise(5), u * 40, v * 40, 3), 2.5, 8);
  const roadT = tex(256, 1024, (x, w, h) => { x.fillStyle = '#16181c'; x.fillRect(0, 0, w, h); x.fillStyle = '#d8d2c0'; x.fillRect(10, 0, 5, h); x.fillRect(w - 15, 0, 5, h); for (let i = 0; i < 4; i++) x.fillRect(w / 2 - 3, i * h / 4, 6, h / 8); x.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 400; i++) x.fillRect(hash(i) * w, hash(i + 1) * h, 2, 2); });
  roadT.wrapS = roadT.wrapT = THREE.RepeatWrapping; roadT.repeat.set(1, 20);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(12, 400), new THREE.MeshPhysicalMaterial({ map: roadT, normalMap: asphN, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 })); road.rotation.x = -PI / 2; road.position.set(0, 0, -190); A0.add(road);
  const cross = new THREE.Mesh(new THREE.PlaneGeometry(400, 12), new THREE.MeshPhysicalMaterial({ color: 0x17191d, normalMap: asphN, roughness: 0.22, clearcoat: 1 })); cross.rotation.x = -PI / 2; cross.position.set(0, 0.002, -40); A0.add(cross);
  const concT = D.colorMap(256, (u, v) => { const f = D.fbm(D.vnoise(9), u * 20, v * 20, 3), j = (u * 8) % 1 < 0.03 || (v * 8) % 1 < 0.03 ? 0.6 : 1; const c = (70 + 40 * f) * j; return [c, c, c * 1.05]; }, 6);
  [-1, 1].forEach(s => { const sw = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 400), new THREE.MeshStandardMaterial({ map: concT, roughness: 0.7 })); sw.position.set(s * 7.6, 0.08, -190); A0.add(sw); });
  const facade = (seed, kind) => { const lit = [], c = tex(256, 512, (x, w, h) => { x.fillStyle = kind ? '#1a2230' : '#2a2a2e'; x.fillRect(0, 0, w, h);
      for (let fl = 0; fl < 8; fl++) for (let b = 0; b < 4; b++) { const X = b * 64 + 6, Y = fl * 64 + 8, on = hash(seed * 31 + fl * 7 + b) < 0.55; lit.push([X, Y, on, hash(seed * 13 + fl * 5 + b)]);
        x.fillStyle = kind ? '#22324a' : '#16181c'; x.fillRect(X, Y, 52, 46); x.fillStyle = kind ? 'rgba(140,170,210,.25)' : 'rgba(200,200,200,.08)'; x.fillRect(X, Y, 52, 4); }
      x.fillStyle = kind ? 'rgba(120,160,220,.35)' : '#3a3a40'; for (let fl = 0; fl < 8; fl++) x.fillRect(0, fl * 64, w, 6); });
    const e = tex(256, 512, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); for (const [X, Y, on, r] of lit) if (on) { x.fillStyle = r < 0.6 ? '#ffc880' : (r < 0.85 ? '#cfe2ff' : '#ffe6b0'); x.globalAlpha = 0.6 + 0.4 * r; x.fillRect(X + 2, Y + 2, 48, 42); } x.globalAlpha = 1; });
    return [c, e]; };
  const FAC = [facade(1, 1), facade(2, 0), facade(3, 1), facade(4, 0)];
  const blds = []; [-1, 1].forEach(s => { let z = 12; let i = 0; while (z > -330) { const d = 12 + 14 * hash(i * 3 + (s + 2) * 50), w = 12 + 12 * hash(i * 5 + s * 7 + 99), h = 18 + 95 * Math.pow(hash(i * 7 + s * 11 + 7), 1.4) + (Math.abs(z + 40) < 10 ? -100 : 0);
      if (Math.abs(z - d / 2 + 40) > 9) { const [fc, fe] = FAC[(i + (s > 0 ? 1 : 0)) % 4], mc = fc.clone(), me = fe.clone(); [mc, me].forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(Math.max(1, Math.round(d / 12)), Math.max(1, Math.round(h / 24))); t.needsUpdate = true; });
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, Math.max(8, h), d), new THREE.MeshStandardMaterial({ map: mc, emissive: new THREE.Color(0xffffff), emissiveMap: me, emissiveIntensity: 1.0, roughness: 0.5, metalness: 0.2 }));
        m.position.set(s * (9.2 + w / 2), Math.max(8, h) / 2, z - d / 2); A0.add(m); blds.push([m, Math.hypot(m.position.x, m.position.z)]); }
      z -= d + 0.8; i++; } });
  // LED billboard
  const bbC = document.createElement('canvas'); bbC.width = 512; bbC.height = 288; const bbX = bbC.getContext('2d'), bbT = new THREE.CanvasTexture(bbC);
  const bb = new THREE.Mesh(new THREE.PlaneGeometry(14, 7.9), new THREE.MeshBasicMaterial({ map: bbT, toneMapped: false })); bb.position.set(9.15, 13, -22); bb.rotation.y = -PI / 2; A0.add(bb); const bbL = new THREE.PointLight(0x7a8cff, 30, 30, 1.6); bbL.position.set(5, 12, -22); A0.add(bbL);
  // street lights, wet reflections
  const lamps = [], poleM = D.metal(0x3a3e44, 0.4);
  for (const s of [-1, 1]) for (let i = 0; i < 10; i++) { const z = 4 - i * 22 - (s > 0 ? 11 : 0), x = s * 6.6; const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 7, 10), poleM); p.position.set(x, 3.5, z); A0.add(p);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.08), poleM); arm.position.set(x - s * 0.7, 6.95, z); A0.add(arm);
    const g = spr(0xffc070, 2.2, 0.9); g.position.set(x - s * 1.4, 6.85, z); A0.add(g); const r = spr(0xffa040, 1, 0.35); r.scale.set(1.2, 9, 1); r.position.set(x - s * 1.8, 0.05, z + 3.5); r.material.depthTest = true; A0.add(r);
    let L = null; if (i < 3) { L = new THREE.PointLight(0xffb060, 18, 26, 1.6); L.position.copy(g.position); A0.add(L); } lamps.push([g, r, L, Math.hypot(x, z)]); }
  // traffic lights at the crossing
  const tls = []; [[-6.6, -33.5], [6.6, -46.5]].forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 4.4, 10), poleM); p.position.set(x, 2.2, z); A0.add(p);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.2, 0.35), D.matte(0x15171a, 0.6)); box.position.set(x, 4.6, z); A0.add(box);
    const L3 = [0xff2a20, 0xffb020, 0x30ff70].map((c, k) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 10), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); b.position.set(x, 4.95 - k * 0.36, z + 0.19); A0.add(b); const g = spr(c, 1.4, 0.8); g.position.copy(b.position); g.position.z += 0.05; A0.add(g); return [b, g, new THREE.Color(c)]; }); tls.push(L3); });
  // cars
  const rbox = (w, h, d, r) => { const g = new THREE.BoxGeometry(w, h, d, 6, 6, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)), c = V3(Math.max(-w / 2 + r, Math.min(w / 2 - r, v.x)), Math.max(-h / 2 + r, Math.min(h / 2 - r, v.y)), Math.max(-d / 2 + r, Math.min(d / 2 - r, v.z))), dv = v.clone().sub(c); if (dv.length() > 1e-6) dv.setLength(r); v.copy(c).add(dv); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
  const carBodyG = rbox(1.9, 0.75, 4.4, 0.25), cabG = rbox(1.6, 0.6, 2.3, 0.22), glassC = new THREE.MeshPhysicalMaterial({ color: 0x0a0e14, roughness: 0.05, clearcoat: 1, metalness: 0.3 });
  const cars = []; [[-4.5, 1], [-1.6, 1], [1.6, -1], [4.5, -1]].forEach(([x, dir], li) => { for (let k = 0; k < 4; k++) { const g = new THREE.Group(); A0.add(g); const col = [0xb0b4ba, 0x1a1c22, 0x8a1218, 0x1c2c5a, 0xe8e8ea][(li * 4 + k) % 5];
    const body = new THREE.Mesh(carBodyG, new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.25, clearcoat: 1, metalness: 0.6 })); body.position.y = 0.6; g.add(body); const cab = new THREE.Mesh(cabG, glassC); cab.position.set(0, 1.15, -0.2 * dir); g.add(cab);
    const hl = [-0.62, 0.62].map(dx => { const h = spr(0xf2f6ff, 1.1, 0.95); h.position.set(dx, 0.62, 2.22 * dir); g.add(h); return h; }), tl = [-0.68, 0.68].map(dx => { const r = spr(0xff2020, 0.6, 0.9); r.position.set(dx, 0.7, -2.22 * dir); g.add(r); return r; });
    const beam = spr(0xdfe8ff, 1, 0.18); beam.scale.set(2.5, 0.6, 1); beam.position.set(0, 0.05, 5 * dir); g.add(beam);
    if (dir < 0) g.rotation.y = 0; g.userData = { x, dir, z0: -10 - 160 * hash(li * 7 + k) - k * 30, v: 9 + 5 * hash(li + k * 3), hl, tl, beam }; cars.push(g); } });
  // the glass person with a phone
  const P = D.glassPerson({ noEars: true, noNose: true, glass: { color: 0xbfe0ff, fill: 0x0a1626, alpha: 0.1, rimA: 0.85, power: 2.0 } }); A0.add(P.g); P.g.scale.setScalar(0.9); P.g.position.set(5.6, 0.16, 1.4); P.g.rotation.y = -PI / 2 + 0.3;
  [-1, 1].forEach(s => { const e = D.eye(0.045, 32); e.position.set(s * 0.12, 0.03, 0.283); e.rotation.x = 0.45; P.head.add(e); });
  const phC = document.createElement('canvas'); phC.width = 128; phC.height = 256; const phX = phC.getContext('2d'), phT = new THREE.CanvasTexture(phC);
  const phone = new THREE.Group(); A0.add(phone); phone.add(new THREE.Mesh(rbox(0.076, 0.158, 0.008, 0.003), D.metal(0x1a1c20, 0.3)));
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.148), new THREE.MeshBasicMaterial({ map: phT, toneMapped: false })); scr.position.z = 0.0045; phone.add(scr); const phG = spr(0x8ab0ff, 0.5, 0.35); phG.position.z = 0.03; phone.add(phG);
  const dust = D.points(700, { size: 0.03, color: 0x9fd8ff, opacity: 0, place: (i, t, o) => { const k = val('dis', t, 0), a = hash(i) * 6.283, h = hash(i + 1); const r = 0.25 + 2.5 * k * hash(i + 2), x0 = i % 3 === 2 ? (hash(i + 3) - 0.5) * 10 : 5.6, z0 = i % 3 === 2 ? 1.4 + (hash(i + 4) - 0.5) * 10 : 1.4;
    o[0] = x0 + Math.cos(a) * r * (i % 3 === 2 ? 0.2 : 1); o[1] = (i % 3 === 2 ? 0.05 + 2.2 * k * hash(i + 5) : 0.2 + 1.6 * h + 1.5 * k * hash(i + 6)); o[2] = z0 + Math.sin(a) * r * (i % 3 === 2 ? 0.2 : 1); } });
  const nearL = new THREE.PointLight(0xffd0a0, 6, 10, 1.6); nearL.position.set(6.5, 3, 3); A0.add(nearL);

  // ================= SET B: the micro world =================
  const B0 = new THREE.Group(); B0.position.set(60, 0, 0); S.add(B0); sets.push([B0, D.dome(300, D.sky('#020410', '#060a1c', '#010207'), V3(60, 30, 0))]);
  const kB = new THREE.PointLight(0xffe2d0, 120, 80, 1.4); kB.position.set(-8, 40, 14); B0.add(kB); const rB = new THREE.PointLight(0x5ab8ff, 140, 80, 1.4); rB.position.set(8, 30, -10); B0.add(rB);
  const kB2 = new THREE.PointLight(0xffe2d0, 60, 30, 1.4); kB2.position.set(-4, 6, 8); B0.add(kB2);
  // skin cells landscape
  const skG = new THREE.PlaneGeometry(40, 40, 200, 200); skG.rotateX(-PI / 2); { const p = skG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), n = D.fbm3(x * 0.35, 0, z * 0.35, 3), cell = Math.pow(1 - Math.abs(2 * D.noise3(x * 0.9, 1.3, z * 0.9) - 1), 3); p.setY(i, 1.2 * n + 0.35 * cell); } skG.computeVertexNormals(); }
  const skT = D.colorMap(512, (u, v) => { const n = D.vnoise(33), c = Math.pow(1 - Math.abs(2 * n(u * 36, v * 36) - 1), 4), f = D.fbm(D.vnoise(34), u * 8, v * 8, 3); return [215 - 50 * c + 20 * f, 160 - 55 * c + 10 * f, 150 - 50 * c]; }, 1);
  const skin = new THREE.Mesh(skG, D.wet(0xffffff, 0.5, { map: skT, clearcoat: 0.4 })); B0.add(skin);
  // the carbon atom (not to scale)
  const ATOM = V3(0, 18, 0), atom = new THREE.Group(); atom.position.copy(ATOM); B0.add(atom);
  const protM = new THREE.MeshPhysicalMaterial({ color: 0xff4a3a, roughness: 0.3, clearcoat: 1, emissive: new THREE.Color(0x400804) }), neutM = new THREE.MeshPhysicalMaterial({ color: 0xa8b0bc, roughness: 0.3, clearcoat: 1 });
  const nuc = new THREE.Group(); atom.add(nuc); for (let i = 0; i < 12; i++) { const ph = Math.acos(1 - 2 * (i + 0.5) / 12), th = i * 2.4, r = 0.17; const b = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 18), i % 2 ? protM : neutM); b.position.set(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)); nuc.add(b); }
  const nucGlow = spr(0xff6040, 1.6, 0.0); atom.add(nucGlow);
  const cloud = D.points(2600, { size: 0.05, color: 0x58c8ff, opacity: 0.6, parent: atom, place: (i, t, o) => { const e = val('eon', t, 1); const vis = hash(i + 9) < e; const g = () => (hash(i * 3 + 1) + hash(i * 3 + 2) + hash(i * 3 + 3) - 1.5); let x, y, z;
    if (i < 500) { x = g() * 0.55; y = g() * 0.55; z = g() * 0.55; } else if (i < 1100) { const a = hash(i) * 6.283, b = Math.acos(2 * hash(i + 1) - 1), r = 1.45 + 0.25 * g(); x = r * Math.sin(b) * Math.cos(a); y = r * Math.cos(b); z = r * Math.sin(b) * Math.sin(a); }
    else { const ax = (i % 3), s = hash(i + 4) < 0.5 ? -1 : 1, d = s * (1.4 + 0.55 * g()), w = 0.45 * g(), w2 = 0.45 * g(); x = ax === 0 ? d : w; y = ax === 1 ? d : (ax === 0 ? w : w2); z = ax === 2 ? d : w2; }
    const sc = vis ? 1 : 0, out = vis ? 1 : 1 + 6 * (1 - e) * hash(i + 5); o[0] = x * out * (vis ? 1 : 0.0001 + 1) + Math.sin(t * 1.5 + i) * 0.02; o[1] = y * out; o[2] = z * out; if (!vis) { o[0] = 9999; } } });
  const elecs = []; for (let i = 0; i < 6; i++) { const s = spr(0xbfeaff, 0.32, 1); atom.add(s); const tr = D.points(40, { size: 0.06, color: 0x7fd4ff, opacity: 0.6, parent: atom, place: (j, t, o) => { const r = i < 2 ? 0.55 : 1.45, a = t * (i < 2 ? 3 : 1.6) * (i % 2 ? 1 : -1) + i * 1.3 - j * 0.03, tilt = i * 0.9; o[0] = r * Math.cos(a); o[1] = r * Math.sin(a) * Math.cos(tilt); o[2] = r * Math.sin(a) * Math.sin(tilt); } }); elecs.push([s, tr, i]); }
  // molecular lattice (y = 30)
  const LAT = V3(0, 30, 0), lat = new THREE.Group(); lat.position.copy(LAT); B0.add(lat); const latA = [], latB = [];
  const elC = { C: [0x8c929c, 0.3], O: [0xff4136, 0.3], N: [0x4a78ff, 0.3], H: [0xf0f0f0, 0.18] }, aMats = {}; Object.keys(elC).forEach(e => aMats[e] = D.wet(elC[e][0], 0.25, { emissive: new THREE.Color(elC[e][0]).multiplyScalar(0.08) }));
  const addA = (e, p) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), aMats[e]); m.scale.setScalar(elC[e][1]); m.position.copy(p); m.userData = { p0: p.clone(), dir: V3(hash(latA.length * 3 + 1) - 0.5, hash(latA.length * 3 + 2) - 0.5, hash(latA.length * 3 + 3) - 0.5).normalize() }; lat.add(m); latA.push(m); return latA.length - 1; };
  for (let r = 0; r < 7; r++) { const c = V3((r % 3 - 1) * 3.4 + (hash(r) - 0.5), (Math.floor(r / 3) - 1) * 3.0 + (hash(r + 9) - 0.5), (hash(r + 20) - 0.5) * 3); const ids = [];
    for (let k = 0; k < 6; k++) { const a = k * PI / 3 + r; ids.push(addA(k === 0 && r % 2 ? 'N' : 'C', c.clone().add(V3(Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0).applyAxisAngle(V3(1, 0, 0), r * 0.7)))); }
    for (let k = 0; k < 6; k++) latB.push([ids[k], ids[(k + 1) % 6]]);
    for (let k = 0; k < 6; k += 2) { const p = latA[ids[k]].position.clone(), d = p.clone().sub(c).normalize(); const o = addA(k === 2 ? 'O' : 'H', p.clone().addScaledVector(d, k === 2 ? 1.0 : 0.8)); latB.push([ids[k], o]); } }
  for (let r = 0; r < 6; r++) latB.push([r * 9 + 3, (r + 1) * 9]);
  const bondG = new THREE.CylinderGeometry(0.07, 0.07, 1, 10), bondM = new THREE.MeshPhysicalMaterial({ color: 0xd8dce4, roughness: 0.3, clearcoat: 1, emissive: new THREE.Color(0x0a2a40) });
  const bonds = latB.map(([i, j], k) => { const m = new THREE.Mesh(bondG, bondM); lat.add(m); const gl = spr(0x5ac8ff, 0.9, 0.5); lat.add(gl); return { m, gl, i, j, k }; });
  // bare nuclei / chaos (y = 50)
  const CH = V3(0, 50, 0), chaos = new THREE.Group(); chaos.position.copy(CH); B0.add(chaos); const nucs = [];
  for (let i = 0; i < 26; i++) { const g = new THREE.Group(); for (let k = 0; k < 5; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), k % 2 ? protM : neutM); b.position.set((hash(i * 9 + k) - 0.5) * 0.25, (hash(i * 9 + k + 1) - 0.5) * 0.25, (hash(i * 9 + k + 2) - 0.5) * 0.25); g.add(b); }
    const gl = spr(0xff5030, 1.4, 0.7); g.add(gl); const p0 = V3((i % 6 - 2.5) * 1.3, (Math.floor(i / 6) - 2) * 1.3, (hash(i + 70) - 0.5) * 1.5), dir = p0.clone().add(V3(hash(i + 71) - 0.5, hash(i + 72) - 0.5, hash(i + 73) - 0.5)).normalize();
    const ec = spr(0x58c8ff, 2.2, 0); g.add(ec); g.userData = { p0, dir, gl, ec, sp: 0.7 + 0.6 * hash(i + 74) }; chaos.add(g); nucs.push(g); }
  const trails = D.points(900, { size: 0.06, color: 0xff7050, opacity: 0, parent: chaos, place: (i, t, o) => { const n = nucs[i % nucs.length].userData, k = val('boom', t, 0) * (1 - (Math.floor(i / nucs.length) / 35) * 0.6); const p = n.p0.clone().addScaledVector(n.dir, k * 3.4 * n.sp); o[0] = p.x; o[1] = p.y; o[2] = p.z; } });
  const dustB = D.points(400, { size: 0.08, color: 0x8ab8ff, opacity: 0.35, parent: B0, place: (i, t, o) => { o[0] = (hash(i) - 0.5) * 40; o[1] = 5 + 55 * hash(i + 1) + 0.2 * Math.sin(t * 0.3 + i); o[2] = (hash(i + 2) - 0.5) * 30 - 6; } });

  ['hand', 'atom', 'cd'].forEach(k => A[k] = V3());
  const tmp = V3(), tmp2 = V3();
  return {
    update(t) {
      const si = Math.round(val('set', t, 0)); sets.forEach(([g, d], i) => { g.visible = d.visible = i === si; });
      if (si === 0) { S.fog.near = 30; S.fog.far = 260; S.fog.color.setHex(0x0a0f1c); } else { S.fog.near = 60; S.fog.far = 400; S.fog.color.setHex(0x020410); }
      // ---------- city: power (1 on, 0 off), wave from the camera outward ----------
      const pw = val('power', t, 1), wave = val('pwave', t, 0), flick = val('flick', t, 0);
      const pow = d => { const lv = wave > 0 ? Math.max(0, Math.min(1, 1 - (wave * 160 - d) / 12)) : pw; const f = flick > 0 ? (hash(Math.floor(t * 14) * 7.3 + d) < flick ? 0.15 : 1) : 1; return lv * f; };
      blds.forEach(([m, d]) => { m.material.emissiveIntensity = 1.0 * pow(d); });
      lamps.forEach(([g, r, L, d]) => { const v = pow(d); g.material.opacity = 0.9 * v; r.material.opacity = 0.35 * v; if (L) L.intensity = 18 * v; });
      const vb = pow(22); bb.material.color.setScalar(0.55 * vb); bbL.intensity = 30 * vb;
      bbX.fillStyle = `hsl(${(t * 40) % 360},70%,45%)`; bbX.fillRect(0, 0, 512, 288); bbX.fillStyle = `hsl(${(t * 40 + 160) % 360},80%,60%)`; bbX.beginPath(); bbX.arc(256 + 160 * Math.sin(t * 1.3), 144, 90, 0, 7); bbX.fill(); bbX.fillStyle = 'rgba(255,255,255,.9)'; bbX.font = '900 64px Rubik, sans-serif'; bbX.textAlign = 'center'; bbX.fillText('NOVA', 256, 168); bbT.needsUpdate = true;
      const vt = pow(40); tls.forEach(L3 => L3.forEach(([b, g, c], k) => { const on = k === 2 ? 1 : 0.05; b.material.color.copy(c).multiplyScalar(on * vt + 0.04); g.material.opacity = 0.8 * on * vt; }));
      const tf = val('carstop', t, 99);
      cars.forEach(g => { const u = g.userData, tt = Math.min(t, tf), z = u.z0 + u.dir * u.v * tt + (t > tf ? u.dir * u.v * 0.9 * (1 - Math.exp(-(t - tf) / 0.9)) : 0); g.position.set(u.x, 0, ((z + 330) % 340 + 340) % 340 - 330); const v = pow(Math.abs(g.position.z));
        u.hl.forEach(h => h.material.opacity = 0.95 * v); u.tl.forEach(r => r.material.opacity = 0.9 * (0.4 + 0.6 * v) * v); u.beam.material.opacity = 0.18 * v; });
      nearL.intensity = 6 * pow(5);
      // person + phone
      D.stand(P, { lean: 0.05, look: 0.45, hand: [V3(-0.42, 0.66, 0.08), V3(0.05, 1.12, 0.42)], pole: [null, V3(0.8, -0.5, -0.3)] });
      P.g.updateMatrixWorld(true); phone.position.copy(P.g.localToWorld(V3(0.03, 1.2, 0.5))); phone.quaternion.copy(P.g.quaternion); phone.rotateX(-0.95);
      const ph = val('phon', t, 1); phX.fillStyle = '#0d1420'; phX.fillRect(0, 0, 128, 256); if (ph > 0.05) { phX.fillStyle = '#2a6cff'; phX.fillRect(0, 0, 128, 30); for (let i = 0; i < 6; i++) { phX.fillStyle = i % 2 ? '#2d3a52' : '#3a7aff'; phX.fillRect(i % 2 ? 10 : 40, 44 + i * 34, 78, 24); } }
      scr.material.color.setScalar(ph); phT.needsUpdate = true; phG.material.opacity = 0.35 * ph;
      dust.mat.opacity = 0.8 * Math.min(1, val('dis', t, 0) * 3); if (dust.mat.opacity > 0.01) dust.update(t);
      A.hand.copy(phone.position);
      // ---------- micro ----------
      const eon = val('eon', t, 1); cloud.mat.opacity = 0.6 * Math.max(0.0, eon); cloud.update(t); nucGlow.material.opacity = 0.9 * (1 - eon); nucGlow.scale.setScalar(1.4 + 0.3 * Math.sin(t * 6) * (1 - eon));
      elecs.forEach(([s, tr, i]) => { const r = i < 2 ? 0.55 : 1.45, a = t * (i < 2 ? 3 : 1.6) * (i % 2 ? 1 : -1) + i * 1.3, tilt = i * 0.9, vis = eon > (i + 0.5) / 6;
        s.position.set(r * Math.cos(a), r * Math.sin(a) * Math.cos(tilt), r * Math.sin(a) * Math.sin(tilt)); s.material.opacity = vis ? 1 : 0; tr.mat.opacity = vis ? 0.5 : 0; tr.update(t); });
      atom.rotation.set(0.2 * Math.sin(t * 0.3), t * 0.25, 0); nuc.rotation.set(t * 0.4, t * 0.3, 0);
      const brk = val('brk', t, 0), apart = val('apart', t, 0), le = val('leon', t, 1);
      latA.forEach((m, i) => { m.position.copy(m.userData.p0).addScaledVector(m.userData.dir, apart * (2 + 3 * hash(i + 300))); m.position.x += 0.05 * Math.sin(t * 2 + i) * (1 + 3 * apart); });
      bonds.forEach(b => { const a = latA[b.i].position, c = latA[b.j].position, d = tmp.copy(c).sub(a), L = d.length(), on = hash(b.k + 400) > brk; b.m.visible = on && L < 2.2; if (b.m.visible) { b.m.position.copy(a).add(c).multiplyScalar(0.5); b.m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); b.m.scale.set(1, L, 1); }
        b.gl.position.copy(a).add(c).multiplyScalar(0.5); b.gl.material.opacity = (on ? 0.45 : 0) * le * (0.8 + 0.2 * Math.sin(t * 5 + b.k)); });
      lat.rotation.set(0.15 * Math.sin(t * 0.2), t * 0.12, 0);
      const boom = val('boom', t, 0), drift = val('drift', t, 0), ret = val('ret', t, 0);
      nucs.forEach((g, i) => { const u = g.userData; g.position.copy(u.p0).addScaledVector(u.dir, boom * 3.4 * u.sp); g.position.x += drift * 1.2 * Math.sin(t * 0.8 * u.sp + i); g.position.y += drift * 1.2 * Math.cos(t * 0.7 * u.sp + i * 2); g.rotation.set(t + i, t * 0.7, 0);
        u.gl.material.opacity = 0.75 * (1 - ret * 0.6); u.ec.material.opacity = 0.55 * ret * (0.6 + 0.4 * Math.sin(t * 9 + i)) * (hash(i + 80) < 0.7 ? 1 : 0.3); });
      trails.mat.opacity = 0.5 * Math.min(1, boom * 4) * (1 - drift); if (trails.mat.opacity > 0.01) trails.update(t); dustB.update(t);
      A.atom.copy(ATOM).add(B0.position);
    },
    after(t) {
      const m = Math.round(val('trk', t, 0));
      if (m === 1) { const o = val('hoff', t, [0.8, 0.3, 1.0]), h = A.hand; C.position.set(h.x + o[0], h.y + o[1], h.z + o[2]); C.lookAt(h.x, h.y, h.z); }
    }
  };
};
