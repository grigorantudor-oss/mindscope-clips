// Extra worlds for kit3d.js. Each env builds its set into K.S and returns a group.
window.KIT_ENVS = function (K) {
  const { THREE, S, V3, clay, tex, hash, cap } = K;
  function sky(top, mid, bot, clouds = 10) {
    const st = tex(64, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(80, 32, 24), new THREE.MeshBasicMaterial({ map: st, side: THREE.BackSide, fog: false })); S.add(dome);
    const cm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, emissive: 0xffffff, emissiveIntensity: 0.35, fog: false });
    for (let i = 0; i < clouds; i++) { const cl = new THREE.Group(), a = -2.6 + i * 0.55 + hash(i) * 0.3, r = 45;
      for (let j = 0; j < 5; j++) { const b = new THREE.Mesh(new THREE.SphereGeometry(2 + 1.6 * hash(i * 7 + j), 16, 12), cm); b.position.set((j - 2) * 2.4, hash(j + i) * 1.2, hash(j * 3 + i)); b.scale.y = 0.6; cl.add(b); }
      cl.position.set(Math.sin(a) * r, 10 + 8 * hash(i + 4), -Math.cos(a) * r); cl.lookAt(0, 10, 0); S.add(cl); }
    return dome;
  }
  function tree(x, z, s = 1, cols = [0x5fb36b, 0x4aa05d, 0x77c47a]) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
    const tr = cap(0.12, 1.0, clay(0x8a5a3c, 0.9)); tr.position.y = 0.6; g.add(tr);
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.55 + 0.2 * hash(x * 9 + i), 20, 14), clay(cols[i % 3], 0.85)); b.position.set((hash(i + x) - 0.5) * 0.6, 1.6 + 0.35 * hash(i * 5 + z), (hash(i * 2 + z) - 0.5) * 0.6); b.castShadow = true; g.add(b); }
    S.add(g); return g;
  }
  K.sky = sky; K.tree = tree;

  K.env.marathon = function () {
    const W = new THREE.Group(); S.add(W);
    sky('#5fb4ff', '#a9dcff', '#fff1dc', 12);
    const road = tex(512, 1024, (x, w, h) => { x.fillStyle = '#545a6e'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(255,255,255,${0.03 + 0.05 * hash(i * 3.1)})`; x.fillRect(hash(i * 7.3) * w, hash(i * 1.7) * h, 2, 2); }
      x.fillStyle = '#fff6e0'; for (let y = 0; y < h; y += 128) x.fillRect(w / 2 - 6, y, 12, 64); x.fillRect(18, 0, 10, h); x.fillRect(w - 28, 0, 10, h); });
    road.wrapS = road.wrapT = THREE.RepeatWrapping; road.repeat.set(1, 6);
    const rd = new THREE.Mesh(new THREE.PlaneGeometry(5, 60), clay(0xffffff, 0.92, { map: road })); rd.rotation.x = -Math.PI / 2; rd.receiveShadow = true; W.add(rd);
    [-1, 1].forEach(s => { const sw = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 60), clay(0xe9d9c4, 0.9)); sw.position.set(s * 3.3, 0.04, 0); sw.receiveShadow = true; W.add(sw);
      const gr = new THREE.Mesh(new THREE.PlaneGeometry(30, 60), clay(0x7cc576, 0.95)); gr.rotation.x = -Math.PI / 2; gr.position.set(s * 19.1, 0.01, 0); gr.receiveShadow = true; W.add(gr);
      for (let i = 0; i < 9; i++) tree(s * (5 + hash(i * 3 + s) * 2.5), -12 + i * 3.2 + hash(i) * 1.2, 0.9 + 0.5 * hash(i + 7)); });
    // finish arch
    const arch = new THREE.Group(); arch.position.set(0, 0, -3.2); W.add(arch);
    const am = clay(0xff7a59, 0.75); [-2.4, 2.4].forEach(x => { const p = cap(0.22, 2.6, am); p.position.set(x, 1.5, 0); arch.add(p); });
    const bt = tex(1024, 192, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#ff7a59'; x.fillRect(i * 64, 0, 64, h); } x.fillStyle = '#2b2140'; x.fillRect(220, 36, 584, 120); x.fillStyle = '#ffd34d'; x.font = '900 104px Rubik, sans-serif'; x.textAlign = 'center'; x.fillText('FINISH', 512, 136); });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 5.2, 32, 1), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.8 })); beam.rotation.z = Math.PI / 2; beam.rotation.y = Math.PI; beam.position.y = 2.95; beam.castShadow = true; arch.add(beam);
    // bunting
    const flags = ['#ffd34d', '#34b3a4', '#ff7a59', '#7fd3ff', '#ff9fbf'];
    for (let i = 0; i < 18; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.26, 3), clay(flags[i % 5], 0.8)); f.rotation.x = Math.PI; f.position.set(-3.6 + i * 0.42, 3.55 - 0.18 * Math.sin(Math.PI * i / 17), -1.2); W.add(f); }
    // water station
    const st = new THREE.Group(); st.position.set(-2.1, 0, 0.6); W.add(st); K.station = st;
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 2.2), clay(0xffffff, 0.6)); top.position.y = 0.78; top.castShadow = true; st.add(top);
    [[-0.3, -1], [0.3, -1], [-0.3, 1], [0.3, 1]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.78), clay(0x2b2140, 0.5)); l.position.set(x, 0.39, z); st.add(l); });
    const cupT = tex(128, 128, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#3aa0ff'; x.fillRect(0, 50, w, 26); });
    K.cupMat = new THREE.MeshStandardMaterial({ map: cupT, roughness: 0.6 });
    for (let i = 0; i < 14; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.038, 0.12, 16), K.cupMat); c.position.set(-0.2 + (i % 3) * 0.16, 0.87, -0.9 + Math.floor(i / 3) * 0.32); c.castShadow = true; st.add(c); }
    const jugM = new THREE.MeshStandardMaterial({ color: 0x7fd3ff, roughness: 0.15, transparent: true, opacity: 0.75 });
    [-0.75, 0.75].forEach(z => { const j = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.42, 24), jugM); j.position.set(0.15, 1.02, z); j.castShadow = true; st.add(j); });
    // cones + buildings
    for (let i = 0; i < 6; i++) { const cn = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.34, 20), clay(0xff8a3d, 0.6)); cn.position.set(i % 2 ? 2.3 : -2.3, 0.17, 3 + i * 1.6); cn.castShadow = true; W.add(cn); }
    const bcol = [0xf7c59f, 0xb8e0d2, 0xf5e6a8, 0xd6b8e8, 0xffb4a2];
    for (let i = 0; i < 12; i++) { const h = 3 + 5 * hash(i + 2), b = new THREE.Mesh(new THREE.BoxGeometry(2.4, h, 2.4), clay(bcol[i % 5], 0.9)); b.position.set(-14 + i * 2.6, h / 2, -24 - 4 * hash(i)); W.add(b); }
    return W;
  };
};
