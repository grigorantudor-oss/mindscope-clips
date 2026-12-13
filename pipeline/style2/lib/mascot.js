// The survival-channel mascot: big round white head, tiny black eyes, huge open grin, white mitten hands, orange hoodie, survival backpack.
// window.KIT_MASCOT(K, o) -> person P plus P.face(name) to switch the painted mouth ('grin', 'smile', 'scared', 'shiver', 'shout').
window.KIT_MASCOT = function (K, o = {}) {
  const { THREE, clay, tex } = K;
  const P = K.person(Object.assign({ skin: 0xf7f6f0, shirt: 0xff7a2f, pants: 0x2b3a5c, hairStyle: 'bald', hair: 0x2b2140, shoes: 0xffffff,
    headS: 1.22, noNose: true, noEars: true, noBrows: true, noBlush: true }, o));
  P.mouth.visible = false; P.mouthO.visible = false; P.mouth.scale.setScalar(0.0001); P.mouthO.scale.setScalar(0.0001);
  // painted mouths on a decal shell just outside the skull (sphere UV: front is u = 0.25, mouth row at theta ~ 1.9 rad)
  const Wt = 1024, Ht = 512, cx = Wt * 0.25, cy = Ht * 0.6;
  const paint = fn => { const t = tex(Wt, Ht, (x, w, h) => { x.clearRect(0, 0, w, h); fn(x); }); t.anisotropy = 4; return t; };
  const ink = '#2b2140';
  const mouths = {
    grin: paint(x => { x.save(); x.translate(cx, cy - 22); x.beginPath(); x.moveTo(-62, 0); x.quadraticCurveTo(0, -6, 62, 0); x.bezierCurveTo(60, 62, -60, 62, -62, 0); x.closePath();
      x.fillStyle = '#3a1222'; x.fill(); x.lineWidth = 7; x.strokeStyle = ink; x.stroke(); x.clip();
      x.fillStyle = '#ff6b7a'; x.beginPath(); x.ellipse(4, 46, 36, 22, 0, 0, 7); x.fill(); x.fillStyle = '#ffffff'; x.fillRect(-60, -6, 120, 13); x.restore(); }),
    smile: paint(x => { x.beginPath(); x.arc(cx, cy - 40, 42, 0.35, Math.PI - 0.35); x.lineWidth = 11; x.lineCap = 'round'; x.strokeStyle = ink; x.stroke(); }),
    scared: paint(x => { x.beginPath(); x.ellipse(cx, cy - 6, 24, 30, 0, 0, 7); x.fillStyle = '#3a1222'; x.fill(); x.lineWidth = 6; x.strokeStyle = ink; x.stroke(); }),
    shout: paint(x => { x.beginPath(); x.ellipse(cx, cy - 4, 40, 44, 0, 0, 7); x.fillStyle = '#3a1222'; x.fill(); x.lineWidth = 7; x.strokeStyle = ink; x.stroke();
      x.save(); x.clip(); x.fillStyle = '#ff6b7a'; x.beginPath(); x.ellipse(cx, cy + 34, 30, 18, 0, 0, 7); x.fill(); x.restore(); }),
    shiver: paint(x => { x.save(); x.translate(cx, cy - 18); x.fillStyle = '#ffffff'; x.strokeStyle = ink; x.lineWidth = 6; x.beginPath(); x.roundRect(-58, -16, 116, 34, 12); x.fill(); x.stroke();
      x.beginPath(); for (let i = -2; i <= 2; i++) { x.moveTo(i * 22, -16); x.lineTo(i * 22, 18); } x.moveTo(-58, 1); x.lineTo(58, 1); x.stroke(); x.restore(); }),
  };
  const decalM = new THREE.MeshBasicMaterial({ map: mouths.grin, transparent: true, depthWrite: false });
  const decal = new THREE.Mesh(new THREE.SphereGeometry(0.334, 64, 32), decalM); decal.scale.copy(P.skull.scale); decal.renderOrder = 2; P.head.add(decal);
  P.face = name => { decalM.map = mouths[name] || mouths.grin; decalM.needsUpdate = true; };
  // bigger, rounder eyes a little higher, like a sticker face
  P.eyesO.forEach((e, i) => { if (e.userData.bs) { e.userData.bs.multiplyScalar(1.12); e.scale.copy(e.userData.bs); } e.position.y += 0.03; });
  P.eyesC.forEach(e => { e.position.y += 0.03; });
  // signature survival backpack + chest straps
  const packM = clay(o.pack || 0x4f7a3a, 0.8), strapM = clay(0x3a2a20, 0.7);
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 0.2), packM); pack.position.set(0, 0.02, -0.3); pack.castShadow = true; P.torso.add(pack);
  const flap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.42, 20, 1, false, 0, Math.PI), packM); flap.rotation.z = Math.PI / 2; flap.position.set(0, 0.25, -0.3); P.torso.add(flap);
  const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.5, 18), clay(0xd9363e, 0.85)); roll.rotation.z = Math.PI / 2; roll.position.set(0, -0.26, -0.3); P.torso.add(roll);
  [-1, 1].forEach(s => { const st = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.4, 0.03), strapM); st.position.set(s * 0.13, 0.04, 0.205); st.rotation.x = -0.12; P.torso.add(st);
    const bk = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.035), clay(0xf2c14e, 0.4, { metalness: 0.3 })); bk.position.set(s * 0.13, -0.06, 0.222); P.torso.add(bk); });
  // hoodie: sleeves to the wrist, hood behind the neck, drawstrings
  if (!o.shortSleeves) P.fArm.forEach(m => m.traverse(c => { if (c.isMesh) c.material = P.M.sleeve; }));
  if (!o.noHood) { const hood = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.07, 12, 28), P.M.shirt); hood.rotation.x = Math.PI / 2 - 0.3; hood.position.set(0, 0.38, -0.06); hood.scale.set(1.15, 1, 1); P.torso.add(hood);
    [-1, 1].forEach(s => { const dr = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.14, 6), clay(0xffffff, 0.5)); dr.position.set(s * 0.05, 0.27, 0.2); P.torso.add(dr); }); }
  P.pack = pack; P.packM = packM;
  return P;
};
// Standing pose helper for the mascot (feet at y=0, facing +z). o: lean, look, turn, tilt, hand:[V3,V3], pole:[V3,V3], knee:[dz,dz], step
window.KIT_MASCOT.stand = function (K, P, o = {}) {
  const { THREE, V3, ik } = K, Q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));
  const J = { fwd: V3(0, 0, 1) }, lean = o.lean || 0, crouch = o.crouch || 0;
  J.hip = V3(0, 0.88 - 0.25 * crouch, 0); J.neckB = J.hip.clone().add(V3(0, 0.54 * Math.cos(lean), 0.54 * Math.sin(lean) + 0.02));
  J.headQ = Q(lean * 0.3 + (o.look || 0), o.turn || 0, o.tilt || 0); J.head = J.neckB.clone().add(V3(0, 0.36, 0).applyQuaternion(J.headQ));
  const st = o.step || 0;
  J.hp = [V3(-0.14, J.hip.y - 0.03, 0), V3(0.14, J.hip.y - 0.03, 0)];
  J.kn = [V3(-0.16, 0.46 - 0.05 * crouch, 0.06 + 0.25 * crouch + 0.15 * st), V3(0.16, 0.46 - 0.05 * crouch, 0.06 + 0.25 * crouch - 0.15 * st)];
  J.an = [V3(-0.16, 0.08, -0.02 + 0.2 * st), V3(0.16, 0.08, -0.02 - 0.2 * st)];
  J.sh = [J.neckB.clone().add(V3(-0.33, -0.08, -0.02)), J.neckB.clone().add(V3(0.33, -0.08, -0.02))]; J.el = []; J.wr = [];
  for (let s = 0; s < 2; s++) { const sg = s ? 1 : -1; const tgt = (o.hand && o.hand[s]) || V3(sg * 0.42, 0.66 - 0.2 * crouch, 0.08);
    const r = ik(J.sh[s], tgt, 0.4, 0.4, (o.pole && o.pole[s]) || V3(sg * 0.6, -0.3, -1)); J.el.push(r.mid); J.wr.push(r.end); }
  P.pose(J); return J;
};
