// Mind Scope documentary look (Dec 2026): dark cinematic worlds, glass humans with real-coloured organs,
// PBR materials with a studio environment, procedural normal maps, particles, light beams, a real-texture Earth.
//   const D = window.KIT_DOC(K);  D.studio(1.0); const P = D.glassPerson({...}); D.stand(P, {...}); ...
window.KIT_DOC = function (K) {
  const { THREE, S, R, V3, hash, tex, dotTex } = K;

  // ---------- environment for reflections (no external HDR needed) ----------
  function studio(intensity = 1, o = {}) {
    const es = new THREE.Scene();
    const sky = tex(1024, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, o.top || '#1b2a40'); g.addColorStop(0.5, o.mid || '#0b1018'); g.addColorStop(1, o.bot || '#030406'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      // soft boxes: warm key, cool rim, top strip
      const box = (cx, cy, rw, rh, c) => { const gr = x.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rw, rh)); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(cx - rw * 2, cy - rh * 2, rw * 4, rh * 4); };
      box(w * 0.22, h * 0.35, 90, 60, o.key || 'rgba(255,200,140,1)'); box(w * 0.72, h * 0.32, 70, 90, o.rim || 'rgba(110,200,255,1)'); box(w * 0.5, h * 0.08, 220, 30, 'rgba(255,255,255,.8)'); });
    sky.mapping = THREE.EquirectangularReflectionMapping;
    const sp = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide })); es.add(sp);
    const pm = new THREE.PMREMGenerator(R); const rt = pm.fromScene(es, 0.03); S.environment = rt.texture;
    if ('environmentIntensity' in S) S.environmentIntensity = intensity;
    return rt.texture;
  }

  // ---------- materials ----------
  function glass(o = {}) {
    return new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: o.side || THREE.FrontSide, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { uC: { value: new THREE.Color(o.color ?? 0x8fdcff) }, uF: { value: new THREE.Color(o.fill ?? 0x10283c) }, uP: { value: o.power ?? 2.4 },
        uA: { value: o.alpha ?? 0.10 }, uR: { value: o.rimA ?? 0.85 }, uO: { value: 1 }, uT: { value: 0 } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vW; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); vW = (modelMatrix*vec4(position,1.)).xyz; gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'uniform vec3 uC; uniform vec3 uF; uniform float uP,uA,uR,uO,uT; varying vec3 vN; varying vec3 vV; varying vec3 vW;' +
        'void main(){ float f = pow(1.-abs(dot(normalize(vN),normalize(vV))), uP); float scan = 0.85 + 0.15*sin(vW.y*90. - uT*3.);' +
        ' vec3 c = mix(uF, uC, f); gl_FragColor = vec4(c*scan, clamp((uA + uR*f)*uO, 0., 1.)); }' });
  }
  const wet = (c, r = 0.32, extra = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: r, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12 }, extra));
  const metal = (c, r = 0.25, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 1 }, extra));
  const matte = (c, r = 0.8, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, extra));
  const glow = (c, op = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });

  // ---------- procedural textures ----------
  const _vn = {};
  function vnoise(seed) { if (_vn[seed]) return _vn[seed]; return (_vn[seed] = vnoise0(seed)); }
  function vnoise0(seed) { // smooth value noise, 2D, tiling on 256
    const N = 256, g = new Float32Array(N * N); for (let i = 0; i < N * N; i++) g[i] = hash(i * 1.37 + seed * 91.1);
    const at = (x, y) => g[((y & 255) * N) + (x & 255)];
    return (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      return (at(xi, yi) * (1 - u) + at(xi + 1, yi) * u) * (1 - v) + (at(xi, yi + 1) * (1 - u) + at(xi + 1, yi + 1) * u) * v; };
  }
  function fbm(n, x, y, oct = 4) { let a = 0, f = 1, s = 0, t = 0; for (let i = 0; i < oct; i++) { a += n(x * f, y * f) / f; s += 1 / f; f *= 2; } return a / s; }
  /** height(u, v) -> 0..1; returns a tangent-space normal map (strength = bump depth). */
  function normalMap(size, height, strength = 2, repeat = 1) {
    const H = new Float32Array(size * size); for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) H[y * size + x] = height(x / size, y / size);
    const t = tex(size, size, (c, w, h) => { const im = c.createImageData(w, h);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, l = H[y * w + ((x - 1 + w) % w)], r = H[y * w + ((x + 1) % w)], u = H[((y - 1 + h) % h) * w + x], d = H[((y + 1) % h) * w + x];
        let nx = (l - r) * strength, ny = (u - d) * strength, nz = 1; const L = Math.hypot(nx, ny, nz); nx /= L; ny /= L; nz /= L;
        im.data[i * 4] = (nx * 0.5 + 0.5) * 255; im.data[i * 4 + 1] = (ny * 0.5 + 0.5) * 255; im.data[i * 4 + 2] = (nz * 0.5 + 0.5) * 255; im.data[i * 4 + 3] = 255; }
      c.putImageData(im, 0, 0); });
    if ('colorSpace' in t) t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); return t;
  }
  function colorMap(size, fn, repeat = 1) { const t = tex(size, size, (c, w, h) => { const im = c.createImageData(w, h);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const [r, g, b] = fn(x / w, y / h), i = (y * w + x) * 4; im.data[i] = r; im.data[i + 1] = g; im.data[i + 2] = b; im.data[i + 3] = 255; }
      c.putImageData(im, 0, 0); });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); return t; }

  // ---------- glass human ----------
  function glassPerson(o = {}) {
    const P = K.person(Object.assign({ skin: 0xffffff, shirt: 0xffffff, pants: 0xffffff, hair: 0xffffff, hairStyle: 'bald', noBrows: true, noBlush: true, headS: 0.86 }, o));
    const gm = glass(o.glass || {});
    // depth pre-pass (in the transparent list, after opaque objects) so only the front-most glass surface is drawn: no inner seams
    const dm = new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true, depthWrite: true });
    const ms = []; P.g.traverse(m => { if (m.isMesh) ms.push(m); });
    ms.forEach(m => { m.material = gm; m.castShadow = false; m.receiveShadow = false; m.renderOrder = 5;
      const d = new THREE.Mesh(m.geometry, dm); d.renderOrder = 4; d.userData.depth = true; m.add(d); });
    [...P.eyesO, ...P.eyesC, P.mouth, P.mouthO].forEach(m => { m.visible = false; });
    P.g.traverse(m => { if (m.isMesh && m.geometry && m.geometry.type === 'CircleGeometry') m.visible = false; });
    P.eyes = () => {}; P.glass = gm; return P;
  }
  const stand = (P, o) => window.KIT_MASCOT.stand(K, P, o || {});

  // ---------- particles ----------
  /** n points; place(i, t, out[3]) fills the position each frame; size/colour/opacity per set. */
  function points(n, o = {}) {
    const g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({ size: o.size || 0.05, map: o.map || dotTex, color: o.color ?? 0xffffff, transparent: true, opacity: o.opacity ?? 1,
      depthWrite: false, blending: o.normal ? THREE.NormalBlending : THREE.AdditiveBlending, sizeAttenuation: o.atten !== false, toneMapped: false });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; (o.parent || S).add(pts);
    const out = [0, 0, 0];
    return { pts, mat: m, update(t) { for (let i = 0; i < n; i++) { o.place(i, t, out); pos[i * 3] = out[0]; pos[i * 3 + 1] = out[1]; pos[i * 3 + 2] = out[2]; } g.attributes.position.needsUpdate = true; } };
  }

  // ---------- light beam (volumetric look) ----------
  function beam(len = 6, r0 = 0.05, r1 = 1.2, c = 0xbfe6ff, op = 0.25) {
    const gt = tex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      const gx = x.createLinearGradient(0, 0, w, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = gx; x.fillRect(0, 0, w, h); });
    const geo = new THREE.CylinderGeometry(r0, r1, len, 48, 1, true); geo.translate(0, -len / 2, 0);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: gt, color: c, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    return m;
  }

  // ---------- Earth with real (three.js repo, NASA-derived) textures ----------
  function earth(r = 1, o = {}) {
    const L = new THREE.TextureLoader(), g = new THREE.Group();
    const ld = (f, srgb = true) => { const t = L.load('assets/' + f); if (srgb && 'colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    const m = new THREE.MeshPhongMaterial({ map: ld('earth_atmos_2048.jpg'), specularMap: ld('earth_specular_2048.jpg', false), normalMap: ld('earth_normal_2048.jpg', false),
      specular: new THREE.Color(0x333333), shininess: 18, normalScale: new THREE.Vector2(0.85, -0.85), emissive: new THREE.Color(o.night ? 0xffcc88 : 0x000000), emissiveMap: o.night ? ld('earth_lights_2048.png') : null, emissiveIntensity: o.night || 0 });
    const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 96, 64), m); g.add(ball);
    const cl = new THREE.Mesh(new THREE.SphereGeometry(r * 1.008, 96, 64), new THREE.MeshLambertMaterial({ map: ld('earth_clouds_1024.png'), transparent: true, opacity: o.clouds ?? 0.85, depthWrite: false })); g.add(cl);
    const atm = new THREE.Mesh(new THREE.SphereGeometry(r * 1.06, 64, 48), glass({ color: o.atm ?? 0x5fb0ff, fill: 0x000000, power: 3.2, alpha: 0.0, rimA: 1.0, side: THREE.BackSide, add: true }));
    g.add(atm); g.userData = { ball, cl, atm, mat: m }; return g;
  }


  // ---------- set domes ----------
  const sky = (top, hor, low) => tex(256, 1024, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(0.52, hor); g.addColorStop(1, low); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  function dome(r, t, pos) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false })); m.position.copy(pos); m.renderOrder = -10; S.add(m); return m; }

  // ---------- 3D value noise (for displacement) ----------
  function noise3(x, y, z) { const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
    const h = (a, b, c) => { const n = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return n - Math.floor(n); };
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
    const l = (a, b, t) => a + (b - a) * t;
    return l(l(l(h(xi, yi, zi), h(xi + 1, yi, zi), u), l(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), u), v), l(l(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), u), l(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), u), v), w); }
  const fbm3 = (x, y, z, o = 3) => { let a = 0, f = 1, s = 0; for (let i = 0; i < o; i++) { a += noise3(x * f, y * f, z * f) / f; s += 1 / f; f *= 2.03; } return a / s; };

  // ---------- realistic eye (gaze +z), optional lids: g.userData.setLid(0 open .. 1 closed) ----------
  let _eyeT = null;
  function eyeTex() { if (_eyeT) return _eyeT;
    const sclT = tex(1024, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f5f0ea'); g.addColorStop(0.35, '#f1e8e0'); g.addColorStop(1, '#e2bfb2'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.lineCap = 'round';
      for (let i = 0; i < 70; i++) { let px = hash(i + 11) * w, py = h * (0.3 + 0.6 * hash(i + 12)), lw = 2.4 + 2.6 * hash(i + 13);
        x.strokeStyle = `rgba(${150 + 45 * hash(i + 14) | 0},${22 + 22 * hash(i + 15) | 0},${28 + 16 * hash(i + 16) | 0},${0.3 + 0.35 * hash(i + 17)})`;
        for (let k = 0; k < 16 && py > 3; k++) { const nx = px + (hash(i * 31 + k) - 0.5) * 44, ny = py - (8 + 24 * hash(i * 17 + k)); x.lineWidth = lw; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke(); px = nx; py = ny; lw *= 0.85; } } });
    const sclN = normalMap(256, (u, v) => fbm(vnoise(51), u * 12, v * 12, 3), 1.2, 3);
    const irisT = tex(1024, 1024, (x, w, h) => { const cx = w / 2, cy = h / 2, R0 = w / 2; x.fillStyle = '#0a141b'; x.fillRect(0, 0, w, h);
      const g = x.createRadialGradient(cx, cy, R0 * 0.2, cx, cy, R0); g.addColorStop(0, '#3b2a18'); g.addColorStop(0.22, '#7a5426'); g.addColorStop(0.4, '#4f8098'); g.addColorStop(0.75, '#3a6a84'); g.addColorStop(0.93, '#1c3444'); g.addColorStop(1, '#09131a');
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R0, 0, 7); x.fill();
      for (let i = 0; i < 2600; i++) { const a = hash(i * 1.3) * 6.2832, r0 = R0 * (0.24 + 0.14 * hash(i + 5)), r1 = R0 * (0.6 + 0.38 * hash(i + 6)), wob = (hash(i + 7) - 0.5) * 0.09;
        x.strokeStyle = `hsla(${190 + 24 * hash(i + 9)},${30 + 28 * hash(i + 10)}%,${42 + 38 * hash(i + 8)}%,${0.1 + 0.2 * hash(i + 11)})`; x.lineWidth = 0.8 + 2.4 * hash(i + 12);
        x.beginPath(); x.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); x.quadraticCurveTo(cx + Math.cos(a + wob) * (r0 + r1) / 2, cy + Math.sin(a + wob) * (r0 + r1) / 2, cx + Math.cos(a + wob * 2) * r1, cy + Math.sin(a + wob * 2) * r1); x.stroke(); }
      const lg = x.createRadialGradient(cx, cy, R0 * 0.8, cx, cy, R0); lg.addColorStop(0, 'rgba(5,10,14,0)'); lg.addColorStop(1, 'rgba(5,10,14,.96)'); x.fillStyle = lg; x.fillRect(0, 0, w, h);
      x.fillStyle = '#030303'; x.beginPath(); x.arc(cx, cy, R0 * 0.25, 0, 7); x.fill(); });
    const hiT = tex(256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); const r = 36; x.fillStyle = '#fff'; x.shadowColor = '#fff'; x.shadowBlur = 40; x.beginPath(); x.moveTo(60 + r, 70); x.arcTo(196, 70, 196, 186, r); x.arcTo(196, 186, 60, 186, r); x.arcTo(60, 186, 60, 70, r); x.arcTo(60, 70, 196, 70, r); x.fill(); });
    return (_eyeT = { sclT, sclN, irisT, hiT }); }
  function eye(R, seg = 48, o = {}) { const T = eyeTex(), PI = Math.PI, g = new THREE.Group();
    const sg = new THREE.SphereGeometry(R, seg, Math.round(seg * 0.75), 0, 2 * PI, 0.5, PI - 0.5); sg.rotateX(PI / 2);
    g.add(new THREE.Mesh(sg, wet(0xffffff, 0.32, { map: T.sclT, normalMap: T.sclN, clearcoatRoughness: 0.06 })));
    const iris = new THREE.Mesh(new THREE.CircleGeometry(0.479 * R, seg), new THREE.MeshStandardMaterial({ map: T.irisT, roughness: 0.55 })); iris.position.z = 0.862 * R; g.add(iris);
    const pup = new THREE.Mesh(new THREE.CircleGeometry(0.125 * R, 24), new THREE.MeshBasicMaterial({ color: 0x020202 })); pup.position.z = 0.865 * R; g.add(pup);
    const cg = new THREE.SphereGeometry(0.721 * R, seg, Math.round(seg * 0.4), 0, 2 * PI, 0, 0.729); cg.rotateX(PI / 2); cg.translate(0, 0, 0.339 * R);
    g.add(new THREE.Mesh(cg, new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.2, envMapIntensity: 3, depthWrite: false })));
    const hl = new THREE.Mesh(new THREE.PlaneGeometry(0.24 * R, 0.24 * R), new THREE.MeshBasicMaterial({ map: T.hiT, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    hl.position.set(-0.19 * R, 0.22 * R, 0.339 * R + Math.sqrt((0.721 * R) ** 2 - 0.0845 * R * R) + 0.006 * R); g.add(hl);
    g.userData = { iris, pup, R, setLid: () => {} };
    if (o.lids) { const lm = new THREE.MeshPhysicalMaterial({ color: o.lidColor ?? 0xd99c7c, roughness: 0.5, clearcoat: 0.3, side: THREE.DoubleSide, transparent: !!o.lidAlpha, opacity: o.lidAlpha || 1 });
      const up = new THREE.Mesh(new THREE.SphereGeometry(1.1 * R, seg, seg >> 1, 0, 2 * PI, 0, PI / 2), lm), lo = new THREE.Mesh(new THREE.SphereGeometry(1.1 * R, seg, seg >> 1, 0, 2 * PI, PI / 2, PI / 2), lm);
      const lashM = new THREE.MeshStandardMaterial({ color: 0x1a110b, roughness: 0.7 });
      const lash = (lid, n, len, dir) => { for (let i = 0; i < n; i++) { const ph = -1.1 + 2.2 * (i + 0.5 * hash(i + 700)) / n, c = Math.cos(ph), s2 = Math.sin(ph), r = 1.1 * R, L = len * (0.75 + 0.45 * hash(i + 701)) * (1 - 0.35 * Math.abs(ph));
        const pts = [V3(r * s2, 0, r * c), V3(r * s2 * 1.1, dir * L * 0.15, r * c * 1.12), V3(r * s2 * 1.16, dir * L * 0.55, r * c * 1.2), V3(r * s2 * 1.18, dir * L, r * c * 1.17)];
        lid.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 6, 0.0045 * R, 3), lashM)); } };
      lash(up, 70, 0.4 * R, 1); lash(lo, 36, 0.2 * R, -1);
      g.add(up, lo); g.userData.setLid = v => { up.rotation.x = -0.62 + 0.8 * v; lo.rotation.x = 0.55 - 0.33 * v; }; g.userData.setLid(0); }
    return g; }

  // ---------- tube with a radius that can change along it and over time: m.userData.update(t) ----------
  function varTube(curve, nU, nV, rFn, mat) {
    const fr = curve.computeFrenetFrames(nU, false), P = []; for (let i = 0; i <= nU; i++) P.push(curve.getPointAt(i / nU));
    const geo = new THREE.BufferGeometry(), n = (nU + 1) * (nV + 1), pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), idx = [];
    for (let i = 0; i < nU; i++) for (let j = 0; j < nV; j++) { const a = i * (nV + 1) + j, b = a + nV + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    for (let i = 0; i <= nU; i++) for (let j = 0; j <= nV; j++) { const k = i * (nV + 1) + j; uv[k * 2] = i / nU; uv[k * 2 + 1] = j / nV; }
    geo.setIndex(idx); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const m = new THREE.Mesh(geo, mat); m.userData.P = P; m.userData.fr = fr;
    m.userData.update = t => { for (let i = 0; i <= nU; i++) { const u = i / nU, N = fr.normals[i], B = fr.binormals[i], p = P[i];
        for (let j = 0; j <= nV; j++) { const v = j / nV * 2 * Math.PI, r = rFn(u, v, t), c = Math.cos(v), s = Math.sin(v), k = (i * (nV + 1) + j) * 3;
          pos[k] = p.x + r * (c * N.x + s * B.x); pos[k + 1] = p.y + r * (c * N.y + s * B.y); pos[k + 2] = p.z + r * (c * N.z + s * B.z); } }
      geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
    m.userData.update(0); return m; }

  // ---------- ball-and-stick molecule: atoms [[el,x,y,z]], bonds [[i,j,order]]; masks per state via setState ----------
  const EL = { C: [0x8c929c, 0.36], N: [0x4a78ff, 0.35], O: [0xff4136, 0.35], H: [0xf0f0f0, 0.22] };
  function molecule(atoms, bonds, o = {}) { const g = new THREE.Group(), sg = new THREE.SphereGeometry(1, 28, 18), cg = new THREE.CylinderGeometry(0.075, 0.075, 1, 12), mats = {};
    const bm = new THREE.MeshPhysicalMaterial({ color: 0xd8dce4, roughness: 0.3, metalness: 0.2, clearcoat: 1 });
    const A = atoms.map(([e, x, y, z]) => { const [c, r] = EL[e]; const m = mats[e] || (mats[e] = wet(c, 0.22, { emissive: new THREE.Color(c).multiplyScalar(o.glow || 0.08) })); const s = new THREE.Mesh(sg, m); s.position.set(x, y, z || 0); s.userData.r = r; s.scale.setScalar(r); g.add(s); return s; });
    const Bn = []; bonds.forEach(([i, j, ord]) => { const a = A[i].position, b = A[j].position, d = b.clone().sub(a), L = d.length(), perp = V3(-d.y, d.x, 0).normalize();
      for (let k = 0; k < (ord || 1); k++) { const c = new THREE.Mesh(cg, bm), off = (ord || 1) > 1 ? (k - ((ord || 1) - 1) / 2) * 0.16 : 0;
        c.position.copy(a).add(b).multiplyScalar(0.5).addScaledVector(perp, off); c.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().normalize()); c.scale.set(1, L, 1); c.userData.ij = [i, j]; g.add(c); Bn.push(c); } });
    g.userData = { A, Bn, setMask(mask) { A.forEach((s, i) => { const v = mask ? mask[i] : 1; s.visible = v > 0.01; s.scale.setScalar(s.userData.r * v); });
      Bn.forEach(c => { const v = mask ? Math.min(mask[c.userData.ij[0]], mask[c.userData.ij[1]]) : 1; c.visible = v > 0.01; c.scale.x = c.scale.z = v; }); } };
    return g; }

  // ---------- brain (two folded hemispheres, cerebellum, brainstem), length ~2.3 units along z ----------
  function brain(o = {}) { const g = new THREE.Group(), PI = Math.PI;
    const mat = o.mat || new THREE.MeshPhysicalMaterial({ color: o.color ?? 0xdba6a0, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3, sheen: 0.3 });
    [-1, 1].forEach(s => { const geo = new THREE.SphereGeometry(1, o.seg || 200, Math.round((o.seg || 200) * 0.75)), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        const n = fbm3(x * 3.0 + s * 7, y * 3.0, z * 3.0, 3), sul = Math.exp(-((n - 0.5) ** 2) / 0.0045) + 0.7 * Math.exp(-((n - 0.36) ** 2) / 0.003) + 0.7 * Math.exp(-((n - 0.64) ** 2) / 0.003);
        const d = 1 + 0.03 * (n - 0.5) - 0.075 * Math.min(1, sul) + (x * s < -0.6 ? -0.22 * (x * s + 0.6) : 0);
        let X = x * 0.52 * d, Y = y * 0.64 * d, Z = z * 1.08 * d; if (y < -0.3) Y = -0.3 * 0.64 + (y + 0.3) * 0.45; p.setXYZ(i, X + s * 0.5, Y + 0.05, Z); }
      geo.computeVertexNormals(); const m = new THREE.Mesh(geo, mat); g.add(m); });
    const cbG = new THREE.SphereGeometry(1, 80, 60), cp = cbG.attributes.position; for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i), d = 1 + 0.035 * Math.sin(y * 34 + 2 * Math.sin(x * 3)); cp.setXYZ(i, x * 0.85 * d, y * 0.42 * d, z * 0.5 * d); }
    cbG.computeVertexNormals(); const cb = new THREE.Mesh(cbG, mat); cb.position.set(0, -0.42, -0.9); cb.scale.set(0.95, 0.9, 0.9); g.add(cb);
    const bs = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 1.2, 24), mat); bs.position.set(0, -0.85, -0.45); bs.rotation.x = 0.35; g.add(bs);
    g.userData = { mat }; return g; }

  // ---------- small helpers ----------
  const clamp01 = x => Math.max(0, Math.min(1, x));
  const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;
  return { studio, glass, wet, metal, matte, glow, vnoise, fbm, normalMap, colorMap, glassPerson, stand, points, beam, earth, clamp01, smooth, lerp, sky, dome, noise3, fbm3, eye, varTube, molecule, brain };
};
