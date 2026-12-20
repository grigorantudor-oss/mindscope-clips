// "What Happens If You Lick a Frozen Pole?" (documentary look). Three sets:
//  A (origin): snowy park at night, sodium lamp, a frosted steel pole, a glass human with a real pink tongue.
//  B (x=60, units ~cm): macro of the tongue tip against the frosted steel: papillae, saliva droplets, heat flow, ice growth, warm water.
//  C (x=120): cut-away block of tongue tissue: surface layer, papillae, muscle; the delicate top layer lights up.
window.SCENE_CFG = { env: 'none', mood: 'docnight', fog: 0x0b1626, fogNear: 6, fogFar: 34, exposure: 1.0 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, tex, dotTex } = K, A = K.anchors, D = window.KIT_DOC(K);
  D.studio(1.0, { top: '#20344f', mid: '#0a1220', bot: '#020306', key: 'rgba(255,190,120,1)', rim: 'rgba(120,200,255,1)' });
  K.hemi.intensity = 0.35; K.key.intensity = 1.1; K.key.color.set(0xbcd4ff); K.rim.intensity = 2.2;
  const sky = (top, hor, low) => tex(256, 1024, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(0.52, hor); g.addColorStop(1, low); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const dome = (r, t, pos) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false })); m.position.copy(pos); m.renderOrder = -10; S.add(m); return m; };

  // ================= SET A: winter park =================
  const A0 = new THREE.Group(); S.add(A0);
  dome(48, sky('#050b18', '#1b3150', '#0c1626'), V3(0, 0, 0));
  const snowN = D.normalMap(256, (u, v) => D.fbm(D.vnoise(3), u * 24, v * 24, 4), 3.0, 6);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80, 1, 1), D.matte(0xdfe9f7, 0.85, { normalMap: snowN, normalScale: new THREE.Vector2(0.6, 0.6) }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; A0.add(ground);
  // snow mounds and distant trees
  for (let i = 0; i < 30; i++) { const a = Math.PI * (1.05 + 0.9 * hash(i + 4)), r = 6 + 18 * hash(i + 9);
    const tr = new THREE.Group(); tr.position.set(Math.cos(a) * r - 3, 0, Math.sin(a) * r - 3); A0.add(tr);
    const hgt = 2.5 + 3.5 * hash(i + 2);
    for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.9 * hgt * 0.3 * (1 - k * 0.22), hgt * 0.45, 10), D.matte(k % 2 ? 0x0f2233 : 0x132a3d, 0.9)); c.position.y = hgt * (0.3 + k * 0.22); tr.add(c);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.9 * hgt * 0.3 * (1 - k * 0.22) * 0.75, hgt * 0.16, 10), D.matte(0xdfeaf8, 0.9)); cap.position.y = hgt * (0.3 + k * 0.22) + hgt * 0.17; tr.add(cap); } }
  for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), D.matte(0xe3edf9, 0.9, { normalMap: snowN })); m.scale.set(1.4 + hash(i) * 2, 0.25 + 0.3 * hash(i + 1), 1.2 + hash(i + 2) * 2);
    const a = hash(i + 11) * 6.283, r = 3 + 9 * hash(i + 13); m.position.set(Math.cos(a) * r, 0, Math.sin(a) * r - 2); m.receiveShadow = true; A0.add(m); }
  // street lamp (warm sodium) with light cone
  const lampX = -1.35, lampZ = -0.9;
  const lpost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 4.2, 16), D.metal(0x1a2230, 0.45)); lpost.position.set(lampX, 2.1, lampZ); A0.add(lpost);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.05, 0.05), D.metal(0x1a2230, 0.45)); arm.position.set(lampX + 0.3, 4.15, lampZ); A0.add(arm);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 0.18, 20), D.metal(0x1a2230, 0.5)); head.position.set(lampX + 0.6, 4.08, lampZ); A0.add(head);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), D.glow(0xffc070, 1)); bulb.position.set(lampX + 0.6, 3.98, lampZ); A0.add(bulb);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xffb060, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })); halo.scale.setScalar(1.6); halo.position.copy(bulb.position); A0.add(halo);
  const lampL = new THREE.SpotLight(0xffb468, 60, 14, 0.75, 0.6, 1.6); lampL.position.copy(bulb.position); lampL.target.position.set(lampX + 0.9, 0, lampZ + 0.9); lampL.castShadow = true; lampL.shadow.mapSize.set(1024, 1024); A0.add(lampL); A0.add(lampL.target);
  const cone = D.beam(4.0, 0.12, 1.5, 0xffc27a, 0.10); cone.position.copy(bulb.position); A0.add(cone);
  for (let i = 0; i < 26; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: [0xffb060, 0xffd090, 0x9fd0ff][i % 3], transparent: true, opacity: 0.55 + 0.4 * hash(i + 3), blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    const a = Math.PI * (0.75 + 0.7 * hash(i + 21)); const r = 14 + 14 * hash(i + 22); sp.position.set(Math.cos(a) * r, 1.2 + 3.5 * hash(i + 23), Math.sin(a) * r - 2); sp.scale.setScalar(0.6 + 1.4 * hash(i + 24)); A0.add(sp); }
  // the frozen steel pole (position fixed after the person is posed)
  const frostT = tex(256, 512, (x, w, h) => { x.clearRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const px = hash(i) * w, py = hash(i + 7) * h, r = 0.5 + 2.2 * hash(i + 3); x.fillStyle = `rgba(235,245,255,${0.15 + 0.6 * hash(i + 5)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); } });
  const pole = new THREE.Group(); A0.add(pole);
  const steel = D.metal(0xdfe6ee, 0.34); const pm = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.4, 40), steel); pm.position.y = 1.2; pm.castShadow = true; pole.add(pm);
  const frost = new THREE.Mesh(new THREE.CylinderGeometry(0.0475, 0.0475, 2.4, 40, 1, true), new THREE.MeshStandardMaterial({ map: frostT, transparent: true, roughness: 1, metalness: 0, depthWrite: false })); frost.position.y = 1.2; pole.add(frost);
  const pfG = new THREE.OctahedronGeometry(0.0026, 0), pfM = new THREE.MeshPhysicalMaterial({ color: 0xf2f8ff, roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.9, emissive: new THREE.Color(0x10202c) });
  const NPF = 2600, poleFrost = new THREE.InstancedMesh(pfG, pfM, NPF); { const mm = new THREE.Matrix4(), qq = new THREE.Quaternion(), ss = new THREE.Vector3();
    for (let i = 0; i < NPF; i++) { const a = hash(i + 401) * 6.283, y = 0.6 + 1.6 * hash(i + 402); qq.setFromEuler(new THREE.Euler(hash(i) * 3, hash(i + 403) * 3, hash(i + 404) * 3)); const k = 0.5 + 0.9 * Math.pow(hash(i + 405), 2); ss.set(k, k * 1.6, k * 0.5);
      mm.compose(V3(Math.cos(a) * 0.0478, y, Math.sin(a) * 0.0478), qq, ss); poleFrost.setMatrixAt(i, mm); } } pole.add(poleFrost);
  const capB = new THREE.Mesh(new THREE.SphereGeometry(0.07, 20, 12), steel); capB.position.y = 2.42; pole.add(capB);
  const melt = new THREE.Mesh(new THREE.CircleGeometry(0.03, 20), new THREE.MeshStandardMaterial({ color: 0x9aa6b4, roughness: 0.05, metalness: 1, transparent: true, opacity: 0 })); pole.add(melt);
  // glass human + real tongue
  const P = D.glassPerson({ glass: { color: 0xb8ecff, fill: 0x1a3c58, alpha: 0.16, rimA: 1.0, power: 1.9 } }); A0.add(P.g);
  const tongueN = D.normalMap(256, (u, v) => { const n = D.vnoise(9); return Math.pow(D.fbm(n, u * 40, v * 40, 3), 2.2); }, 5, 1);
  const flesh = D.wet(0xd97a80, 0.36, { normalMap: tongueN, normalScale: new THREE.Vector2(0.5, 0.5), emissive: new THREE.Color(0x2a0606), clearcoat: 0.8, clearcoatRoughness: 0.2 });
  const tongue = new THREE.Group(); P.head.add(tongue); tongue.position.set(0, -0.17, 0.27);
  const tMesh = new THREE.Mesh(new THREE.SphereGeometry(0.05, 32, 20), flesh); tMesh.scale.set(0.6, 0.24, 0.75); tMesh.position.z = 0.0375; tongue.add(tMesh);
  const lips = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.011, 10, 32), D.wet(0xe0909a, 0.5, { emissive: new THREE.Color(0x3a1418) })); lips.scale.set(1.25, 0.8, 1); lips.position.set(0, -0.17, 0.268); lips.rotation.x = 0.15; P.head.add(lips);
  // breath vapour
  const breath = D.points(70, { size: 0.09, color: 0xdfefff, opacity: 0.0, normal: true, place: (i, t, o) => { const u = (t * 0.9 + hash(i)) % 1; const m = P.head.localToWorld(V3(0, -0.17, 0.32));
    o[0] = m.x + (hash(i + 1) - 0.5) * 0.25 * u + 0.25 * u; o[1] = m.y + 0.12 * u + (hash(i + 2) - 0.5) * 0.1 * u; o[2] = m.z + 0.35 * u; } });
  // falling snow (time can be slowed for the slow-motion beat)
  const snow = D.points(1400, { size: 0.012, color: 0xeaf4ff, opacity: 0.9, place: (i, t, o) => { const T = val('stime', t, t); const sp = 0.35 + 0.35 * hash(i + 3);
    o[0] = (hash(i) - 0.5) * 9 + 0.15 * Math.sin(T * 0.7 + i); o[1] = 5 - ((T * sp + hash(i + 1) * 5) % 5); o[2] = (hash(i + 2) - 0.5) * 9; } });
  // cup of warm water (in the right hand), stream and steam
  const cup = new THREE.Group(); A0.add(cup);
  const cupM = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.1, 28, 1, true), D.wet(0xf2efe8, 0.35, { side: THREE.DoubleSide })); cup.add(cupM);
  const cupB = new THREE.Mesh(new THREE.CircleGeometry(0.035, 24), D.matte(0xf2efe8)); cupB.rotation.x = Math.PI / 2; cupB.position.y = -0.05; cup.add(cupB);
  const waterTop = new THREE.Mesh(new THREE.CircleGeometry(0.042, 24), D.wet(0x9fc8e8, 0.05, { transparent: true, opacity: 0.8 })); waterTop.rotation.x = -Math.PI / 2; waterTop.position.y = 0.035; cup.add(waterTop);
  const streamM = D.wet(0xcfe6ff, 0.04, { transparent: true, opacity: 0.55, emissive: new THREE.Color(0x221208) });
  let streamA = null; const streamG = new THREE.Group(); A0.add(streamG);
  const steamA = D.points(90, { size: 0.08, color: 0xf4f8ff, opacity: 0, normal: true, place: (i, t, o) => { const u = (t * 0.5 + hash(i)) % 1; const p = cup.position; o[0] = p.x + (hash(i + 1) - 0.5) * 0.12 + 0.05 * Math.sin(t + i); o[1] = p.y + 0.06 + 0.4 * u; o[2] = p.z + (hash(i + 2) - 0.5) * 0.12; } });

  // ================= SET B: cut-away of the contact (x = 60): tongue tissue on top, steel below, saliva film between =================
  const B0 = new THREE.Group(); B0.position.set(60, 0, 0); S.add(B0);
  dome(40, sky('#04070d', '#0b1522', '#020305'), V3(60, 0, 0));
  const kB = new THREE.PointLight(0xffc08a, 90, 60, 1.6); kB.position.set(-8, 10, 12); B0.add(kB);
  const rB = new THREE.PointLight(0x58c8ff, 120, 60, 1.6); rB.position.set(12, 5, -8); B0.add(rB);
  const gB = new THREE.PointLight(0xfff0e0, 70, 40, 1.4); gB.position.set(6, 0.6, 13); B0.add(gB); const gB2 = new THREE.PointLight(0xbfe0ff, 60, 30, 1.4); gB2.position.set(-6, 1.2, 9); B0.add(gB2);
  // steel block: brushed, frosted top
  const brushN = D.normalMap(512, (u, v) => 0.5 + 0.15 * Math.sin(v * 900 + 12 * D.fbm(D.vnoise(5), u * 6, v * 300, 2)) + 0.2 * D.fbm(D.vnoise(6), u * 80, v * 4, 2), 1.4, 2);
  const steelT = D.colorMap(512, (u, v) => { const f = D.fbm(D.vnoise(12), u * 14, v * 14, 4); const c = 165 + 55 * f; return [c * 0.93, c * 0.97, c]; }, 2);
  const stTop = D.metal(0xffffff, 0.42, { map: steelT, normalMap: brushN, normalScale: new THREE.Vector2(0.35, 0.35), metalness: 0.7 }), stSide = D.metal(0xc0cad4, 0.45, { metalness: 0.7 });
  const steelB = new THREE.Mesh(new THREE.BoxGeometry(16, 4, 10), [stSide, stSide, stTop, stSide, stSide, stSide]); steelB.position.y = -2; B0.add(steelB);
  const coldT = tex(256, 256, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(120,210,255,1)'); g.addColorStop(1, 'rgba(120,210,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const coldG = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), new THREE.MeshBasicMaterial({ map: coldT, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); coldG.rotation.x = -Math.PI / 2; coldG.position.y = 0.012; B0.add(coldG);
  const fg = new THREE.OctahedronGeometry(0.05, 0); const fmat = new THREE.MeshPhysicalMaterial({ color: 0xe9f5ff, roughness: 0.15, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.85 });
  const NF = 1800, frostI = new THREE.InstancedMesh(fg, fmat, NF); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V3(1, 1, 1);
  for (let i = 0; i < NF; i++) { const p = V3((hash(i + 1) - 0.5) * 15.6, 0.02, (hash(i + 2) - 0.5) * 9.6); if (Math.abs(p.x) < 5.8 && Math.abs(p.z) < 3.4) p.y = -5;
    q.setFromEuler(new THREE.Euler(hash(i) * 3, hash(i + 5) * 3, hash(i + 6) * 3)); const s = 0.5 + 1.5 * Math.pow(hash(i + 8), 2); sc.set(s * 0.6, s * 1.4, s * 0.4); m4.compose(p, q, sc); frostI.setMatrixAt(i, m4); }
  B0.add(frostI);
  // bumpy tongue geometry (used by the real-scale tongue in the park)
  const tg = new THREE.SphereGeometry(1, 160, 110); tg.rotateZ(Math.PI / 2); const tp = tg.attributes.position, nz = D.vnoise(21);
  const col = new Float32Array(tp.count * 3);
  for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), y = tp.getY(i), z = tp.getZ(i);
    const u = Math.atan2(z, y), v = Math.acos(Math.max(-1, Math.min(1, x)));
    const cell = Math.pow(Math.max(0, Math.sin(u * 90) * Math.sin(v * 70)), 6) * 0.03 + Math.pow(D.fbm(nz, u * 20 + 10, v * 20, 3), 3) * 0.05;
    const d = 1 + cell * (0.3 + Math.max(0, y)); tp.setXYZ(i, x * d, y * d, z * d);
    const shade = 0.82 + 0.25 * D.fbm(nz, u * 6, v * 6, 3); col[i * 3] = 0.86 * shade; col[i * 3 + 1] = 0.36 * shade; col[i * 3 + 2] = 0.4 * shade; }
  tg.setAttribute('color', new THREE.BufferAttribute(col, 3)); tg.computeVertexNormals();
  const tgS = tg.clone(); tgS.scale(0.05, 0.05, 0.05); tMesh.geometry = tgS; tMesh.material = flesh; flesh.vertexColors = true; flesh.color.set(0xffffff); flesh.needsUpdate = true;
  // tongue tissue slab (surface facing down), papillae on the underside
  const TB = new THREE.Group(); B0.add(TB);
  const tLayerT = tex(1024, 320, (x, w, h) => { let g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#6f1f26'); g.addColorStop(0.74, '#a8383e'); g.addColorStop(0.75, '#e8c4b8'); g.addColorStop(0.89, '#f0d8cf'); g.addColorStop(0.9, '#e9a8a8'); g.addColorStop(1, '#f3c7c4');
    x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 110; i++) { x.strokeStyle = `rgba(${150 + 60 * hash(i)},40,48,.5)`; x.lineWidth = 2 + 3 * hash(i + 2); x.beginPath(); const y0 = hash(i + 3) * 230; x.moveTo(0, y0); for (let xx = 0; xx <= w; xx += 64) x.lineTo(xx, y0 + Math.sin(xx * 0.01 + i) * 6); x.stroke(); } });
  const tSide = D.wet(0xffffff, 0.45, { map: tLayerT, clearcoat: 0.5 }), tMat = D.wet(0xd9767c, 0.4, { normalMap: tongueN, normalScale: new THREE.Vector2(1, 1), clearcoat: 0.6, emissive: new THREE.Color(0x3a0a08) });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(11, 2.6, 6.4), [tSide, tSide, D.wet(0x9a3038, 0.5), tMat, tSide, tSide]); slab.position.y = 1.3 + 0.18; TB.add(slab);
  const papG = new THREE.SphereGeometry(0.06, 10, 8), papM = D.wet(0xe9a6a6, 0.45); const NPB = 700, papB = new THREE.InstancedMesh(papG, papM, NPB);
  for (let i = 0; i < NPB; i++) { const p = V3((hash(i + 701) - 0.5) * 10.8, 0.16, (hash(i + 703) - 0.5) * 6.2); const s = 0.8 + 0.8 * hash(i + 705); sc.set(s, s * 1.4, s); m4.compose(p, q.identity(), sc); papB.setMatrixAt(i, m4); }
  TB.add(papB);
  // saliva droplets hanging under the tongue (freeze later)
  const dg = new THREE.SphereGeometry(1, 20, 14); const dMat = new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, roughness: 0.02, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.55, envMapIntensity: 2 });
  const ND = 260, drops = new THREE.InstancedMesh(dg, dMat, ND), dropP = [];
  for (let i = 0; i < ND; i++) dropP.push({ p: V3((hash(i + 31) - 0.5) * 10.4, 0.06 + 0.06 * hash(i + 35), (hash(i + 37) - 0.5) * 6.0), r: 0.07 + 0.12 * Math.pow(hash(i + 41), 2) });
  TB.add(drops);
  // ice: plates bridging the gap and frost creeping over the steel
  const ig = new THREE.CylinderGeometry(1, 1, 0.1, 6); const iMat = new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, roughness: 0.08, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.9, emissive: new THREE.Color(0x0a2238) });
  const NI = 1100, ice = new THREE.InstancedMesh(ig, iMat, NI), iceP = [];
  for (let i = 0; i < NI; i++) { const inGap = i % 2 === 0; const x = (hash(i + 51) - 0.5) * (inGap ? 10.8 : 15.4), z = (hash(i + 53) - 0.5) * (inGap ? 6.2 : 9.4);
    const p = V3(x, inGap ? 0.04 + 0.16 * hash(i + 57) : 0.03, z); const d = inGap ? 0.15 + 0.35 * hash(i + 58) : Math.min(1, Math.hypot(x / 7.7, z / 4.7) + 0.1 * hash(i + 58));
    iceP.push({ p, s: inGap ? 0.07 + 0.12 * hash(i + 59) : 0.05 + 0.1 * hash(i + 59), d, rot: inGap ? new THREE.Euler(hash(i) * 3, hash(i + 61) * 3, hash(i + 62) * 3) : new THREE.Euler((hash(i) - 0.5) * 0.5, hash(i + 61) * 3, (hash(i + 62) - 0.5) * 0.5) }); }
  B0.add(ice);
  // heat leaving the tongue into the steel; cold spreading in the steel
  const heat = D.points(600, { size: 0.26, color: 0xff9a48, opacity: 0, parent: B0, place: (i, t, o) => { const u = (t * 0.5 + hash(i)) % 1; o[0] = (hash(i + 3) - 0.5) * 10; o[1] = 2.2 - 5.4 * u; o[2] = (hash(i + 4) - 0.5) * 6; } });
  const cold = D.points(400, { size: 0.2, color: 0x58c8ff, opacity: 0, parent: B0, place: (i, t, o) => { const u = (t * 0.35 + hash(i)) % 1; o[0] = (hash(i + 7) - 0.5) * 15.5; o[1] = -0.1 - 3.6 * u; o[2] = 5.02; } });
  // warm water stream onto the interface, steam, splash
  const wCurve = new THREE.CatmullRomCurve3([V3(-9, 10, 6), V3(-6, 6, 5), V3(-3, 2.4, 4.2), V3(-1.5, 0.3, 3.4), V3(-1, -1.5, 5.3), V3(-0.8, -6, 5.6)]);
  const wTube = new THREE.Mesh(new THREE.TubeGeometry(wCurve, 120, 0.45, 20, false), D.wet(0xd6ecff, 0.02, { transparent: true, opacity: 0.5, emissive: new THREE.Color(0x3a1c0a), side: THREE.DoubleSide })); B0.add(wTube);
  const steamB = D.points(260, { size: 1.4, color: 0xf2f7ff, opacity: 0, normal: true, parent: B0, place: (i, t, o) => { const u = (t * 0.3 + hash(i)) % 1; o[0] = -3 + (hash(i + 1) - 0.5) * 10 + 1.5 * Math.sin(t * 0.8 + i); o[1] = 0 + 10 * u; o[2] = 2 + 4 * hash(i + 2); } });
  const splashB = D.points(200, { size: 0.22, color: 0xe8f4ff, opacity: 0, parent: B0, place: (i, t, o) => { const u = (t * 1.8 + hash(i)) % 1; const a = hash(i + 4) * 6.283; o[0] = -1.4 + Math.cos(a) * 3 * u; o[1] = 0.3 + 2 * u - 4 * u * u; o[2] = 3.6 + Math.sin(a) * 1.5 * u; } });
  const shock = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.0, 64), D.glow(0x8fe0ff, 0)); shock.rotation.x = -Math.PI / 2; shock.position.y = 0.03; B0.add(shock);

  // ================= SET C: tongue tissue block (x = 120) =================
  const C0 = new THREE.Group(); C0.position.set(120, 0, 0); S.add(C0);
  dome(40, sky('#07090f', '#120d14', '#030204'), V3(120, 0, 0));
  const kC = new THREE.PointLight(0xffc8a0, 160, 50, 1.6); kC.position.set(-8, 10, 10); C0.add(kC);
  const rC = new THREE.PointLight(0x58c8ff, 70, 50, 1.6); rC.position.set(10, 5, -8); C0.add(rC);
  const layersT = tex(1024, 320, (x, w, h) => { // side view of the cut: thin surface layer, lamina, muscle with fibres
    let g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f3c7c4'); g.addColorStop(0.1, '#e9a8a8'); g.addColorStop(0.11, '#f0d8cf'); g.addColorStop(0.25, '#e8c4b8'); g.addColorStop(0.26, '#a8383e'); g.addColorStop(1, '#6f1f26');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 120; i++) { x.strokeStyle = `rgba(${150 + 60 * hash(i)},40,48,.5)`; x.lineWidth = 2 + 3 * hash(i + 2); x.beginPath(); const y0 = 90 + hash(i + 3) * 230; x.moveTo(0, y0); for (let xx = 0; xx <= w; xx += 64) x.lineTo(xx, y0 + Math.sin(xx * 0.01 + i) * 6); x.stroke(); }
    for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(255,240,235,.35)'; x.beginPath(); x.ellipse(hash(i + 9) * w, 60 + hash(i + 8) * 18, 6, 3, 0, 0, 7); x.fill(); } });
  const sideM = D.wet(0xffffff, 0.45, { map: layersT, clearcoat: 0.6 });
  const topN = D.normalMap(256, (u, v) => Math.pow(D.fbm(D.vnoise(33), u * 30, v * 30, 3), 2), 6, 2);
  const topM = D.wet(0xe08a8c, 0.35, { normalMap: topN, normalScale: new THREE.Vector2(1, 1) });
  const pinkM = D.wet(0xc0585e, 0.5);
  const block = new THREE.Mesh(new THREE.BoxGeometry(10, 3.2, 6), [pinkM, pinkM, topM, pinkM, sideM, pinkM]); block.position.y = -1.6; C0.add(block);
  const papG2 = new THREE.SphereGeometry(0.045, 10, 8); const papM2 = D.wet(0xf0b4b4, 0.5, { emissive: new THREE.Color(0x2a0c0c), clearcoat: 0.3 }); const NP = 900, paps = new THREE.InstancedMesh(papG2, papM2, NP);
  for (let i = 0; i < NP; i++) { const p = V3((hash(i + 71) - 0.5) * 9.8, 0.14, (hash(i + 73) - 0.5) * 5.8); q.setFromEuler(new THREE.Euler((hash(i) - 0.5) * 0.5, 0, (hash(i + 1) - 0.5) * 0.5)); const s = 0.7 + 0.8 * hash(i + 75); sc.set(s, s * 1.3, s); m4.compose(p, q, sc); paps.setMatrixAt(i, m4); }
  C0.add(paps);
  const hl = new THREE.Mesh(new THREE.BoxGeometry(10.06, 0.36, 6.06), D.glow(0xffb347, 0)); hl.position.y = -0.17; C0.add(hl);
  const stressT = tex(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(255,60,60,1)'; x.lineWidth = 4; x.lineCap = 'round';
    for (let i = 0; i < 14; i++) { x.beginPath(); let px = w * (0.3 + 0.4 * hash(i)), py = h * hash(i + 3); x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (hash(i * 9 + k) - 0.5) * 60; py += 20 + 30 * hash(i * 7 + k); x.lineTo(px, py); } x.stroke(); } });
  const stress = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), new THREE.MeshBasicMaterial({ map: stressT, color: 0xff3030, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  stress.rotation.x = -Math.PI / 2; stress.position.y = 0.02; C0.add(stress);

  // ---------- pose solver: tongue tip touches the pole ----------
  const poseAt = (lean, look) => D.stand(P, { lean, look, hand: [V3(-0.38, 0.72, 0.12), null] });
  P.g.position.set(0, 0, 0); P.g.rotation.y = 0;
  tongue.rotation.set(0.25, 0, 0); poseAt(0.42, 0.25); P.g.updateMatrixWorld(true); tongue.updateMatrixWorld(true);
  const tipW = tongue.localToWorld(V3(0, 0, 0.075)); pole.position.set(tipW.x, 0, tipW.z + 0.045);
  melt.position.set(0, tipW.y, -0.0478); melt.rotation.y = Math.PI;
  const contactW = V3(tipW.x, tipW.y, tipW.z);
  ['tip', 'mouth', 'cup', 'lamp', 'mac'].forEach(k => A[k] = V3());

  return {
    update(t) {
      const lean = val('lean', t, 0.42), look = val('look', t, 0.25), stuck = val('stuck', t, 0), out = val('tout', t, 1), cupK = val('cupk', t, 0);
      const handR = V3(0.4, 0.68, 0.1).lerp(V3(0.1, 1.6, 0.44), cupK);
      D.stand(P, { lean, look, hand: [V3(-0.38, 0.72, 0.12), handR], pole: [V3(-0.6, -0.3, -1), V3(0.9, -0.4, -0.3)] });
      P.g.updateMatrixWorld(true);
      // tongue: out amount, or stretched to the stuck contact point
      tongue.updateMatrixWorld(true); const base = tongue.getWorldPosition(V3());
      if (stuck > 0.01) { const L = base.distanceTo(contactW) / 0.86; tongue.lookAt(contactW); const k = Math.min(1, Math.max(0, L - 0.075) * 8); tMesh.scale.set(0.6 * (1 - 0.3 * k), 0.24 * (1 - 0.2 * k), Math.max(0.15, L / 0.1));
        tMesh.position.z = L / 2; } else { tongue.rotation.set(0.25, 0, 0); tMesh.scale.set(0.6, 0.24, 0.75 * (0.15 + 0.85 * out)); tMesh.position.z = 0.05 * 0.75 * (0.15 + 0.85 * out); }
      flesh.emissive.setRGB(0.16 + 0.5 * val('red', t, 0), 0.02, 0.02);
      breath.mat.opacity = 0.35 * val('breath', t, 0.6);
      // cup + stream
      cup.visible = cupK > 0.01; if (cup.visible) { const hw = P.hand[1].getWorldPosition(V3()); cup.position.copy(hw).add(V3(0, 0.05, 0.02)); cup.rotation.set(0, 0, -1.6 * val('tilt', t, 0)); }
      const pour = val('pour', t, 0); streamG.visible = pour > 0.01;
      if (streamG.visible) { const lip = cup.localToWorld(V3(-0.045, 0.05, 0)); const curve = new THREE.QuadraticBezierCurve3(lip, V3(lip.x - 0.02, lip.y - 0.02, contactW.z), contactW.clone().add(V3(0, 0.01, 0.01)));
        if (streamA) { streamA.geometry.dispose(); streamG.remove(streamA); } streamA = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.006 * pour, 8, false), streamM); streamG.add(streamA); }
      steamA.mat.opacity = 0.28 * cupK; melt.material.opacity = val('meltspot', t, 0) * 0.9;
      // macro set
      const gap = val('gap', t, 0); TB.position.y = gap; TB.rotation.z = 0.01 * Math.sin(t * 1.3);
      const frz = val('frz', t, 0), warm = val('warm', t, 0.2);
      tMat.emissive.setRGB(0.22 * warm + 0.05, 0.05 * warm, 0.03); dMat.color.setRGB(0.91 + 0.06 * frz, 0.96, 1); dMat.roughness = 0.02 + 0.6 * frz; dMat.opacity = 0.5 + 0.4 * frz;
      for (let i = 0; i < ND; i++) { const d = dropP[i]; sc.setScalar(d.r * (1 - 0.15 * frz)); m4.compose(d.p, q.identity(), sc); drops.setMatrixAt(i, m4); } drops.instanceMatrix.needsUpdate = true;
      const ig2 = val('ice', t, 0), mlt = val('melt', t, 0);
      for (let i = 0; i < NI; i++) { const c = iceP[i]; const g2 = D.smooth(c.d * 0.6, c.d * 0.6 + 0.4, ig2) * (1 - D.smooth(c.d * 0.4, c.d * 0.4 + 0.5, mlt)); sc.set(c.s * g2, c.s * g2, c.s * g2); q.setFromEuler(c.rot); m4.compose(c.p, q, sc); ice.setMatrixAt(i, m4); }
      ice.instanceMatrix.needsUpdate = true; ice.visible = ig2 > 0.01;
      heat.mat.opacity = 0.75 * val('heat', t, 0); cold.mat.opacity = 0.6 * val('heat', t, 0);
      const pw = val('wpour', t, 0); wTube.visible = pw > 0.01; wTube.material.opacity = 0.5 * pw;
      steamB.mat.opacity = 0.16 * pw; splashB.mat.opacity = 0.7 * pw;
      coldG.material.opacity = 0.55 * val('coldg', t, 0); const sk = val('shock', t, 0); shock.scale.setScalar(1 + 9 * sk); shock.material.opacity = 0.7 * (1 - sk) * (sk > 0.001 ? 1 : 0);
      // tissue block
      hl.material.opacity = 0.5 * val('hl', t, 0) * (0.75 + 0.25 * Math.sin(t * 6)); stress.material.opacity = val('stress', t, 0) * (0.7 + 0.3 * Math.sin(t * 9));
      // fog per set
      const set = val('set', t, 0); if (set < 0.5) { S.fog.near = 6; S.fog.far = 34; S.fog.color.set(0x0b1626); } else { S.fog.near = 60; S.fog.far = 160; S.fog.color.set(0x05070b); }
      snow.update(t); if (breath.mat.opacity > 0.01) breath.update(t); if (cup.visible) steamA.update(t);
      if (heat.mat.opacity > 0.01) { heat.update(t); cold.update(t); } if (pw > 0.01) { steamB.update(t); splashB.update(t); }
      A.tip.copy(contactW); A.mouth.copy(base); A.lamp.copy(bulb.position);
    }
  };
};
