// Fictional cruise ship "Solvane Meridian": ~300 m, 16 decks, thousands of instanced lit balconies. Ship-local:
// x = stern(-150) -> bow(+150), y up from the waterline, z = starboard(+). Built once; the scene moves/rotates the group.
export const DECK = k => 14 + (k + 1) * 2.9; // balcony deck floor height (k = 1..11)
export function buildShip(THREE, rnd) {
  const g = new THREE.Group();
  const std = (c, r, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const M = { hull: std(0x0b1a33, 0.3, 0.35), boot: std(0x5a1712, 0.5, 0.2), white: std(0xd9dee6, 0.5, 0.05), grey: std(0x8a9099, 0.35, 0.6), dark: std(0x1a1f27, 0.4, 0.3),
    orange: std(0xb8400e, 0.6), glass: new THREE.MeshStandardMaterial({ color: 0x8fb6cc, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.22, depthWrite: false }),
    lit: new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }) };
  const plan = (xs, xb, hw, r, bl) => { const s = new THREE.Shape(); s.moveTo(xs + r, -hw); s.lineTo(xb - bl, -hw); s.bezierCurveTo(xb - bl * 0.35, -hw, xb - 4, -hw * 0.42, xb, 0); s.bezierCurveTo(xb - 4, hw * 0.42, xb - bl * 0.35, hw, xb - bl, hw); s.lineTo(xs + r, hw); s.quadraticCurveTo(xs, hw, xs, hw - r); s.lineTo(xs, -hw + r); s.quadraticCurveTo(xs, -hw, xs + r, -hw); return s; };
  const ext = (sh, y0, y1, m) => { const geo = new THREE.ExtrudeGeometry(sh, { depth: y1 - y0, bevelEnabled: false, curveSegments: 20 }); geo.rotateX(-Math.PI / 2); geo.translate(0, y0, 0); const me = new THREE.Mesh(geo, m); g.add(me); return me; };
  const box = (x, y, z, sx, sy, sz, m) => { const me = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); me.position.set(x, y, z); g.add(me); return me; };
  ext(plan(-150, 150, 18, 5, 115), -8.5, -0.6, M.boot); ext(plan(-150, 150, 18, 5, 115), -0.6, 14, M.hull);
  ext(plan(-132, 116, 17, 3, 62), 14, 47.4, M.white); ext(plan(-112, 98, 14.5, 3, 40), 47.4, 55, M.white); ext(plan(-64, 52, 11, 2, 16), 55, 57.6, M.white);
  ext(plan(-84, -58, 5.2, 4, 7), 55, 69, M.white); ext(plan(-84.3, -57.7, 5.4, 4, 7), 66.5, 70, M.dark); ext(plan(-84.2, -57.8, 5.35, 4, 7), 63.6, 64.8, M.orange);
  box(110, 45.8, 0, 6, 3, 45, M.white); box(112.9, 46, 0, 0.3, 1.3, 44, M.dark); box(96, 61, 0, 0.5, 12, 0.5, M.grey);
  // balconies: slab + glass + handrail per deck & side; dividers & doors instanced
  const doors = [], divs = [], port = [], big = [];
  for (let k = 1; k <= 11; k++) for (const s of [-1, 1]) {
    const y = DECK(k);
    box(-9, y - 0.12, s * 17.85, 238, 0.24, 1.7, M.white); box(-9, y + 0.52, s * 18.66, 238, 1.04, 0.04, M.glass); box(-9, y + 1.08, s * 18.66, 238, 0.07, 0.09, M.grey);
    for (let x = -126.5; x <= 108; x += 3) { divs.push([x - 1.5, y + 1.3, s * 17.5]); doors.push([x, y + 1.15, s * 17.02, s]); }
  }
  for (const yy of [6.5, 9.5, 12]) for (let x = -140; x <= 120; x += 2.4) for (const s of [-1, 1]) port.push([x, yy, s * 18.02, s, 0.55, 0.55]);
  for (let x = -106; x <= 92; x += 5) for (const s of [-1, 1]) big.push([x, 51.2, s * 14.52, s, 4.2, 4.6]);
  for (let x = -60; x <= 46; x += 4.5) for (const s of [-1, 1]) big.push([x, 56.3, s * 11.02, s, 3.6, 1.8]);
  const divM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.08, 2.6, 1.0).translate(0, 0, 0), M.white, divs.length); divs.forEach((p, i) => divM.setMatrixAt(i, new THREE.Matrix4().makeTranslation(...p))); g.add(divM);
  const warm = [[1, 0.66, 0.36], [1, 0.76, 0.5], [1, 0.85, 0.66], [0.82, 0.86, 1]], O = new THREE.Object3D(), col = new THREE.Color();
  const panes = (list, w, h, lum, darkP) => {
    const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), M.lit, list.length);
    list.forEach((p, i) => { O.position.set(p[0], p[1], p[2]); O.rotation.set(0, p[3] > 0 ? 0 : Math.PI, 0); O.scale.set(p[4] || w, p[5] || h, 1); O.updateMatrix(); m.setMatrixAt(i, O.matrix);
      const c = warm[Math.floor(rnd() * 4)], d = rnd() < darkP ? 0.015 : lum * (0.45 + rnd() * 0.75) * (rnd() < 0.3 ? 0.4 : 1); m.setColorAt(i, col.setRGB(c[0] * d, c[1] * d, c[2] * d)); });
    g.add(m); return m;
  };
  panes(doors, 1.75, 2.2, 2.4, 0.24); panes(port, 0.55, 0.55, 1.5, 0.45); panes(big, 4, 4.5, 3.2, 0.1);
  // lifeboats (gap at the fall balcony), deck light strings, nav + party lights
  const boats = []; for (let x = -104; x <= 86; x += 12.5) if (x < -60 || x > -30) for (const s of [-1, 1]) boats.push([x, 16.3, s * 19.5]);
  const boat = new THREE.InstancedMesh(new THREE.CapsuleGeometry(1.35, 7, 4, 10).rotateZ(Math.PI / 2), M.orange, boats.length); boats.forEach((p, i) => boat.setMatrixAt(i, new THREE.Matrix4().makeTranslation(...p))); g.add(boat);
  const dots = []; for (let x = -110; x <= 96; x += 3) for (const s of [-1, 1]) dots.push([x, 55.3, s * 14.7, 1]);
  for (let x = -128; x <= 112; x += 4) for (const s of [-1, 1]) dots.push([x, 47.6, s * 17.1, 1]);
  const dm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 6, 4), M.lit, dots.length); dots.forEach((p, i) => { dm.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p[0], p[1], p[2])); dm.setColorAt(i, col.setRGB(4, 3, 1.8)); }); g.add(dm);
  const party = new THREE.InstancedMesh(new THREE.SphereGeometry(0.28, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), 90); const pc = [];
  for (let i = 0; i < 90; i++) { party.setMatrixAt(i, new THREE.Matrix4().makeTranslation(-58 + (i % 30) * 3.7, 58.4 + Math.floor(i / 30) * 0.9, (Math.floor(i / 30) - 1) * 8)); pc.push([[3, 0.3, 2.4], [0.4, 2.2, 3], [2.4, 0.6, 3], [3, 1.8, 0.4]][i % 4]); }
  g.add(party);
  const navs = [[111, 46.6, 22.6, [0.3, 5, 0.6]], [111, 46.6, -22.6, [6, 0.25, 0.2]], [96, 67.3, 0, [5, 5, 4.6]], [-150.3, 14, 0, [5, 5, 4.6]]];
  const nav = new THREE.InstancedMesh(new THREE.SphereGeometry(0.35, 8, 6), M.lit, navs.length); navs.forEach((p, i) => { nav.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p[0], p[1], p[2])); nav.setColorAt(i, col.setRGB(...p[3])); }); g.add(nav);
  // name on the stern
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; const cx = cv.getContext('2d'); cx.fillStyle = '#e8ecf2'; cx.font = 'bold 92px sans-serif'; cx.textAlign = 'center'; cx.fillText('SOLVANE MERIDIAN', 512, 100);
  const nt = new THREE.CanvasTexture(cv); nt.colorSpace = THREE.SRGBColorSpace;
  const name = new THREE.Mesh(new THREE.PlaneGeometry(26, 3.25), new THREE.MeshStandardMaterial({ map: nt, transparent: true, roughness: 0.6 })); name.position.set(-150.06, 9, 0); name.rotation.y = -Math.PI / 2; g.add(name);
  g.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
  return { g, M, party, partyCol: pc, update(t) { for (let i = 0; i < 90; i++) { const b = 0.35 + 0.65 * Math.max(0, Math.sin(t * 7.5 + i * 0.9)) ** 2, c = pc[(((i + Math.floor(t * 1.6)) % 90) + 90) % 90]; party.setColorAt(i, col.setRGB(c[0] * b, c[1] * b, c[2] * b)); } party.instanceColor.needsUpdate = true; } };
}
