// Bursel in 3D: brown bear, round ears, tan muzzle, black nose, navy suit, white shirt, red tie. Talking mouth driven by P.talk(0..1).
// window.KIT_BEAR(K, o) -> person P (use KIT_MASCOT.stand for posing) plus P.talk(v), P.face(name) ('smile', 'wow', 'worried').
window.KIT_BEAR = function (K, o = {}) {
  const { THREE, clay } = K;
  const FUR = o.fur || 0x8a5634, TAN = o.tan || 0xe0b98c, SUIT = o.suit || 0x1f2e57;
  const P = K.person(Object.assign({ skin: FUR, shirt: SUIT, pants: SUIT, hairStyle: 'bald', hair: 0x3a2216, shoes: 0x2a1a12,
    headS: 1.12, noNose: true, noEars: true, noBlush: true }, o));
  P.mouth.visible = false; P.mouthO.visible = false;
  const furM = P.M.face, tanM = clay(TAN, 0.6), inkM = clay(0x1d1412, 0.3), whiteM = clay(0xffffff, 0.45), tieM = clay(o.tie || 0xd6262e, 0.45);
  // fur texture: soft noise speckle on skull + body
  // ears
  [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 18), furM); e.scale.set(1, 1, 0.6); e.position.set(s * 0.25, 0.25, -0.03); P.head.add(e);
    const ei = new THREE.Mesh(new THREE.SphereGeometry(0.062, 20, 14), tanM); ei.scale.set(1, 1, 0.4); ei.position.set(s * 0.25, 0.25, 0.022); P.head.add(ei); });
  // muzzle + nose + mouth
  const muz = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 24), tanM); muz.scale.set(1.05, 0.78, 0.8); muz.position.set(0, -0.1, 0.25); P.head.add(muz);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 24, 16), inkM); nose.scale.set(1.15, 0.78, 0.8); nose.position.set(0, -0.045, 0.36); P.head.add(nose);
  const nhl = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), whiteM); nhl.position.set(0.018, -0.03, 0.405); P.head.add(nhl);
  const philt = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.05, 8), inkM); philt.position.set(0, -0.1, 0.365); P.head.add(philt);
  const mouthG = new THREE.Group(); mouthG.position.set(0, -0.15, 0.335); P.head.add(mouthG);
  const mOpen = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 16), clay(0x3a1018, 0.5)); mOpen.scale.set(1, 0.25, 0.5); mouthG.add(mOpen);
  const tongue = new THREE.Mesh(new THREE.SphereGeometry(0.036, 16, 12), clay(0xff6f80, 0.5)); tongue.scale.set(1, 0.4, 0.6); tongue.position.set(0, -0.012, 0.012); mouthG.add(tongue);
  const smileL = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.009, 8, 24, Math.PI * 0.8), inkM); smileL.rotation.z = Math.PI * 1.1; smileL.position.set(0, 0.03, 0.01); mouthG.add(smileL);
  // eyebrows (fur-dark, expressive)
  const brows = [-1, 1].map(s => { const b = K.cap(0.016, 0.075, clay(0x3a2216, 0.6)); b.rotation.z = Math.PI / 2 + s * 0.12; b.position.set(s * 0.12, 0.15, 0.3); P.head.add(b); return b; });
  P.eyesO.forEach(e => { if (e.userData.bs) { e.userData.bs.multiplyScalar(1.05); e.scale.copy(e.userData.bs); } });
  // suit details: white shirt V, red tie, lapels, pocket square
  const T = P.torso;
  const shirtV = new THREE.Mesh(new THREE.CircleGeometry(0.13, 3), whiteM); shirtV.rotation.z = -Math.PI / 2; shirtV.scale.set(1.25, 0.75, 1); shirtV.position.set(0, 0.25, 0.212); T.add(shirtV);
  const knot = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.045, 0.03), tieM); knot.position.set(0, 0.31, 0.225); T.add(knot);
  const tie = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.012, 0.3, 4), tieM); tie.rotation.y = Math.PI / 4; tie.scale.set(1, 1, 0.35); tie.position.set(0, 0.14, 0.232); T.add(tie);
  [-1, 1].forEach(s => { const lap = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.24, 0.02), clay(new THREE.Color(SUIT).multiplyScalar(0.8).getHex(), 0.6)); lap.position.set(s * 0.09, 0.22, 0.222); lap.rotation.z = s * 0.38; T.add(lap); });
  const btn = [0, 1].map(i => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), clay(0xd9b24a, 0.3, { metalness: 0.5 })); b.position.set(0, -0.02 - i * 0.09, 0.23); T.add(b); return b; });
  const sq = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.035, 0.01), tieM); sq.position.set(0.15, 0.2, 0.226); sq.rotation.z = 0.1; T.add(sq);
  // fur hands, sleeves to the wrist with white cuffs
  P.hand.forEach(h => h.material = furM);
  P.fArm.forEach(m => m.traverse(c => { if (c.isMesh) c.material = P.M.sleeve; }));
  const cuffs = P.hand.map(h => { const c = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.02, 8, 20), whiteM); h.add(c); c.position.y = -0.06; c.rotation.x = Math.PI / 2; return c; });
  // tummy patch
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 18), tanM); belly.scale.set(0.01, 0.01, 0.01); belly.visible = false;
  let mood = 'smile';
  P.talk = v => { v = Math.max(0, Math.min(1, v)); mOpen.scale.set(1 - 0.15 * v, 0.25 + 1.05 * v + (mood === 'wow' ? 0.7 : 0), 0.5); tongue.visible = v > 0.25 || mood === 'wow'; smileL.visible = v < 0.25 && mood !== 'wow'; };
  P.face = name => { mood = name;
    const up = name === 'wow' ? 0.04 : name === 'worried' ? 0.01 : 0, tilt = name === 'worried' ? -0.35 : name === 'wow' ? 0.05 : 0.12;
    brows.forEach((b, i) => { const s = i ? 1 : -1; b.position.y = 0.15 + up; b.rotation.z = Math.PI / 2 + s * tilt; });
    smileL.rotation.z = name === 'worried' ? Math.PI * 0.1 : Math.PI * 1.1; smileL.position.y = name === 'worried' ? -0.02 : 0.03; P.talk(0); };
  P.face('smile');
  // wooden pointer stick (child of right hand, hidden by default)
  const ptr = new THREE.Group(); P.hand[o.pointerHand === 0 ? 0 : 1].add(ptr); ptr.position.set(0, 0.02, 0.04);
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.016, 0.75, 10), clay(0xb07a44, 0.6)); stick.position.y = 0.36; ptr.add(stick);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), clay(0xd6262e, 0.4)); tip.position.y = 0.74; ptr.add(tip);
  P.pointer = ptr; P.pointerTip = tip; ptr.visible = false;
  return P;
};
