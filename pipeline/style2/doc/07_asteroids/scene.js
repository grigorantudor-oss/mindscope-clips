// Documentary Short 07 "What If Every Asteroid Hit Earth at Once?" (extreme hypothetical). Three sets:
//  A (origin): Earth from space (real textures, radius 10): hundreds of irregular asteroids converge; entry glow + trails; impact flashes,
//     shock rings spreading over the surface, a dust shell that thickens and darkens the planet.
//  B (x=600): the ground world at dusk: hills, pine forest, meteor streaks + airbursts in the sky, a distant land impact with a dust cloud,
//     then darkness: dead grey forest, ash falling, a dim sun.
//  C (x=1400): the ocean: a giant asteroid falls, blinding impact, water/steam dome, a ring wave racing outward.
window.SCENE_CFG = { env: 'none', mood: 'docspace', fog: 0x000000, fogNear: 1e6, fogFar: 2e6, exposure: 1.0 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, C, V3, val, hash, tex, dotTex } = K, A = K.anchors, D = window.KIT_DOC(K), PI = Math.PI;
  D.studio(0.9, { top: '#20304a', mid: '#05070c', bot: '#010203' });
  K.hemi.intensity = 0.15; K.key.intensity = 0.3; K.rim.intensity = 0.4; C.near = 0.05; C.far = 20000; C.updateProjectionMatrix();
  const spr = (c, s, op = 0.9) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: c, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.scale.setScalar(s); return m; };
  const rockN = D.normalMap(256, (u, v) => D.fbm(D.vnoise(71), u * 12, v * 12, 4), 5, 2);
  const rockM = new THREE.MeshStandardMaterial({ color: 0x9a9088, roughness: 0.9, normalMap: rockN, emissive: new THREE.Color(0x1a1410) });
  const rockG = (seed, det = 3) => { const g = new THREE.IcosahedronGeometry(1, det), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)); const n = D.fbm3(v.x * 1.4 + seed, v.y * 1.4, v.z * 1.4, 4); v.multiplyScalar(0.7 + 0.6 * n); v.x *= 1 + 0.35 * hash(seed); v.z *= 1 - 0.2 * hash(seed + 1); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };

  // ================= A: Earth from space =================
  const A0 = new THREE.Group(); S.add(A0);
  const sunL = new THREE.DirectionalLight(0xfff2e0, 2.6); sunL.position.set(40, 14, 25); S.add(sunL);
  const earth = D.earth(10, { night: 0.6, clouds: 0.85 }); A0.add(earth); earth.userData.atm.scale.setScalar(1.035 / 1.06);
  const glowAtm = new THREE.Mesh(new THREE.SphereGeometry(10.4, 96, 64), D.glass({ color: 0xff8040, fill: 0x000000, power: 2.2, alpha: 0.0, rimA: 1.0, side: THREE.BackSide, add: true })); A0.add(glowAtm);
  const dustT = D.colorMap(512, (u, v) => { const f = D.fbm(D.vnoise(77), u * 10, v * 10, 5); const c = 70 + 80 * f; return [c * 1.05, c * 0.9, c * 0.75]; }, 1);
  const dustS = new THREE.Mesh(new THREE.SphereGeometry(10.12, 128, 96), new THREE.MeshLambertMaterial({ map: dustT, transparent: true, opacity: 0, depthWrite: false })); A0.add(dustS);
  const starsA = D.points(2200, { size: 1.5, atten: false, color: 0xe8eeff, opacity: 0.85, parent: A0, place: (i, t, o) => { const a = hash(i * 1.7) * 6.2832, b = Math.acos(2 * hash(i * 2.3) - 1); o[0] = 1500 * Math.sin(b) * Math.cos(a); o[1] = 1500 * Math.cos(b); o[2] = 1500 * Math.sin(b) * Math.sin(a); } });
  const NA = 360, rocks = [], geos = [0, 1, 2, 3, 4].map(k => rockG(k * 3.7));
  for (let i = 0; i < NA; i++) { const big = i < 10, m = new THREE.Mesh(geos[i % 5], rockM); const s = big ? 0.4 + 0.5 * hash(i + 1) : 0.07 + 0.2 * Math.pow(hash(i + 2), 1.5); m.scale.setScalar(s);
    const th = hash(i + 3) * 2 * PI, ph = Math.acos(2 * hash(i + 4) - 1), tgt = V3(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)).multiplyScalar(10);
    const dir = tgt.clone().normalize().add(V3(hash(i + 5) - 0.5, hash(i + 6) - 0.5, hash(i + 7) - 0.5).multiplyScalar(1.2)).normalize();
    const arr = i === 0 ? 99 : (big ? 18.2 + 10 * hash(i + 8) : 5.5 + 20 * Math.pow(hash(i + 9), 0.8)), sp = 4 + 4 * hash(i + 10);
    const gs = spr(0xffa050, 1, 0); A0.add(gs); m.userData = { tgt, dir, arr, sp, s, big, rx: hash(i + 11) * 3, ry: hash(i + 12) * 3, gs }; A0.add(m); rocks.push(m); }
  const lead = rocks[0]; lead.scale.setScalar(0.9);
  const heads = D.points(NA, { size: 0.5, color: 0xffb060, opacity: 0.9, parent: A0, place: (i, t, o) => { const r = rocks[i], u = r.userData, d = (u.arr - t) * u.sp; if (d < 0 || d > 5) { o[0] = 1e5; return; } o[0] = r.position.x; o[1] = r.position.y; o[2] = r.position.z; } });
  const trls = D.points(NA * 6, { size: 0.24, color: 0xff8a40, opacity: 0.7, parent: A0, place: (i, t, o) => { const k = i % NA, j = Math.floor(i / NA), r = rocks[k], u = r.userData, d = (u.arr - t) * u.sp; if (d < 0 || d > 5) { o[0] = 1e5; return; } const p = u.tgt.clone().addScaledVector(u.dir, d + 0.22 * (j + 1) * (1 + 0.3 * u.s)); o[0] = p.x; o[1] = p.y; o[2] = p.z; } });
  const flashes = D.points(NA, { size: 1.2, color: 0xfff0c0, opacity: 1, parent: A0, place: (i, t, o) => { const u = rocks[i].userData, k = t - u.arr; if (k < 0 || k > (u.big ? 1.4 : 0.35)) { o[0] = 1e5; return; } const p = u.tgt.clone().multiplyScalar(1.004); o[0] = p.x; o[1] = p.y; o[2] = p.z; } });
  const ringsA = rocks.filter(r => r.userData.big).map(r => { const g = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.0, 64), new THREE.MeshBasicMaterial({ color: 0xffe2b0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); g.position.copy(r.userData.tgt).multiplyScalar(1.01); g.lookAt(0, 0, 0); A0.add(g); return [g, r.userData]; });

  // ================= B: the ground world (x = 600) =================
  const B0 = new THREE.Group(); B0.position.set(600, 0, 0); S.add(B0);
  const skyBT = tex(64, 1024, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0a1430'); g.addColorStop(0.35, '#2a3a6a'); g.addColorStop(0.47, '#d0784a'); g.addColorStop(0.5, '#ffb070'); g.addColorStop(0.53, '#3a2a28'); g.addColorStop(1, '#0a0806'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const skyB = new THREE.Mesh(new THREE.SphereGeometry(5000, 48, 32), new THREE.MeshBasicMaterial({ map: skyBT, side: THREE.BackSide, fog: false, depthWrite: false, transparent: true })); skyB.renderOrder = -10; B0.add(skyB);
  const skyDark = new THREE.Mesh(new THREE.SphereGeometry(4900, 32, 16), new THREE.MeshBasicMaterial({ color: 0x1a1612, side: THREE.BackSide, transparent: true, opacity: 0, fog: false, depthWrite: false })); skyDark.renderOrder = -9; B0.add(skyDark);
  const sunB = spr(0xffc070, 260, 0.9); sunB.position.set(-1500, 260, -4000); B0.add(sunB); const sunBL = new THREE.DirectionalLight(0xffb070, 1.8); sunBL.position.set(600 - 1500, 260, -4000); sunBL.target.position.set(600, 0, 0); S.add(sunBL); S.add(sunBL.target);
  const terG = new THREE.PlaneGeometry(9000, 9000, 220, 220); terG.rotateX(-PI / 2); { const p = terG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); p.setY(i, (D.fbm3(x * 0.002, 0, z * 0.002, 4) - 0.45) * 220 * Math.min(1, r / 600) + (D.fbm3(x * 0.02, 3, z * 0.02, 2) - 0.5) * 8); } terG.computeVertexNormals(); }
  const grassT = D.colorMap(256, (u, v) => { const f = D.fbm(D.vnoise(61), u * 30, v * 30, 3); return [60 + 40 * f, 90 + 50 * f, 40 + 20 * f]; }, 40);
  const terM = new THREE.MeshStandardMaterial({ map: grassT, roughness: 0.95 }); const ter = new THREE.Mesh(terG, terM); B0.add(ter);
  const hAt = (x, z) => { const r = Math.hypot(x, z); return (D.fbm3(x * 0.002, 0, z * 0.002, 4) - 0.45) * 220 * Math.min(1, r / 600) + (D.fbm3(x * 0.02, 3, z * 0.02, 2) - 0.5) * 8; };
  const pineM = new THREE.MeshStandardMaterial({ color: 0x1e3a22, roughness: 0.9 }), trunkM = new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: 0.9 });
  const NT = 240, cone = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 3, 8), pineM, NT), trk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.16, 1.2, 6), trunkM, NT); B0.add(cone, trk);
  { const m = new THREE.Matrix4(), q = new THREE.Quaternion(); for (let i = 0; i < NT; i++) { const a = hash(i + 900) * 2 * PI, r = 18 + 260 * Math.sqrt(hash(i + 901)), x = Math.cos(a) * r, z = Math.sin(a) * r - 60, y = hAt(x, z), s = 1.6 + 3 * hash(i + 902);
    m.compose(V3(x, y + 0.6 * s + 1.5 * s, z), q, V3(s, s, s)); cone.setMatrixAt(i, m); m.compose(V3(x, y + 0.6 * s, z), q, V3(s, s, s)); trk.setMatrixAt(i, m); } }
  const meteors = []; for (let i = 0; i < 40; i++) { const h = spr(0xfff0d0, 6 + 10 * hash(i + 1), 1); B0.add(h); const tr = D.points(40, { size: 2.2 + 3 * hash(i + 2), color: 0xffb060, opacity: 0.7, parent: B0, place: (j, t, o) => { const p = metP(i, t - j * 0.012); o[0] = p.x; o[1] = p.y; o[2] = p.z; } }); meteors.push([h, tr]); }
  function metP(i, t) { const t0 = 4.0 + 13 * hash(i + 20), d = (t - t0) * (500 + 400 * hash(i + 21)), s0 = V3(-1800 + 3600 * hash(i + 22), 1500 + 600 * hash(i + 23), -2600 - 600 * hash(i + 24)), dir = V3(0.3 + 0.4 * (hash(i + 25) - 0.5), -0.75, 0.25).normalize(); return s0.addScaledVector(dir, d); }
  const bursts = [0, 1, 2].map(i => { const f = spr(0xfff2d8, 900, 0); f.position.set(-700 + 700 * i, 900 + 150 * i, -2400); B0.add(f); return f; });
  const cloudB = D.points(700, { size: 160, color: 0x6a5a4a, opacity: 0, normal: true, parent: B0, place: (i, t, o) => { const k = val('mush', t, 0), a = hash(i) * 2 * PI, u = hash(i + 1), st = i % 3 === 0; const H = st ? 1400 * k * u : 1400 * k + 300 * k * (hash(i + 2) - 0.5), R = st ? 120 + 120 * u : 300 + 700 * k * Math.sqrt(hash(i + 3));
    o[0] = 300 + Math.cos(a) * R; o[1] = hAt(300, -2600) + H + (st ? 0 : 200 * k * (hash(i + 4) - 0.5)); o[2] = -2600 + Math.sin(a) * R * 0.6; } });
  const fireB = spr(0xff7a30, 1400, 0); fireB.position.set(300, 120, -2550); B0.add(fireB);
  const ash = D.points(800, { size: 0.12, color: 0xb8b0a8, opacity: 0, normal: true, parent: B0, place: (i, t, o) => { const cp = C.position; o[0] = cp.x - 600 + (hash(i) - 0.5) * 30 + 0.6 * Math.sin(t * 0.7 + i); o[1] = cp.y + 10 - ((t * (0.8 + 0.6 * hash(i + 1)) + 20 * hash(i + 2)) % 20); o[2] = cp.z + (hash(i + 3) - 0.5) * 30; } });

  // ================= C: the ocean impact (x = 1400) =================
  const C0 = new THREE.Group(); C0.position.set(1400, 0, 0); S.add(C0);
  const WV = [[1, 0.3, 50, 0.6, 0.35], [0.7, -0.6, 26, 0.3, 0.4], [-0.2, 1, 14, 0.15, 0.5], [0.9, 0.8, 7, 0.07, 0.5]];
  const ringsO = []; { let r = 0.3; while (r < 8000) { ringsO.push(r); r = r * 1.05 + 0.04; } }
  const NS = 200, og = new THREE.BufferGeometry(), op = new Float32Array((ringsO.length * NS + 1) * 3), oi = [];
  for (let k = 0; k < ringsO.length; k++) for (let j = 0; j < NS; j++) { const a = j / NS * 2 * PI, q = (1 + k * NS + j) * 3; op[q] = Math.cos(a) * ringsO[k]; op[q + 2] = Math.sin(a) * ringsO[k]; }
  for (let j = 0; j < NS; j++) oi.push(0, 1 + (j + 1) % NS, 1 + j); for (let k = 0; k < ringsO.length - 1; k++) for (let j = 0; j < NS; j++) { const a = 1 + k * NS + j, b = 1 + k * NS + (j + 1) % NS, c = a + NS, d = b + NS; oi.push(a, b, c, b, d, c); }
  og.setAttribute('position', new THREE.BufferAttribute(op, 3)); og.setIndex(oi);
  const GER = `uniform vec4 uW[4]; uniform float uQ[4]; uniform float uT; void wave(vec2 p, inout vec3 o, inout vec3 n){ for(int i=0;i<4;i++){ vec2 d=normalize(uW[i].xy); float k=6.2831853/uW[i].z, A=uW[i].w, w=sqrt(9.81*k), th=k*dot(d,p)-w*uT; float c=cos(th), s=sin(th); o.x+=uQ[i]*A*d.x*c; o.z+=uQ[i]*A*d.y*c; o.y+=A*s; n.x-=d.x*k*A*c; n.z-=d.y*k*A*c; n.y-=uQ[i]*k*A*s; } }`;
  const oceanM = new THREE.ShaderMaterial({ uniforms: { uW: { value: WV.map(w => new THREE.Vector4(w[0], w[1], w[2], w[3])) }, uQ: { value: WV.map(w => w[4]) }, uT: { value: 0 }, uC: { value: new THREE.Vector2() }, uImp: { value: new THREE.Vector4(1400, -3000, 0, 0) }, uRing: { value: 0 }, uSky: { value: new THREE.Color(0x3a4a6a) } },
    vertexShader: GER + `uniform vec2 uC; uniform vec4 uImp; uniform float uRing; varying vec3 vW; void main(){ vec2 p = position.xz + uC; vec3 o = vec3(0.), n = vec3(0.,1.,0.); wave(p, o, n); o *= 1.0 - smoothstep(900.0, 5000.0, length(position.xz));
      float r = length(p - uImp.xy); o.y += uImp.w * 90.0 * exp(-pow((r - uRing)/ (60.0 + 0.08*uRing), 2.0)) * exp(-uRing/6000.0); vW = vec3(p.x + o.x, o.y, p.y + o.z); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
    fragmentShader: GER + `uniform vec4 uImp; uniform float uRing; uniform vec3 uSky; varying vec3 vW; void main(){ vec3 o=vec3(0.), N=vec3(0.,1.,0.); wave(vW.xz, o, N); N=normalize(N); vec3 V=normalize(cameraPosition - vW); float dist=length(cameraPosition-vW);
      float F = 0.02 + 0.98*pow(1.0-max(dot(N,V),0.0), 5.0); vec3 R = reflect(-V, N); vec3 sky = mix(uSky*1.4, uSky*0.4, smoothstep(0.0, 0.5, R.y));
      vec3 gd = normalize(vec3(uImp.x, 300.0, uImp.y) - vW); float gg = max(dot(R, gd), 0.0); sky += vec3(1.0,0.75,0.45)*uImp.z*(pow(gg, 60.0)*4.0 + pow(gg, 6.0)*0.6);
      vec3 col = mix(vec3(0.01,0.04,0.06), sky, F); float r = length(vW.xz - uImp.xy); float foam = uImp.w * exp(-pow((r - uRing)/(40.0 + 0.05*uRing), 2.0)) * step(1.0, uRing);
      col = mix(col, vec3(0.85,0.88,0.9), clamp(foam, 0.0, 1.0)); col = mix(col, uSky*1.2, 1.0 - exp(-dist/3500.0)); gl_FragColor = vec4(col, 1.0); }` });
  const ocean = new THREE.Mesh(og, oceanM); ocean.frustumCulled = false; C0.add(ocean);
  const skyCT = tex(64, 1024, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0c1630'); g.addColorStop(0.45, '#4a5a7a'); g.addColorStop(0.5, '#8a8aa0'); g.addColorStop(1, '#101820'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const skyC = new THREE.Mesh(new THREE.SphereGeometry(7000, 48, 32), new THREE.MeshBasicMaterial({ map: skyCT, side: THREE.BackSide, fog: false, depthWrite: false })); skyC.renderOrder = -10; C0.add(skyC);
  const bigRock = new THREE.Mesh(rockG(9.1, 4), rockM); bigRock.scale.setScalar(140); C0.add(bigRock);
  const rockGlow = spr(0xff9040, 900, 0); C0.add(rockGlow); const rockTrail = D.points(200, { size: 60, color: 0xffb070, opacity: 0.6, parent: C0, place: (j, t, o) => { const p = bigP(t - j * 0.008); o[0] = p.x; o[1] = p.y; o[2] = p.z; } });
  function bigP(t) { const k = Math.min(1, val('dive', t, 0)); return V3(-500 * (1 - k), 300 + 4100 * (1 - k), -3000 - 600 * (1 - k)); }
  const flashC = spr(0xffffff, 6000, 0); flashC.position.set(0, 200, -3000); C0.add(flashC);
  const domeT = D.colorMap(256, (u, v) => { const f = D.fbm(D.vnoise(79), u * 10, v * 10, 4); const c = 150 + 100 * f; return [c, c * 1.02, c * 1.06]; }, 2); const domeM = new THREE.MeshStandardMaterial({ map: domeT, color: 0xffffff, roughness: 0.95, transparent: true, opacity: 0, depthWrite: false, emissive: new THREE.Color(0x30343a) }); const dG = new THREE.SphereGeometry(1, 96, 64); { const p = dG.attributes.position; for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)); v.multiplyScalar(0.75 + 0.55 * D.fbm3(v.x * 3, v.y * 3, v.z * 3, 4)); v.y *= 1.6; if (v.y < 0) v.y *= 0.05; p.setXYZ(i, v.x, v.y, v.z); } dG.computeVertexNormals(); } const wdome = new THREE.Mesh(dG, domeM); wdome.position.set(0, 0, -3000); C0.add(wdome);
  const steam = D.points(260, { size: 260, color: 0xdfe4ea, opacity: 0, normal: true, parent: C0, place: (i, t, o) => { const k = val('domek', t, 0), a = hash(i) * 2 * PI, u = hash(i + 1); o[0] = Math.cos(a) * (200 + 1300 * k * Math.sqrt(hash(i + 2))); o[1] = 1600 * k * u * (1 - 0.4 * hash(i + 3)); o[2] = -3000 + Math.sin(a) * (200 + 1300 * k * Math.sqrt(hash(i + 2))); } });
  const rwP = []; for (let i = 0; i <= 24; i++) { const u = i / 24, r = 0.9 + 0.2 * u, h = Math.sin(PI * u) ** 2; rwP.push(new THREE.Vector2(r, h * 0.035)); }
  const rwG = new THREE.LatheGeometry(rwP, 180); { const p = rwG.attributes.position, col = []; for (let i = 0; i < p.count; i++) { const h = p.getY(i) / 0.035; const c = h > 0.8 ? [0.85, 0.9, 0.92] : [0.05 + 0.15 * h, 0.12 + 0.2 * h, 0.16 + 0.2 * h]; col.push(...c); } rwG.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); }
  const ringW = new THREE.Mesh(rwG, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide })); ringW.position.set(0, 0, -3000); C0.add(ringW);
  const lC = new THREE.DirectionalLight(0xc8d4f0, 1.4); lC.position.set(1400 + 300, 800, 500); lC.target.position.set(1400, 0, -1000); S.add(lC); S.add(lC.target);

  const sets = [[A0, [sunL]], [B0, [sunBL]], [C0, [lC]]];
  A.final = V3();
  return {
    update(t) {
      const si = Math.round(val('set', t, 0)); sets.forEach(([g, ls], i) => { g.visible = i === si; ls.forEach(l => l.visible = i === si); });
      // ---------- A ----------
      earth.rotation.y = 0.8 + t * 0.012; earth.userData.cl.rotation.y = t * 0.015; dustS.rotation.y = -t * 0.01;
      const dust = val('dust', t, 0), dark = val('dark', t, 0); dustS.material.opacity = 0.85 * dust; sunL.intensity = 2.6 * (1 - 0.62 * dark); earth.userData.mat.emissiveIntensity = 0.6 * (1 - dark);
      const ag = val('atmglow', t, 0); glowAtm.material.uniforms.uO.value = ag * (0.75 + 0.25 * Math.sin(t * 7));
      const sw = val('swarm', t, 0); rocks.forEach((r, i) => { const u = r.userData; let d = (u.arr - t) * u.sp; if (i > 0) d = Math.min(d, 3 + 11 * hash(i + 40)); if (i === 0) d = val('leadd', t, 30); r.visible = d > 0 && (i === 0 || sw > 0.01); if (r.visible) { r.position.copy(u.tgt).addScaledVector(u.dir, d); r.rotation.set(u.rx + t * 0.4, u.ry + t * 0.3, 0); if (i > 0) r.scale.setScalar(u.s * sw); } const dl = (u.arr - t) * u.sp; u.gs.visible = i > 0 && dl > 0 && dl < 6; if (u.gs.visible) { u.gs.position.copy(r.position); u.gs.scale.setScalar((0.6 + 6 * u.s) * (1.4 - dl / 6)); u.gs.material.opacity = 0.9 * Math.min(1, (6 - dl) / 2); } });
      heads.update(t); trls.update(t); flashes.update(t); starsA.update(t);
      ringsA.forEach(([g, u]) => { const k = t - u.arr; g.visible = k > 0 && k < 6; if (g.visible) { g.scale.setScalar(0.3 + 3.0 * Math.sqrt(k)); g.material.opacity = 1.0 * (1 - k / 6); } });
      // ---------- B ----------
      const dead = val('dead', t, 0); terM.color.setRGB(1 - 0.55 * dead, 1 - 0.65 * dead, 1 - 0.6 * dead); pineM.color.setRGB(0.12 + 0.18 * dead, 0.23 - 0.05 * dead, 0.13 + 0.06 * dead);
      skyDark.material.opacity = 0.92 * dead; sunB.material.opacity = 0.9 * (1 - 0.85 * dead); sunB.scale.setScalar(260 + 300 * dead); sunBL.intensity = 1.8 * (1 - 0.75 * dead);
      meteors.forEach(([h, tr], i) => { const p = metP(i, t), on = val('mets', t, 0) > 0.5 && p.y > 150; h.visible = on; tr.mat.opacity = on ? 0.7 : 0; if (on) { h.position.copy(p); tr.update(t); } });
      bursts.forEach((f, i) => { const k = t - val('burst', t, 99) - i * 0.45; f.material.opacity = k > 0 && k < 0.7 ? (1 - k / 0.7) : 0; });
      const mk = val('mush', t, 0); cloudB.mat.opacity = 0.85 * Math.min(1, mk * 4); if (mk > 0.001) cloudB.update(t); fireB.material.opacity = mk > 0 ? Math.max(0, 1 - mk * 1.4) : 0;
      ash.mat.opacity = 0.7 * dead; if (dead > 0.01) ash.update(t);
      // ---------- C ----------
      oceanM.uniforms.uT.value = t; oceanM.uniforms.uC.value.set(C.position.x, C.position.z);
      const p = bigP(t), dv = val('dive', t, 0); bigRock.position.copy(p); bigRock.rotation.set(t * 0.3, t * 0.2, 0); bigRock.visible = dv < 1; rockGlow.position.copy(p).add(V3(300, -300, 0)); rockGlow.material.opacity = dv > 0 && dv < 1 ? 0.6 + 0.3 * dv : 0; rockTrail.mat.opacity = dv > 0 && dv < 1 ? 0.6 : 0; if (rockTrail.mat.opacity) rockTrail.update(t);
      const it = t - val('impt', t, 99); flashC.material.opacity = it > 0 ? Math.max(0, 1 - it / 1.2) : 0; oceanM.uniforms.uImp.value.set(1400, -3000, it > 0 ? Math.max(0.25, 2 * Math.exp(-it * 0.6)) : 0, it > 0 ? 1 : 0);
      oceanM.uniforms.uRing.value = it > 0 ? 40 + 620 * it : 0;
      const dk = val('domek', t, 0); wdome.scale.set(200 + 1100 * dk, 100 + 1500 * dk, 200 + 1100 * dk); domeM.opacity = 0.9 * Math.min(1, dk * 3) * (1 - 0.5 * dk); wdome.visible = dk > 0.001; steam.mat.opacity = 0; const rw = oceanM.uniforms.uRing.value; ringW.visible = rw > 10; ringW.scale.set(rw, 2000 * Math.exp(-rw / 7000), rw); ringW.material.opacity = 1; ringW.position.set(0, 0, -3000);
    },
    after(t) {
      const m = Math.round(val('trk', t, 0));
      if (m === 1) { // follow the leading asteroid toward Earth
        const r = rocks[0], o = val('roff', t, [2.5, 0.8, 0]), out = r.position.clone().normalize(); C.position.copy(r.position).addScaledVector(out, o[0]).add(V3(0, o[1], 0)).add(V3(-out.z, 0, out.x).multiplyScalar(o[2])); C.lookAt(0, 0, 0); }
    }
  };
};
