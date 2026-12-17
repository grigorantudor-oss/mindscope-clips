// "What If a Magnitude 15 Earthquake Hit?" A cosy earthquake lab: wooden floor, a giant magnitude dial on the back wall
// (0-15, red zone), a desk seismograph whose pen scribbles on a moving paper drum, a hologram Earth on a pedestal (pins
// for Chile and Sumatra, a red fault line that tries to wrap the planet), a stack of energy blocks that multiplies x32
// per step and a fiery asteroid for comparison. The whole room shakes on the big moments. Loop returns to M15.
window.SCENE_CFG = { env: 'none', mood: 'room', fog: 0xe8d8c0, fogNear: 14, fogFar: 40, exposure: 1.05 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, dotTex, tex } = K, A = K.anchors;
  const room = new THREE.Group(); S.add(room);
  const plank = tex(512, 512, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#c8925a' : '#b8824a'; x.fillRect(0, i * h / 8, w, h / 8); x.fillStyle = 'rgba(0,0,0,.12)'; x.fillRect(0, i * h / 8, w, 3); } });
  plank.wrapS = plank.wrapT = THREE.RepeatWrapping; plank.repeat.set(3, 3);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshStandardMaterial({ map: plank, roughness: 0.8 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; room.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), clay(0xf2e2c8, 0.9)); wall.position.set(0, 3.5, -2.6); wall.receiveShadow = true; room.add(wall);
  const skirting = new THREE.Mesh(new THREE.BoxGeometry(14, 0.2, 0.06), clay(0x8a5a3a, 0.7)); skirting.position.set(0, 0.1, -2.56); room.add(skirting);
  // giant magnitude dial on the wall
  const dialT = tex(1024, 560, (x, w, h) => { const cx = w / 2, cy = h - 40, R = 470;
    x.fillStyle = '#fffaf0'; x.beginPath(); x.arc(cx, cy, R + 20, Math.PI, 0); x.fill();
    const band = (a0, a1, col) => { x.strokeStyle = col; x.lineWidth = 60; x.beginPath(); x.arc(cx, cy, R - 40, Math.PI + a0 * Math.PI / 15, Math.PI + a1 * Math.PI / 15); x.stroke(); };
    band(0, 5, '#7fd08a'); band(5, 8, '#ffd34d'); band(8, 9.6, '#ff9a4a'); band(9.6, 15, '#e8352e');
    x.fillStyle = '#2b2140'; x.font = '900 46px Rubik, Arial'; x.textAlign = 'center';
    for (let m = 0; m <= 15; m++) { const a = Math.PI + m * Math.PI / 15, r0 = R - 90; x.fillRect(0, 0, 0, 0);
      x.save(); x.translate(cx + Math.cos(a) * (R - 2), cy + Math.sin(a) * (R - 2)); x.rotate(a + Math.PI / 2); x.fillRect(-3, 0, 6, m % 5 ? 24 : 40); x.restore();
      if (m % 3 === 0 || m === 15) x.fillText(String(m), cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 + 16); }
    x.font = '900 52px Rubik, Arial'; x.fillText('MAGNITUDE', cx, cy - 120); });
  const dial = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.52), new THREE.MeshStandardMaterial({ map: dialT, transparent: true, roughness: 0.6 })); dial.position.set(0, 3.45, -2.5); room.add(dial);
  const needle = new THREE.Group(); needle.position.set(0, 3.45 - 1.26 + 0.18, -2.45); room.add(needle);
  const nd = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.9, 0.04), clay(0x2b2140, 0.4)); nd.position.y = 0.95; needle.add(nd);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 24), clay(0xe8352e, 0.4)); hub.rotation.x = Math.PI / 2; needle.add(hub);
  const xMark = new THREE.Group(); [-1, 1].forEach(sd => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.5, 0.05), clay(0xe8352e, 0.4)); b.rotation.z = sd * 0.75; xMark.add(b); });
  xMark.position.set(1.35, 3.9, -2.4); xMark.scale.setScalar(0.001); room.add(xMark);
  // desk + seismograph
  const desk = new THREE.Group(); desk.position.set(-2.3, 0, -0.9); room.add(desk);
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.9), clay(0x8a5a3a, 0.7)); top.position.y = 0.9; top.castShadow = true; desk.add(top);
  [[-0.8, -0.38], [0.8, -0.38], [-0.8, 0.38], [0.8, 0.38]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.9, 0.07), clay(0x6a4a2a)); l.position.set(x, 0.45, z); desk.add(l); });
  const traceC = document.createElement('canvas'); traceC.width = 1024; traceC.height = 256; const tx = traceC.getContext('2d');
  const traceT = new THREE.CanvasTexture(traceC); if ('colorSpace' in traceT) traceT.colorSpace = THREE.SRGBColorSpace;
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.1, 32), new THREE.MeshStandardMaterial({ map: traceT, roughness: 0.7 })); drum.rotation.z = Math.PI / 2; drum.position.set(0, 1.18, -0.05); desk.add(drum);
  const arm = new THREE.Group(); arm.position.set(0.0, 1.35, -0.45); desk.add(arm);
  const armB = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.42), clay(0x2b2140, 0.4)); armB.position.z = 0.2; arm.add(armB);
  const pen = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 8), clay(0xe8352e, 0.4)); pen.rotation.x = Math.PI; pen.position.set(0, -0.06, 0.4); arm.add(pen);
  const box2 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.3), clay(0x2f6a8a, 0.5)); box2.position.set(0.0, 1.1, -0.42); desk.add(box2);
  // hologram Earth on a pedestal
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.9, 24), clay(0xdedede, 0.4, { metalness: 0.3 })); ped.position.set(2.3, 0.45, -0.9); ped.castShadow = true; room.add(ped);
  const earthT = tex(1024, 512, (x, w, h) => { x.fillStyle = '#2a7fc8'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { x.fillStyle = i % 4 ? '#5fb85a' : '#d8b878'; x.beginPath(); x.ellipse(w * hash(i + 3), h * (0.18 + 0.64 * hash(i + 5)), 40 + 110 * hash(i + 7), 26 + 60 * hash(i + 9), hash(i + 11) * 3, 0, 7); x.fill(); } });
  const holo = new THREE.Group(); holo.position.set(2.3, 1.75, -0.9); room.add(holo);
  const earth = new THREE.Mesh(new THREE.SphereGeometry(0.7, 48, 32), new THREE.MeshStandardMaterial({ map: earthT, roughness: 0.6, emissive: new THREE.Color(0x3fa8ff), emissiveIntensity: 0.12 })); holo.add(earth);
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.76, 32, 20), new THREE.MeshBasicMaterial({ color: 0x7fd8ff, transparent: true, opacity: 0.15, wireframe: true })); holo.add(shell);
  const pinAt = (u, v, col) => { const ph = u * Math.PI * 2, th = v * Math.PI; const n = V3(-Math.cos(ph) * Math.sin(th), Math.cos(th), Math.sin(ph) * Math.sin(th));
    const g = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 6), clay(0x2b2140)); st.position.y = 0.11; g.add(st);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), clay(col, 0.4)); hd.position.y = 0.23; g.add(hd);
    g.position.copy(n.clone().multiplyScalar(0.69)); g.quaternion.setFromUnitVectors(V3(0, 1, 0), n); g.scale.setScalar(0.001); earth.add(g); return { g, n }; };
  const chile = pinAt(0.29, 0.71, 0xe8352e), sumatra = pinAt(0.79, 0.52, 0xff9a4a);
  // fault line that tries to wrap the planet
  const fault = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.035, 8, 120, Math.PI * 2), new THREE.MeshBasicMaterial({ color: 0xff2a1a, toneMapped: false })); const faultG = new THREE.Group(); faultG.rotation.set(1.1, 0, 0.45); faultG.add(fault); room.add(faultG); faultG.position.copy(holo.position);
  // vibration rings around the hologram
  const vibM = new THREE.MeshBasicMaterial({ color: 0x7fd8ff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
  const vibs = [0, 1, 2].map(() => { const r = new THREE.Mesh(new THREE.RingGeometry(0.78, 0.82, 64), vibM.clone()); holo.add(r); return r; });
  // energy blocks (x32 per step) and the asteroid
  const blocks = new THREE.Group(); blocks.position.set(0.2, 0, 1.4); room.add(blocks);
  blocks.position.set(1.0, 0, 2.0);
  const bm = [0xffd34d, 0xff9a4a, 0xe8352e]; const bl = []; let bx = 0, prev = 0;
  for (let i = 0; i < 6; i++) { const s = 0.16 * Math.pow(1.7, i); if (i) bx += prev / 2 + 0.06 + s / 2; prev = s;
    const g = new THREE.Group(); g.position.set(bx, 0, 0); blocks.add(g);
    const b = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), clay(bm[Math.min(2, i >> 1)], 0.5)); b.castShadow = true; b.position.y = s / 2; g.add(b); bl.push(g); }
  const ast = new THREE.Group(); ast.position.set(3.0, 2.0, 2.0); room.add(ast);
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 1), clay(0x6a5a4a, 0.9)); ast.add(rock);
  const fire = new THREE.Group(); ast.add(fire);
  [[0, 0, 1.0, 0xffd06a], [0.26, 0.2, 0.8, 0xff9a2a], [0.48, 0.38, 0.62, 0xff6a1a], [0.66, 0.53, 0.45, 0xe8352e]].forEach(([x, y, sc, col]) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: col, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })); sp.position.set(x, y, -0.05); sp.scale.setScalar(sc); fire.add(sp); });
  // dust shaken loose
  const dn = 200, dG = new THREE.BufferGeometry(); dG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(dn * 3), 3));
  const dust = new THREE.Points(dG, new THREE.PointsMaterial({ size: 0.1, map: dotTex, color: 0xd8c4a0, transparent: true, opacity: 0, depthWrite: false })); S.add(dust);
  // hosts
  const D = window.KIT_DUO(K, {
    leo: { shirt: 0xe8352e, sleeve: 0xe8352e, pants: 0x2f3e66, hair: 0x5a3a22, hairStyle: 'short', shoes: 0xffd34d },
    ava: { shirt: 0x5fb85a, sleeve: 0x5fb85a, pants: 0x2b2b3a, hair: 0x1d140f, hairStyle: 'pony', glasses: true, shoes: 0x2b2140 },
  });
  ['dial', 'seis', 'earth', 'chile', 'sumatra', 'blocks', 'ast', 'leo', 'ava'].forEach(k => A[k] = V3());
  let lastDraw = -1;
  return {
    update(t) {
      const sh = val('shake', t, 0); room.position.set(sh * 0.04 * Math.sin(t * 61), sh * 0.03 * Math.sin(t * 47 + 1), 0); room.rotation.z = sh * 0.006 * Math.sin(t * 37);
      // needle: magnitude 0..15 over a half circle (left = 0, right = 15)
      const mag = val('mag', t, 15); needle.rotation.z = Math.PI / 2 - (mag / 15) * Math.PI + 0.02 * sh * Math.sin(t * 50);
      xMark.scale.setScalar(Math.max(0.001, val('xmark', t, 0)));
      // seismograph trace: amplitude follows the shaking
      const amp = val('trace', t, 1); if (Math.abs(t - lastDraw) > 1e-3) { lastDraw = t; tx.fillStyle = '#fffaf0'; tx.fillRect(0, 0, 1024, 256);
        tx.strokeStyle = 'rgba(43,33,64,.15)'; tx.lineWidth = 2; for (let i = 0; i < 16; i++) { tx.beginPath(); tx.moveTo(i * 64, 0); tx.lineTo(i * 64, 256); tx.stroke(); }
        tx.strokeStyle = '#e8352e'; tx.lineWidth = 5; tx.beginPath(); for (let i = 0; i <= 256; i++) { const u = i / 256, tt = t - u * 2.5;
          const a = val('trace', tt, 1); const y = 128 + a * 110 * Math.sin(tt * 47 + Math.sin(tt * 13) * 3) * (0.5 + 0.5 * Math.sin(tt * 5.3)); i ? tx.lineTo(u * 1024, y) : tx.moveTo(u * 1024, y); } tx.stroke(); traceT.needsUpdate = true; }
      drum.rotation.x = t * 0.8; arm.rotation.y = 0.25 * amp * Math.sin(t * 47) * (0.5 + 0.5 * Math.sin(t * 5.3));
      // hologram Earth
      holo.rotation.y = val('erot', t, 0.6) + 0.06 * Math.sin(t * 0.6); const vb = val('vib', t, 0); earth.scale.set(1 + 0.04 * vb * Math.sin(t * 40), 1 - 0.04 * vb * Math.sin(t * 40), 1 + 0.04 * vb * Math.cos(t * 40));
      vibs.forEach((r, i) => { const u = (t * 1.2 + i / 3) % 1; r.scale.setScalar(1 + u * 0.9); r.material.opacity = 0.6 * vb * (1 - u); r.lookAt(holo.localToWorld(V3(0, 0, 0)).add(V3(0, 0, 5))); });
      chile.g.scale.setScalar(Math.max(0.001, val('pchile', t, 0))); sumatra.g.scale.setScalar(Math.max(0.001, val('psum', t, 0)));
      const fl = val('fault', t, 0); fault.visible = fl > 0.01; fault.geometry.dispose(); fault.geometry = new THREE.TorusGeometry(0.73, 0.035, 8, 120, Math.max(0.01, fl * Math.PI * 2 * 0.85)); fault.rotation.z = -1.9;
      // energy blocks + asteroid
      const bk = val('blocks', t, 0); bl.forEach((b, i) => { const u = Math.max(0, Math.min(1, bk * 6 - i)); b.scale.setScalar(Math.max(0.001, u)); });
      blocks.visible = bk > 0.01;
      const as = val('ast', t, 0); ast.visible = as > 0.01; ast.scale.setScalar(Math.max(0.001, as)); rock.rotation.set(t * 0.7, t * 0.5, 0); fire.scale.setScalar(1 + 0.12 * Math.sin(t * 20)); ast.position.set(3.0 - 0.35 * as, 2.0 + 0.05 * Math.sin(t * 3), 2.0);
      { const a = dG.attributes.position.array; for (let i = 0; i < dn; i++) { const ph = (t * 0.6 + hash(i)) % 1; a[i * 3] = (hash(i + 1) - 0.5) * 9; a[i * 3 + 1] = 5.5 - ph * 5.5; a[i * 3 + 2] = -2 + 3 * hash(i + 2); }
        dG.attributes.position.needsUpdate = true; dust.material.opacity = 0.6 * sh; dust.visible = sh > 0.02; }
      // hosts
      const lAsk = val('l_ask', t, 0), wow = val('l_wow', t, 0);
      let lg = D.blend(null, lAsk > 0.01 ? D.G.explain(t) : null, lAsk); if (wow > 0.5) lg = D.G.head();
      D.pose(D.leo, t, { x: -0.55, y: 0, z: 0.35, ry: 0.25, scale: 0.72, mood: wow > 0.5 ? 'wow' : undefined, hand: lg.hand, pole: lg.pole, crouch: 0.15 * sh });
      const ae = val('a_exp', t, 0), ap = val('a_point', t, 0), aw = val('a_wall', t, 0);
      let ag = D.blend(null, ae > 0.01 ? D.G.explain(t + 1) : null, ae); if (ap > 0.01) ag = D.blend(ag, D.G.point(1, 0.3), ap); if (aw > 0.01) ag = D.blend(ag, D.G.point(-1, 0.9), aw);
      D.pose(D.ava, t, { x: 0.55, y: 0, z: 0.35, ry: -0.25, scale: 0.72, hand: ag.hand, pole: ag.pole, crouch: 0.15 * sh });
      A.dial.set(0.9, 3.9, -2.45); A.seis.set(-2.3, 1.45, -0.9); A.earth.set(2.3, 2.5, -0.9); room.updateMatrixWorld(true);
      chile.g.localToWorld(A.chile.set(0, 0.23, 0)); sumatra.g.localToWorld(A.sumatra.set(0, 0.23, 0));
      A.blocks.set(6.4, 2.3, 2.0); ast.getWorldPosition(A.ast); A.leo.set(-0.55, 1.45, 0.35); A.ava.set(0.55, 1.45, 0.35);
    }
  };
};
