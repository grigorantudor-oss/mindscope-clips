// "What If the Earth Stopped Spinning for 5 Seconds?" A real little Earth (NASA Blue Marble texture, terrain bump, shiny
// oceans, clouds) floating in space. Leo and Ava stand on the North Pole (sign included). Along the equator: houses, trees,
// cars, lamp posts and tiny people. The Earth stops dead -> everything loose flies east; the air races round as wind;
// waves rise and crash on the coasts; it starts again -> the roofs stay behind (hit a second time). Spin is set so the last
// frame faces the same way as the first (loop).
window.SCENE_CFG = { env: 'none', mood: 'space', fog: 0x05060f, fogNear: 40, fogFar: 90, exposure: 1.05 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, V3, val, hash, clay, glowMat, dotTex } = K, A = K.anchors;
  const T = window.T, END = T.dur;
  const wd = (line, w, n = 1) => { let c = 0; for (const x of T.words) if (x.line === line && x.w.toLowerCase().startsWith(w.toLowerCase())) { if (++c === n) return x.start; } return 0; };
  const R = 2.2;
  const T_STOP = wd(2, 'stop') + 0.02, T_FLY2 = wd(4, 'keep') + 0.05, T_RS = wd(10, 'hit') - 0.05;
  // spin: one full turn over the time it actually spins, so the end matches the start
  const spinTime = T_STOP + Math.max(0.1, END - T_RS), W0 = Math.PI * 2 / spinTime;
  const brake = 0.14;
  const spinAt = t => {
    let a = W0 * Math.min(t, T_STOP);
    if (t > T_STOP) a += W0 * brake * 0.5 * (1 - Math.pow(1 - Math.min(1, (t - T_STOP) / brake), 2)); // a hard brake, not a cut
    if (t > T_RS) a += W0 * (t - T_RS) - W0 * brake * 0.5;
    return a;
  };
  // ---------------- space ----------------
  const starG = new THREE.BufferGeometry(); const sn = 700, sp = new Float32Array(sn * 3);
  for (let i = 0; i < sn; i++) { const u = hash(i * 3) * 2 - 1, th = hash(i * 7) * 6.283, r = 30; sp[i * 3] = r * Math.sqrt(1 - u * u) * Math.cos(th); sp[i * 3 + 1] = r * u; sp[i * 3 + 2] = r * Math.sqrt(1 - u * u) * Math.sin(th); }
  starG.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(starG, new THREE.PointsMaterial({ size: 0.14, map: dotTex, color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false, fog: false })); S.add(stars);
  // ---------------- the Earth ----------------
  const L = new THREE.TextureLoader();
  const dayT = L.load('assets/earth-day.jpg'), bumpT = L.load('assets/earth-bump.png'), waterT = L.load('assets/earth-water.png'), cloudT = L.load('assets/earth-clouds.png');
  [dayT, cloudT].forEach(x => { if (THREE.SRGBColorSpace) x.colorSpace = THREE.SRGBColorSpace; });
  const planet = new THREE.Group(); S.add(planet);
  const earth = new THREE.Mesh(new THREE.SphereGeometry(R, 128, 96), new THREE.MeshPhongMaterial({ map: dayT, bumpMap: bumpT, bumpScale: 0.05, specularMap: waterT, specular: new THREE.Color(0x4a6688), shininess: 24 }));
  earth.receiveShadow = true; planet.add(earth);
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(R * 1.012, 96, 72), new THREE.MeshPhongMaterial({ map: cloudT, transparent: true, opacity: 0.8, depthWrite: false }));
  S.add(clouds);
  const atm = new THREE.Mesh(new THREE.SphereGeometry(R * 1.09, 64, 48), new THREE.ShaderMaterial({
    uniforms: { c: { value: new THREE.Color(0x5aa8ff) } }, side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 c; varying vec3 vN; void main(){ float i = pow(max(0.0, 0.62 - dot(vN, vec3(0.0,0.0,1.0))), 2.2); gl_FragColor = vec4(c, 1.0) * i * 1.6; }' }));
  S.add(atm);
  const eqRing = new THREE.Mesh(new THREE.TorusGeometry(R * 1.006, 0.022, 10, 220), new THREE.MeshBasicMaterial({ color: 0xff4a3d, transparent: true }));
  eqRing.rotation.x = Math.PI / 2; S.add(eqRing);
  // ---------------- the town on the equator (positions in planet-local longitude) ----------------
  const surf = (lon, lat, h = 0) => { const r = R + h; return V3(r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.cos(lon)); };
  const orientAt = (o, lon, lat) => { const n = surf(lon, lat).normalize(), e = V3(Math.cos(lon), 0, -Math.sin(lon)); const q = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), n); o.quaternion.copy(q); const ex = V3(1, 0, 0).applyQuaternion(q); o.rotateOnAxis(V3(0, 1, 0), Math.atan2(ex.clone().cross(e).dot(n), ex.dot(e))); };
  const mk = {
    house: (c, rc) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.28), clay(c, 0.8)); b.position.y = 0.13; b.castShadow = true; g.add(b);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.2, 4), clay(rc, 0.7)); roof.rotation.y = Math.PI / 4; roof.position.y = 0.36; roof.castShadow = true; g.add(roof); g.userData.roof = roof;
      const d = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.13, 0.01), clay(0x6b3f22, 0.7)); d.position.set(0, 0.07, 0.141); g.add(d); return g; },
    tree: () => { const g = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.16, 8), clay(0x7a4a2a, 0.8)); tr.position.y = 0.08; g.add(tr);
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.26, 10), clay(0x2f8a46, 0.7)); c.position.y = 0.28; c.castShadow = true; g.add(c); return g; },
    car: (c) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.14), clay(c, 0.35)); b.position.y = 0.07; g.add(b);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.07, 0.12), clay(c, 0.35)); cab.position.set(-0.02, 0.14, 0); g.add(cab);
      [[-0.09, 0.07], [0.09, 0.07], [-0.09, -0.07], [0.09, -0.07]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 12), clay(0x222222, 0.6)); w.rotation.x = Math.PI / 2; w.position.set(x, 0.035, z); g.add(w); }); return g; },
    person: (c) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.08, 6, 10), clay(c, 0.7)); b.position.y = 0.09; g.add(b);
      const h = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 10), clay(0xf2c6a2, 0.6)); h.position.y = 0.19; g.add(h); return g; },
    lamp: () => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.012, 0.3, 6), clay(0x444455, 0.4)); p.position.y = 0.15; g.add(p);
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff0b0 })); l.position.y = 0.31; g.add(l); return g; },
  };
  // longitudes are chosen so the town faces the camera when the Earth stops
  const front = -spinAt(T_STOP);
  const items = [];
  const put = (kind, dl, lat, batch, args) => { const o = mk[kind](...(args || [])); planet.add(o); items.push({ o, kind, lon: front + dl, lat, batch, seed: items.length }); };
  [[-0.55, 0.02, 0xf2e3c4, 0xb8452e], [-0.18, -0.04, 0xffd6a5, 0x3f6fd8], [0.22, 0.03, 0xe8f0ff, 0xd9363e], [0.6, -0.02, 0xfff0d0, 0x2f8a46]].forEach(([dl, la, c, rc]) => put('house', dl, la, 0, [c, rc]));
  [[-0.38, 0.08, 0xd9363e], [0.05, -0.09, 0x2d7ff9], [0.42, 0.09, 0xffb43b]].forEach(([dl, la, c]) => put('car', dl, la, 1, [c]));
  [[-0.7, -0.07], [-0.3, -0.1], [0.1, 0.1], [0.35, -0.08], [0.72, 0.07]].forEach(([dl, la]) => put('tree', dl, la, 2));
  [[-0.45, -0.1, 0xff6b9b], [-0.1, 0.1, 0x7fd6ff], [0.14, -0.02, 0xffd36b], [0.3, 0.12, 0x9fe3c6], [0.5, 0.0, 0xc8a2ff], [-0.25, 0.06, 0xff9f43]].forEach(([dl, la, c]) => put('person', dl, la, 1, [c]));
  [[-0.62, 0.1], [0.68, -0.1]].forEach(([dl, la]) => put('lamp', dl, la, 2));
  // ocean waves along the coasts (world space, built at the stopped orientation)
  const waveM = clay(0x2f8fd8, 0.25, { transparent: true, opacity: 0.92 }), foamM = clay(0xffffff, 0.6);
  const waves = [-0.95, -0.82, 0.86, 1.0, -1.1, 1.15].map((dl, i) => { const g = new THREE.Group(); S.add(g);
    const crest = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.1, 10, 24, Math.PI), waveM); crest.rotation.y = Math.PI / 2; crest.castShadow = true; g.add(crest);
    for (let k = 0; k < 6; k++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), foamM); const a = (k / 5) * Math.PI; f.position.set(0, Math.sin(a) * 0.3, Math.cos(a) * 0.26); g.add(f); }
    g.userData = { lon: dl, lat: (i % 2 ? 0.16 : -0.14) }; return g; });
  // wind streaks racing east around the planet
  const windG = new THREE.BufferGeometry(); const wn = 260; windG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(wn * 3), 3));
  const wind = new THREE.Points(windG, new THREE.PointsMaterial({ size: 0.09, map: dotTex, color: 0xe8f4ff, transparent: true, opacity: 0, depthWrite: false })); S.add(wind);
  // dust when things are torn loose
  const dustG = new THREE.BufferGeometry(); const dn = 90; dustG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(dn * 3), 3));
  const dust = new THREE.Points(dustG, new THREE.PointsMaterial({ size: 0.12, map: dotTex, color: 0xd8c0a0, transparent: true, opacity: 0, depthWrite: false })); S.add(dust);
  // ---------------- the North Pole: ice floe, the sign, Leo and Ava ----------------
  const ice = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.12, 40), clay(0xf4fbff, 0.5)); ice.position.y = R - 0.02; ice.receiveShadow = true; S.add(ice);
  const signG = new THREE.Group(); signG.position.set(0.98, R + 0.04, -0.35); S.add(signG);
  const poleT = K.tex(64, 256, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#e8353e'; x.fillRect(0, i * 32, w, 32); } });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.3, 16), new THREE.MeshStandardMaterial({ map: poleT, roughness: 0.4 })); pole.position.y = 0.65; pole.castShadow = true; signG.add(pole);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12), clay(0xffd24a, 0.3)); ball.position.y = 1.33; signG.add(ball);
  const boardT = K.tex(512, 192, (x, w, h) => { x.fillStyle = '#2b2140'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; x.fillRect(10, 10, w - 20, h - 20); x.fillStyle = '#2b2140'; x.font = '900 84px Rubik, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('NORTH POLE', w / 2, h / 2 + 4); });
  const board = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.23, 0.03), [clay(0x2b2140), clay(0x2b2140), clay(0x2b2140), clay(0x2b2140), new THREE.MeshStandardMaterial({ map: boardT }), clay(0x2b2140)]);
  board.position.set(0, 1.0, 0.05); board.rotation.y = -0.35; signG.add(board);
  const D = window.KIT_DUO(K, {
    leo: { shirt: 0x3d8bff, sleeve: 0x3d8bff, pants: 0x2b2b3a, hair: 0x5a3a22, hairStyle: 'short' },
    ava: { shirt: 0xff7a59, sleeve: 0xff7a59, pants: 0x34495e, hair: 0x1d140f, hairStyle: 'pony', glasses: true },
    leoExtra: (P) => { const sc = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.06, 10, 24), clay(0xffd24a, 0.8)); sc.rotation.x = Math.PI / 2; sc.position.y = 0.37; P.torso.add(sc); },
    avaExtra: (P) => { const sc = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.06, 10, 24), clay(0x3fb8a0, 0.8)); sc.rotation.x = Math.PI / 2; sc.position.y = 0.37; P.torso.add(sc); },
  });
  const tmp = V3(), T2W = (o, v) => v.clone().applyMatrix4(o.matrixWorld);
  ['equator', 'pole', 'leo', 'ava', 'wave'].forEach(k => A[k] = V3());
  return {
    update(t) {
      const ang = spinAt(t); planet.rotation.y = ang;
      const windK = val('wind', t, 0);
      clouds.rotation.y = ang * 1.03 + t * 0.012 + windK * (t - 12) * 0.9 * 0; // clouds keep going when the ground stops
      clouds.rotation.y = ang + (t > T_STOP ? (t - T_STOP) * W0 * 0.9 : 0) - (t > T_RS ? (t - T_RS) * W0 * 0.9 : 0) + windK * 0.0;
      atm.position.set(0, 0, 0);
      eqRing.material.opacity = val('equator', t, 0); eqRing.visible = eqRing.material.opacity > 0.01;
      eqRing.scale.setScalar(1);
      stars.rotation.y = t * 0.005;
      planet.updateMatrixWorld(true);
      // jolts: the camera kit shakes on 'kick'; the hosts wobble here
      const jolt = Math.max(Math.exp(-Math.max(0, t - T_STOP) * 6) * (t > T_STOP ? 1 : 0), Math.exp(-Math.max(0, t - T_RS) * 6) * (t > T_RS ? 1 : 0));
      // ---- the town
      const respawn = val('respawn', t, 0);
      items.forEach(it => {
        const o = it.o, roof = o.userData.roof;
        const flyT = it.batch === 1 ? T_STOP : it.batch === 2 ? T_FLY2 : Infinity;
        if (t < flyT || respawn > 0.5) {
          if (o.parent !== planet) planet.add(o);
          o.position.copy(surf(it.lon, it.lat)); orientAt(o, it.lon, it.lat); o.visible = true;
          const sc = respawn > 0.5 ? Math.max(0.001, Math.min(1, (val('respawnT', t, 0) - it.seed * 0.03) * 3)) : 1; o.scale.setScalar(sc);
          if (roof) { roof.position.set(0, 0.36, 0); roof.rotation.set(0, Math.PI / 4, 0); roof.visible = true; if (roof.parent !== o) o.add(roof); }
          if (roof && t > T_RS && respawn < 0.5) {   // hit a second time: the roof stays behind as the ground starts again
            const s2 = t - T_RS; const lonW = it.lon + spinAt(T_RS); // world longitude at the restart
            const base = surf(lonW, it.lat, 0.36 + 0.9 * s2 + 0.4 * s2 * s2);
            const local = planet.worldToLocal(base.clone());
            roof.position.copy(o.worldToLocal(planet.localToWorld(local.clone())));
            roof.rotation.set(s2 * 3 + it.seed, Math.PI / 4 + s2 * 5, s2 * 2);
            roof.visible = s2 < 2.2;
          }
          return;
        }
        // flung east: keeps the speed it had, lifts off, tumbles, gone after ~2.4 s
        const s = t - flyT, lonW = it.lon + spinAt(flyT);
        const e = V3(Math.cos(lonW), 0, -Math.sin(lonW)), n = surf(lonW, it.lat).normalize();
        const p0 = surf(lonW, it.lat);
        const pos = p0.clone().addScaledVector(e, (2.2 + hash(it.seed) * 1.2) * s).addScaledVector(n, (0.25 + 0.5 * hash(it.seed + 9)) * s + 0.4 * s * s);
        if (o.parent === planet) { planet.remove(o); S.add(o); }
        o.position.copy(pos); o.rotation.set(s * (3 + it.seed % 3), s * (2 + it.seed % 2), s * 4 * (it.seed % 2 ? 1 : -1)); o.visible = s < 2.4; o.scale.setScalar(1);
      });
      // ---- waves on the coasts
      const wv = val('waves', t, 0);
      waves.forEach((g, i) => { const lonW = g.userData.lon + spinAt(T_STOP) + (front + spinAt(T_STOP)) * 0, lat = g.userData.lat;
        const k = Math.max(0, Math.min(1, wv * 1.4 - i * 0.07)), crash = val('crash', t, 0);
        const lw = front + g.userData.lon + spinAt(Math.min(t, T_STOP));
        const e = V3(Math.cos(lw + ang - spinAt(Math.min(t, T_STOP)) ), 0, 0);
        const p = surf(lw + (ang - spinAt(Math.min(t, T_STOP))) + 0.18 * k, lat, 0.02);
        g.position.copy(p); orientAt(g, lw + (ang - spinAt(Math.min(t, T_STOP))), lat);
        g.scale.set(1, Math.max(0.001, k * (1 - 0.6 * crash)), Math.max(0.001, k));
        g.rotateOnAxis(V3(0, 0, 1), -crash * 1.1);
        g.visible = k > 0.01; });
      // ---- wind streaks
      { const a = windG.attributes.position.array;
        for (let i = 0; i < wn; i++) { const lat = (hash(i * 5) - 0.5) * 1.4, r = R * (1.04 + 0.16 * hash(i * 11)), ph = hash(i * 3) * 6.283 + t * (2.6 + 1.5 * hash(i * 13));
          a[i * 3] = r * Math.cos(lat) * Math.sin(ph); a[i * 3 + 1] = r * Math.sin(lat); a[i * 3 + 2] = r * Math.cos(lat) * Math.cos(ph); }
        windG.attributes.position.needsUpdate = true; wind.material.opacity = 0.85 * windK; wind.visible = windK > 0.01; }
      // ---- dust bursts when things tear loose (stop, second batch, restart)
      { const a = dustG.attributes.position.array; let op = 0;
        [T_STOP, T_FLY2, T_RS].forEach((T0, b) => { const s = t - T0; if (s < 0 || s > 1.6) return; op = Math.max(op, 1 - s / 1.6);
          for (let i = b * 30; i < b * 30 + 30; i++) { const lonW = front + (hash(i) - 0.5) * 1.6 + spinAt(Math.min(t, T0)) + (b === 2 ? spinAt(t) - spinAt(T_RS) : 0) * 0;
            const lw = front + (hash(i) - 0.5) * 1.6 + spinAt(T_STOP); const n = surf(lw, (hash(i + 5) - 0.5) * 0.3).normalize();
            const p = surf(lw, (hash(i + 5) - 0.5) * 0.3).addScaledVector(n, 0.05 + s * (0.3 + 0.4 * hash(i + 9))).addScaledVector(V3(Math.cos(lw), 0, -Math.sin(lw)), s * 0.6);
            a[i * 3] = p.x; a[i * 3 + 1] = p.y; a[i * 3 + 2] = p.z; } });
        dustG.attributes.position.needsUpdate = true; dust.material.opacity = 0.8 * op; dust.visible = op > 0.01; }
      // ---- Leo and Ava on the pole
      const yTop = R + 0.04;
      const wob = 0.09 * jolt * Math.sin(t * 40);
      const lg = D.blend(null, val('l_ask', t, 0) > 0.01 ? D.G.explain(t) : null, val('l_ask', t, 0));
      const lg2 = val('l_head', t, 0) > 0.01 ? D.blend(lg, D.G.head(), val('l_head', t, 0)) : lg;
      D.pose(D.leo, t, { x: -0.42, y: yTop, z: 0.05, ry: 0.32 + val('l_turn', t, 0), look: val('l_look', t, 0), tilt: wob + val('l_tilt', t, 0), lean: 0.05 * val('l_lean', t, 0), mood: val('l_wow', t, 0) > 0.5 ? 'wow' : undefined, hand: lg2.hand, pole: lg2.pole });
      const ag = D.blend(null, val('a_point', t, 0) > 0.01 ? D.G.point(1, -0.55) : (val('a_exp', t, 0) > 0.01 ? D.G.explain(t) : null), Math.max(val('a_point', t, 0), val('a_exp', t, 0)));
      D.pose(D.ava, t, { x: 0.42, y: yTop, z: 0.05, ry: -0.32 + val('a_turn', t, 0), look: val('a_look', t, 0), tilt: -wob, mood: undefined, hand: ag.hand, pole: ag.pole });
      // anchors for labels
      A.equator.copy(surf(0, 0)); A.pole.copy(T2W(signG, V3(0, 1.0, 0))); A.leo.copy(V3(-0.42, yTop + 1.7, 0.3)); A.ava.copy(V3(0.42, yTop + 1.7, 0.3)); A.wave.copy(surf(0.9, 0.1));
    }
  };
};
