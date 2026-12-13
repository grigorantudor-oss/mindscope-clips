// Thumbnail: "I Survived 14 Days at -30°C" - the mascot frozen into a block of ice inside a frozen cabin.
window.SCENE_CFG = { env: 'none', mood: 'winter', fog: 0x9fc4e8, fogNear: 6, fogFar: 16, exposure: 1.12 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, clay, tex, hash, glowMat } = K, M = window.KIT_MASCOT;
  // frozen cabin
  const plank = tex(512, 512, (x, w, h) => { for (let i = 0; i < 8; i++) { const c = 150 + 20 * hash(i); x.fillStyle = `rgb(${c - 105},${c - 70},${c - 10})`; x.fillRect(0, i * 64, w, 62); x.fillStyle = 'rgba(30,40,70,.35)'; x.fillRect(0, i * 64 + 62, w, 2); }
    for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(255,255,255,${0.25 * hash(i * 3.3)})`; x.fillRect(hash(i * 1.7) * w, hash(i * 2.9) * h, 3, 1); } });
  plank.wrapS = plank.wrapT = THREE.RepeatWrapping; plank.repeat.set(3, 2);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), clay(0xffffff, 0.8, { map: plank })); wall.position.set(0, 3, -2.4); S.add(wall);
  const side = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), clay(0xffffff, 0.8, { map: plank })); side.position.set(-3.2, 3, 0); side.rotation.y = Math.PI / 2; S.add(side);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), clay(0xeaf4ff, 0.9)); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
  for (let i = 0; i < 14; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.5 + 0.6 * hash(i), 20, 12), clay(0xf6fbff, 0.95)); d.scale.y = 0.3; d.position.set(-3 + 6 * hash(i * 2.2), 0, -2.2 + 2.6 * hash(i * 3.1)); S.add(d); }
  // window with a blizzard
  const bl = tex(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#dfeeff'); g.addColorStop(1, '#a9c8ec'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#fff'; for (let i = 0; i < 140; i++) { x.globalAlpha = 0.4 + 0.6 * hash(i); x.beginPath(); x.arc(hash(i * 1.3) * w, hash(i * 2.1) * h, 1 + 2.5 * hash(i * 4), 0, 7); x.fill(); } });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.3), new THREE.MeshBasicMaterial({ map: bl })); win.position.set(1.7, 2.0, -2.38); S.add(win);
  const fr = clay(0x6b4a33, 0.7); [[0, 0.7, 1.8, 0.12], [0, -0.7, 1.8, 0.12], [0.86, 0, 0.12, 1.5], [-0.86, 0, 0.12, 1.5], [0, 0, 0.06, 1.3], [0, 0, 1.6, 0.06]].forEach(([a, b, w2, h2]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w2, h2, 0.1), fr); m.position.set(1.7 + a, 2.0 + b, -2.33); S.add(m); });
  const sill = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 0.3), clay(0xffffff, 0.9)); sill.position.set(1.7, 1.33, -2.25); S.add(sill);
  // icicles from the top edge (seen at the top of frame)
  const iceM = new THREE.MeshStandardMaterial({ color: 0xcfeaff, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.85, emissive: 0x3a6a9a, emissiveIntensity: 0.15 });
  for (let i = 0; i < 26; i++) { const L = 0.2 + 0.6 * hash(i * 5.5); const c = new THREE.Mesh(new THREE.ConeGeometry(0.05 + 0.04 * hash(i), L, 10), iceM); c.rotation.x = Math.PI; c.position.set(-3 + i * 0.24, 3.25 - L / 2, -2.3 + 0.1 * hash(i)); S.add(c); }
  [[1.7, 1.27, -2.2]].forEach(([x0, y0, z0]) => { for (let i = 0; i < 8; i++) { const L = 0.1 + 0.25 * hash(i * 9); const c = new THREE.Mesh(new THREE.ConeGeometry(0.03, L, 8), iceM); c.rotation.x = Math.PI; c.position.set(x0 - 0.8 + i * 0.22, y0 - L / 2, z0 + 0.1); S.add(c); } });
  // candle on the floor for a warm accent
  if (0) { const cand = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.25, 16), clay(0xfff2d8, 0.6)); cand.position.set(-1.25, 0.125, 0.7); S.add(cand);
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffc36a })); flame.scale.y = 1.8; flame.position.set(-1.25, 0.3, 0.7); S.add(flame);
  const fg = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 12), glowMat(0xff9a3c)); fg.material.opacity = 0.35; fg.position.copy(flame.position); S.add(fg);
  const cl = new THREE.PointLight(0xff9a50, 2.2, 3, 1.5); cl.position.set(-1.25, 0.45, 0.8); S.add(cl); }
  const rimL = new THREE.PointLight(0x7fd4ff, 6, 6, 1.2); rimL.position.set(-1.6, 2.2, -1.0); S.add(rimL);
  // the mascot, frozen into an ice block, shivering
  const P = M(K, { shirt: 0xff7a2f }); P.face('shiver'); P.M.face.color.setHex(0xe4f2ff); P.M.skin.color.setHex(0xe4f2ff);
  const g = new THREE.Group(); g.add(P.g); g.position.set(-0.35, 0, 0.2); g.rotation.y = 0.18; S.add(g);
  M.stand(K, P, { look: 0.05, tilt: 0.06, hand: [V3(-0.18, 1.12, 0.34), V3(0.2, 1.08, 0.36)], pole: [V3(-0.7, -0.5, 0.2), V3(0.7, -0.5, 0.2)] });
  P.eyesO.forEach(e => { if (e.userData.bs) e.scale.copy(e.userData.bs).multiplyScalar(1.35); });
  // snow cap on the head + frost
  const frostT = tex(512, 256, (x, w, h) => { x.clearRect(0, 0, w, h); for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(255,255,255,${0.5 + 0.5 * hash(i)})`; const yy = h * (0.08 + 0.42 * hash(i * 2.7) ** 1.6); x.beginPath(); x.arc(hash(i * 1.9) * w, yy, 1 + 3 * hash(i * 5), 0, 7); x.fill(); } });
  const fro = new THREE.Mesh(new THREE.SphereGeometry(0.336, 48, 24), new THREE.MeshBasicMaterial({ map: frostT, transparent: true, depthWrite: false })); fro.scale.copy(P.skull.scale); P.head.add(fro);
  // ice block up to the chest
  const blockM = new THREE.MeshStandardMaterial({ color: 0xbfe6ff, roughness: 0.06, metalness: 0.05, transparent: true, opacity: 0.62, emissive: 0x2a6a9a, emissiveIntensity: 0.2, depthWrite: false, map: tex(256, 256, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { x.strokeStyle = `rgba(120,170,220,${0.35 * hash(i)})`; x.lineWidth = 2; x.beginPath(); const px = hash(i * 1.1) * w, py = hash(i * 2.3) * h; x.moveTo(px, py); x.lineTo(px + 40 * (hash(i * 3) - 0.5), py + 50 * (hash(i * 4) - 0.5)); x.stroke(); } }) });
  const bg = new THREE.BoxGeometry(1.3, 1.5, 1.05, 6, 7, 5); { const pa = bg.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), k = hash(Math.round(x * 97) * 3.1 + Math.round(y * 89) * 7.3 + Math.round(z * 83) * 1.7);
    pa.setXYZ(i, x * (1 + 0.09 * (k - 0.5)), y + (y > 0.7 ? 0.12 * (k - 0.5) : 0), z * (1 + 0.09 * (hash(k * 13) - 0.5))); } bg.computeVertexNormals(); }
  blockM.flatShading = true; blockM.color.setHex(0xa8dcff);
  const block = new THREE.Mesh(bg, blockM); block.position.set(-0.35, 0.75, 0.22); block.rotation.y = 0.18; block.renderOrder = 3; S.add(block);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(block.geometry, 25), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); edges.position.copy(block.position); edges.rotation.copy(block.rotation); S.add(edges);
  for (let i = 0; i < 9; i++) { const sn = new THREE.Mesh(new THREE.SphereGeometry(0.12 + 0.08 * hash(i * 7), 14, 10), clay(0xffffff, 0.95)); sn.scale.y = 0.35; sn.position.set(-0.35 + (hash(i * 2) - 0.5) * 1.1, 1.5, 0.22 + (hash(i * 3) - 0.5) * 0.9); S.add(sn); }
  // breath cloud
  const br = new THREE.Group(); br.position.set(-0.05, 1.62, 0.8); S.add(br);
  for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.06 + 0.025 * i, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 - 0.06 * i, depthWrite: false })); b.position.set(0.12 * i, 0.04 * i, 0.08 * i); br.add(b); }
  return { update() { window.W3.keys.cam = [[0, [0.55, 1.62, 3.3, -0.05, 1.28, 0.1, 40], 'l']]; window.W3.keys.hand = [[0, 0, 'l']]; } };
};
