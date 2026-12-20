// Documentary Short 08 "What If You Shrunk 1 cm Every Second?" (sci-fi, proportional shrinking). One real-scale room (metres):
//  wood floor, rug, window light, table with a phone, chair, a cat (sitting), a glass of water and a sneaker on the floor, a wall ruler,
//  a glass human (with bones and organs inside) whose height follows the key 'hgt' (m). Dust motes for the macro shots.
window.SCENE_CFG = { env: 'none', mood: 'docwarm', fog: 0x1a120c, fogNear: 30, fogFar: 80, exposure: 1.0 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, C, V3, val, hash, tex, dotTex } = K, A = K.anchors, D = window.KIT_DOC(K), PI = Math.PI;
  D.studio(1.1, { top: '#3a3a40', mid: '#1a1612', bot: '#0a0806', key: 'rgba(255,230,190,1)', rim: 'rgba(160,200,255,1)' });
  K.hemi.intensity = 0.45; K.key.intensity = 0.6; K.rim.intensity = 0.6; C.near = 0.002; C.far = 120; C.updateProjectionMatrix();
  const V2 = p => p.map(q => new THREE.Vector2(Math.max(0, q[0]), q[1]));
  const rbox = (w, h, d, r) => { const g = new THREE.BoxGeometry(w, h, d, 6, 6, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)), c = V3(Math.max(-w / 2 + r, Math.min(w / 2 - r, v.x)), Math.max(-h / 2 + r, Math.min(h / 2 - r, v.y)), Math.max(-d / 2 + r, Math.min(d / 2 - r, v.z))), dv = v.clone().sub(c); if (dv.length() > 1e-6) dv.setLength(r); v.copy(c).add(dv); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
  // ---------- room ----------
  const sky = D.dome(60, D.sky('#2a2420', '#1a1410', '#0a0806'), V3(0, 0, 0));
  const plankT = D.colorMap(1024, (u, v) => { const row = Math.floor(v * 8), f = D.fbm(D.vnoise(71 + row), u * 3 + row * 3.1, v * 90, 4), seam = (v * 8) % 1 < 0.012 ? 0.35 : 1, end = ((u + hash(row) ) * 2) % 1 < 0.004 ? 0.45 : 1; const c = (110 + 70 * f) * seam * end * (0.85 + 0.3 * hash(row + 5)); return [c * 1.1, c * 0.74, c * 0.46]; }, 1);
  plankT.wrapS = plankT.wrapT = THREE.RepeatWrapping; plankT.repeat.set(4, 4); plankT.anisotropy = 8;
  const plankN = D.normalMap(512, (u, v) => D.fbm(D.vnoise(72), u * 6, v * 160, 3) * 0.7 + ((v * 8) % 1 < 0.012 ? 0 : 0.3), 4, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshPhysicalMaterial({ map: plankT, normalMap: plankN, roughness: 0.42, clearcoat: 0.6 })); floor.rotation.x = -PI / 2; S.add(floor);
  const wallM = new THREE.MeshStandardMaterial({ color: 0xd8cfc0, roughness: 0.9 });
  const wallB = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.2), wallM); wallB.position.set(0, 1.6, -1.6); S.add(wallB);
  const wallL = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.2), wallM); wallL.position.set(-2.4, 1.6, 0); wallL.rotation.y = PI / 2; S.add(wallL);
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(8, 0.1, 0.02), new THREE.MeshStandardMaterial({ color: 0xf2efe8 })); skirt.position.set(0, 0.05, -1.59); S.add(skirt);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.5), new THREE.MeshBasicMaterial({ color: 0xfff4e0, toneMapped: false })); win.position.set(-2.39, 1.55, 0.3); win.rotation.y = PI / 2; S.add(win);
  const sunL = new THREE.DirectionalLight(0xfff0d8, 2.4); sunL.position.set(-5, 3.6, 1.5); sunL.target.position.set(0.5, 0, 0.2); sunL.castShadow = true; sunL.shadow.mapSize.set(2048, 2048); sunL.shadow.camera.left = -2.5; sunL.shadow.camera.right = 2.5; sunL.shadow.camera.top = 2.5; sunL.shadow.camera.bottom = -2.5; sunL.shadow.bias = -0.0005; S.add(sunL); S.add(sunL.target);
  const fillL = new THREE.PointLight(0xffe2c0, 3, 8, 1.6); fillL.position.set(1.8, 2.2, 2.4); S.add(fillL);
  const rugT = tex(512, 512, (x, w, h) => { x.fillStyle = '#7a2a24'; x.fillRect(0, 0, w, h); x.strokeStyle = '#d8b878'; x.lineWidth = 10; x.strokeRect(30, 30, w - 60, h - 60); x.lineWidth = 4; x.strokeRect(60, 60, w - 120, h - 120); for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(w / 2, h / 2, 30 + i * 22, 0, 7); x.stroke(); } });
  const rug = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.008, 1.4), new THREE.MeshStandardMaterial({ map: rugT, roughness: 1 })); rug.position.set(1.0, 0.004, 1.2); rug.receiveShadow = true; S.add(rug);
  // ruler on the wall (cm marks)
  const rulT = tex(64, 1024, (x, w, h) => { x.fillStyle = '#f2e6b0'; x.fillRect(0, 0, w, h); x.fillStyle = '#2a2014'; for (let cm = 0; cm <= 200; cm++) { const y = h - cm / 200 * h; x.fillRect(0, y - 1, cm % 10 ? 18 : (cm % 50 ? 32 : 46), 2); } x.font = '700 14px Rubik, sans-serif'; for (let cm = 20; cm < 200; cm += 20) x.fillText(String(cm), 34, h - cm / 200 * h + 5); });
  const ruler = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 2.0), new THREE.MeshStandardMaterial({ map: rulT, roughness: 0.6 })); ruler.position.set(-0.55, 1.0, -1.585); S.add(ruler);
  // table, phone, chair
  const woodT = D.colorMap(256, (u, v) => { const f = D.fbm(D.vnoise(41), u * 3, v * 40, 3); const c = 70 + 50 * f; return [c * 1.2, c * 0.8, c * 0.5]; }, 2);
  const woodM = D.wet(0xffffff, 0.4, { map: woodT, clearcoat: 0.5 });
  const table = new THREE.Group(); table.position.set(0.15, 0, -0.75); S.add(table); { const tp = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.04, 0.75), woodM); tp.position.y = 0.75; tp.castShadow = tp.receiveShadow = true; table.add(tp); [[-0.55, -0.32], [0.55, -0.32], [-0.55, 0.32], [0.55, 0.32]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.73, 0.05), woodM); l.position.set(x, 0.365, z); l.castShadow = true; table.add(l); }); }
  const phC = tex(128, 256, (x, w, h) => { x.fillStyle = '#0e1626'; x.fillRect(0, 0, w, h); x.fillStyle = '#3a7aff'; x.fillRect(0, 0, w, 28); for (let i = 0; i < 12; i++) { x.fillStyle = ['#ff5a5a', '#2ad86a', '#f2c230', '#3a9aff'][i % 4]; x.fillRect(14 + (i % 4) * 27, 50 + Math.floor(i / 4) * 34, 20, 20); } x.fillStyle = '#ffffff'; x.font = '700 22px Rubik, sans-serif'; x.fillText('12:00', 34, 20); });
  const phone = new THREE.Group(); phone.position.set(0.05, 0.772, -0.55); phone.rotation.y = 0.3; S.add(phone); phone.add(new THREE.Mesh(rbox(0.075, 0.008, 0.155, 0.003), D.metal(0x1a1c20, 0.3))); { const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.148), new THREE.MeshBasicMaterial({ map: phC, toneMapped: false })); sc.rotation.x = -PI / 2; sc.position.y = 0.0045; phone.add(sc); }
  const chair = new THREE.Group(); chair.position.set(0.95, 0, -0.35); chair.rotation.y = -0.5; S.add(chair); [[0, 0.45, 0, 0.44, 0.04, 0.42], [0, 0.72, -0.19, 0.44, 0.5, 0.03]].forEach(([x, y, z, w, h, d]) => { const b = new THREE.Mesh(rbox(w, h, d, 0.012), woodM); b.position.set(x, y, z); b.castShadow = true; chair.add(b); });
  [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.015, 0.45, 10), woodM); l.position.set(x, 0.225, z); l.castShadow = true; chair.add(l); });
  // glass of water, sneaker
  const glassG = new THREE.Group(); glassG.position.set(-0.35, 0, 0.95); S.add(glassG);
  glassG.add(new THREE.Mesh(new THREE.LatheGeometry(V2([[0, 0], [0.032, 0], [0.034, 0.004], [0.036, 0.12], [0.0345, 0.12], [0.0325, 0.006], [0, 0.006]]), 64), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.25, envMapIntensity: 2.5, side: THREE.DoubleSide, depthWrite: false })));
  glassG.add(new THREE.Mesh(new THREE.LatheGeometry(V2([[0, 0.007], [0.032, 0.007], [0.034, 0.085], [0, 0.085]]), 48), new THREE.MeshPhysicalMaterial({ color: 0xcfe8ff, roughness: 0.05, transparent: true, opacity: 0.4, clearcoat: 1, depthWrite: false })));
  const shoe = new THREE.Group(); shoe.position.set(0.55, 0, 0.85); shoe.rotation.y = 0.7; S.add(shoe);
  { const up = new THREE.Mesh(rbox(0.1, 0.085, 0.27, 0.035), new THREE.MeshStandardMaterial({ color: 0x1c2c5a, roughness: 0.8 })); up.position.set(0, 0.07, -0.01); up.castShadow = true; shoe.add(up); const sole = new THREE.Mesh(rbox(0.108, 0.03, 0.29, 0.012), new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.7 })); sole.position.y = 0.015; sole.castShadow = true; shoe.add(sole);
    const col = new THREE.Mesh(rbox(0.09, 0.05, 0.12, 0.025), new THREE.MeshStandardMaterial({ color: 0x2a3a6a, roughness: 0.8 })); col.position.set(0, 0.12, -0.07); shoe.add(col); for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.06, 6), new THREE.MeshStandardMaterial({ color: 0xffffff })); l.rotation.z = PI / 2; l.position.set(0, 0.112 - i * 0.004, 0.0 + i * 0.022); shoe.add(l); } }
  // the cat (sitting), facing +x
  const furT = tex(256, 256, (x, w, h) => { x.fillStyle = '#c87a34'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(110,50,16,.65)'; x.lineWidth = 9; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(0, i * 30 + 10); for (let k = 0; k <= 8; k++) x.lineTo(k * 32, i * 30 + 10 + 8 * Math.sin(k + i)); x.stroke(); } for (let i = 0; i < 2000; i++) { x.fillStyle = `rgba(255,220,170,${0.15 * hash(i)})`; x.fillRect(hash(i + 1) * w, hash(i + 2) * h, 1, 4); } });
  const furM = new THREE.MeshPhysicalMaterial({ map: furT, roughness: 0.85, sheen: 1, sheenRoughness: 0.5, sheenColor: new THREE.Color(0xffd8a0) });
  const cat = new THREE.Group(); cat.position.set(-0.75, 0, 0.55); cat.rotation.y = PI / 2; S.add(cat);
  { const body = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 30), furM); body.scale.set(0.11, 0.16, 0.14); body.position.set(0, 0.15, -0.03); body.rotation.x = -0.35; body.castShadow = true; cat.add(body);
    const chest = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), new THREE.MeshPhysicalMaterial({ color: 0xf4e2c8, roughness: 0.9, sheen: 1, sheenColor: new THREE.Color(0xffffff) })); chest.scale.set(0.07, 0.09, 0.05); chest.position.set(0, 0.2, 0.07); cat.add(chest);
    const head = new THREE.Group(); head.position.set(0, 0.33, 0.06); cat.add(head); cat.userData.head = head; const hd = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 28), furM); hd.scale.set(0.075, 0.068, 0.07); hd.castShadow = true; head.add(hd);
    const muz = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), new THREE.MeshPhysicalMaterial({ color: 0xf6e8d4, roughness: 0.9, sheen: 1 })); muz.scale.set(0.035, 0.025, 0.03); muz.position.set(0, -0.02, 0.055); head.add(muz);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.008, 12, 10), D.wet(0xd06878, 0.3)); nose.position.set(0, -0.006, 0.082); head.add(nose);
    [-1, 1].forEach(s => { const ear = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.05, 4), furM); ear.position.set(s * 0.045, 0.06, -0.005); ear.rotation.set(-0.15, 0.6 * s, -s * 0.35); head.add(ear);
      const e = D.eye(0.014, 24); e.position.set(s * 0.03, 0.012, 0.055); e.rotation.y = s * 0.25; e.scale.set(1, 1, 0.85); head.add(e);
      for (let k = 0; k < 3; k++) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.0006, 0.0003, 0.09, 4), new THREE.MeshBasicMaterial({ color: 0xf8f8f0 })); w.rotation.z = PI / 2 + s * (0.12 * k - 0.12); w.position.set(s * 0.06, -0.022 - 0.004 * k, 0.07); head.add(w); }
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.14, 6, 12), furM); leg.position.set(s * 0.04, 0.08, 0.07); cat.add(leg); const paw = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0xf4e2c8, roughness: 0.9 })); paw.scale.y = 0.6; paw.position.set(s * 0.04, 0.012, 0.085); cat.add(paw);
      const hip = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), furM); hip.scale.set(0.05, 0.07, 0.09); hip.position.set(s * 0.07, 0.06, -0.06); cat.add(hip); });
    const tailC = new THREE.CatmullRomCurve3([V3(0, 0.04, -0.16), V3(0.08, 0.01, -0.2), V3(0.2, 0.01, -0.12), V3(0.24, 0.03, 0.02)]); cat.add(new THREE.Mesh(new THREE.TubeGeometry(tailC, 30, 0.018, 10), furM)); }
  // ---------- the glass human with bones and organs ----------
  const P = D.glassPerson({ noEars: true, noNose: true, glass: { color: 0xcfe6ff, fill: 0x1a2a3a, alpha: 0.12, rimA: 0.9, power: 2.0 } }); S.add(P.g);
  [-1, 1].forEach(s => { const e = D.eye(0.045, 32); e.position.set(s * 0.12, 0.03, 0.283); P.head.add(e); });
  const boneM = new THREE.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.5, emissive: new THREE.Color(0x3a3630) }), organ = (c) => D.wet(c, 0.35, { emissive: new THREE.Color(c).multiplyScalar(0.25) });
  const bones = []; [...P.uArm, ...P.fArm, ...P.thigh, ...P.shin].forEach(m => { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.26, 4, 10), boneM); b.renderOrder = 1; m.add(b); bones.push(b); });
  const spine = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.42, 4, 10), boneM); P.torso.add(spine); spine.position.z = -0.12; bones.push(spine);
  for (let k = 0; k < 5; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.2 - 0.012 * Math.abs(k - 2), 0.012, 6, 28, PI * 1.6), boneM); r.rotation.set(PI / 2, 0, PI * 0.7); r.position.set(0, 0.12 - k * 0.06, -0.02); P.torso.add(r); bones.push(r); }
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 18), boneM); skull.scale.set(1, 1.05, 1.05); P.head.add(skull); bones.push(skull);
  const heart = new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 16), organ(0xc0182a)); heart.position.set(0.04, 0.06, 0.06); P.torso.add(heart);
  const lungs = [-1, 1].map(s => { const l = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 16), organ(0xe890a0)); l.scale.set(0.08, 0.13, 0.08); l.position.set(s * 0.1, 0.06, 0.0); P.torso.add(l); return l; });
  const brainO = D.brain({ seg: 60 }); brainO.scale.setScalar(0.12); brainO.position.set(0, 0.05, 0); P.head.add(brainO);
  const inner = [...bones, heart, ...lungs, brainO];
  const sparkle = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xbfe8ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); S.add(sparkle);
  const motes = D.points(500, { size: 0.0016, color: 0xfff0d0, opacity: 0, place: (i, t, o) => { const c = C.position; o[0] = c.x + (hash(i) - 0.5) * 0.4 + 0.01 * Math.sin(t * 0.5 + i); o[1] = Math.max(0.001, c.y + (hash(i + 1) - 0.5) * 0.2 + 0.006 * Math.sin(t * 0.3 + i * 2)); o[2] = c.z + (hash(i + 2) - 0.5) * 0.4; } });

  ['l_mus', 'l_bone', 'l_org', 'ppl'].forEach(k => A[k] = V3());
  const tmp = V3();
  return {
    update(t) {
      const h = Math.max(0.0001, val('hgt', t, 1.8)), sc = h / 2.05, pp = val('ppos', t, [0.0, 0, 0.35, 0]);
      P.g.scale.setScalar(sc); P.g.position.set(pp[0], pp[1], pp[2]); P.g.rotation.y = pp[3]; P.g.visible = h > 0.0003;
      const cl = val('climb', t, 0), look = val('plook', t, 0.05);
      if (cl > 0.001) D.stand(P, { lean: 0.25 * cl, look: 0.2, step: 0.9 * cl, crouch: 0.4 * cl, hand: [V3(-0.3, 1.0 + 0.2 * cl, 0.45), V3(0.3, 1.0 + 0.2 * cl, 0.45)] });
      else D.stand(P, { lean: 0.03 + 0.02 * Math.sin(t * 0.8), look, turn: val('pturn', t, 0), hand: [V3(-0.42, 0.66 + 0.02 * Math.sin(t), 0.08), V3(0.42, 0.66, 0.08)] });
      const iv = val('inner', t, 0); inner.forEach(m => m.visible = iv > 0.01); P.glass.uniforms.uA.value = 0.12 - 0.06 * iv;
      cat.userData.head.rotation.set(0.15 + 0.1 * Math.sin(t * 0.7), val('catlook', t, 0.2) + 0.08 * Math.sin(t * 0.5), 0.05 * Math.sin(t * 0.9));
      const sp = val('spark', t, 0); sparkle.material.opacity = sp; sparkle.position.set(pp[0], 0.004 + h * 0.5, pp[2]); sparkle.scale.setScalar(0.001 + 0.0035 * sp);
      motes.mat.opacity = 0.7 * val('motes', t, 0); if (motes.mat.opacity > 0.01) motes.update(t);
      P.g.updateMatrixWorld(true);
      A.l_mus.copy(P.thigh[0].getWorldPosition(tmp)); A.l_bone.copy(P.shin[1].getWorldPosition(V3())); A.l_org.copy(heart.getWorldPosition(V3())); A.ppl.set(pp[0], h, pp[2]);
    },
    after(t) {
      const m = Math.round(val('trk', t, 0));
      if (m === 1) { // relative to the person: offset scaled by the current height
        const h = Math.max(0.008, val('hgt', t, 1.8)), pp = val('ppos', t, [0, 0, 0.35, 0]), o = val('poff', t, [0.6, 0.55, 1.2, 0.5, 2]);
        C.position.set(pp[0] + o[0] * h, Math.max(0.0015, o[1] * h), pp[2] + o[2] * h); C.lookAt(pp[0], o[3] * h, pp[2]); C.fov = o[4] > 5 ? o[4] : C.fov; C.updateProjectionMatrix(); }
    }
  };
};
