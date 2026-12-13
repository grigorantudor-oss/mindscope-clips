// Long-form "What To Do If You Lose Heat at -30°C": a cut-away frozen house (bedroom, kitchen + tub, garage) and the snowy street, with Milo.
// Areas (world x): street -10, bedroom 0, kitchen 7, garage 14. Milo is driven by keys: mx, mz, mry, walk, sit, lie, squat, shiver, hug, eat, drink,
// headH, shrug, wave, point, carry, layers, socks, frost, face (0 grin 1 smile 2 scared 3 shout 4 shiver), coreX.
window.SCENE_CFG = { env: 'none', mood: 'winter', fog: 0xbcd3ec, fogNear: 14, fogFar: 40, exposure: 1.08 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, tex, glowMat, dotTex } = K, M = window.KIT_MASCOT, A = K.anchors;
  const box = (w, h, d, c, x, y, z, r = 0.7, o = {}) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), clay(c, r, o)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; S.add(m); return m; };
  const plankT = c => { const t = tex(512, 512, (x, w, h) => { for (let i = 0; i < 8; i++) { const k = 0.85 + 0.15 * hash(i * 3.1 + c); x.fillStyle = `rgb(${Math.round(((c >> 16) & 255) * k)},${Math.round(((c >> 8) & 255) * k)},${Math.round((c & 255) * k)})`; x.fillRect(0, i * 64, w, 62); x.fillStyle = 'rgba(40,30,60,.25)'; x.fillRect(0, i * 64 + 62, w, 2); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  // ---------- ground + sky ----------
  const skyT = tex(64, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5f7fae'); g.addColorStop(0.6, '#b7cce6'); g.addColorStop(1, '#e8f1fb'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(80, 32, 16), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false })); S.add(sky);
  const skyM = sky.material;
  const snowG = new THREE.Mesh(new THREE.PlaneGeometry(160, 120), clay(0xf4f8ff, 0.95)); snowG.rotation.x = -Math.PI / 2; snowG.position.y = -0.02; snowG.receiveShadow = true; S.add(snowG);
  // ---------- rooms: floor slab + back wall + side walls, open to the camera ----------
  function room(cx, w, d, wallC, floorC, opt = {}) {
    const fl = tex(512, 512, (x, ww, hh) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const k = 0.9 + 0.1 * hash(i * 9 + j); x.fillStyle = `rgb(${Math.round(((floorC >> 16) & 255) * k)},${Math.round(((floorC >> 8) & 255) * k)},${Math.round((floorC & 255) * k)})`; x.fillRect(i * 64, j * 64, 63, 63); } });
    fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(w / 2, d / 2);
    const f = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, d), clay(0xffffff, 0.8, { map: fl })); f.position.set(cx, -0.05, 0); f.receiveShadow = true; S.add(f);
    const wt = plankT(wallC); wt.repeat.set(w / 2.5, 1.2);
    const bw = new THREE.Mesh(new THREE.BoxGeometry(w, 3.2, 0.15), clay(0xffffff, 0.85, { map: wt })); bw.position.set(cx, 1.6, -d / 2); bw.receiveShadow = true; S.add(bw);
    const lw = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3.2, d), clay(0xffffff, 0.85, { map: wt })); lw.position.set(cx - w / 2, 1.6, 0); lw.receiveShadow = true; S.add(lw);
    if (!opt.noRight) { const rw = lw.clone(); rw.position.x = cx + w / 2; S.add(rw); }
    const roofSnow = box(w + 0.4, 0.25, d + 0.4, 0xffffff, cx, 3.3, 0, 0.95); roofSnow.castShadow = false;
    return { bw, lw };
  }
  // icicles along a front edge
  const iceM = new THREE.MeshStandardMaterial({ color: 0xcfeaff, roughness: 0.05, transparent: true, opacity: 0.85, emissive: 0x3a6a9a, emissiveIntensity: 0.15 });
  const icicles = (x0, x1, z) => { for (let x = x0; x < x1; x += 0.28) { const L = 0.15 + 0.4 * hash(x * 7.7); const c = new THREE.Mesh(new THREE.ConeGeometry(0.04, L, 8), iceM); c.rotation.x = Math.PI; c.position.set(x, 3.17 - L / 2, z); S.add(c); } };
  // ---- bedroom (x 0) ----
  room(0, 5.2, 4.2, 0x7f97c9, 0xc9a77f);
  icicles(-2.6, 2.6, 2.15);
  const bed = box(1.4, 0.45, 2.0, 0x8a6a4a, 1.8, 0.22, -1.0); box(1.3, 0.18, 1.9, 0xdfe6f5, 1.8, 0.54, -1.0, 0.9); box(1.3, 0.1, 1.2, 0x5f8fd8, 1.8, 0.66, -0.6, 0.9); box(0.6, 0.15, 0.35, 0xffffff, 1.8, 0.7, -1.75, 0.9);
  // window (back wall) with frost + blanket cover + plastic + sunbeams
  const winT = tex(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9fb8dc'); g.addColorStop(1, '#e8f1fb'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 90; i++) { x.beginPath(); x.arc(hash(i * 1.3) * w, hash(i * 2.1) * h, 1 + 2 * hash(i * 4), 0, 7); x.fill(); } x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(0, h * 0.82, w, h); });
  const winM = new THREE.MeshBasicMaterial({ map: winT }); const win = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), winM); win.position.set(-0.8, 1.75, -2.02); S.add(win);
  [[0, 0.65, 1.6, 0.1], [0, -0.65, 1.6, 0.1], [0.75, 0, 0.1, 1.4], [-0.75, 0, 0.1, 1.4], [0, 0, 0.06, 1.2]].forEach(([a, b, w2, h2]) => box(w2, h2, 0.12, 0xfff4e2, -0.8 + a, 1.75 + b, -1.98, 0.6));
  const blanketWin = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.55, 8, 8), clay(0xd9534f, 0.95, { side: THREE.DoubleSide, map: tex(128, 128, (x, w, h) => { x.fillStyle = '#d9534f'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 8; i++) { x.fillRect(i * 16, 0, 6, h); x.fillRect(0, i * 16, w, 6); } }) }));
  blanketWin.position.set(-0.8, 1.72, -1.9); S.add(blanketWin);
  const plastic = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.35), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, roughness: 0.1 })); plastic.position.set(-0.8, 1.75, -1.91); S.add(plastic);
  const beamM = new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 1.3, 3.2, 4, 1, true), beamM); beam.position.set(-0.6, 1.0, -0.6); beam.rotation.set(0.75, Math.PI / 4, 0); S.add(beam);
  const sunL = new THREE.SpotLight(0xffd59a, 0, 9, 0.6, 0.6, 1.2); sunL.position.set(-0.8, 2.6, -2.8); sunL.target.position.set(-0.2, 0, 0.3); S.add(sunL); S.add(sunL.target);
  // door (left wall) + towel
  box(0.12, 2.1, 0.95, 0x8a6a4a, -2.55, 1.05, 0.8, 0.6); box(0.06, 0.06, 0.06, 0xf2c14e, -2.47, 1.0, 0.45, 0.3, { metalness: 0.4 });
  const towel = box(0.22, 0.12, 0.95, 0x5fd3c0, -2.38, 0.06, 0.8, 0.95);
  // tent (inside the room)
  const tentG = new THREE.Group(); tentG.position.set(-0.75, 0, -0.55); tentG.scale.setScalar(0.85); S.add(tentG);
  const tentM = clay(0x3fae6a, 0.8, { side: THREE.DoubleSide });
  const tentShape = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.45, 4, 1, true), tentM); tentShape.rotation.y = Math.PI / 4; tentShape.scale.set(1.25, 1, 0.9); tentShape.position.y = 0.72; tentG.add(tentShape);
  const flap = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.0), clay(0x2f8a52, 0.8, { side: THREE.DoubleSide })); flap.position.set(0, 0.5, 0.86); flap.rotation.x = -0.55; tentG.add(flap);
  const tentGlow = new THREE.Mesh(new THREE.SphereGeometry(0.9, 20, 14), glowMat(0xffb060)); tentGlow.position.y = 0.6; tentGlow.material.opacity = 0; tentG.add(tentGlow);
  // floor blankets (sleeping on blankets) and pile
  const fb = box(1.5, 0.08, 2.0, 0xf2c14e, 0.1, 0.04, 0.45, 0.95); const fb2 = box(1.4, 0.06, 1.9, 0x7fb8ff, 0.1, 0.1, 0.45, 0.95);
  // candle + flashlight lamp on a crate
  box(0.5, 0.4, 0.4, 0x8a6a4a, -1.7, 0.2, -1.2, 0.8);
  const cand = box(0.08, 0.22, 0.08, 0xfff2d8, -1.8, 0.51, -1.2, 0.6);
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffc36a })); flame.scale.y = 1.8; flame.position.set(-1.8, 0.68, -1.2); S.add(flame);
  const flameG = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), glowMat(0xff9a3c)); flameG.position.copy(flame.position); S.add(flameG);
  const candL = new THREE.PointLight(0xff9a50, 0, 4, 1.6); candL.position.set(-1.8, 0.9, -1.0); S.add(candL);
  const lamp = box(0.16, 0.26, 0.16, 0x3fa9ff, -1.55, 0.53, -1.2, 0.4); const lampG = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), glowMat(0xdff3ff)); lampG.position.set(-1.55, 0.72, -1.2); S.add(lampG);
  const lampL = new THREE.PointLight(0xdfeeff, 0, 5, 1.4); lampL.position.set(-1.55, 1.0, -1.0); S.add(lampL);
  // ceiling light (comes back on day 14)
  const bulbM = new THREE.MeshBasicMaterial({ color: 0x555b66 }); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 10), bulbM); bulb.position.set(0, 2.85, 0); S.add(bulb);
  const roomL = new THREE.PointLight(0xffe0b0, 0, 9, 1.2); roomL.position.set(0, 2.7, 0.5); S.add(roomL);
  // wall thermometer (bedroom) - the reading is a 2D overlay anchored here
  box(0.12, 0.6, 0.05, 0xffffff, 1.0, 1.75, -2.0, 0.4); const thBulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), clay(0x3fa9ff, 0.3)); thBulb.position.set(1.0, 1.45, -1.97); S.add(thBulb);
  // ---- kitchen + tub (x 7) ----
  room(7, 5.2, 4.2, 0x8fc7b8, 0xe9e2d4);
  icicles(4.4, 9.6, 2.15);
  box(3.2, 0.9, 0.7, 0x6b8fa8, 6.6, 0.45, -1.7, 0.6); box(3.3, 0.06, 0.76, 0xd9cbb0, 6.6, 0.92, -1.68, 0.4);
  box(0.6, 0.08, 0.45, 0xc8ccd8, 7.2, 0.96, -1.7, 0.2, { metalness: 0.5 });
  const tapM = clay(0xc8ccd8, 0.2, { metalness: 0.6 }); const tap = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 16, Math.PI), tapM); tap.position.set(7.2, 1.12, -1.9); S.add(tap);
  const dropM = new THREE.MeshStandardMaterial({ color: 0x8fd0ff, transparent: true, opacity: 0.9, roughness: 0.1 });
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8), dropM); stream.position.set(7.32, 1.0, -1.9); S.add(stream);
  const pipeIce = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.0, 12), new THREE.MeshStandardMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.0, emissive: 0x3a7aba, emissiveIntensity: 0.4 })); pipeIce.position.set(7.2, 0.45, -1.98); S.add(pipeIce);
  const pots = new THREE.Group(); S.add(pots);
  [[6.1, 0x3fa9ff, 0.16, 0.3], [6.45, 0xd9534f, 0.18, 0.22], [5.75, 0x5fd3c0, 0.07, 0.34], [5.55, 0x5fd3c0, 0.07, 0.3], [6.8, 0x9b7fd8, 0.14, 0.24]].forEach(([x, c, r, h]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.9, h, 18), clay(c, 0.4)); p.position.set(x, 0.95 + h / 2, -1.65); p.castShadow = true; pots.add(p);
    const wt = new THREE.Mesh(new THREE.CircleGeometry(r * 0.92, 18), new THREE.MeshBasicMaterial({ color: 0x8fd0ff })); wt.rotation.x = -Math.PI / 2; wt.position.set(x, 0.95 + h - 0.02, -1.65); pots.add(wt); });
  const tub = box(1.7, 0.6, 0.85, 0xffffff, 5.4, 0.3, 0.6, 0.3); const tubW = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.05, 0.68), new THREE.MeshStandardMaterial({ color: 0x8fd0ff, transparent: true, opacity: 0.85, roughness: 0.05 })); tubW.position.set(5.4, 0.45, 0.6); S.add(tubW);
  const fridge = new THREE.Group(); fridge.position.set(9.0, 0, -1.5); S.add(fridge);
  const fBody = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.9, 0.7), clay(0xe9eef5, 0.4)); fBody.position.y = 0.95; fBody.castShadow = true; fridge.add(fBody);
  const fDoorP = new THREE.Group(); fDoorP.position.set(-0.43, 0, 0.36); fridge.add(fDoorP);
  const fDoor = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.85, 0.06), clay(0xdfe6f0, 0.4)); fDoor.position.set(0.43, 0.95, 0.03); fDoorP.add(fDoor);
  const fLight = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.6), new THREE.MeshBasicMaterial({ color: 0xeaf6ff })); fLight.position.set(0, 0.95, 0.351); fridge.add(fLight);
  // food on the table (day 3)
  box(1.2, 0.06, 0.8, 0xc98a4b, 7.2, 0.78, 0.6, 0.6); [[6.75, 0.4], [7.65, 0.4], [6.75, 0.8], [7.65, 0.8]].forEach(([x, z]) => box(0.05, 0.75, 0.05, 0x8a5a33, x, 0.38, z, 0.6));
  const food = new THREE.Group(); S.add(food);
  [[6.9, 0xc98a4b, 'jar'], [7.15, 0x6b3a1e, 'bar'], [7.45, 0xe8c48a, 'nuts']].forEach(([x, c, k]) => { const g = k === 'jar' ? new THREE.CylinderGeometry(0.08, 0.08, 0.16, 16) : k === 'bar' ? new THREE.BoxGeometry(0.22, 0.04, 0.1) : new THREE.SphereGeometry(0.09, 12, 8);
    const f = new THREE.Mesh(g, clay(c, 0.5)); f.position.set(x, 0.86, 0.55); f.castShadow = true; food.add(f); });
  // ---- garage (x 14) ----
  room(14, 5.6, 4.4, 0x9aa3b2, 0x8a8f99);
  icicles(11.2, 16.8, 2.25);
  const car = new THREE.Group(); car.position.set(14.6, 0, -0.6); S.add(car);
  const cb = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.6, 1.3), clay(0xd9534f, 0.35)); cb.position.y = 0.55; cb.castShadow = true; car.add(cb);
  const ct = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 1.2), clay(0xd9534f, 0.35)); ct.position.set(-0.1, 1.05, 0); car.add(ct);
  const cg = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.38, 1.22), new THREE.MeshStandardMaterial({ color: 0x9fc8ee, roughness: 0.1, transparent: true, opacity: 0.7 })); cg.position.set(-0.1, 1.07, 0); car.add(cg);
  [[-0.85, 0.62], [0.85, 0.62], [-0.85, -0.62], [0.85, -0.62]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.2, 18), clay(0x2b2140, 0.6)); w.rotation.x = Math.PI / 2; w.position.set(x, 0.28, z); car.add(w); });
  const exhaust = V3(15.95, 0.35, -0.95);
  const grill = new THREE.Group(); grill.position.set(12.3, 0, -1.2); S.add(grill);
  const gb = new THREE.Mesh(new THREE.SphereGeometry(0.35, 20, 12, 0, 6.283, Math.PI / 2, Math.PI / 2), clay(0x2b2140, 0.5)); gb.position.y = 0.85; grill.add(gb);
  [-1, 1].forEach(s => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.85, 6), clay(0x2b2140, 0.5)); l.position.set(s * 0.2, 0.42, 0); grill.add(l); });
  const gen = box(0.7, 0.5, 0.45, 0xf2c14e, 13.2, 0.25, -1.5, 0.5); box(0.75, 0.06, 0.5, 0x2b2140, 13.2, 0.52, -1.5, 0.5);
  box(1.2, 0.85, 0.6, 0x8a6a4a, 12.2, 0.42, 0.9, 0.7);
  const stove = new THREE.Group(); stove.position.set(12.2, 0.85, 0.9); S.add(stove);
  const sb = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.18, 18), clay(0x3fa9ff, 0.4)); sb.position.y = 0.09; stove.add(sb);
  const stoveFl = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 12), new THREE.MeshBasicMaterial({ color: 0x5fb8ff, transparent: true, opacity: 0.9 })); stoveFl.position.y = 0.3; stove.add(stoveFl);
  const stoveL = new THREE.PointLight(0x8fc8ff, 0, 3, 1.6); stoveL.position.set(12.2, 1.3, 1.0); S.add(stoveL);
  const coS = (() => { const n = 260, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.45, map: dotTex, color: 0x8a8f99, transparent: true, opacity: 0, depthWrite: false })); S.add(pts); return { g, pts, n }; })();
  const garageDoor = box(4.0, 2.6, 0.1, 0xc8ccd8, 14, 1.3, -2.15, 0.5);
  // ---- street (x -10) ----
  const house2 = new THREE.Group(); house2.position.set(-12.5, 0, -4.0); S.add(house2);
  const hb = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.4, 2.6), clay(0xd98a6a, 0.8)); hb.position.y = 1.2; hb.castShadow = true; house2.add(hb);
  const hr = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.3, 4), clay(0xffffff, 0.95)); hr.rotation.y = Math.PI / 4; hr.position.y = 3.05; house2.add(hr);
  const hw2 = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.6), new THREE.MeshBasicMaterial({ color: 0xffd98a })); hw2.position.set(0.7, 1.4, 1.31); house2.add(hw2);
  const ourWall = box(0.3, 3.2, 6, 0x7f97c9, -6.0, 1.6, 0, 0.85); box(0.35, 2.1, 0.95, 0x8a6a4a, -6.0, 1.05, 0.8, 0.6);
  for (let i = 0; i < 22; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.5 + 0.7 * hash(i), 16, 10), clay(0xf4f8ff, 0.95)); b.scale.y = 0.35; b.position.set(-16 + 12 * hash(i * 2.2), 0, -5 + 3 * hash(i * 3.1)); S.add(b); }
  const pine = (x, z, s) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); S.add(g);
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.8, 8), clay(0x6b4a33, 0.8)); tr.position.y = 0.4; g.add(tr);
    for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.0 - k * 0.2, 1.0, 10), clay(0x2f6b55, 0.8)); c.position.y = 1.0 + k * 0.55; c.castShadow = true; g.add(c);
      const sn = new THREE.Mesh(new THREE.ConeGeometry((1.0 - k * 0.2) * 0.7, 0.4, 10), clay(0xffffff, 0.9)); sn.position.y = 1.0 + k * 0.55 + 0.32; g.add(sn); } };
  [[-8.2, -5.2, 1.1], [-15.5, -3.2, 1.3], [-9.6, -6.5, 1.4], [-17.5, -6.0, 1.2], [3.5, -6.0, 1.5], [10.5, -6.5, 1.3], [18.5, -5.5, 1.4], [-3.8, -7.0, 1.2]].forEach(a => pine(...a));
  // falling snow around the camera target
  const SN = 700, sp = new Float32Array(SN * 3); for (let i = 0; i < SN; i++) { sp[i * 3] = (hash(i * 1.1) - 0.5) * 16; sp[i * 3 + 1] = hash(i * 2.3) * 6; sp[i * 3 + 2] = (hash(i * 3.7) - 0.5) * 10 + 1; }
  const sgeo = new THREE.BufferGeometry(); sgeo.setAttribute('position', new THREE.Float32BufferAttribute(sp.slice(), 3));
  const snowP = new THREE.Points(sgeo, new THREE.PointsMaterial({ size: 0.06, map: dotTex, color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false })); S.add(snowP);
  // breath puffs
  const puffS = (() => { const n = 18, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.16, map: dotTex, color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false })); S.add(p); return { g, p, n }; })();
  // ---------- Milo ----------
  const P = M(K); const mW = new THREE.Group(), mL = new THREE.Group(); mL.add(P.g); mW.add(mL); S.add(mW);
  const skin0 = P.M.face.color.clone(), frostC = new THREE.Color(0xbcdcff);
  const hatM = clay(0xd9363e, 0.85);
  const hat = new THREE.Group(); P.head.add(hat);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.35, 36, 18, 0, Math.PI * 2, 0, 1.1), hatM); hd.rotation.x = -0.2; hd.position.y = 0.05; hat.add(hd);
  const hcuff = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.06, 12, 36), clay(0xffffff, 0.9)); hcuff.rotation.x = Math.PI / 2 - 0.2; hcuff.position.set(0, 0.18, -0.03); hat.add(hcuff);
  const hpom = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), clay(0xffffff, 0.95)); hpom.position.set(0, 0.44, -0.08); hat.add(hpom);
  const scarfM = clay(0x34b3a4, 0.9, { map: tex(128, 32, (x, w, h) => { x.fillStyle = '#34b3a4'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; for (let i = 0; i < 8; i++) x.fillRect(i * 16, 0, 6, h); }) });
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.08, 12, 28), scarfM); scarf.rotation.x = Math.PI / 2; scarf.position.set(0, 0.42, 0.02); P.torso.add(scarf);
  const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.35, 0.05), scarfM); scarfTail.position.set(0.12, 0.22, 0.2); scarfTail.rotation.z = 0.15; P.torso.add(scarfTail);
  const faceScarf = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 14, 0, Math.PI * 2, 1.7, 0.85), scarfM); faceScarf.scale.set(1.1, 1.05, 1.15); P.head.add(faceScarf);
  const mitM = clay(0xd9363e, 0.85), sockM = clay(0x9a9aa6, 0.95, { map: tex(64, 64, (x, w, h) => { x.fillStyle = '#9a9aa6'; x.fillRect(0, 0, w, h); x.fillStyle = '#b8b8c2'; for (let i = 0; i < 8; i++) x.fillRect(0, i * 8, w, 3); }) });
  const handM0 = P.hand[0].material;
  // x-ray core thermometer in the chest
  const coreG = new THREE.Group(); P.torso.add(coreG); coreG.position.set(0, 0.0, 0.24);
  const coreTube = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })); coreG.add(coreTube);
  const coreFill = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.4, 10), new THREE.MeshBasicMaterial({ color: 0xff4d4d })); coreG.add(coreFill);
  const coreBulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), new THREE.MeshBasicMaterial({ color: 0xff4d4d })); coreBulb.position.y = -0.24; coreG.add(coreBulb);
  const heatGlow = new THREE.Mesh(new THREE.SphereGeometry(0.75, 20, 14), glowMat(0xff8a2a)); heatGlow.scale.set(0.8, 1.4, 0.7); heatGlow.position.y = 0.9; mL.add(heatGlow);
  const sweat = []; for (let i = 0; i < 5; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), new THREE.MeshStandardMaterial({ color: 0x9fd8ff, roughness: 0.05, transparent: true, opacity: 0.9 })); d.scale.y = 1.4; P.head.add(d); sweat.push(d); }
  // cold arrows rising from the floor (day 9)
  const arrows = []; for (let i = 0; i < 7; i++) { const a = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.25, 10), new THREE.MeshBasicMaterial({ color: 0x5fb8ff, transparent: true, opacity: 0 })); a.position.set(-0.5 + i * 0.17, 0.2, 0.45); S.add(a); arrows.push(a); }
  // second person for huddling (day 9) - a smaller friend in a blue hoodie
  const F = M(K, { shirt: 0x3f7fd8, pack: 0x7a5a3a }); F.face('smile'); const fW = new THREE.Group(); fW.add(F.g); S.add(fW); F.pack.visible = false;
  const Q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));
  const faces = ['grin', 'smile', 'scared', 'shout', 'shiver']; let lastFace = -1;
  ['milo', 'head', 'hand', 'chest', 'window', 'door', 'tent', 'tap', 'pots', 'tub', 'fridge', 'food', 'grill', 'gen', 'stove', 'car', 'thermo', 'candle', 'lamp', 'floor', 'friend'].forEach(k => A[k] = V3());
  const tmp = V3();
  return {
    update(t) {
      // ---- world state ----
      const night = val('night', t, 0), sun = val('sun', t, 0), lights = val('lights', t, 0);
      K.hemi.intensity = 1.25 - 0.75 * night + 0.25 * lights; K.key.intensity = 2.0 - 1.4 * night + 0.6 * sun; K.key.color.setHex(night > 0.5 ? 0x9fb8ff : 0xfff2e2);
      skyM.color.setRGB(1 - 0.65 * night, 1 - 0.6 * night, 1 - 0.4 * night);
      const sw = val('snowOn', t, 1); { const a = sgeo.attributes.position.array, cx = val('snowX', t, 0), wnd = val('wind', t, 0);
        for (let i = 0; i < SN; i++) { a[i * 3] = cx + (((sp[i * 3] + 8 + t * wnd * 2.5) % 16) + 16) % 16 - 8 + 0.25 * Math.sin(t * 0.7 + i); a[i * 3 + 1] = 6 - ((6 - sp[i * 3 + 1] + t * (0.5 + 0.35 * hash(i * 5.5) + wnd)) % 6); }
        sgeo.attributes.position.needsUpdate = true; snowP.material.opacity = 0.9 * sw; snowP.visible = sw > 0.01; }
      blanketWin.visible = val('winBlanket', t, 0) > 0.5; plastic.visible = val('plastic', t, 0) > 0.5;
      beamM.opacity = 0.28 * sun; sunL.intensity = 6 * sun; winM.color.setRGB(1 + 0.3 * sun, 1 + 0.2 * sun, 1 - 0.1 * sun);
      towel.visible = val('towel', t, 0) > 0.5;
      const tn = val('tent', t, 0); tentG.visible = tn > 0.01; tentG.scale.setScalar(0.85 * Math.max(0.01, tn)); tentGlow.material.opacity = 0.3 * val('tentWarm', t, 0) * (0.85 + 0.15 * Math.sin(t * 3));
      const fbv = val('floorBlanket', t, 0) > 0.5; fb.visible = fbv; fb2.visible = fbv;
      const cOn = val('candle', t, 0); flame.visible = flameG.visible = cOn > 0.5; flame.scale.set(1, 1.8 + 0.3 * Math.sin(t * 13), 1); flameG.material.opacity = 0.35 * cOn; candL.intensity = 2.5 * cOn * (0.85 + 0.15 * Math.sin(t * 11));
      const lOn = val('lamp', t, 0); lampG.visible = lOn > 0.5; lampG.material.opacity = 0.5 * lOn; lampL.intensity = 3 * lOn;
      bulbM.color.setHex(lights > 0.5 ? 0xfff3c4 : 0x555b66); roomL.intensity = 4 * lights;
      const tapOn = val('tap', t, 0); stream.visible = tapOn > 0.02; stream.scale.y = Math.max(0.05, tapOn); stream.position.y = 1.0 + 0.11 * (1 - tapOn);
      pipeIce.material.opacity = 0.85 * val('pipeIce', t, 0);
      pots.visible = val('pots', t, 0) > 0.5; tubW.visible = val('tubFull', t, 0) > 0.5;
      fDoorP.rotation.y = -1.6 * val('fridgeOpen', t, 0); fLight.visible = val('fridgeOpen', t, 0) > 0.05;
      food.visible = val('food', t, 0) > 0.5;
      const so = val('stoveOn', t, 0); stoveFl.visible = so > 0.5; stoveFl.scale.set(1, 1 + 0.2 * Math.sin(t * 17), 1); stoveL.intensity = 2.5 * so;
      { const co = val('co', t, 0), a = coS.g.attributes.position.array; for (let i = 0; i < coS.n; i++) { const u = ((i / coS.n) * 3 + t * 0.12) % 1, src = i % 3 === 0 ? exhaust : i % 3 === 1 ? V3(12.3, 1.0, -1.2) : V3(12.2, 1.2, 0.9);
          a[i * 3] = src.x + (hash(i * 2.1) - 0.5) * 3.5 * u - 1.0 * u; a[i * 3 + 1] = src.y + u * 1.8 + 0.2 * Math.sin(t + i); a[i * 3 + 2] = src.z + (hash(i * 3.3) - 0.5) * 3.0 * u + 0.8 * u; }
        coS.g.attributes.position.needsUpdate = true; coS.pts.material.opacity = 0.32 * co; coS.pts.visible = co > 0.01; }
      // ---- Milo ----
      const mx = val('mx', t, 0), mz = val('mz', t, 0.9), mry = val('mry', t, 0);
      const walk = val('walk', t, 0), sit = val('sit', t, 0), lie = val('lie', t, 0), squat = val('squat', t, 0), shiver = val('shiver', t, 0), hug = val('hug', t, 0);
      const eat = val('eat', t, 0), drink = val('drink', t, 0), headH = val('headH', t, 0), shrug = val('shrug', t, 0), wave = val('wave', t, 0), point = val('point', t, 0), carry = val('carry', t, 0), cheer = val('cheer', t, 0), strip = val('strip', t, 0), phone = val('phone', t, 0);
      const bob = walk * Math.abs(Math.sin(t * 7)) * 0.04 + squat * (0.5 - 0.5 * Math.cos(t * 4.5)) * -0.25;
      const shv = shiver * 0.02 * Math.sin(t * 55);
      mW.position.set(mx + shv, (lie > 0.5 ? 0.16 : 0) + bob + (sit > 0.5 ? 0 : 0), mz); mW.rotation.set(0, mry, 0);
      mL.rotation.set(lie > 0.5 ? -Math.PI / 2 : 0, 0, lie > 0.5 ? 0.0 : shv * 2); mL.position.set(0, 0, lie > 0.5 ? 0.95 : 0);
      const st = walk * Math.sin(t * 7);
      const sq = squat * (0.5 - 0.5 * Math.cos(t * 4.5));
      const hand = [null, null], pole = [null, null];
      const J0 = { head: V3(0, 1.84, 0.03), neckB: V3(0, 1.44, 0.03) };
      if (hug > 0.01) { hand[0] = V3(-0.42, 0.66, 0.08).lerp(V3(0.12, 1.12, 0.3), hug); hand[1] = V3(0.42, 0.66, 0.08).lerp(V3(-0.12, 1.1, 0.32), hug); pole[0] = V3(-0.8, -0.3, 0.3); pole[1] = V3(0.8, -0.3, 0.3); }
      if (headH > 0.01) { hand[0] = V3(-0.42, 0.66, 0.08).lerp(V3(-0.36, 1.9, 0.12), headH); hand[1] = V3(0.42, 0.66, 0.08).lerp(V3(0.36, 1.9, 0.12), headH); pole[0] = V3(-1, 0, -0.3); pole[1] = V3(1, 0, -0.3); }
      if (shrug > 0.01) { hand[0] = V3(-0.42, 0.66, 0.08).lerp(V3(-0.55, 1.15, 0.35), shrug); hand[1] = V3(0.42, 0.66, 0.08).lerp(V3(0.55, 1.15, 0.35), shrug); pole[0] = V3(-0.7, -0.8, 0); pole[1] = V3(0.7, -0.8, 0); }
      if (cheer > 0.01) { hand[0] = V3(-0.5, 1.95, 0.15); hand[1] = V3(0.5, 1.95, 0.15); pole[0] = V3(-1, 0, -0.3); pole[1] = V3(1, 0, -0.3); }
      if (wave > 0.01) { hand[1] = V3(0.55, 1.75 + 0.08 * Math.sin(t * 10), 0.2); pole[1] = V3(1, -0.2, -0.4); }
      if (point > 0.01) { hand[1] = V3(0.75, 1.35, 0.25); pole[1] = V3(0.6, -0.5, -0.5); }
      if (carry > 0.01) { hand[0] = V3(-0.25, 1.05, 0.45); hand[1] = V3(0.25, 1.05, 0.45); pole[0] = V3(-0.8, -0.6, 0); pole[1] = V3(0.8, -0.6, 0); }
      if (eat > 0.01) { hand[1] = V3(0.42, 0.66, 0.08).lerp(V3(0.08, 1.62 - 0.3 * sit, 0.38), eat * (0.6 + 0.4 * Math.abs(Math.sin(t * 5)))); pole[1] = V3(0.8, -0.6, 0); }
      if (drink > 0.01) { hand[1] = V3(0.42, 0.66, 0.08).lerp(V3(0.1, 1.62 - 0.3 * sit, 0.36), drink); pole[1] = V3(0.8, -0.6, 0); }
      if (strip > 0.01) { hand[0] = V3(-0.3, 1.3 + 0.2 * Math.sin(t * 6), 0.3); hand[1] = V3(0.3, 1.3 + 0.2 * Math.cos(t * 6), 0.3); }
      if (phone > 0.01) { hand[1] = V3(0.3, 1.78, 0.12); pole[1] = V3(1, -0.5, -0.2); }
      if (sit > 0.5) {
        const J = { fwd: V3(0, 0, 1) }; J.hip = V3(0, 0.62, -0.04); J.hp = [V3(-0.14, 0.6, -0.02), V3(0.14, 0.6, -0.02)]; J.kn = [V3(-0.16, 0.57, 0.4), V3(0.16, 0.57, 0.4)]; J.an = [V3(-0.17, 0.1, 0.46), V3(0.17, 0.1, 0.46)];
        J.neckB = J.hip.clone().add(V3(0, 0.53, 0.06)); J.headQ = Q(0.05 + 0.04 * Math.sin(t * 1.1), 0, 0.03 * Math.sin(t * 0.8)); J.head = J.neckB.clone().add(V3(0, 0.36, 0).applyQuaternion(J.headQ));
        J.sh = [J.neckB.clone().add(V3(-0.33, -0.08, -0.02)), J.neckB.clone().add(V3(0.33, -0.08, -0.02))]; J.el = []; J.wr = [];
        for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1; let tg = hand[s] ? hand[s].clone() : V3(sg * 0.26, 0.82, 0.34); if (hand[s] && !eat && !drink) tg.y -= 0.25; const r = K.ik(J.sh[s], tg, 0.4, 0.4, pole[s] || V3(sg * 0.6, -0.5, -0.4)); J.el.push(r.mid); J.wr.push(r.end); }
        P.pose(J);
      } else {
        M.stand(K, P, { look: 0.05 * Math.sin(t * 0.9) - 0.1 * cheer + 0.15 * hug, tilt: 0.04 * Math.sin(t * 1.3), step: st, crouch: sq + 0.25 * hug, hand, pole });
      }
      const fi = Math.round(val('face', t, 0)); if (fi !== lastFace) { P.face(faces[fi] || 'grin'); lastFace = fi; }
      P.eyesO.forEach(e => { if (e.userData.bs) e.scale.copy(e.userData.bs).multiplyScalar(1 + 0.3 * val('wide', t, 0)); });
      const lay = val('layers', t, 0) > 0.5, socks = val('socks', t, 0) > 0.5, mit = val('mittens', t, 0) > 0.5;
      hat.visible = lay; scarf.visible = scarfTail.visible = lay; faceScarf.visible = val('faceScarf', t, 0) > 0.5;
      P.hand.forEach(h => h.material = socks ? sockM : mit ? mitM : handM0);
      const fr = val('frost', t, 0); P.M.face.color.copy(skin0).lerp(frostC, fr); P.M.skin.color.copy(skin0).lerp(frostC, fr);
      const cx = val('coreX', t, 0); coreG.visible = cx > 0.02;
      const core = val('core', t, 37); coreFill.scale.y = Math.max(0.05, (core - 27) / 10); coreFill.position.y = -0.2 + 0.2 * coreFill.scale.y;
      P.M.shirt.transparent = cx > 0.02; P.M.shirt.opacity = 1 - 0.6 * cx; P.M.shirt.needsUpdate = true;
      const hg = val('heat', t, 0); heatGlow.visible = hg > 0.01; heatGlow.material.opacity = hg * (0.35 + 0.1 * Math.sin(t * 4));
      const swt = val('sweat', t, 0); sweat.forEach((d, i) => { d.visible = swt > 0.05; const u = ((t * 0.7 + i * 0.21) % 1); d.position.set(-0.25 + i * 0.12, 0.18 - u * 0.35, 0.3 - Math.abs(-0.25 + i * 0.12) * 0.3); d.material.color.setHex(swt > 1.5 ? 0xe8f6ff : 0x9fd8ff); });
      const ca = val('coldArrows', t, 0); arrows.forEach((a, i) => { const u = ((t * 0.6 + i * 0.17) % 1); a.position.y = 0.1 + u * 0.5; a.material.opacity = ca * (1 - u); });
      // friend for huddling
      const fOn = val('friend', t, 0); fW.visible = fOn > 0.5;
      if (fOn > 0.5) { fW.position.set(mx + 0.55, mW.position.y, mz); fW.rotation.y = mry; F.g.position.set(0, 0, 0);
        fW.children[0].rotation.set(lie > 0.5 ? -Math.PI / 2 : 0, 0, 0); fW.children[0].position.set(0, 0, lie > 0.5 ? 0.95 : 0);
        M.stand(K, F, { look: 0.1, hand: [V3(-0.42, 0.66, 0.08), V3(-0.5, 1.1, 0.25)] }); }
      // breath puffs (cold)
      P.g.updateMatrixWorld(true);
      { const pw = val('puff', t, 0), mouth = V3(0, -0.12, 0.34).applyMatrix4(P.head.matrixWorld), a = puffS.g.attributes.position.array;
        for (let i = 0; i < puffS.n; i++) { const u = ((i / puffS.n) + t * 0.4) % 1; a[i * 3] = mouth.x + 0.05 * Math.sin(i * 3) + 0.25 * u * Math.sin(mry); a[i * 3 + 1] = mouth.y + u * 0.3; a[i * 3 + 2] = mouth.z + 0.4 * u * Math.cos(mry); }
        puffS.g.attributes.position.needsUpdate = true; puffS.p.material.opacity = 0.5 * pw; puffS.p.visible = pw > 0.01; }
      // anchors
      A.milo.set(mx, 1.0, mz); A.head.copy(V3(0.25, 0.2, 0.2).applyMatrix4(P.head.matrixWorld)); A.hand.copy(V3(0, 0, 0).applyMatrix4(P.hand[1].matrixWorld)); A.chest.copy(V3(0.1, 0.05, 0.28).applyMatrix4(P.torso.matrixWorld));
      A.window.set(-0.8, 2.3, -1.9); A.door.set(-2.4, 0.3, 0.8); A.tent.set(-0.5, 1.3, -0.5); A.tap.set(7.3, 1.15, -1.8); A.pots.set(6.2, 1.3, -1.6); A.tub.set(5.4, 0.7, 0.6); A.fridge.set(9.2, 1.8, -1.1);
      A.food.set(7.2, 1.0, 0.55); A.grill.set(12.3, 1.3, -1.2); A.gen.set(13.2, 0.7, -1.4); A.stove.set(12.2, 1.4, 0.9); A.car.set(15.2, 1.5, -0.6); A.thermo.set(1.15, 2.05, -1.95);
      A.candle.set(-1.8, 0.9, -1.15); A.lamp.set(-1.5, 0.95, -1.15); A.floor.set(0.4, 0.15, 0.9); A.friend.set(mx + 0.6, 1.9, mz);
    }
  };
};
