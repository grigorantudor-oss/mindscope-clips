window.SCENE_CFG = { env: 'studio', studio: 0x8fd8cf, mood: 'sunny', fog: 0x8fd8cf, fogNear: 30, fogFar: 60, exposure: 1.05 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3 } = K, M = window.KIT_MASCOT, A = K.anchors;
  const mk = (x, ry, face, o) => { const P = M(K); const g = new THREE.Group(); g.add(P.g); g.position.set(x, 0, 0); g.rotation.y = ry; S.add(g); P.face(face); M.stand(K, P, o); return P; };
  mk(-2.55, 0.1, 'grin', { look: -0.12, hand: [V3(-0.5, 1.95, 0.15), V3(0.5, 1.95, 0.15)], pole: [V3(-1, 0, -0.3), V3(1, 0, -0.3)] });
  mk(-0.85, -0.65, 'smile', { look: 0.0, turn: 0.15, hand: [null, V3(0.55, 1.75, 0.2)], pole: [null, V3(1, -0.2, -0.4)], step: 0.5 });
  mk(0.85, Math.PI - 0.35, 'smile', {});
  mk(2.55, -0.15, 'scared', { look: 0.1, crouch: 0.35, hand: [V3(-0.2, 1.45, 0.38), V3(0.2, 1.45, 0.38)], pole: [V3(-0.6, -0.6, 0), V3(0.6, -0.6, 0)] });
  ['a', 'b', 'c', 'd'].forEach(k => A[k] = V3());
  return { update(t) {
    const cam = [0, 1.3, 9.2, 0, 1.12, 0, 30]; K.anchors.a.set(-2.55, 2.55, 0); K.anchors.b.set(-0.85, 2.55, 0); K.anchors.c.set(0.85, 2.55, 0); K.anchors.d.set(2.55, 2.3, 0);
    window.W3.keys.cam = [[0, cam, 'l']];
  } };
};
