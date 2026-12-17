// One wave definition (JONSWAP-like swell + wind chop) -> GLSL for the shader and the same maths in JS
// (camera floating, ring, smoke), so both always agree.
export function makeWaves() {
  let s = 911; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const W = [];
  const grp = (n, l0, l1, dir, spread, rms, q) => {
    const g = [];
    for (let i = 0; i < n; i++) {
      const l = l0 * Math.pow(l1 / l0, (i + r() * 0.9) / n), k = 2 * Math.PI / l, a = dir + (r() * 2 - 1) * spread * (0.4 + 0.6 * (1 - i / n));
      const x = l / l1, amp = Math.pow(x, 1.2) * Math.exp(-0.55 * Math.pow(x, -2)) * (1 + 2.2 * Math.exp(-Math.pow((x - 0.62) / 0.12, 2))); // peaked spectrum
      g.push({ dx: Math.cos(a), dz: Math.sin(a), k, A: amp, w: Math.sqrt(9.81 * k), p: r() * 6.2832, q });
    }
    const cur = Math.sqrt(g.reduce((s, w) => s + w.A * w.A / 2, 0)); g.forEach(w => { w.A *= rms / cur; w.Q = Math.min(1, w.q / (w.k * w.A * n)); });
    W.push(...g);
  };
  grp(22, 28, 160, 0.42, 0.35, 0.56, 0.42); // long swell
  grp(26, 0.9, 26, 1.15, 0.85, 0.16, 0.5);  // wind chop
  return W;
}
const f = x => x.toFixed(6);
export const waveGLSL = W => `
const int NW=${W.length};
const vec4 WD[NW]=vec4[NW](${W.map(w => `vec4(${f(w.dx)},${f(w.dz)},${f(w.k)},${f(w.A)})`).join(',')});
const vec3 WP[NW]=vec3[NW](${W.map(w => `vec3(${f(w.w)},${f(w.p)},${f(w.Q)})`).join(',')});
vec3 gerst(vec2 p,float t,float sp,out vec3 nrm,out float jac){
  vec3 d=vec3(0.),tx=vec3(1.,0.,0.),tz=vec3(0.,0.,1.);
  for(int i=0;i<NW;i++){vec4 a=WD[i];vec3 b=WP[i];float A=a.w*smoothstep(1.2,3.5,6.2832/a.z/sp);
    float th=a.z*dot(a.xy,p)-b.x*t+b.y,c=cos(th),s=sin(th),QA=b.z*A,kA=a.z*A,kQ=a.z*QA;
    d+=vec3(QA*a.x*c,A*s,QA*a.y*c);
    tx+=vec3(-kQ*a.x*a.x*s,kA*a.x*c,-kQ*a.x*a.y*s);tz+=vec3(-kQ*a.x*a.y*s,kA*a.y*c,-kQ*a.y*a.y*s);}
  nrm=normalize(cross(tz,tx));jac=tx.x*tz.z-tx.z*tz.x;return d;}`;
export function disp(W, x, z, t) {
  let a = 0, b = 0, c = 0;
  for (const w of W) { const th = w.k * (w.dx * x + w.dz * z) - w.w * t + w.p, co = Math.cos(th), s = Math.sin(th); a += w.Q * w.A * w.dx * co; b += w.A * s; c += w.Q * w.A * w.dz * co; }
  return [a, b, c];
}
export function height(W, x, z, t) { // surface height above the world point (x,z): invert the horizontal Gerstner shift
  let px = x, pz = z; for (let i = 0; i < 4; i++) { const d = disp(W, px, pz, t); px = x - d[0]; pz = z - d[2]; }
  return disp(W, px, pz, t)[1];
}
// camera-centred radial grid: dense at the lens, sparse to the horizon; attribute sp = local vertex spacing (for wave fade)
export function oceanGeo(THREE) {
  const NR = 230, NA = 300, pos = [], sp = [], idx = [];
  for (let i = 0; i < NR; i++) { const r = 0.2 * Math.pow(30000 / 0.2, i / (NR - 1)); for (let j = 0; j < NA; j++) { const a = j / NA * Math.PI * 2; pos.push(r * Math.cos(a), 0, r * Math.sin(a)); sp.push(Math.max(0.03, r * 0.052)); } }
  for (let i = 0; i < NR - 1; i++) for (let j = 0; j < NA; j++) { const a = i * NA + j, b = i * NA + (j + 1) % NA, c = a + NA, d = b + NA; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('sp', new THREE.Float32BufferAttribute(sp, 1)); g.setIndex(idx);
  return g;
}
// tileable noise texture: RG = slope of a detail height field, B/A = two fbm layers (foam, clouds)
export function noiseTex(THREE, N = 256) {
  let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const comp = (n, pmax, pw) => Array.from({ length: n }, () => { let fx, fy; do { fx = Math.round((r() * 2 - 1) * pmax); fy = Math.round((r() * 2 - 1) * pmax); } while (!fx && !fy); const m = Math.hypot(fx, fy); return [fx, fy, Math.pow(m, -pw), r() * 6.2832]; });
  const A = comp(90, 24, 1.5), B = comp(70, 14, 1.25), Cc = comp(70, 10, 1.1);
  const data = new Uint8Array(N * N * 4), hb = new Float32Array(N * N), hc = new Float32Array(N * N);
  let sx = [], mx = 0, bmin = 1e9, bmax = -1e9, cmin = 1e9, cmax = -1e9;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let gx = 0, gy = 0, b = 0, c = 0; const u = x / N * 6.2832, v = y / N * 6.2832;
    for (const [fx, fy, a, p] of A) { const co = Math.cos(fx * u + fy * v + p) * a; gx += co * fx; gy += co * fy; }
    for (const [fx, fy, a, p] of B) b += Math.sin(fx * u + fy * v + p) * a;
    for (const [fx, fy, a, p] of Cc) c += Math.sin(fx * u + fy * v + p) * a;
    const i = y * N + x; sx.push(gx, gy); mx = Math.max(mx, Math.abs(gx), Math.abs(gy)); hb[i] = b; hc[i] = c;
    bmin = Math.min(bmin, b); bmax = Math.max(bmax, b); cmin = Math.min(cmin, c); cmax = Math.max(cmax, c);
  }
  for (let i = 0; i < N * N; i++) { data[i * 4] = 128 + sx[i * 2] / mx * 127; data[i * 4 + 1] = 128 + sx[i * 2 + 1] / mx * 127; data[i * 4 + 2] = (hb[i] - bmin) / (bmax - bmin) * 255; data[i * 4 + 3] = (hc[i] - cmin) / (cmax - cmin) * 255; }
  const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}
