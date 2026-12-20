// Documentary Short 04 "Falling Off a Ship – POV". One world at sea, at night:
//  a 300 m cruise ship (lit balconies, portholes, promenade deck with railing, lifeboats, superstructure, funnel, navigation lights),
//  a Gerstner-wave ocean (custom shader: fresnel sky + moon glint, ship-light reflections, crest/wake/splash foam; from below: Snell's window),
//  night sky with stars and moon, underwater bubbles, glass swimming hands for the POV, a tiny glass swimmer for the wide shot.
// Camera ('trk' in after()): 1 POV from 'pv' = [x, y, z, yaw, pitch, roll, fov] (world), 2 POV bobbing on the waves (y relative to the surface).
window.SCENE_CFG = { env: 'none', mood: 'docnight', fog: 0x0a1424, fogNear: 300, fogFar: 3000, exposure: 1.0 };
window.SCENE_BUILD = function (K) {
  const { THREE, S, C, V3, val, hash, tex, dotTex } = K, A = K.anchors, D = window.KIT_DOC(K), PI = Math.PI;
  D.studio(0.7, { top: '#1a2a44', mid: '#0a1220', bot: '#020408', key: 'rgba(200,220,255,1)', rim: 'rgba(255,190,120,1)' });
  K.hemi.intensity = 0.22; K.key.intensity = 0.25; K.rim.intensity = 0.4;
  C.far = 6000; C.updateProjectionMatrix();
  const MOON = V3(-0.35, 0.3, 1).normalize();
  const moonL = new THREE.DirectionalLight(0xbfd4ff, 0.7); moonL.position.copy(MOON).multiplyScalar(100); S.add(moonL); S.add(moonL.target);

  // ---------- sky, stars, moon ----------
  const skyT = tex(64, 1024, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#01030a'); g.addColorStop(0.42, '#06101f'); g.addColorStop(0.5, '#16263c'); g.addColorStop(0.53, '#0c1626'); g.addColorStop(1, '#020408'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const skyM = new THREE.Mesh(new THREE.SphereGeometry(4000, 48, 32), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false, depthWrite: false })); skyM.renderOrder = -10; S.add(skyM);
  const starPos = n => (i, t, o) => { const a = hash(i * 1.7 + n) * 6.2832, b = Math.acos(0.05 + 0.95 * hash(i * 2.3 + n)); o[0] = C.position.x + 3500 * Math.sin(b) * Math.cos(a); o[1] = 3500 * Math.cos(b); o[2] = C.position.z + 3500 * Math.sin(b) * Math.sin(a); };
  const stars1 = D.points(1400, { size: 1.6, atten: false, color: 0xdfe8ff, opacity: 0.8, place: starPos(1) }), stars2 = D.points(220, { size: 3.0, atten: false, color: 0xffffff, opacity: 0.9, place: starPos(7) });
  const moonT = tex(256, 256, (x, w, h) => { const g = x.createRadialGradient(110, 110, 10, 128, 128, 120); g.addColorStop(0, '#fffdf2'); g.addColorStop(0.85, '#dfe0d8'); g.addColorStop(1, '#b8bcc0'); x.fillStyle = g; x.beginPath(); x.arc(128, 128, 120, 0, 7); x.fill();
    for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(120,128,140,${0.12 + 0.2 * hash(i + 3)})`; const a = hash(i) * 6.28, r = 95 * Math.sqrt(hash(i + 1)); x.beginPath(); x.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 6 + 22 * hash(i + 2), 0, 7); x.fill(); } });
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonT, fog: false, depthWrite: false, toneMapped: false })); moon.scale.setScalar(150); S.add(moon);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0x9fb8e0, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, fog: false, depthWrite: false })); halo.scale.setScalar(900); S.add(halo);

  // ---------- ocean ----------
  const WV = [[1, 0.3, 62, 0.85, 0.35], [0.7, -0.6, 31, 0.42, 0.4], [-0.2, 1, 17, 0.22, 0.5], [0.9, 0.8, 9, 0.11, 0.5], [-0.6, 0.4, 5, 0.055, 0.5]];
  const uW = WV.map(w => new THREE.Vector4(w[0], w[1], w[2], w[3])), uQ = WV.map(w => w[4]);
  const waveH = (x, z, t, amp) => { let y = 0; for (const [dx, dz, L, Aw] of WV) { const l = Math.hypot(dx, dz), k = 2 * PI / L, w = Math.sqrt(9.81 * k); y += Aw * amp * Math.sin(k * (dx * x + dz * z) / l - w * t); } return y; };
  const rings = []; { let r = 0.3; while (r < 3500) { rings.push(r); r = r * 1.045 + 0.04; } }
  const NS = 220, og = new THREE.BufferGeometry(), op = new Float32Array((rings.length * NS + 1) * 3), oi = [];
  for (let k = 0; k < rings.length; k++) for (let j = 0; j < NS; j++) { const a = j / NS * 2 * PI, q = (1 + k * NS + j) * 3; op[q] = Math.cos(a) * rings[k]; op[q + 2] = Math.sin(a) * rings[k]; }
  for (let j = 0; j < NS; j++) oi.push(0, 1 + (j + 1) % NS, 1 + j);
  for (let k = 0; k < rings.length - 1; k++) for (let j = 0; j < NS; j++) { const a = 1 + k * NS + j, b = 1 + k * NS + (j + 1) % NS, c = a + NS, d = b + NS; oi.push(a, b, c, b, d, c); }
  og.setAttribute('position', new THREE.BufferAttribute(op, 3)); og.setIndex(oi);
  const GER = `uniform vec4 uW[5]; uniform float uQ[5]; uniform float uT, uAmp;
    void wave(vec2 p, inout vec3 o, inout vec3 n){ for(int i=0;i<5;i++){ vec2 d=normalize(uW[i].xy); float k=6.2831853/uW[i].z, A=uW[i].w*uAmp, w=sqrt(9.81*k), th=k*dot(d,p)-w*uT; float c=cos(th), s=sin(th);
      o.x+=uQ[i]*A*d.x*c; o.z+=uQ[i]*A*d.y*c; o.y+=A*s; n.x-=d.x*k*A*c; n.z-=d.y*k*A*c; n.y-=uQ[i]*k*A*s; } }`;
  const oceanM = new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true,
    uniforms: { uW: { value: uW }, uQ: { value: uQ }, uT: { value: 0 }, uAmp: { value: 1 }, uC: { value: new THREE.Vector2() }, uMoon: { value: MOON }, uHor: { value: new THREE.Color(0x16263c) }, uZen: { value: new THREE.Color(0x030812) },
      uDeep: { value: new THREE.Color(0x01070d) }, uShip: { value: new THREE.Vector4(0, 150, 0, 1) }, uSplash: { value: new THREE.Vector4(120, 4, 999, 0) }, uSwim: { value: new THREE.Vector4(120, 4, 0, 0) } },
    vertexShader: GER + `uniform vec2 uC; varying vec3 vW; void main(){ vec2 p = position.xz + uC; vec3 o = vec3(0.), n = vec3(0.,1.,0.); float f = 1.0 - smoothstep(600.0, 2500.0, length(position.xz)); wave(p, o, n); o *= f; vW = vec3(p.x + o.x, o.y, p.y + o.z); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
    fragmentShader: GER + `uniform vec3 uMoon, uHor, uZen, uDeep; uniform vec4 uShip, uSplash, uSwim; varying vec3 vW;
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
      float fn(vec2 p){ return 0.5*vn(p)+0.3*vn(p*2.1)+0.2*vn(p*4.3); }
      void main(){ vec3 o=vec3(0.), N=vec3(0.,1.,0.); float dist=length(cameraPosition-vW); wave(vW.xz, o, N);
        float det = exp(-dist/60.0); vec2 rp = vW.xz*1.3 + vec2(uT*0.6, uT*0.4); N.x += (fn(rp)-0.5)*0.5*det; N.z += (fn(rp+17.0)-0.5)*0.5*det; N = normalize(N);
        vec3 V = normalize(cameraPosition - vW);
        if (gl_FrontFacing) {
          float cosT = max(dot(N, V), 0.0), F = 0.02 + 0.98*pow(1.0-cosT, 5.0); vec3 R = reflect(-V, N);
          vec3 sky = mix(uHor, uZen, smoothstep(0.0, 0.45, R.y)); float md = max(dot(R, uMoon), 0.0); sky += vec3(1.0,0.97,0.9)*(pow(md, 1200.0)*12.0*(0.3 + 0.7*smoothstep(8.0, 60.0, dist)) + pow(md, 80.0)*0.7 + pow(md, 8.0)*0.05);
          vec3 water = uDeep + vec3(0.0, 0.045, 0.055)*clamp(vW.y*0.5+0.4, 0.0, 1.0);
          vec3 col = mix(water, sky, F);
          float inShip = step(uShip.x - 150.0, vW.x)*step(vW.x, uShip.x + 150.0);
          col += vec3(1.0, 0.72, 0.42) * inShip * step(0.0, vW.z) * exp(-vW.z/9.0) * (0.25 + 0.75*F) * 0.55 * (0.6 + 0.8*fn(vW.xz*vec2(0.6, 2.5)));
          float crest = smoothstep(0.85, 1.35, vW.y/max(0.3, uAmp*1.25));
          float wake = 0.0; float dx = vW.x - (uShip.x + 150.0);
          if (uShip.w > 0.5 && dx > 0.0) { float hw = 12.0 + dx*0.1; wake = smoothstep(hw, hw*0.3, abs(vW.z + 20.0)) * exp(-dx/500.0) * (0.55 + 0.45*fn(vW.xz*0.25 - vec2(uT*0.3, 0.0))); }
          wake = max(wake, inShip * smoothstep(3.0, 0.0, abs(vW.z - 0.6)) * step(0.9, uShip.w) * 0.35);
          float foam = clamp(crest*0.18 + wake, 0.0, 1.0) * (0.45 + 0.55*fn(vW.xz*0.45 + uT*0.15));
          vec2 sp = vW.xz - uSplash.xy; float st = uT - uSplash.z, r = length(sp);
          if (st > 0.0) { float ring = exp(-pow((r - (0.8 + st*1.4))/(0.5 + st*0.35), 2.0)) * exp(-st*0.22); foam = max(foam, uSplash.w*(ring*(0.6+0.4*fn(sp*2.0)) + exp(-r*r/(1.5+st*2.0))*exp(-st*0.6))); }
          vec2 sw = vW.xz - uSwim.xy; foam = max(foam, uSwim.w * exp(-pow((length(sw) - 0.55)/0.25, 2.0)) * (0.6 + 0.4*fn(sw*4.0 + uT)));
          col = mix(col, vec3(0.72, 0.8, 0.86), clamp(foam, 0.0, 1.0)*0.85);
          col = mix(col, uHor*0.95, 1.0 - exp(-dist/1300.0));
          gl_FragColor = vec4(col, 1.0);
        } else {
          vec3 rd = -V; float c = rd.y; float win = smoothstep(0.6, 0.72, c);
          vec3 inW = mix(vec3(0.06, 0.32, 0.38), vec3(0.45, 0.75, 0.8), pow(c, 6.0)) * (0.75 + 0.5*fn(vW.xz*0.8 + uT*0.5));
          float inShip = step(uShip.x - 150.0, vW.x)*step(vW.x, uShip.x + 150.0)*step(vW.z, 0.0);
          inW = mix(inW, vec3(0.0, 0.03, 0.05), inShip*0.85);
          vec3 tir = vec3(0.01, 0.07, 0.09) * (0.7 + 0.6*fn(vW.xz*0.5));
          vec3 col = mix(tir, inW, win); col = mix(col, vec3(0.005, 0.04, 0.055), 1.0 - exp(-dist/26.0));
          gl_FragColor = vec4(col, mix(1.0, 0.55, win*(1.0-inShip)));
        } }` });
  const ocean = new THREE.Mesh(og, oceanM); ocean.frustumCulled = false; ocean.renderOrder = 2; S.add(ocean);

  // ---------- the ship ----------
  const ship = new THREE.Group(); S.add(ship);
  const TW = 2048, TH = 2048, YT = 52, YB = -8, py = y => (YT - y) / (YT - YB) * TH, pxm = TW / 50;
  const drawHull = (x, h, em) => {
    if (!em) { x.fillStyle = '#eef0f2'; x.fillRect(0, 0, TW, TH); x.fillStyle = '#0d2a4a'; x.fillRect(0, py(6), TW, py(0.6) - py(6)); x.fillStyle = '#8a1a1a'; x.fillRect(0, py(0.6), TW, TH - py(0.6)); x.fillStyle = '#1a3f6a'; x.fillRect(0, py(9.2), TW, py(8.6) - py(9.2)); }
    else { x.fillStyle = '#000'; x.fillRect(0, 0, TW, TH); }
    const pym = TH / (YT - YB);
    for (const row of [10.6, 12.6]) for (let i = 0; i < 40; i++) { const cx = (i + 0.5) * TW / 40, on = hash(i * 7 + row) < 0.62; if (!em) { x.fillStyle = '#5a6470'; x.beginPath(); x.ellipse(cx, py(row), 0.38 * pxm, 0.38 * pym, 0, 0, 7); x.fill(); x.fillStyle = '#1c2632'; x.beginPath(); x.ellipse(cx, py(row), 0.3 * pxm, 0.3 * pym, 0, 0, 7); x.fill(); } if (on) { x.fillStyle = em ? '#ffb870' : '#ffd9a0'; x.globalAlpha = em ? 0.9 : 1; x.beginPath(); x.ellipse(cx, py(row), 0.28 * pxm, 0.28 * pym, 0, 0, 7); x.fill(); x.globalAlpha = 1; } }
    if (!em) { x.fillStyle = '#20252c'; x.fillRect(0, py(18.5), TW, py(14) - py(18.5)); x.fillStyle = '#c9ced6'; for (let b = 0; b < 8; b++) { x.fillRect((b + 0.5) * TW / 8 - 3, py(18.4), 6, py(14.5) - py(18.4)); } x.fillStyle = '#3a414a'; x.fillRect(0, py(14.4), TW, 6); }
    else { for (let b = 0; b < 16; b++) { x.fillStyle = '#ffd8a0'; x.fillRect((b + 0.5) * TW / 16 - 5, py(18.3), 10, 6); } }
    x.fillStyle = em ? '#000' : '#0c0e12'; x.fillRect(0, py(22.5), TW, py(18.5) - py(22.5));
    for (let i = 0; i < 60; i++) { x.fillStyle = em ? '#ffd8a0' : '#ffe2b0'; x.fillRect((i + 0.5) * TW / 60 - 6, py(22.3), 12, 4); }
    if (!em) { x.strokeStyle = '#d8dde4'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, py(19.6)); x.lineTo(TW, py(19.6)); x.stroke(); }
    for (let d = 0; d < 9; d++) { const y0 = 22.5 + d * 3;
      for (let i = 0; i < 17; i++) { const x0 = i * 3 * pxm, on = hash(i * 13 + d * 7); const warm = on < 0.5, dim = on > 0.82;
        if (!em) { x.fillStyle = '#3a4656'; x.fillRect(x0 + 6, py(y0 + 2.7), 3 * pxm - 12, py(y0 + 0.3) - py(y0 + 2.7)); x.fillStyle = '#ffffff'; x.fillRect(x0, py(y0 + 3), 6, py(y0) - py(y0 + 3)); x.fillStyle = 'rgba(150,190,220,.55)'; x.fillRect(x0 + 6, py(y0 + 1.15), 3 * pxm - 12, py(y0 + 0.1) - py(y0 + 1.15)); }
        if (!dim) { const c = warm ? (em ? '#ffb468' : '#ffcf90') : (em ? '#8fb0d8' : '#b8d0ec'); x.fillStyle = c; x.globalAlpha = em ? (warm ? 0.95 : 0.55) : 1; x.fillRect(x0 + 14, py(y0 + 2.6), 3 * pxm - 28, py(y0 + 1.2) - py(y0 + 2.6)); x.globalAlpha = 1; } }
      if (!em) { x.fillStyle = '#f6f7f8'; x.fillRect(0, py(y0 + 0.12), TW, 3); } }
    if (!em) { x.fillStyle = '#ffffff'; x.fillRect(0, 0, TW, py(49.5)); }
  };
  const hullC = tex(TW, TH, (x) => drawHull(x, 0, false)), hullE = tex(TW, TH, (x) => drawHull(x, 0, true));
  [hullC, hullE].forEach(t => { t.wrapS = THREE.RepeatWrapping; t.repeat.set(6, 1); t.anisotropy = 8; });
  const hullSide = new THREE.MeshStandardMaterial({ map: hullC, emissive: new THREE.Color(0xffffff), emissiveMap: hullE, emissiveIntensity: 1.3, roughness: 0.55 }), hullPlain = new THREE.MeshStandardMaterial({ color: 0xd8dce2, roughness: 0.6 });

  const supC = tex(1024, 256, (x, w, h) => { x.fillStyle = '#eef0f2'; x.fillRect(0, 0, w, h); for (let r = 0; r < 3; r++) for (let i = 0; i < 40; i++) { x.fillStyle = hash(i + r * 50) < 0.55 ? '#ffd090' : '#2a3440'; x.fillRect(i * 25 + 4, 30 + r * 70, 17, 36); } });
  const supE = tex(1024, 256, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); for (let r = 0; r < 3; r++) for (let i = 0; i < 40; i++) if (hash(i + r * 50) < 0.55) { x.fillStyle = '#ffb060'; x.fillRect(i * 25 + 4, 30 + r * 70, 17, 36); } });
  [supC, supE].forEach(t => { t.wrapS = THREE.RepeatWrapping; t.repeat.set(5, 1); });
  const sternC = supC.clone(), sternE = supE.clone(); [sternC, sternE].forEach(t => { t.repeat.set(1, 3); t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; });
  const sternM = new THREE.MeshStandardMaterial({ map: sternC, emissive: new THREE.Color(0xffffff), emissiveMap: sternE, emissiveIntensity: 1.2, roughness: 0.6 });
  const hull = new THREE.Mesh(new THREE.BoxGeometry(300, YT - YB, 40), [sternM, hullPlain, hullPlain, hullPlain, hullSide, hullPlain]); hull.position.set(0, (YT + YB) / 2, -20); ship.add(hull);
  const sup = new THREE.Mesh(new THREE.BoxGeometry(250, 12, 30), new THREE.MeshStandardMaterial({ map: supC, emissive: new THREE.Color(0xffffff), emissiveMap: supE, emissiveIntensity: 1.1, roughness: 0.6 })); sup.position.set(-10, 58, -20); ship.add(sup);
  const funnel = new THREE.Mesh(new THREE.CylinderGeometry(6, 8, 18, 32), new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.5 })); funnel.scale.z = 1.6; funnel.position.set(60, 73, -20); ship.add(funnel);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.6, 4, 32), new THREE.MeshStandardMaterial({ color: 0x1a3f8a, roughness: 0.5 })); band.scale.z = 1.6; band.position.set(60, 78, -20); ship.add(band);
  const navL = [[-148, 66, -20, 0xffffff], [100, 82, -20, 0xffffff], [-140, 54, 0.5, 0x30ff60], [148, 54, 0.5, 0xffffff]].map(([x, y, z, c]) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: c, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); s.position.set(x, y, z); s.scale.setScalar(5); ship.add(s); return s; });
  // the promenade deck where we stand (x 100..140) + lifeboats
  const teak = D.colorMap(256, (u, v) => { const row = Math.floor(v * 16), f = D.fbm(D.vnoise(17 + row), u * 6 + row, v * 40, 2), seam = (v * 16) % 1 < 0.06 ? 0.35 : 1; const c = (95 + 50 * f) * seam; return [c * 1.15, c * 0.78, c * 0.5]; }, 4);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(60, 0.3, 7), new THREE.MeshStandardMaterial({ map: teak, roughness: 0.6 })); deck.position.set(120, 18.85, -3.5); ship.add(deck);
  const ceil = new THREE.Mesh(new THREE.BoxGeometry(60, 0.3, 7), new THREE.MeshStandardMaterial({ color: 0xe8e6e0, roughness: 0.8 })); ceil.position.set(120, 22.55, -3.5); ship.add(ceil);
  const inner = new THREE.Mesh(new THREE.PlaneGeometry(60, 3.6), new THREE.MeshStandardMaterial({ color: 0x2a2620, emissive: new THREE.Color(0x1a1208), roughness: 0.7 })); inner.position.set(120, 20.7, -6.9); ship.add(inner);
  for (let i = 0; i < 20; i++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.6), new THREE.MeshBasicMaterial({ color: hash(i + 5) < 0.6 ? 0xffc880 : 0x40506a, toneMapped: false })); w.position.set(91 + i * 3, 20.6, -6.85); ship.add(w); }
  const steel = D.metal(0xdfe4ea, 0.25), railM = new THREE.MeshStandardMaterial({ color: 0x8a5a32, roughness: 0.45 });
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 60, 12), railM); rail.rotation.z = PI / 2; rail.position.set(120, 20.12, -0.12); ship.add(rail);
  const rail2 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 60, 8), steel); rail2.rotation.z = PI / 2; rail2.position.set(120, 19.6, -0.12); ship.add(rail2);
  for (let i = 0; i < 300; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.1, 6), steel); b.position.set(90.1 + i * 0.2, 19.55, -0.12); ship.add(b); }
  const deckL = []; for (let i = 0; i < 12; i++) { const L = new THREE.PointLight(0xffc888, 6, 7, 1.8); L.position.set(96 + i * 4.4, 22.2, -2.5); ship.add(L); deckL.push(L); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xffd8a0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); sp.scale.setScalar(0.9); sp.position.set(96 + i * 4.4, 22.35, -2.5); ship.add(sp); }
  const boatM = new THREE.MeshStandardMaterial({ color: 0xe8681a, roughness: 0.5 }), roofM = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.5 });
  [108, 133].forEach(x => { const b = new THREE.Group(); b.position.set(x, 16.4, 1.6); ship.add(b); const hb = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), boatM); hb.scale.set(5, 1.3, 1.7); b.add(hb); const rf = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 12, 0, 2 * PI, 0, PI / 2), roofM); rf.scale.set(4.6, 1.1, 1.6); rf.position.y = 0.4; b.add(rf);
    [-3.5, 3.5].forEach(dx => { const dv = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4, 0.3), steel); dv.position.set(dx, 1.8, -1.2); b.add(dv); }); });

  // ---------- underwater bubbles, splash spray, swimmer ----------
  const bub = D.points(500, { size: 0.05, color: 0xcff4ff, opacity: 0, normal: true, place: (i, t, o) => { const u = (t * (0.25 + 0.3 * hash(i)) + hash(i + 1)) % 1; o[0] = C.position.x + (hash(i + 2) - 0.5) * 6; o[1] = C.position.y - 3 + 6 * u; o[2] = C.position.z + (hash(i + 3) - 0.5) * 6; } });
  const burst = D.points(700, { size: 0.08, color: 0xeaffff, opacity: 0, normal: true, place: (i, t, o) => { const k = Math.max(0, t - val('splt', t, 99)), a = hash(i) * 6.283, r = 1.6 * Math.sqrt(hash(i + 1)) * Math.min(1, k * 2); o[0] = 120 + Math.cos(a) * r; o[1] = -0.4 - 3.2 * hash(i + 2) * Math.exp(-k * 0.4) + 1.6 * k * (0.5 + hash(i + 3)); o[2] = 4 + Math.sin(a) * r; } });
  const spray = D.points(500, { size: 0.12, color: 0xf2fbff, opacity: 0, normal: true, place: (i, t, o) => { const k = Math.max(0, t - val('splt', t, 99)), a = hash(i) * 6.283, v = 3 + 6 * hash(i + 1); o[0] = 120 + Math.cos(a) * v * 0.4 * k; o[1] = v * k - 4.9 * k * k; o[2] = 4 + Math.sin(a) * v * 0.4 * k; } });
  bub.pts.renderOrder = 10; burst.pts.renderOrder = 10;
  const glassM = D.glass({ color: 0xffe2c0, fill: 0x3a4a50, alpha: 0.32, rimA: 1.0, power: 1.6 });
  const hands = new THREE.Group(); S.add(hands); hands.renderOrder = 10; const hArm = [-1, 1].map(s => { const g = new THREE.Group(); const fa = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.32, 6, 14), glassM); fa.rotation.x = PI / 2; fa.position.z = 0.2; g.add(fa); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 14), glassM); hd.scale.set(1, 0.6, 1.3); g.add(hd); g.traverse(m => { m.renderOrder = 10; }); hands.add(g); return g; });
  const swimmer = new THREE.Group(); S.add(swimmer); const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 32, 24), D.glass({ color: 0xffd8a8, fill: 0x1a2a30, alpha: 0.2, rimA: 1, power: 1.8 })); swimmer.add(sHead);
  [-1, 1].forEach(s => { const h = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), glassM); h.position.set(s * 0.45, 0.05, 0.1); swimmer.add(h); });
  const swimGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xbfe8ff, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false })); swimGlow.scale.setScalar(3); swimmer.add(swimGlow);

  A.swim = V3(); A.ship = V3();
  const tmp = V3(), tmp2 = V3();
  let underwater = false;
  return {
    update(t) {
      const shipX = -10 * Math.max(0, t - 9.9); ship.position.x = shipX;
      const amp = val('amp', t, 1); oceanM.uniforms.uT.value = t; oceanM.uniforms.uAmp.value = amp; oceanM.uniforms.uShip.value.set(shipX, 0, 0, t > 9.9 ? 1 : 0.6);
      oceanM.uniforms.uSplash.value.set(120, 4, val('splt', t, 99), 1);
      const sy = waveH(120, 40, t, amp); swimmer.position.set(120, sy - 0.05, 40); swimmer.rotation.set(0.1 * Math.sin(t * 1.3), t * 0.2, 0.1 * Math.sin(t * 1.7)); swimmer.visible = val('swv', t, 0) > 0.5;
      oceanM.uniforms.uSwim.value.set(120, 40, 0, swimmer.visible ? 0.8 : 0); swimGlow.material.opacity = 0.35 * val('swg', t, 0);
      navL.forEach((s, i) => { s.material.opacity = i === 1 ? 0.5 + 0.5 * (Math.sin(t * 3) > 0 ? 1 : 0) : 0.9; });
      const k = t - val('splt', t, 99); spray.mat.opacity = k > 0 && k < 1.6 ? 0.9 * (1 - k / 1.6) : 0; if (spray.mat.opacity > 0) spray.update(t);
      burst.mat.opacity = k > 0 && k < 3.5 ? 0.85 * (1 - k / 3.5) : 0; if (burst.mat.opacity > 0) burst.update(t);
      A.swim.copy(swimmer.position); A.ship.set(shipX + 150, 20, -20);
    },
    after(t) {
      const m = Math.round(val('trk', t, 0)), pv = val('pv', t, [120, 20.6, -0.9, 0, -0.2, 0, 50]), sh = val('shk', t, 0), amp = val('amp', t, 1);
      const n1 = Math.sin(t * 1.3) * 0.6 + Math.sin(t * 2.9 + 1) * 0.3, n2 = Math.sin(t * 1.7 + 2) * 0.6 + Math.sin(t * 3.7) * 0.25, j1 = Math.sin(t * 23) * Math.sin(t * 7.1), j2 = Math.sin(t * 19 + 1) * Math.sin(t * 5.3);
      if (m === 1 || m === 2) {
        let y = pv[1]; if (m === 2) y += waveH(pv[0], pv[2], t, amp);
        C.position.set(pv[0] + 0.01 * n1 + 0.04 * sh * j1, y + 0.01 * n2 + 0.04 * sh * j2, pv[2]);
        let yaw = pv[3], pit = pv[4]; if (m === 2) { pit += 0.06 * Math.sin(t * 1.1) * amp; }
        tmp.set(Math.sin(yaw) * Math.cos(pit), Math.sin(pit), Math.cos(yaw) * Math.cos(pit)); C.fov = pv[6]; C.updateProjectionMatrix();
        C.lookAt(tmp2.copy(C.position).add(tmp)); C.rotation.z += pv[5] + (m === 2 ? 0.05 * Math.sin(t * 0.9) * amp : 0) + 0.03 * sh * j2;
      }
      // camera-relative world helpers
      oceanM.uniforms.uC.value.set(C.position.x, C.position.z);
      stars1.update(t); stars2.update(t);
      moon.position.copy(C.position).addScaledVector(MOON, 3000); halo.position.copy(moon.position); skyM.position.copy(C.position);
      const uw = C.position.y < waveH(C.position.x, C.position.z, t, amp) - 0.05;
      if (uw !== underwater) { underwater = uw; S.fog.color.setHex(uw ? 0x02242c : 0x0a1424); S.fog.near = uw ? 0.5 : 300; S.fog.far = uw ? 22 : 3000; skyM.visible = !uw; }
      bub.mat.opacity = uw ? 0.6 : 0; if (uw) bub.update(t);
      // swimming hands in front of the camera
      const hv = val('hands', t, 0); hands.visible = hv > 0.01; const nr = hands.visible ? 0.04 : 0.3; if (C.near !== nr) { C.near = nr; C.updateProjectionMatrix(); }
      if (hands.visible) { hands.position.copy(C.position); hands.quaternion.copy(C.quaternion); const ph = val('stroke', t, 0), s = 0.5 - 0.5 * Math.cos(ph * 2 * PI);
        hArm.forEach((g, i) => { const sg = i ? 1 : -1; g.position.set(sg * (0.07 + 0.17 * s), -0.24 + 0.14 * (1 - s) - 0.5 * (1 - hv), -0.72 + 0.12 * s); g.rotation.set(0.45 - 0.5 * s, sg * (0.15 + 0.6 * s), 0); }); }
    }
  };
};
