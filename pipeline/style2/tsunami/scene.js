// "What If a Tsunami Hit Every Coast at Once?" Three sets: (0) a big tabletop globe between Leo & Ava whose coastlines
// light up, with the dinosaur-asteroid tsunami ring spreading over it; (1) the hosts in a little sailboat on the open
// ocean while a long, low swell passes under and a jet flies over; (2) a coast town with a 10-story building, a
// lighthouse and a hill: the wave piles up next to the building, later the sea pulls far back (fish on the sand) while
// the hosts stand on the high ground. Loop returns to the globe.
window.SCENE_CFG = { env: 'none', mood: 'sunny', fog: 0xcfeaf5, fogNear: 18, fogFar: 60, exposure: 1.05 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, dotTex, tex } = K, A = K.anchors;
  const sets = [0, 1, 2].map(() => { const g = new THREE.Group(); g.visible = false; S.add(g); return g; });
  // ================= 0: globe studio =================
  const G0 = sets[0];
  const floor0 = new THREE.Mesh(new THREE.CircleGeometry(6, 48), clay(0xe8f4f2, 0.9)); floor0.rotation.x = -Math.PI / 2; floor0.receiveShadow = true; G0.add(floor0);
  const blobs = []; for (let i = 0; i < 26; i++) blobs.push([hash(i + 3), 0.18 + 0.64 * hash(i + 5), 40 + 110 * hash(i + 7), 26 + 60 * hash(i + 9), hash(i + 11) * 3]);
  const yuc = [0.255, 0.38];  // where the asteroid hits (u, v on the texture)
  const landT = tex(1024, 512, (x, w, h) => { x.fillStyle = '#1f78c8'; x.fillRect(0, 0, w, h);
    blobs.forEach(([u, v, a, b, r], i) => { x.fillStyle = i % 5 ? '#4fae5a' : '#d8b878'; x.beginPath(); x.ellipse(u * w, v * h, a, b, r, 0, 7); x.fill(); });
    x.fillStyle = '#4fae5a'; x.beginPath(); x.ellipse(yuc[0] * w - 40, yuc[1] * h - 60, 70, 60, 0.3, 0, 7); x.fill(); });
  const coastT = tex(1024, 512, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.strokeStyle = '#ffffff'; x.lineWidth = 12;
    blobs.forEach(([u, v, a, b, r]) => { x.beginPath(); x.ellipse(u * w, v * h, a, b, r, 0, 7); x.stroke(); });
    x.beginPath(); x.ellipse(yuc[0] * w - 40, yuc[1] * h - 60, 70, 60, 0.3, 0, 7); x.stroke(); });
  const globeM = new THREE.MeshStandardMaterial({ map: landT, roughness: 0.55, emissiveMap: coastT, emissive: new THREE.Color(0x9ff0ff), emissiveIntensity: 0 });
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.85, 64, 48), globeM); const gpiv = new THREE.Group(); gpiv.position.set(0, 1.55, -0.35); gpiv.add(globe); G0.add(gpiv);
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 12), clay(0xc8a04a, 0.35, { metalness: 0.4 })); stand.position.set(0, 0.35, -0.35); G0.add(stand);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 0.12, 32), clay(0x2b2140, 0.5)); base.position.set(0, 0.06, -0.35); G0.add(base);
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.025, 8, 64, Math.PI), clay(0xc8a04a, 0.35, { metalness: 0.4 })); arc.position.set(0, 1.55, -0.35); arc.rotation.z = Math.PI / 2; G0.add(arc);
  // impact ring on the sphere (a circle of growing angular radius around the impact normal)
  const ringM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, toneMapped: false });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.045, 8, 96), ringM); globe.add(ring);
  const ph = yuc[0] * Math.PI * 2, thv = yuc[1] * Math.PI;
  const nrm = V3(-Math.cos(ph) * Math.sin(thv), Math.cos(thv), Math.sin(ph) * Math.sin(thv)).normalize();   // SphereGeometry UV mapping
  const imp = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffb040, toneMapped: false })); imp.position.copy(nrm.clone().multiplyScalar(0.86)); globe.add(imp);
  // 10 people: 4 by the coast
  const people = new THREE.Group(); people.position.set(0, 0.0, 0.9); G0.add(people);
  for (let i = 0; i < 10; i++) { const p = new THREE.Group(); const col = i < 4 ? 0x1fa3d8 : 0xb8b0c8;
    const bd = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.14, 6, 10), clay(col, 0.5)); bd.position.y = 0.16; p.add(bd);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), clay(col, 0.5)); hd.position.y = 0.34; p.add(hd);
    p.position.set(-0.9 + i * 0.2, 0, 0); people.add(p); }
  // ================= 1: open ocean + sailboat + jet =================
  const G1 = sets[1];
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(60, 60, 90, 90), new THREE.MeshStandardMaterial({ color: 0x1f6fa8, roughness: 0.2, metalness: 0.1 })); sea.rotation.x = -Math.PI / 2; G1.add(sea);
  const boat = new THREE.Group(); G1.add(boat);
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.55, 0.5, 24, 1, false, 0, Math.PI), clay(0xffffff, 0.5)); hull.rotation.set(Math.PI, 0, Math.PI / 2); hull.scale.set(1, 1, 2.1); hull.position.y = 0.2; boat.add(hull);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 1.0), clay(0xc8925a, 0.8)); deck.position.y = 0.22; boat.add(deck);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.07, 1.12), clay(0xe8352e, 0.5)); stripe.position.y = 0.12; boat.add(stripe);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.4, 8), clay(0x8a5a3a)); mast.position.set(-0.55, 1.4, -0.3); boat.add(mast);
  const sailG = new THREE.BufferGeometry().setFromPoints([V3(-0.53, 0.5, -0.3), V3(-0.53, 2.55, -0.3), V3(0.6, 0.5, -0.3)]); sailG.computeVertexNormals();
  const sail = new THREE.Mesh(sailG, clay(0xfff6e8, 0.7, { side: THREE.DoubleSide })); boat.add(sail);
  const jet = new THREE.Group(); G1.add(jet); const wh = clay(0xf4f4f8, 0.4);
  { const fus = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 3.8, 8, 20), wh); fus.rotation.z = Math.PI / 2; jet.add(fus);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 5.2), wh); wing.position.set(0.1, -0.1, 0); jet.add(wing);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.9, 0.08), clay(0x1fa3a3, 0.4)); tl.position.set(-2.05, 0.5, 0); jet.add(tl);
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 1.8), wh); st.position.set(-2.05, 0.1, 0); jet.add(st); }
  jet.scale.setScalar(0.9);
  // ================= 2: coast town =================
  const G2 = sets[2];
  const sand = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), clay(0xe8d4a0, 0.95)); sand.rotation.x = -Math.PI / 2; sand.position.set(0, -0.6, 6); sand.receiveShadow = true; G2.add(sand);
  const shoreG = new THREE.BoxGeometry(60, 1.2, 14); const land2 = new THREE.Mesh(shoreG, clay(0x9fd88a, 0.95)); land2.position.set(0, -0.6, -8); land2.receiveShadow = true; G2.add(land2);
  const sea2 = new THREE.Mesh(new THREE.PlaneGeometry(60, 40, 60, 40), new THREE.MeshStandardMaterial({ color: 0x2f8fc8, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.92 })); sea2.rotation.x = -Math.PI / 2; G2.add(sea2);
  const bt = tex(256, 512, (x, w, h) => { x.fillStyle = '#ffe2b8'; x.fillRect(0, 0, w, h); x.fillStyle = '#4f9fc8'; for (let r = 0; r < 10; r++) for (let c = 0; c < 4; c++) x.fillRect(16 + c * 60, 14 + r * 50, 34, 28); });
  const tall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.2, 1.0), [clay(0xffd8a8), clay(0xffd8a8), clay(0xe8b080), clay(0xffd8a8), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.8 }), clay(0xffd8a8)]);
  tall.position.set(0.2, 1.6, -2.2); tall.castShadow = true; G2.add(tall);
  const HC = [0xffb3c1, 0xbfe9e6, 0xfff1c9, 0xc9b0e0, 0xffd2a0];
  for (let i = 0; i < 12; i++) { const x = -6 + i * 1.05; if (Math.abs(x - 0.2) < 0.9) continue; const h = 0.6 + 0.5 * hash(i);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, h, 0.8), clay(HC[i % 5], 0.8)); b.position.set(x, h / 2, -2.6 - 0.7 * hash(i + 3)); b.castShadow = true; G2.add(b);
    const r = new THREE.Mesh(new THREE.ConeGeometry(0.6, 0.35, 4), clay(0x8a5a6a)); r.rotation.y = Math.PI / 4; r.position.set(x, h + 0.17, b.position.z); G2.add(r); }
  const lh = new THREE.Group(); lh.position.set(-4.6, 0, -1.4); G2.add(lh);
  for (let k = 0; k < 4; k++) { const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.28 - k * 0.03, 0.31 - k * 0.03, 0.45, 18), clay(k % 2 ? 0xe8352e : 0xffffff, 0.6)); seg.position.y = 0.22 + k * 0.45; lh.add(seg); }
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.3, 14), new THREE.MeshBasicMaterial({ color: 0xffe9a0 })); lamp.position.y = 2.0; lh.add(lamp);
  const hill = new THREE.Mesh(new THREE.SphereGeometry(4, 32, 20), clay(0x7fc86a, 0.95)); hill.scale.set(1, 0.6, 1); hill.position.set(5.6, -0.6, -1.6); hill.receiveShadow = true; G2.add(hill);
  const sign = new THREE.Group(); sign.position.set(4.6, 1.55, -0.3); G2.add(sign);
  const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 8), clay(0x8a5a3a)); sp.position.y = 0.45; sign.add(sp);
  const signT = tex(256, 128, (x, w, h) => { x.fillStyle = '#1fa36a'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '900 40px Rubik, Arial'; x.textAlign = 'center'; x.fillText('HIGH', w / 2, 55); x.fillText('GROUND', w / 2, 102); });
  const sb = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.3, 0.03), [clay(0x1fa36a), clay(0x1fa36a), clay(0x1fa36a), clay(0x1fa36a), new THREE.MeshStandardMaterial({ map: signT }), clay(0x1fa36a)]); sb.position.y = 0.95; sign.add(sb);
  // the big wave: a long rounded ridge of water that rolls in and rises
  const waveT = tex(512, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#1d5f9a'); g.addColorStop(0.18, '#2f8fc8'); g.addColorStop(0.24, '#7fd0f0'); g.addColorStop(0.32, '#2f8fc8'); g.addColorStop(0.5, '#1d5f9a'); g.addColorStop(0.75, '#2f8fc8'); g.addColorStop(1, '#1d5f9a');
    x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineCap = 'round';
    for (let i = 0; i < 60; i++) { const u = w * (0.05 + 0.35 * hash(i + 21)), v = h * hash(i + 41), L = 20 + 60 * hash(i + 61); x.lineWidth = 3 + 5 * hash(i + 81); x.beginPath(); x.moveTo(u, v); x.lineTo(u, v + L); x.stroke(); } });
  waveT.wrapT = THREE.RepeatWrapping; waveT.repeat.set(1, 3);
  const waveM = new THREE.MeshStandardMaterial({ map: waveT, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.96 });
  const wave = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 12, 40), waveM); wave.rotation.set(0, 0, Math.PI / 2); G2.add(wave);
  const foam = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 12, 12), clay(0xffffff, 0.6)); foam.rotation.z = Math.PI / 2; G2.add(foam);
  const fish = []; for (let i = 0; i < 9; i++) { const f = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), clay(0xff8a3a, 0.5)); b.scale.set(1.6, 0.8, 0.6); f.add(b);
    const tl2 = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.12, 6), clay(0xff8a3a, 0.5)); tl2.rotation.z = Math.PI / 2; tl2.position.x = -0.17; f.add(tl2); f.position.set(-1 + i * 0.6, -0.5, 7.0 + 2.5 * hash(i)); f.scale.setScalar(2.2); G2.add(f); fish.push(f); }
  // ================= hosts =================
  const D = window.KIT_DUO(K, {
    leo: { shirt: 0xffd34d, sleeve: 0xffd34d, pants: 0x2f3e66, hair: 0x5a3a22, hairStyle: 'short', shoes: 0x1fa3d8 },
    ava: { shirt: 0x1fa3d8, sleeve: 0x1fa3d8, pants: 0x2b2b3a, hair: 0x1d140f, hairStyle: 'pony', glasses: true, shoes: 0xff7a59 },
  });
  ['globe', 'swell', 'jet', 'bldg', 'wave', 'coast', 'sign', 'leo', 'ava'].forEach(k => A[k] = V3());
  const swellY = (x, z, t, sw) => 0.045 * Math.sin(x * 0.9 + t * 1.5) + 0.035 * Math.cos(z * 1.1 + t * 1.2) + sw * 0.28 * Math.exp(-Math.pow((x - val('swx', t, -14)) / 3.2, 2));
  return {
    update(t) {
      const st = Math.round(val('set', t, 0)); sets.forEach((g, i) => g.visible = i === st);
      // ---- globe ----
      gpiv.rotation.y = val('grot', t, 0.4); globeM.emissiveIntensity = 1.6 * val('coast', t, 0) * (0.75 + 0.25 * Math.sin(t * 6));
      const rg = val('ring', t, 0), th = rg * 2.6; ring.visible = rg > 0.001 && rg < 0.999; ringM.opacity = 0.95 * (1 - rg * 0.6);
      ring.scale.setScalar(0.87 * Math.sin(th)); ring.position.copy(nrm.clone().multiplyScalar(0.87 * Math.cos(th))); ring.lookAt(globe.localToWorld(nrm.clone().multiplyScalar(5)));
      imp.visible = val('impact', t, 0) > 0.5; imp.scale.setScalar(1 + 0.4 * Math.sin(t * 12));
      const pp = val('people', t, 0); people.visible = pp > 0.01; people.scale.setScalar(Math.max(0.001, pp));
      people.children.forEach((p, i) => { p.position.y = i < 4 ? 0.05 * Math.abs(Math.sin(t * 4 + i)) : 0; });
      // ---- ocean ----
      const sw = val('swell', t, 0), pa = sea.geometry.attributes.position;
      for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setZ(i, swellY(x, -y, t, sw)); } pa.needsUpdate = true; sea.geometry.computeVertexNormals();
      const by = swellY(0, 0, t, sw); boat.position.set(0, by - 0.05, 0); boat.rotation.set(0.04 * Math.sin(t * 1.3), 0, 0.05 * Math.sin(t * 1.1));
      const jx = val('jetx', t, -30); jet.position.set(jx, 3.1, -2.2); jet.visible = jx > -28 && jx < 28;
      // ---- coast ----
      const wv = val('wave', t, 0), wz = val('wavez', t, 9), seaL = val('sealevel', t, 0);
      wave.visible = wv > 0.01; foam.visible = wv > 0.01; wave.scale.set(0.6 + 2.6 * wv, 1, 0.9 + 0.8 * wv); wave.position.set(0, -0.6, wz); foam.position.set(0, -0.6 + (0.6 + 2.6 * wv) * 0.98, wz - 0.1);
      const pb = sea2.geometry.attributes.position; for (let i = 0; i < pb.count; i++) { const x = pb.getX(i), y = pb.getY(i); pb.setZ(i, 0.04 * Math.sin(x * 0.8 + t * 1.6)); } pb.needsUpdate = true;
      sea2.position.set(0, -0.45 - 0.5 * seaL, 6 + 26 + 9 * seaL); sea2.rotation.x = -Math.PI / 2; sea2.position.z = 6 + 20 + 9 * seaL;
      fish.forEach((f, i) => { f.visible = seaL > 0.4; f.position.y = -0.52 + 0.08 * Math.abs(Math.sin(t * 7 + i * 1.3)); f.rotation.z = 0.5 * Math.sin(t * 9 + i); });
      // ---- hosts: per set ----
      const lAsk = val('l_ask', t, 0), wow = val('l_wow', t, 0);
      let lg = D.blend(null, lAsk > 0.01 ? D.G.explain(t) : null, lAsk); if (wow > 0.5) lg = D.G.head();
      const ae = val('a_exp', t, 0), ap = val('a_point', t, 0), au = val('a_up', t, 0);
      let ag = D.blend(null, ae > 0.01 ? D.G.explain(t + 1) : null, ae); if (ap > 0.01) ag = D.blend(ag, D.G.point(-1, 0.25), ap); if (au > 0.01) ag = D.blend(ag, D.G.point(1, 0.7), au);
      const HP = [[[-1.05, 0, 0.1, 0.3, 0.72], [1.05, 0, 0.1, -0.3, 0.72]], [[-0.35, by + 0.25, 0.15, 0.2, 0.55], [0.35, by + 0.25, 0.15, -0.2, 0.55]], [[4.85, 1.5, 0.15, -0.35, 0.6], [5.55, 1.6, 0.0, -0.55, 0.6]]][st];
      D.pose(D.leo, t, { x: HP[0][0], y: HP[0][1], z: HP[0][2], ry: HP[0][3], scale: HP[0][4], mood: wow > 0.5 ? 'wow' : undefined, hand: lg.hand, pole: lg.pole });
      D.pose(D.ava, t, { x: HP[1][0], y: HP[1][1], z: HP[1][2], ry: HP[1][3], scale: HP[1][4], hand: ag.hand, pole: ag.pole });
      A.globe.set(0.5, 2.25, -0.35); A.swell.set(val('swx', t, -14), 0.35, 1.5); A.jet.set(jx, 3.5, -2.2); A.bldg.set(0.2, 3.2, -2.2); A.wave.set(-1.5, -0.6 + (0.6 + 2.6 * wv), wz); A.coast.set(-0.6, 0.3, 0.6); A.sign.set(4.6, 2.6, -0.3);
      A.leo.set(HP[0][0], HP[0][1] + 1.45 * HP[0][4] / 0.72, HP[0][2]); A.ava.set(HP[1][0], HP[1][1] + 1.45 * HP[1][4] / 0.72, HP[1][2]);
    }
  };
};
