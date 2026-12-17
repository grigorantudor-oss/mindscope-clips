// "If Every Human Vanished, When Would the Last Light Go Out?" Night. Leo & Ava on a grassy hilltop above a city in a
// valley: thousands of warm windows go dark, one hospital keeps going on a generator, a ridge of wind turbines blinks
// and spins, a lone solar street lamp on a faraway rock slowly gets swallowed by vines, and a spent-fuel pool in a
// cut-open concrete hall glows Cherenkov blue. "Lights back on" relights the city for the loop.
window.SCENE_CFG = { env: 'none', mood: 'night', fog: 0x1a2140, fogNear: 18, fogFar: 60, exposure: 1.2 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, dotTex, tex } = K, A = K.anchors;
  const fill = new THREE.DirectionalLight(0xffd9b0, 0.9); fill.position.set(0, 3, 7); fill.target.position.set(0, 1, 0); S.add(fill); S.add(fill.target);
  // ---------- hill + valley ----------
  const valley = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), clay(0x1c2a2a, 0.95)); valley.rotation.x = -Math.PI / 2; valley.position.y = -3; valley.receiveShadow = true; S.add(valley);
  const hill = new THREE.Mesh(new THREE.SphereGeometry(6, 40, 24), clay(0x2f5a3a, 0.95)); hill.scale.set(1.4, 0.55, 1.1); hill.position.set(0, -3.3, 1.2); hill.receiveShadow = true; S.add(hill);
  for (let i = 0; i < 40; i++) { const gr = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.3, 4), clay(0x3f7a4a, 0.9)); const a = hash(i) * 6.283, d = 0.8 + 2.2 * hash(i + 1);
    gr.position.set(Math.cos(a) * d, -0.05 - 0.25 * d * d / 6, Math.sin(a) * d * 0.7 + 0.6); gr.rotation.z = (hash(i + 2) - 0.5) * 0.5; S.add(gr); }
  const moon = new THREE.Mesh(new THREE.SphereGeometry(1.6, 24, 18), new THREE.MeshBasicMaterial({ color: 0xfff6dc, fog: false })); moon.position.set(-9, 11, -40); S.add(moon);
  // ---------- city: dark blocks + window points ----------
  const city = new THREE.Group(); city.position.set(0, -3, -14); S.add(city);
  const wins = [], bl = [];
  for (let i = 0; i < 70; i++) { const w = 0.6 + 0.9 * hash(i), d = 0.6 + 0.8 * hash(i + 1), h = 0.8 + 5 * hash(i + 2) ** 2;
    const x = (hash(i + 3) - 0.5) * 22, z = (hash(i + 4) - 0.5) * 9;
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), clay([0x2a3050, 0x303a5a, 0x252a45][i % 3], 0.85)); b.position.set(x, h / 2, z); city.add(b); bl.push(b);
    const nf = Math.floor(h / 0.35), nc = Math.max(1, Math.floor(w / 0.25));
    for (let f = 0; f < nf; f++) for (let c = 0; c < nc; c++) if (hash(i * 97 + f * 13 + c) > 0.35) wins.push([x - w / 2 + (c + 0.5) * w / nc, 0.2 + f * 0.35, z + d / 2 + 0.02]); }
  const wn = wins.length, wG = new THREE.BufferGeometry(), wp = new Float32Array(wn * 3), wc = new Float32Array(wn * 3);
  wins.forEach((p, i) => { wp.set(p, i * 3); }); wG.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3)); wG.setAttribute('color', new THREE.Float32BufferAttribute(wc, 3));
  const sq = tex(32, 32, (x) => { x.fillStyle = '#fff'; x.fillRect(4, 4, 24, 24); });
  const winPts = new THREE.Points(wG, new THREE.PointsMaterial({ size: 0.2, map: sq, vertexColors: true, transparent: true, fog: false })); city.add(winPts);
  const sn = 60, sG = new THREE.BufferGeometry(), spp = new Float32Array(sn * 3), scc = new Float32Array(sn * 3);
  for (let i = 0; i < sn; i++) { spp[i * 3] = (hash(i + 500) - 0.5) * 24; spp[i * 3 + 1] = 0.15; spp[i * 3 + 2] = 4.8 + (i % 2) * 0.4; } sG.setAttribute('position', new THREE.Float32BufferAttribute(spp, 3)); sG.setAttribute('color', new THREE.Float32BufferAttribute(scc, 3));
  const street = new THREE.Points(sG, new THREE.PointsMaterial({ size: 0.35, map: dotTex, vertexColors: true, transparent: true, depthWrite: false, fog: false })); city.add(street);
  // hospital on generator
  const hosp = new THREE.Group(); hosp.position.set(-4.5, 0, 3.2); city.add(hosp);
  const hb = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.6, 1.2), clay(0x3a4468, 0.8)); hb.position.y = 0.8; hosp.add(hb);
  const hwM = new THREE.MeshBasicMaterial({ color: 0xffe2a0, fog: false }), hw = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22), hwM); w.position.set(-0.95 + c * 0.38, 0.35 + r * 0.45, 0.61); hosp.add(w); hw.push(w); }
  const cross = new THREE.Group(); const cm = new THREE.MeshBasicMaterial({ color: 0xff3a4a, fog: false });
  cross.add(new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.05), cm)); cross.add(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.45, 0.05), cm)); cross.position.set(0, 1.95, 0.4); hosp.add(cross);
  const genB = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.4), clay(0xffd34d, 0.6)); genB.position.set(1.6, 0.2, 0.3); hosp.add(genB);
  const pn = 40, pG = new THREE.BufferGeometry(); pG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(pn * 3), 3));
  const puffs = new THREE.Points(pG, new THREE.PointsMaterial({ size: 0.35, map: dotTex, color: 0x9aa0b8, transparent: true, opacity: 0, depthWrite: false })); hosp.add(puffs);
  // ---------- wind ridge ----------
  const ridge = new THREE.Mesh(new THREE.SphereGeometry(8, 30, 16), clay(0x22323a, 0.95)); ridge.scale.set(1.4, 0.35, 0.6); ridge.position.set(13, -3.5, -12); S.add(ridge);
  const turbines = [], blinkM = new THREE.MeshBasicMaterial({ color: 0xff2a2a, fog: false });
  for (let i = 0; i < 5; i++) { const g = new THREE.Group(); g.position.set(8 + i * 2.3, -1.0 + 0.25 * Math.sin(i), -12 + (i % 2) * 1.2); S.add(g);
    const tw = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 3.6, 8), clay(0xdde2ee, 0.5)); tw.position.y = 1.8; g.add(tw);
    const hub = new THREE.Group(); hub.position.set(0, 3.6, 0.12); g.add(hub);
    for (let k = 0; k < 3; k++) { const bl2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.5, 0.03), clay(0xeef2fa, 0.5)); bl2.position.y = 0.75; const arm = new THREE.Group(); arm.rotation.z = k * 2.094; arm.add(bl2); hub.add(arm); }
    const bk = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), blinkM); bk.position.set(0, 3.75, -0.05); g.add(bk); g.userData = { hub, bk, ph: hash(i) }; turbines.push(g); }
  // ---------- faraway solar lamp ----------
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.3, 1), clay(0x6a5a4a, 0.9)); rock.scale.set(1.3, 0.5, 1); rock.position.set(-8.5, -2.4, -6); S.add(rock);
  const lamp = new THREE.Group(); lamp.position.set(-8.5, -1.85, -6); S.add(lamp);
  const lp = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.2, 8), clay(0x5a6a7a, 0.5)); lp.position.y = 1.1; lamp.add(lp);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.45), clay(0x1f3f8a, 0.3, { metalness: 0.3 })); panel.position.set(0, 2.25, 0); panel.rotation.x = 0.4; lamp.add(panel);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffe9a0, fog: false })); head.position.set(0.25, 1.95, 0); lamp.add(head);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xffd080, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); halo.scale.setScalar(1.4); halo.position.copy(head.position); lamp.add(halo);
  const vines = []; for (let i = 0; i < 26; i++) { const v = new THREE.Mesh(new THREE.SphereGeometry(0.07 + 0.05 * hash(i), 8, 6), clay(0x3f8a3a, 0.8)); v.position.set(Math.cos(i * 1.7) * 0.07, 0.1 + i * 0.075, Math.sin(i * 1.7) * 0.07); v.scale.setScalar(0.001); lamp.add(v); vines.push(v); }
  // ---------- nuclear hall + glowing pool ----------
  const nuke = new THREE.Group(); nuke.position.set(5.2, -3, -7.5); S.add(nuke);
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.3, 3.2, 24, 1, true), clay(0x8a90a0, 0.8, { side: THREE.DoubleSide })); tower.position.set(1.8, 1.6, -1.6); nuke.add(tower);
  const hall = new THREE.Mesh(new THREE.BoxGeometry(3, 1.5, 2.2), clay(0x5a6070, 0.85)); hall.position.set(-0.2, 0.75, -1.6); nuke.add(hall);
  // cut-open pool room (the camera goes inside for the close-up)
  const room = new THREE.Group(); room.position.set(-0.2, 0, 0.4); nuke.add(room);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(3, 0.2, 2.2), clay(0x6a7080, 0.85)); floor.position.y = 0.1; room.add(floor);
  const back = new THREE.Mesh(new THREE.BoxGeometry(3, 1.4, 0.15), clay(0x6a7080, 0.85)); back.position.set(0, 0.8, -1.05); room.add(back);
  const water = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.05, 1.2), new THREE.MeshBasicMaterial({ color: 0x1f6fff, transparent: true, opacity: 0.6, fog: false, toneMapped: false })); water.position.set(0, 0.28, -0.2); room.add(water);
  const rodM = new THREE.MeshBasicMaterial({ color: 0x7fe8ff, fog: false, toneMapped: false }), rods = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const rd = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.16), rodM); rd.position.set(-0.6 + c * 0.24, 0.225, -0.55 + r * 0.24); room.add(rd); rods.push(rd); }
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0x3fb0ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); glow.position.set(-0.2, 0.5, 0.0); glow.scale.set(3, 1.5, 1); nuke.add(glow);
  [[0, -0.86, 2.0, 0.12], [0, 0.46, 2.0, 0.12], [-0.94, -0.2, 0.12, 1.2], [0.94, -0.2, 0.12, 1.2]].forEach(([x, z, w, d]) => { const r2 = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), clay(0x8a90a0, 0.8)); r2.position.set(x, 0.27, z); room.add(r2); });
  // ---------- hosts ----------
  const D = window.KIT_DUO(K, {
    leo: { shirt: 0xff9a4a, sleeve: 0xff9a4a, pants: 0x2f3e66, hair: 0x5a3a22, hairStyle: 'short', shoes: 0xffffff },
    ava: { shirt: 0x3fb0ff, sleeve: 0x3fb0ff, pants: 0x2b2b3a, hair: 0x1d140f, hairStyle: 'pony', glasses: true, shoes: 0xffd34d },
  });
  ['city', 'hosp', 'wind', 'lamp', 'pool', 'leo', 'ava'].forEach(k => A[k] = V3());
  const warm = [1, 0.85, 0.5], dark = [0.06, 0.07, 0.12];
  return {
    update(t) {
      // windows switch off in a random order as 'lit' falls
      const lit = val('lit', t, 1), ca = wG.attributes.color.array;
      for (let i = 0; i < wn; i++) { const on = hash(i * 3.1 + 7) < lit; const c = on ? warm : dark; ca[i * 3] = c[0]; ca[i * 3 + 1] = c[1]; ca[i * 3 + 2] = c[2]; }
      wG.attributes.color.needsUpdate = true;
      const sa = sG.attributes.color.array; for (let i = 0; i < sn; i++) { const on = hash(i * 5.3 + 2) < lit; sa[i * 3] = on ? 1 : 0.05; sa[i * 3 + 1] = on ? 0.8 : 0.05; sa[i * 3 + 2] = on ? 0.45 : 0.08; } sG.attributes.color.needsUpdate = true;
      // hospital on its generator
      const gen = val('gen', t, 1); hwM.color.setRGB(gen > 0.5 ? 1 : 0.07, gen > 0.5 ? 0.88 : 0.07, gen > 0.5 ? 0.6 : 0.12); cm.color.setRGB(gen > 0.5 ? 1 : 0.15, gen > 0.5 ? 0.23 : 0.05, gen > 0.5 ? 0.29 : 0.05);
      const pf = val('puff', t, 0); { const a = pG.attributes.position.array; for (let i = 0; i < pn; i++) { const ph = (t * 0.7 + hash(i)) % 1; a[i * 3] = 1.6 + ph * 0.5 + 0.1 * Math.sin(i); a[i * 3 + 1] = 0.45 + ph * 1.4; a[i * 3 + 2] = 0.3; }
        pG.attributes.position.needsUpdate = true; puffs.material.opacity = 0.7 * pf; puffs.visible = pf > 0.01; }
      // turbines: spin until the gears wear out
      const sp = val('spin', t, 1), wspin = val('wdist', t, 0);
      turbines.forEach((g, i) => { g.userData.hub.rotation.z = -wspin * (1 + 0.15 * i) - g.userData.ph * 3; g.userData.bk.visible = sp > 0.05 && ((t * 0.9 + g.userData.ph) % 1) < 0.5; });
      // solar lamp + vines
      const vn = val('vines', t, 0); vines.forEach((v, i) => v.scale.setScalar(Math.max(0.001, Math.min(1, vn * 26 - i) * (0.8 + 0.4 * hash(i)))));
      const lon = val('lamp', t, 1); head.material.color.setRGB(lon > 0.5 ? 1 : 0.2, lon > 0.5 ? 0.91 : 0.2, lon > 0.5 ? 0.63 : 0.2); halo.material.opacity = 0.6 * lon;
      // Cherenkov glow
      const gl = val('glow', t, 0.25); glow.material.opacity = 0.35 * gl * (0.92 + 0.08 * Math.sin(t * 3)); water.material.color.setRGB(0.04 + 0.08 * gl, 0.3 + 0.3 * gl, 0.7 + 0.3 * gl);
      // hosts on the hill
      const lAsk = val('l_ask', t, 0), wow = val('l_wow', t, 0);
      let lg = D.blend(null, lAsk > 0.01 ? D.G.explain(t) : null, lAsk); if (wow > 0.5) lg = D.G.cheer();
      D.pose(D.leo, t, { x: -0.42, y: 0, z: 0.2, ry: 0.28, scale: 0.72, mood: wow > 0.5 ? 'wow' : undefined, hand: lg.hand, pole: lg.pole });
      const ae = val('a_exp', t, 0), ap = val('a_point', t, 0), apl = val('a_left', t, 0);
      let ag = D.blend(null, ae > 0.01 ? D.G.explain(t + 1) : null, ae); if (ap > 0.01) ag = D.blend(ag, D.G.point(1, 0.3), ap); if (apl > 0.01) ag = D.blend(ag, D.G.point(-1, 0.3), apl);
      D.pose(D.ava, t, { x: 0.42, y: 0, z: 0.2, ry: -0.28, scale: 0.72, hand: ag.hand, pole: ag.pole });
      A.city.set(2.5, -0.2, -12); A.hosp.set(-4.5, -0.7, -10.8); A.wind.set(10.3, 2.8, -12); A.lamp.set(-8.25, 0.25, -6); A.pool.set(5.0, -2.5, -7.3); A.leo.set(-0.42, 1.45, 0.2); A.ava.set(0.42, 1.45, 0.2);
    }
  };
};
