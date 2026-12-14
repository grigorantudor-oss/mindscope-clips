// "Ketchup was once sold as medicine": an 1830s apothecary in warm sepia. Milo (top hat when he plays the doctor) beside a wooden counter
// with show globes, a tomato basket and a big pill jar; shelves of coloured bottles behind. Props: modern squeeze bottle, old ketchup bottle,
// a pill, a magnifier, a cone of fries.
window.SCENE_CFG = { env: 'none', mood: 'golden', fog: 0x6a4a3a, fogNear: 9, fogFar: 22, exposure: 1.08 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, tex, glowMat, dotTex } = K, M = window.KIT_MASCOT, A = K.anchors;
  // ---------------- shop ----------------
  const W = new THREE.Group(); S.add(W);
  const flT = tex(512, 512, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = ['#8a5a36', '#7d5030', '#93623b', '#845632'][i % 4]; x.fillRect(0, i * 64, w, 64);
      x.fillStyle = 'rgba(40,20,10,.35)'; x.fillRect(0, i * 64, w, 3); for (let k = 0; k < 3; k++) { x.fillRect(((i * 97 + k * 173) % 512), i * 64, 3, 64); } } });
  flT.wrapS = flT.wrapT = THREE.RepeatWrapping; flT.repeat.set(4, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), clay(0xffffff, 0.7, { map: flT })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; W.add(floor);
  const wpT = tex(256, 256, (x, w, h) => { x.fillStyle = '#e9d6a6'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#dcc48e' : '#e9d6a6'; x.fillRect(i * 32, 0, 32, h); }
      x.fillStyle = '#b8434a'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.beginPath(); x.arc(i * 32 + 16, j * 32 + 16, 3, 0, 7); x.fill(); } });
  wpT.wrapS = wpT.wrapT = THREE.RepeatWrapping; wpT.repeat.set(5, 3);
  const wallM = clay(0xffffff, 0.85, { map: wpT });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), wallM); back.position.set(0, 3.5, -2.6); back.receiveShadow = true; W.add(back);
  const side = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), wallM); side.position.set(-3.6, 3.5, 0); side.rotation.y = Math.PI / 2; W.add(side);
  const side2 = side.clone(); side2.position.x = 3.8; side2.rotation.y = -Math.PI / 2; W.add(side2);
  const woodM = clay(0x6b3f22, 0.6), woodL = clay(0x8a552d, 0.55), brass = clay(0xd9a441, 0.3, { metalness: 0.6 });
  const wain = new THREE.Mesh(new THREE.BoxGeometry(14, 1.0, 0.06), woodM); wain.position.set(0, 0.5, -2.56); W.add(wain);
  // tall shelves with coloured bottles on the back wall
  const bottleCols = [0x2f6fb8, 0x3f9a5a, 0xc0473a, 0x8a5ab8, 0xe0a83a, 0x2f8f8a];
  const shelfBottles = [];
  for (let r = 0; r < 4; r++) {
    const sh = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.06, 0.38), woodL); sh.position.set(-0.4, 1.3 + r * 0.55, -2.38); sh.castShadow = true; W.add(sh);
    for (let i = 0; i < 11; i++) { const c = bottleCols[(i * 3 + r) % 6], h = 0.22 + 0.12 * hash(i * 7 + r);
      const gm = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.15, transmission: 0.35, transparent: true, opacity: 0.88, clearcoat: 1 });
      const b = new THREE.Group(); b.position.set(-2.5 + i * 0.42 + 0.08 * hash(i + r), 1.33 + r * 0.55, -2.36); W.add(b);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, h, 16), gm); body.position.y = h / 2; b.add(body);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.07, 12), gm); neck.position.y = h + 0.035; b.add(neck);
      const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.025, 0.04, 10), clay(0xb88a5a, 0.8)); cork.position.y = h + 0.09; b.add(cork);
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.08), clay(0xf5ead0, 0.9)); lab.position.set(0, h * 0.45, 0.081); b.add(lab);
      shelfBottles.push(b); }
  }
  const uprights = [-2.75, 1.95].map(x => { const u = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.4, 0.4), woodL); u.position.set(x, 2.1, -2.38); W.add(u); return u; });
  // "tomato pills" boxes that appear on the top shelf
  const pillBoxT = tex(256, 160, (x, w, h) => { x.fillStyle = '#f3e2b8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a2a20'; x.lineWidth = 8; x.strokeRect(6, 6, w - 12, h - 12);
    x.fillStyle = '#c0392b'; x.font = '900 40px Georgia'; x.textAlign = 'center'; x.fillText('TOMATO', w / 2, 64); x.fillText('PILLS', w / 2, 110); x.font = '700 20px Georgia'; x.fillStyle = '#5a2a10'; x.fillText('CURES ALL!', w / 2, 140); });
  const pillBoxes = [];
  for (let i = 0; i < 7; i++) { const pb = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.16), [clay(0xe8d3a0, 0.7), clay(0xe8d3a0, 0.7), clay(0xe8d3a0, 0.7), clay(0xe8d3a0, 0.7), clay(0xffffff, 0.7, { map: pillBoxT }), clay(0xe8d3a0, 0.7)]);
    pb.position.set(-2.3 + i * 0.62, 3.07 + 0.11, -2.3); pb.castShadow = true; W.add(pb); pillBoxes.push(pb); }
  // hanging sign
  const signT = tex(512, 160, (x, w, h) => { x.fillStyle = '#2a1a10'; x.fillRect(0, 0, w, h); x.strokeStyle = '#d9a441'; x.lineWidth = 10; x.strokeRect(10, 10, w - 20, h - 20);
    x.fillStyle = '#f2d48a'; x.font = '900 64px Georgia'; x.textAlign = 'center'; x.fillText('APOTHECARY', w / 2, 102); });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.62), new THREE.MeshStandardMaterial({ map: signT, roughness: 0.6 })); sign.position.set(-0.3, 4.45, -2.5); W.add(sign);
  // window on the right wall with a warm street glow
  const winT = tex(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ffe2a8'); g.addColorStop(1, '#f2a86a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(120,70,40,.35)'; for (let i = 0; i < 5; i++) x.fillRect(20 + i * 50, 150 - 40 * hash(i), 34, 120); });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.8), new THREE.MeshBasicMaterial({ map: winT })); win.position.set(3.77, 2.0, -0.4); win.rotation.y = -Math.PI / 2; W.add(win);
  [[0, 0.92, 0.06, 1.7], [0, -0.92, 0.06, 1.7], [0, 0, 0.06, 0.06]].forEach(([a, b, hh, ww]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.08, hh, ww), woodM); m.position.set(3.74, 2.0 + b, -0.4 + a); W.add(m); });
  const winBars = [new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.8, 0.06), woodM), new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.6), woodM)]; winBars.forEach(m => { m.position.set(3.74, 2.0, -0.4); W.add(m); });
  const sunL = new THREE.PointLight(0xffc27a, 2.4, 7, 1.5); sunL.position.set(3.0, 2.2, -0.3); S.add(sunL);
  // counter (to Milo's right, screen left)
  const ctr = new THREE.Group(); ctr.position.set(-1.45, 0, 0.35); W.add(ctr);
  const cBody = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.98, 0.75), woodM); cBody.position.y = 0.49; cBody.castShadow = true; cBody.receiveShadow = true; ctr.add(cBody);
  for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.6, 0.02), woodL); p.position.set(-0.56 + i * 0.56, 0.47, 0.38); ctr.add(p); }
  const cTop = new THREE.Mesh(new THREE.BoxGeometry(1.84, 0.06, 0.86), clay(0x4a2a16, 0.35)); cTop.position.y = 1.01; cTop.receiveShadow = true; cTop.castShadow = true; ctr.add(cTop);
  // show globes (pharmacy carboys) with glowing liquid
  const globes = [[-0.62, 0xd9363e], [0.66, 0x3fb86a]].map(([x, c]) => { const g = new THREE.Group(); g.position.set(x, 1.04, -0.18); ctr.add(g);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.08, 20), brass); base.position.y = 0.04; g.add(base);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.18, 12), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.8, roughness: 0.05, transparent: true, opacity: 0.5 })); stem.position.y = 0.17; g.add(stem);
    const glass = new THREE.Mesh(new THREE.SphereGeometry(0.2, 28, 20), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.03, transmission: 0.9, transparent: true, opacity: 0.35, clearcoat: 1 })); glass.position.y = 0.43; g.add(glass);
    const liq = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.5, transparent: true, opacity: 0.85 })); liq.position.y = 0.42; g.add(liq);
    const top = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.2, 14), brass); top.position.y = 0.72; g.add(top); return g; });
  // tomato basket
  const tomM = clay(0xe0352b, 0.35, { emissive: 0x6a0a08, emissiveIntensity: 0.15 }), leafM = clay(0x3f8a3a, 0.6);
  const basket = new THREE.Group(); basket.position.set(-0.05, 1.04, 0.12); ctr.add(basket);
  const bk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.14, 20, 1, true), clay(0xc8955a, 0.9, { side: THREE.DoubleSide })); bk.position.y = 0.07; basket.add(bk);
  const tomatoes = [];
  const mkTom = (r) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), tomM); b.scale.y = 0.82; g.add(b);
    for (let k = 0; k < 5; k++) { const l = new THREE.Mesh(new THREE.ConeGeometry(r * 0.18, r * 0.6, 4), leafM); const a = k / 5 * 6.283; l.position.set(Math.cos(a) * r * 0.25, r * 0.82, Math.sin(a) * r * 0.25); l.rotation.set(Math.sin(a) * 1.3, 0, -Math.cos(a) * 1.3); g.add(l); } return g; };
  for (let i = 0; i < 6; i++) { const t2 = mkTom(0.07); t2.position.set(Math.cos(i * 1.1) * 0.11, 0.14 + 0.03 * (i % 2), Math.sin(i * 1.1) * 0.08); basket.add(t2); tomatoes.push(t2); }
  // big pill jar that fills up
  const jar = new THREE.Group(); jar.position.set(0.3, 1.04, 0.15); ctr.add(jar);
  const jarGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.4, 28, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xfff4e0, roughness: 0.05, transmission: 0.9, transparent: true, opacity: 0.32, side: THREE.DoubleSide })); jarGlass.position.y = 0.2; jar.add(jarGlass);
  const jarLid = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 28), brass); jarLid.position.y = 0.43; jar.add(jarLid);
  const jarLabT = tex(256, 128, (x, w, h) => { x.fillStyle = '#f5e6c0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#7a2a20'; x.lineWidth = 6; x.strokeRect(4, 4, w - 8, h - 8); x.fillStyle = '#b83228'; x.font = '900 44px Georgia'; x.textAlign = 'center'; x.fillText('TOMATO', w / 2, 56); x.fillText('PILLS', w / 2, 104); });
  const jarLab = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.16, 28, 1, true, -0.9, 1.8), new THREE.MeshStandardMaterial({ map: jarLabT, roughness: 0.8, side: THREE.DoubleSide })); jarLab.position.y = 0.2; jar.add(jarLab);
  const pillM = clay(0xc8402e, 0.3, { emissive: 0x5a1008, emissiveIntensity: 0.2 });
  const pillGeo = new THREE.SphereGeometry(0.022, 10, 8);
  const jarPills = []; for (let i = 0; i < 70; i++) { const p = new THREE.Mesh(pillGeo, pillM); const a = hash(i * 3) * 6.283, r = 0.11 * Math.sqrt(hash(i * 5));
    p.position.set(Math.cos(a) * r, 0.02 + (i / 70) * 0.36, Math.sin(a) * r); jar.add(p); jarPills.push(p); }
  // falling pills (rain into the jar)
  const rain = []; for (let i = 0; i < 26; i++) { const p = new THREE.Mesh(pillGeo, pillM); p.scale.setScalar(1.6); S.add(p); rain.push(p); }
  // fries cone + ketchup dollop
  const fries = new THREE.Group(); fries.position.set(0.66, 1.04, 0.2); ctr.add(fries);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.3, 20, 1, true), clay(0xf2e6c8, 0.8, { side: THREE.DoubleSide })); cone.rotation.x = Math.PI; cone.position.y = 0.15; fries.add(cone);
  const fryM = clay(0xf2c14e, 0.6);
  for (let i = 0; i < 12; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.2 + 0.08 * hash(i), 0.022), fryM); const a = i / 12 * 6.283; f.position.set(Math.cos(a) * 0.06 * hash(i + 3), 0.34, Math.sin(a) * 0.06 * hash(i + 5)); f.rotation.set((hash(i * 2) - 0.5) * 0.5, 0, (hash(i * 4) - 0.5) * 0.5); fries.add(f); }
  const dollop = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 10), clay(0xc8201a, 0.15, { emissive: 0x400000, emissiveIntensity: 0.3 })); dollop.scale.set(1, 0.6, 1); dollop.position.set(0.02, 0.44, 0.02); fries.add(dollop);
  // oil lamp
  const lampG = new THREE.Group(); lampG.position.set(-2.05, 1.04, 0.35); W.add(lampG);
  const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.14, 18), brass); lb.position.y = 0.07; lampG.add(lb);
  const lg = new THREE.Mesh(new THREE.SphereGeometry(0.09, 18, 14), new THREE.MeshStandardMaterial({ color: 0xfff0c0, emissive: 0xffb84d, emissiveIntensity: 1.4, transparent: true, opacity: 0.85 })); lg.scale.y = 1.4; lg.position.y = 0.26; lampG.add(lg);
  const lampL = new THREE.PointLight(0xffb060, 2.2, 5, 1.4); lampL.position.set(-2.05, 1.45, 0.5); S.add(lampL);
  // dust motes in the light
  const dustG = new THREE.BufferGeometry(); const dn = 80; dustG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(dn * 3), 3));
  const dust = new THREE.Points(dustG, new THREE.PointsMaterial({ size: 0.03, map: dotTex, color: 0xffe0a0, transparent: true, opacity: 0.55, depthWrite: false })); S.add(dust);

  // ---------------- Milo ----------------
  const P = M(K, {}); const mW = new THREE.Group(); mW.add(P.g); S.add(mW);
  const hatM = clay(0x2a1e1a, 0.5);
  const hat = new THREE.Group(); P.head.add(hat); hat.position.set(0, 0.33, -0.02); hat.rotation.x = -0.1;
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.025, 32), hatM); hat.add(brim);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.36, 32), hatM); crown.position.y = 0.19; hat.add(crown);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.212, 0.212, 0.06, 32), clay(0xb8343a, 0.5)); band.position.y = 0.06; hat.add(band);
  const bow = new THREE.Group(); P.torso.add(bow); bow.position.set(0, 0.36, 0.2);
  [-1, 1].forEach(s => { const w = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.09, 4), clay(0xb8343a, 0.5)); w.rotation.z = s * Math.PI / 2; w.position.x = s * 0.045; bow.add(w); });
  // hand props (hand[0] = his right, screen left)
  const inHand = new THREE.Group(); P.hand[0].add(inHand); inHand.position.set(-0.02, -0.02, 0.06);
  // modern squeeze bottle
  const sq = new THREE.Group(); inHand.add(sq);
  const sqT = tex(256, 256, (x, w, h) => { x.fillStyle = '#d42a22'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff4e0'; x.beginPath(); x.ellipse(w / 2, h / 2, 100, 70, 0, 0, 7); x.fill();
    x.fillStyle = '#d42a22'; x.font = '900 46px sans-serif'; x.textAlign = 'center'; x.fillText('KETCHUP', w / 2, h / 2 + 16); });
  const sqB = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.34, 28), new THREE.MeshStandardMaterial({ map: sqT, roughness: 0.3 })); sqB.position.y = 0.12; sq.add(sqB);
  const sqC = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 0.08, 20), clay(0xffffff, 0.3)); sqC.position.y = 0.33; sq.add(sqC);
  const sqN = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.06, 12), clay(0xffffff, 0.3)); sqN.position.y = 0.4; sq.add(sqN);
  // old 1830s ketchup bottle with a CURE label
  const ob = new THREE.Group(); inHand.add(ob);
  const obT = tex(256, 256, (x, w, h) => { x.fillStyle = '#f3e2b8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5a2a10'; x.lineWidth = 8; x.strokeRect(8, 8, w - 16, h - 16);
    x.fillStyle = '#5a2a10'; x.font = 'italic 700 30px Georgia'; x.textAlign = 'center'; x.fillText('Tomato', w / 2, 70); x.font = '900 46px Georgia'; x.fillText('KETCHUP', w / 2, 122);
    x.fillStyle = '#b83228'; x.font = '900 58px Georgia'; x.fillText('CURE!', w / 2, 196); });
  const obG = new THREE.MeshPhysicalMaterial({ color: 0x8a1a12, roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.92 });
  const obB = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.085, 0.32, 24), obG); obB.position.y = 0.12; ob.add(obB);
  const obN = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 0.14, 20), obG); obN.position.y = 0.35; ob.add(obN);
  const obC = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.03, 0.06, 12), clay(0xb88a5a, 0.8)); obC.position.y = 0.45; ob.add(obC);
  const obL = new THREE.Mesh(new THREE.CylinderGeometry(0.087, 0.087, 0.2, 24, 1, true, -1, 2), new THREE.MeshStandardMaterial({ map: obT, roughness: 0.8 })); obL.position.y = 0.12; ob.add(obL);
  // single pill
  const onePill = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), pillM); onePill.position.set(0, 0.06, 0.04); inHand.add(onePill);
  // magnifier
  const mag = new THREE.Group(); inHand.add(mag);
  const mh = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.2, 12), clay(0x5a3a22, 0.6)); mh.position.y = 0.06; mag.add(mh);
  const mr = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.015, 10, 32), brass); mr.position.y = 0.27; mag.add(mr);
  const ml = new THREE.Mesh(new THREE.CircleGeometry(0.105, 32), new THREE.MeshPhysicalMaterial({ color: 0xdff4ff, transmission: 0.9, roughness: 0.02, transparent: true, opacity: 0.35, side: THREE.DoubleSide })); ml.position.y = 0.27; mag.add(ml);
  // a fry in the left hand while eating
  const fryH = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.2, 0.025), fryM); fryH.position.set(0, 0.06, 0.05); P.hand[1].add(fryH);
  const fryTip = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), dollop.material); fryTip.position.y = 0.1; fryH.add(fryTip);
  // ketchup squirt arc
  const squirtM = clay(0xc8201a, 0.2, { emissive: 0x400000, emissiveIntensity: 0.3 });
  const drops = []; for (let i = 0; i < 14; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), squirtM); S.add(d); drops.push(d); }
  // magnifier "x-ray" view of the pill: a red NO-TOMATO glow
  const noGlow = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 14), glowMat(0xff3b30)); S.add(noGlow);

  const faces = ['grin', 'smile', 'scared', 'shout', 'shiver'];
  let lastFace = -1;
  ['bottle', 'jar', 'pill', 'face', 'hat', 'tom', 'boxes', 'fries'].forEach(k => A[k] = V3());
  const T2W = (o, v) => v.clone().applyMatrix4(o.matrixWorld), tmp = V3();
  return {
    update(t) {
      lg.material.emissiveIntensity = 1.3 + 0.15 * Math.sin(t * 11) * Math.sin(t * 3.7); lampL.intensity = 2.1 + 0.25 * Math.sin(t * 11) * Math.sin(t * 3.7);
      globes.forEach((g, i) => g.children[3].material.emissiveIntensity = 0.45 + 0.15 * Math.sin(t * 2 + i));
      { const a = dustG.attributes.position.array; for (let i = 0; i < dn; i++) { const u = (hash(i * 3) + t * 0.02 * (0.5 + hash(i))) % 1;
        a[i * 3] = 0.5 + 3 * hash(i * 7) + 0.1 * Math.sin(t * 0.5 + i); a[i * 3 + 1] = 0.3 + 3.5 * u; a[i * 3 + 2] = -1.8 + 3.2 * hash(i * 11); } dustG.attributes.position.needsUpdate = true; }
      const mx = val('mx', t, 0), mz = val('mz', t, 0.3), mry = val('mry', t, 0);
      mW.position.set(mx, 0, mz); mW.rotation.y = mry;
      const raise = val('raise', t, 0), shrug = val('shrug', t, 0), point = val('point', t, 0), eat = val('eat', t, 0), look = val('look', t, 0), cheer = val('cheer', t, 0), hold = val('hold', t, 0), peer = val('peer', t, 0);
      const hand = [null, null], pole = [null, null];
      if (hold > 0.01) { hand[0] = V3(-0.42, 0.66, 0.08).lerp(V3(-0.3, 1.2, 0.42), hold); pole[0] = V3(-0.9, -0.4, -0.2); }
      if (raise > 0.01) { hand[0] = V3(-0.42, 0.66, 0.08).lerp(V3(-0.45, 1.9, 0.3), raise); pole[0] = V3(-1, -0.2, -0.3); }
      if (peer > 0.01) { hand[0] = V3(-0.42, 0.66, 0.08).lerp(V3(-0.14, 1.36, 0.5), peer); pole[0] = V3(-0.9, -0.6, 0); }
      if (shrug > 0.01) { hand[0] = V3(-0.42, 0.66, 0.08).lerp(V3(-0.55, 1.15, 0.35), shrug); hand[1] = V3(0.42, 0.66, 0.08).lerp(V3(0.55, 1.15, 0.35), shrug); pole[0] = V3(-0.7, -0.8, 0); pole[1] = V3(0.7, -0.8, 0); }
      if (point > 0.01) { hand[1] = V3(0.42, 0.66, 0.08).lerp(V3(0.72, 1.4, 0.3), point); pole[1] = V3(0.6, -0.5, -0.5); }
      if (cheer > 0.01) { hand[1] = V3(0.42, 0.66, 0.08).lerp(V3(0.5, 1.95, 0.15), cheer); pole[1] = V3(1, 0, -0.3); }
      if (eat > 0.01) { hand[1] = V3(0.42, 0.66, 0.08).lerp(V3(0.08, 1.6, 0.38), eat * (0.7 + 0.3 * Math.abs(Math.sin(t * 5)))); pole[1] = V3(0.8, -0.6, 0); }
      M.stand(K, P, { look: 0.05 * Math.sin(t * 0.9) + look, tilt: 0.04 * Math.sin(t * 1.3) + val('tilt', t, 0), turn: val('turn', t, 0), step: val('step', t, 0), hand, pole });
      const fi = Math.round(val('face', t, 0)); if (fi !== lastFace) { P.face(faces[fi] || 'grin'); lastFace = fi; }
      P.eyesO.forEach(e => { if (e.userData.bs) e.scale.copy(e.userData.bs).multiplyScalar(1 + 0.35 * val('wide', t, 0)); });
      hat.visible = val('hat', t, 0) > 0.5; bow.visible = true;
      const prop = Math.round(val('prop', t, 0)); // 0 none, 1 squeeze, 2 old bottle, 3 pill, 4 magnifier
      sq.visible = prop === 1; ob.visible = prop === 2; onePill.visible = prop === 3; mag.visible = prop === 4;
      inHand.rotation.set(prop === 4 ? -0.3 : 0, 0, prop === 4 ? 0.5 : prop === 1 ? 1.94 : 0);
      fryH.visible = eat > 0.05;
      // pill jar fill + shelf boxes pop in + tomatoes bounce
      const jf = val('jarFill', t, 0.05); jarPills.forEach((p, i) => p.visible = i / jarPills.length < jf);
      const bx = val('boxes', t, 0); pillBoxes.forEach((b, i) => { const k = Math.max(0, Math.min(1, bx * 8 - i)); b.scale.setScalar(Math.max(0.001, k < 1 ? k * (1 + 0.3 * Math.sin(k * Math.PI)) : 1)); b.visible = k > 0.01; });
      const tb = val('tomBounce', t, 0); tomatoes.forEach((tm, i) => tm.position.y = 0.14 + 0.03 * (i % 2) + tb * 0.06 * Math.abs(Math.sin(t * 9 + i)));
      const fv = val('fries', t, 0); fries.visible = fv > 0.01; fries.scale.setScalar(Math.max(0.001, fv));
      const jv = val('jarVis', t, 1); jar.visible = jv > 0.01; jar.scale.setScalar(Math.max(0.001, jv));
      ctr.updateMatrixWorld(true); P.g.updateMatrixWorld(true);
      // pill rain into the jar
      { const pr = val('pillRain', t, 0), top = T2W(jar, V3(0, 1.6, 0)), bot = T2W(jar, V3(0, 0.3, 0));
        rain.forEach((p, i) => { const u = ((i / rain.length) + t * 0.9) % 1; p.visible = pr > 0.02; p.position.set(bot.x + (hash(i * 3) - 0.5) * 0.5 * (1 - u), top.y + (bot.y - top.y) * u * u, bot.z + (hash(i * 7) - 0.5) * 0.3 * (1 - u)); p.rotation.set(t * 5 + i, i, 0); p.material.opacity = pr; }); }
      // ketchup squirt from the bottle nozzle onto the fries
      { const sqv = val('squirt', t, 0), n0 = T2W(sqN, V3(0, 0.03, 0)), n1 = T2W(fries, V3(0, 0.45, 0));
        drops.forEach((d, i) => { const u = ((i / drops.length) + t * 1.6) % 1; d.visible = sqv > 0.05 && prop === 1; const p = n0.clone().lerp(n1, u); p.y += Math.sin(u * Math.PI) * 0.25; d.position.copy(p); }); }
      // "no tomato" glow on the pill under the magnifier
      { const ng = val('noTom', t, 0); noGlow.visible = ng > 0.01; noGlow.material.opacity = ng * (0.5 + 0.2 * Math.sin(t * 8)); noGlow.position.copy(T2W(mr, V3(0, 0, 0.02))); noGlow.scale.setScalar(0.6 + 0.2 * ng); }
      A.bottle.copy(T2W(inHand, V3(0, 0.3, 0.08))); A.jar.copy(T2W(jar, V3(0.15, 0.3, 0.15))); A.pill.copy(T2W(inHand, V3(0, 0.06, 0.06)));
      A.face.copy(T2W(P.head, V3(0.2, 0.05, 0.3))); A.hat.copy(T2W(hat, V3(0.15, 0.3, 0))); A.tom.copy(T2W(basket, V3(0.1, 0.25, 0.1))); A.fries.copy(T2W(fries, V3(0.1, 0.45, 0.1)));
      A.boxes.copy(pillBoxes[5].position.clone().add(V3(0, 0.15, 0.1)));
    }
  };
};
