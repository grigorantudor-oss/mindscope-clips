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

  // bright operating room (mint tiles, surgical lamp, monitor, wall clock)
  K.env.or = function () {
    const W = new THREE.Group(); S.add(W);
    const tile = tex(512, 512, (x, w, h) => { x.fillStyle = '#d8efe8'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? '#d1ebe3' : '#e0f4ee'; x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); }
      for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(60,120,110,${0.05 + 0.06 * hash(i * 1.7)})`; x.fillRect(hash(i * 3.3) * w, hash(i * 5.9) * h, 3, 3); } });
    tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(6, 6);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), clay(0xffffff, 0.5, { map: tile })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; W.add(fl);
    const wt = tex(512, 512, (x, w, h) => { x.fillStyle = '#bfe6dc'; x.fillRect(0, 0, w, h); x.fillStyle = '#a8dccf'; x.fillRect(0, h * 0.62, w, h * 0.38); x.fillStyle = '#ffffff'; x.fillRect(0, h * 0.6, w, 8);
      x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 3; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(i * 64, h * 0.62); x.lineTo(i * 64, h); x.stroke(); } });
    wt.wrapS = THREE.RepeatWrapping; wt.repeat.set(4, 1);
    const wm = clay(0xffffff, 0.9, { map: wt });
    const w1 = new THREE.Mesh(new THREE.PlaneGeometry(16, 6), wm); w1.position.set(0, 3, -4.2); w1.receiveShadow = true; W.add(w1);
    const w2 = new THREE.Mesh(new THREE.PlaneGeometry(16, 6), wm); w2.position.set(-4.6, 3, 0); w2.rotation.y = Math.PI / 2; w2.receiveShadow = true; W.add(w2);
    const w3 = new THREE.Mesh(new THREE.PlaneGeometry(16, 6), wm); w3.position.set(4.6, 3, 0); w3.rotation.y = -Math.PI / 2; w3.receiveShadow = true; W.add(w3);
    // operating table
    const tb = new THREE.Group(); W.add(tb); K.table = tb;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 0.8, 32), clay(0xe8eef0, 0.35, { metalness: 0.3 })); base.position.y = 0.4; base.castShadow = true; tb.add(base);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 1.2), clay(0xdde6ea, 0.4)); foot.position.y = 0.04; tb.add(foot);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.14, 2.2), clay(0x34508a, 0.7)); pad.position.set(0, 0.88, 0.1); pad.castShadow = true; pad.receiveShadow = true; tb.add(pad);
    // surgical lamp
    const lamp = new THREE.Group(); lamp.position.set(1.25, 3.05, -1.0); W.add(lamp);
    const arm = cap(0.04, 1.2, clay(0xdfe6ea, 0.3)); arm.rotation.z = Math.PI / 2; arm.position.set(0.7, 0.35, 0); lamp.add(arm);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.6, 0.16, 48), clay(0xf2f6f8, 0.35)); disc.castShadow = false; lamp.add(disc);
    for (let i = 0; i < 7; i++) { const a = i / 6 * 6.283, r = i ? 0.33 : 0; const b = new THREE.Mesh(new THREE.CircleGeometry(0.11, 24), new THREE.MeshBasicMaterial({ color: 0xfffbe8 })); b.rotation.x = Math.PI / 2; b.position.set(Math.cos(a) * r, -0.085, Math.sin(a) * r); lamp.add(b); }
    // monitor on a pole
    const mon = new THREE.Group(); mon.position.set(1.3, 0, -1.4); mon.rotation.y = -0.5; W.add(mon);
    const pole = cap(0.03, 1.5, clay(0xbfc8cc, 0.3)); pole.position.y = 0.8; mon.add(pole);
    const ecg = tex(512, 320, (x, w, h) => { x.fillStyle = '#10232a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#4dffb0'; x.lineWidth = 6; x.beginPath();
      for (let i = 0; i <= w; i += 4) { const ph = (i % 170) / 170; const y = ph > 0.45 && ph < 0.5 ? h * 0.15 : ph > 0.5 && ph < 0.55 ? h * 0.75 : h * 0.5 + Math.sin(i * 0.05) * 4; i ? x.lineTo(i, y) : x.moveTo(i, y); } x.stroke();
      x.fillStyle = '#4dffb0'; x.font = '900 64px Rubik, sans-serif'; x.fillText('72', w - 110, 70); x.fillStyle = '#ffd34d'; x.fillText('98', w - 110, 290); });
    const scr = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.06), [clay(0x2b3a40, 0.4), clay(0x2b3a40, 0.4), clay(0x2b3a40, 0.4), clay(0x2b3a40, 0.4), new THREE.MeshBasicMaterial({ map: ecg }), clay(0x2b3a40, 0.4)]); scr.position.y = 1.65; mon.add(scr);
    // instrument tray
    const tr = new THREE.Group(); tr.position.set(-1.25, 0, 0.9); W.add(tr);
    const tt = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.03, 0.4), clay(0xd9e2e6, 0.25, { metalness: 0.5 })); tt.position.y = 1.0; tr.add(tt);
    const tl2 = cap(0.025, 0.95, clay(0xbfc8cc, 0.3)); tl2.position.y = 0.5; tr.add(tl2);
    for (let i = 0; i < 6; i++) { const ins = cap(0.012, 0.2, clay(0xe8eef2, 0.15, { metalness: 0.8 })); ins.rotation.z = Math.PI / 2; ins.rotation.y = 0.2 * (i - 3); ins.position.set(-0.05 + 0.02 * i, 1.03, -0.14 + i * 0.055); tr.add(ins); }
    // IV pole
    const iv = new THREE.Group(); iv.position.set(-0.9, 0, -1.3); W.add(iv);
    const ivp = cap(0.02, 1.9, clay(0xc7d0d4, 0.3)); ivp.position.y = 1.0; iv.add(ivp);
    const bag = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), new THREE.MeshStandardMaterial({ color: 0xe8f7ff, roughness: 0.1, transparent: true, opacity: 0.7 })); bag.scale.set(0.8, 1.3, 0.4); bag.position.set(0.12, 1.85, 0); iv.add(bag);
    // wall clock
    const clk = new THREE.Group(); clk.position.set(-1.6, 3.4, -4.15); W.add(clk); K.clock = clk;
    const face = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 48), clay(0xffffff, 0.4)); face.rotation.x = Math.PI / 2; clk.add(face);
    const rimc = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 12, 48), clay(0x2b2140, 0.4)); clk.add(rimc);
    for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.07, 0.02), clay(0x2b2140, 0.4)); const a = i / 12 * 6.283; m.position.set(Math.sin(a) * 0.34, Math.cos(a) * 0.34, 0.04); m.rotation.z = -a; clk.add(m); }
    const hh = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.2, 0.02), clay(0x2b2140, 0.4)); hh.geometry.translate(0, 0.09, 0); hh.position.z = 0.05; clk.add(hh); K.clockH = hh;
    const mh = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.3, 0.02), clay(0xe8573f, 0.4)); mh.geometry.translate(0, 0.14, 0); mh.position.z = 0.06; clk.add(mh); K.clockM = mh;
    // organ cooler (carried in later)
    const cool = new THREE.Group(); K.cooler = cool; S.add(cool);
    const cb = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.32, 0.32), clay(0x3a9fe8, 0.5)); cb.castShadow = true; cool.add(cb);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.07, 0.36), clay(0xffffff, 0.5)); lid.position.y = 0.19; cool.add(lid); K.coolerLid = lid;
    const lab = tex(256, 128, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8573f'; x.font = '900 46px Rubik, sans-serif'; x.textAlign = 'center'; x.fillText('ORGAN', w / 2, 56); x.fillStyle = '#2b2140'; x.font = '800 30px Rubik, sans-serif'; x.fillText('handle with care', w / 2, 100); });
    const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.15), new THREE.MeshStandardMaterial({ map: lab, roughness: 0.8 })); lb.position.set(0, 0, 0.161); cool.add(lb);
    return W;
  };

  // night library: dark wood, green walls, tall shelves of colourful books, arched night window, long reading table
  K.env.library = function () {
    const W = new THREE.Group(); S.add(W);
    const fl = tex(512, 512, (x, w, h) => { const cols = ['#6b3f2a', '#74462f', '#633a27', '#7a4a32'];
      for (let r = 0; r < 16; r++) for (let c = 0; c < 4; c++) { x.fillStyle = cols[(r * 3 + c) % 4]; const o = (r % 2) * 64; x.fillRect(c * 128 + o - 64, r * 32, 126, 30); }
      for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(30,12,5,${0.08 * hash(i * 1.9)})`; x.fillRect(hash(i * 2.3) * w, hash(i * 4.1) * h, 30 * hash(i * 6.7), 1); } });
    fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(5, 5);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), clay(0xffffff, 0.6, { map: fl })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; W.add(f);
    const wallM = clay(0x2f5a4a, 0.9);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(16, 7), wallM); back.position.set(0, 3.5, -2.9); W.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(16, 7), wallM); left.position.set(-3.4, 3.5, 0); left.rotation.y = Math.PI / 2; W.add(left);
    // shelves full of books
    const books = tex(1024, 512, (x, w, h) => { x.fillStyle = '#4a2c1c'; x.fillRect(0, 0, w, h);
      const cols = ['#e8573f', '#f2b84b', '#34b3a4', '#7a6ad8', '#ff9fbf', '#5fb36b', '#f4e3c8', '#3a7fb8', '#c0485a'];
      for (let row = 0; row < 4; row++) { let xx = 6; const y0 = row * 128 + 14; while (xx < w - 10) { const bw = 14 + 22 * hash(xx * 0.37 + row), bh = 84 + 26 * hash(xx * 0.91 + row * 3);
        x.fillStyle = cols[Math.floor(hash(xx * 1.3 + row * 7) * cols.length)]; x.fillRect(xx, y0 + 108 - bh, bw, bh);
        x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(xx + 3, y0 + 120 - bh, bw - 6, 4); xx += bw + 2; }
        x.fillStyle = '#2e1a10'; x.fillRect(0, y0 + 108, w, 20); } });
    [-2.2, 0, 2.2].forEach((x0, i) => { const sh = new THREE.Group(); sh.position.set(x0, 0, -2.6); W.add(sh);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.4, 0.5), clay(0x5a3522, 0.7)); frame.position.y = 1.7; frame.castShadow = true; sh.add(frame);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.1), new THREE.MeshStandardMaterial({ map: books, roughness: 0.85 })); face.position.set(0, 1.7, 0.255); sh.add(face); });
    // arched night window on the left wall
    const sky = tex(256, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0e1638'); g.addColorStop(1, '#2a3a7a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(255,255,220,${0.4 + 0.6 * hash(i * 3.3)})`; x.beginPath(); x.arc(hash(i * 1.1) * w, hash(i * 2.2) * h * 0.8, 1 + 2 * hash(i * 5.5), 0, 7); x.fill(); }
      x.fillStyle = '#fff6d0'; x.beginPath(); x.arc(w * 0.68, h * 0.22, 34, 0, 7); x.fill(); x.fillStyle = '#16204a'; x.beginPath(); x.arc(w * 0.68 + 14, h * 0.22 - 8, 30, 0, 7); x.fill(); });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.4), new THREE.MeshBasicMaterial({ map: sky })); win.position.set(-3.38, 2.4, 0.2); win.rotation.y = Math.PI / 2; W.add(win);
    const wf = clay(0xf4e3c8, 0.6); [[0, 1.2, 1.5, 0.08], [0, -1.2, 1.5, 0.08], [0.72, 0, 0.08, 2.4], [-0.72, 0, 0.08, 2.4], [0, 0, 0.05, 2.4], [0, 0.2, 1.4, 0.05]].forEach(([a, b, ww, hh]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, hh, ww), wf); m.position.set(-3.36, 2.4 + b, 0.2 + a); W.add(m); });
    // long reading table + chairs
    const wood = clay(0x8a5634, 0.55);
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.07, 0.95), wood); top.position.set(0.2, 0.78, 0.62); top.castShadow = true; top.receiveShadow = true; W.add(top);
    [[-1.0, 0.25], [1.4, 0.25], [-1.0, 1.0], [1.4, 1.0]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.76, 0.07), wood); l.position.set(x, 0.38, z); W.add(l); });
    K.chair = (x, z, ry) => { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; W.add(c);
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.44), wood); seat.position.y = 0.47; seat.castShadow = true; c.add(seat);
      const bk = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, 0.05), wood); bk.position.set(0, 0.75, -0.22); c.add(bk);
      [[-0.2, -0.19], [0.2, -0.19], [-0.2, 0.19], [0.2, 0.19]].forEach(([a, b]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.47, 0.05), wood); l.position.set(a, 0.235, b); c.add(l); }); return c; };
    // banker lamp (warm glow) + books on the table
    const lamp = new THREE.Group(); lamp.position.set(0.55, 0.81, 0.75); W.add(lamp);
    const st = cap(0.015, 0.25, clay(0xd8b060, 0.3, { metalness: 0.6 })); st.position.y = 0.15; lamp.add(st);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.13, 0.1, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0x1f7a4a, emissive: 0x2a9a5a, emissiveIntensity: 0.5, side: THREE.DoubleSide, roughness: 0.4 })); shade.position.y = 0.32; shade.rotation.z = 0.15; lamp.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 8), new THREE.MeshBasicMaterial({ color: 0xfff0c0 })); bulb.position.y = 0.29; lamp.add(bulb);
    const warm = new THREE.PointLight(0xffb060, 5, 4.5, 1.6); warm.position.set(0.55, 1.1, 0.75); S.add(warm);
    const bc = [0xe8573f, 0x34b3a4, 0xf2b84b, 0x7a6ad8];
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.05, 0.19), clay(bc[i], 0.7)); b.position.set(-0.75, 0.84 + i * 0.05, 0.85); b.rotation.y = 0.2 * (i % 2 ? 1 : -1); b.castShadow = true; W.add(b); }
    // QUIET sign
    const sg = tex(512, 160, (x, w, h) => { x.fillStyle = '#f4e3c8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2b2140'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = '#2b2140'; x.font = '900 84px Rubik, sans-serif'; x.textAlign = 'center'; x.fillText('QUIET, PLEASE', w / 2, 112); });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.44), new THREE.MeshStandardMaterial({ map: sg, roughness: 0.8 })); sign.position.set(0.2, 3.75, -2.34); W.add(sign);
    return W;
  };
  // ---------- sunny kitchen with a day/night window, wall clock and a calendar on the fridge (fasting) ----------
  K.env.kitchen = function () {
    const W = new THREE.Group(); S.add(W);
    const fl = tex(512, 512, (x, w, h) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { x.fillStyle = (r + c) % 2 ? '#f6ead6' : '#8f73b8'; x.fillRect(c * 64, r * 64, 64, 64); }
      for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(60,30,80,${0.05 * hash(i * 1.3)})`; x.fillRect(hash(i * 2.7) * w, hash(i * 5.1) * h, 2, 2); } });
    fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(5, 5);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), clay(0xffffff, 0.55, { map: fl })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; W.add(f);
    const wallM = clay(0xcdb7ee, 0.92);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), wallM); back.position.set(0, 3.5, -2.9); back.receiveShadow = true; W.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), clay(0xbfa6e6, 0.92)); left.position.set(-3.4, 3.5, 0); left.rotation.y = Math.PI / 2; left.receiveShadow = true; W.add(left);
    const right = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), clay(0xbfa6e6, 0.92)); right.position.set(3.6, 3.5, 0); right.rotation.y = -Math.PI / 2; W.add(right);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(14, 0.12, 0.04), clay(0xfff4e2, 0.6)); trim.position.set(0, 0.06, -2.88); W.add(trim);
    // counter + cabinets (plum) on the back-left
    const plum = clay(0x5e467f, 0.6), top = clay(0xd9a46a, 0.5);
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.88, 0.62), plum); base.position.set(-1.95, 0.44, -2.58); base.castShadow = true; base.receiveShadow = true; W.add(base);
    const ct = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.06, 0.68), top); ct.position.set(-1.95, 0.91, -2.56); ct.castShadow = true; W.add(ct);
    for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.7, 0.02), clay(0x6c5292, 0.6)); d.position.set(-3.0 + i * 0.66, 0.46, -2.26); W.add(d);
      const kn = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), clay(0xf2c14e, 0.3, { metalness: 0.4 })); kn.position.set(-2.8 + i * 0.66, 0.72, -2.24); W.add(kn); }
    const up = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.7, 0.36), plum); up.position.set(-2.25, 2.1, -2.72); up.castShadow = true; W.add(up);
    const jarC = [0xff7a59, 0xf2c14e, 0x5fd39a, 0x7fb8ff];
    for (let i = 0; i < 4; i++) { const j = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.22 + 0.05 * (i % 2), 20), clay(jarC[i], 0.4)); j.position.set(-2.9 + i * 0.28, 1.06, -2.6); j.castShadow = true; W.add(j);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.03, 20), clay(0xfff4e2, 0.5)); lid.position.set(-2.9 + i * 0.28, 1.19 + 0.025 * (i % 2), -2.6); W.add(lid); }
    // butter-yellow fridge with a DAY calendar
    const fr = new THREE.Group(); fr.position.set(2.35, 0, -2.45); W.add(fr);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.9, 0.72), clay(0xffdf86, 0.45)); body.position.y = 0.95; body.castShadow = true; body.receiveShadow = true; fr.add(body);
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.87, 0.02, 0.02), clay(0xd8b060, 0.5)); seam.position.set(0, 1.3, 0.36); fr.add(seam);
    [0.95, 1.6].forEach(y => { const hd = cap(0.02, 0.22, clay(0xfff4e2, 0.3)); hd.position.set(-0.33, y, 0.39); fr.add(hd); });
    K.dayTex = [1, 2, 3].map(dn => tex(256, 320, (x, w, h) => { x.fillStyle = '#fffaf0'; x.fillRect(0, 0, w, h); x.fillStyle = '#ff7a59'; x.fillRect(0, 0, w, 84);
      x.fillStyle = '#fff'; x.font = '900 60px sans-serif'; x.textAlign = 'center'; x.fillText('DAY', w / 2, 64); x.fillStyle = '#2b2140'; x.font = '900 190px sans-serif'; x.fillText(String(dn), w / 2, 270);
      x.strokeStyle = '#2b2140'; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); }));
    K.calMat = new THREE.MeshStandardMaterial({ map: K.dayTex[0], roughness: 0.8 });
    const cal = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.42), K.calMat); cal.position.set(0.08, 1.62, 0.365); cal.rotation.z = 0.04; fr.add(cal);
    [[0.25, 1.05, 0xff7a59], [-0.1, 0.8, 0x5fd39a], [0.2, 0.6, 0x7fb8ff]].forEach(([a, b, c]) => { const mg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 16), clay(c, 0.4)); mg.rotation.x = Math.PI / 2; mg.position.set(a, b, 0.37); fr.add(mg); });
    // window on the back wall: day sky and night sky, cross-faded by the scene
    const dayT = tex(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7cc6ff'); g.addColorStop(1, '#d6f0ff'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = '#ffe27a'; x.beginPath(); x.arc(w * 0.72, h * 0.3, 30, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.95)';
      [[0.25, 0.55, 34], [0.36, 0.5, 26], [0.15, 0.52, 22], [0.62, 0.72, 24], [0.72, 0.7, 30]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a * w, b * h, r, 0, 7); x.fill(); });
      x.fillStyle = '#7fcf8a'; x.fillRect(0, h * 0.86, w, h); });
    const nightT = tex(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#141a44'); g.addColorStop(1, '#3a3a8a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 50; i++) { x.fillStyle = `rgba(255,255,220,${0.4 + 0.6 * hash(i * 3.7)})`; x.beginPath(); x.arc(hash(i * 1.9) * w, hash(i * 2.9) * h * 0.8, 1 + 1.6 * hash(i * 5.3), 0, 7); x.fill(); }
      x.fillStyle = '#fff3c4'; x.beginPath(); x.arc(w * 0.3, h * 0.28, 26, 0, 7); x.fill(); x.fillStyle = '#20265a'; x.beginPath(); x.arc(w * 0.3 + 11, h * 0.28 - 7, 23, 0, 7); x.fill();
      x.fillStyle = '#24305a'; x.fillRect(0, h * 0.86, w, h); });
    const winD = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.15), new THREE.MeshBasicMaterial({ map: dayT })); winD.position.set(0.75, 1.9, -2.885); W.add(winD);
    K.winNight = new THREE.MeshBasicMaterial({ map: nightT, transparent: true, opacity: 0, depthWrite: false });
    const winN = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.15), K.winNight); winN.position.set(0.75, 1.9, -2.88); W.add(winN);
    const wf = clay(0xfff4e2, 0.55); [[0, 0.6, 1.42, 0.08], [0, -0.6, 1.42, 0.1], [0.69, 0, 0.08, 1.28], [-0.69, 0, 0.08, 1.28], [0, 0, 0.05, 1.2], [0, 0, 1.3, 0.05]].forEach(([a, b, ww, hh]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(ww, hh, 0.07), wf); m.position.set(0.75 + a, 1.9 + b, -2.86); m.castShadow = true; W.add(m); });
    const sill = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.05, 0.2), wf); sill.position.set(0.75, 1.28, -2.8); W.add(sill);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.12, 16), clay(0xff7a59, 0.6)); pot.position.set(1.25, 1.37, -2.78); W.add(pot);
    for (let i = 0; i < 5; i++) { const lf = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), clay(0x4aa05d, 0.7)); lf.scale.set(0.5, 1.4, 0.3); const a = i / 5 * 6.283; lf.position.set(1.25 + Math.cos(a) * 0.05, 1.5, -2.78 + Math.sin(a) * 0.05); lf.rotation.z = Math.cos(a) * 0.5; W.add(lf); }
    // wall clock (hands driven by the scene)
    const clk = new THREE.Group(); clk.position.set(-0.55, 2.45, -2.86); W.add(clk);
    const face = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.05, 40), clay(0xfffaf0, 0.5)); face.rotation.x = Math.PI / 2; clk.add(face);
    const rimm = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 12, 40), clay(0xff7a59, 0.45)); rimm.position.z = 0.02; clk.add(rimm);
    for (let i = 0; i < 12; i++) { const tk = new THREE.Mesh(new THREE.BoxGeometry(0.02, i % 3 ? 0.035 : 0.06, 0.01), clay(0x2b2140, 0.5)); const a = i / 12 * 6.283; tk.position.set(Math.sin(a) * 0.24, Math.cos(a) * 0.24, 0.03); tk.rotation.z = -a; clk.add(tk); }
    const hand = (L, w2) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w2, L, 0.012), clay(0x2b2140, 0.4)); m.position.y = L / 2 - 0.02; g.add(m); g.position.z = 0.04; clk.add(g); return g; };
    K.clockH = hand(0.15, 0.03); K.clockM = hand(0.22, 0.02);
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 8), clay(0xff7a59, 0.4)); pin.position.z = 0.05; clk.add(pin);
    // round table with a gingham cloth, chair, plate, fork, glass of water
    const ging = tex(256, 256, (x, w, h) => { x.fillStyle = '#fff6ec'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,110,90,.55)';
      for (let i = 0; i < 8; i++) { x.fillRect(i * 32, 0, 16, h); x.fillRect(0, i * 32, w, 16); } });
    ging.wrapS = ging.wrapT = THREE.RepeatWrapping; ging.repeat.set(2, 2);
    const tb = new THREE.Group(); tb.position.set(0, 0, 0.72); W.add(tb); K.table = tb;
    const ttop = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 48), clay(0xffffff, 0.75, { map: ging })); ttop.position.y = 0.77; ttop.castShadow = true; ttop.receiveShadow = true; tb.add(ttop);
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.63, 0.66, 0.16, 48, 1, true), clay(0xffffff, 0.8, { map: ging, side: THREE.DoubleSide })); drape.position.y = 0.7; tb.add(drape);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.72, 16), clay(0xd9a46a, 0.5)); leg.position.y = 0.36; tb.add(leg);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 32), clay(0xd9a46a, 0.5)); foot.position.y = 0.02; tb.add(foot);
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.12, 0.03, 40), clay(0xffffff, 0.25)); plate.position.set(0, 0.81, -0.28); plate.castShadow = true; tb.add(plate);
    const prim = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.012, 8, 40), clay(0x7fb8ff, 0.3)); prim.rotation.x = Math.PI / 2; prim.position.set(0, 0.825, -0.28); tb.add(prim);
    const fork = cap(0.008, 0.16, clay(0xc8ccd8, 0.25, { metalness: 0.6 })); fork.rotation.x = Math.PI / 2; fork.position.set(0.23, 0.8, -0.28); tb.add(fork);
    K.glass = new THREE.Group(); K.glass.position.set(-0.27, 0.8, -0.2); tb.add(K.glass);
    const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.16, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xe8f6ff, roughness: 0.05, transparent: true, opacity: 0.45, side: THREE.DoubleSide }));
    gl.position.y = 0.08; K.glass.add(gl);
    const wat = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.04, 0.1, 24), new THREE.MeshStandardMaterial({ color: 0x8fd0ff, roughness: 0.1, transparent: true, opacity: 0.7 })); wat.position.y = 0.055; K.glass.add(wat);
    K.chair = (x, z, ry) => { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; W.add(c); const wd = clay(0xff9f6a, 0.55);
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.44), wd); seat.position.y = 0.47; seat.castShadow = true; c.add(seat);
      const bk = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.05), wd); bk.position.set(0, 0.74, -0.22); bk.castShadow = true; c.add(bk);
      [[-0.2, -0.19], [0.2, -0.19], [-0.2, 0.19], [0.2, 0.19]].forEach(([a, b]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.47, 10), wd); l.position.set(a, 0.235, b); c.add(l); }); return c; };
    // bathroom scale on the floor (right side)
    K.scaleG = new THREE.Group(); K.scaleG.position.set(1.75, 0, 0.55); W.add(K.scaleG);
    const sc = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.44), clay(0xffffff, 0.3)); sc.position.y = 0.03; sc.castShadow = true; K.scaleG.add(sc);
    K.scaleScr = new THREE.MeshStandardMaterial({ color: 0x1b2440, emissive: 0x2a8aff, emissiveIntensity: 0.4, roughness: 0.2 });
    const scr = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.07), K.scaleScr); scr.position.set(0, 0.065, 0.15); K.scaleG.add(scr);
    // pendant lamp over the table
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 2.0, 6), clay(0x2b2140, 0.5)); cord.position.set(0, 3.55, 0.72); W.add(cord);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.24, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xf2c14e, roughness: 0.5, side: THREE.DoubleSide, emissive: 0x6a4a10, emissiveIntensity: 0.3 }));
    shade.position.set(0, 2.45, 0.72); W.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff0c0 })); bulb.position.set(0, 2.36, 0.72); W.add(bulb);
    K.lampL = new THREE.PointLight(0xffb060, 0, 6, 1.4); K.lampL.position.set(0, 2.25, 0.72); S.add(K.lampL);
    return W;
  };
  // ---------- frozen lake in winter: ice sheet with a hole, cracks, footprints, snowy shore, pines, falling snow ----------
  K.env.lake = function () {
    const W = new THREE.Group(); S.add(W);
    const skyT = tex(64, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#6f8fb8'); g.addColorStop(0.55, '#b9cde6'); g.addColorStop(1, '#e9f1fa'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    const skyM = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 16), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false })); W.add(skyM);
    // distant hills
    for (let i = 0; i < 7; i++) { const a = -1.2 + i * 0.45, r = 34; const h = new THREE.Mesh(new THREE.SphereGeometry(7 + 3 * hash(i * 2.3), 20, 12), clay(0x8ea6c6, 0.95)); h.scale.set(1.6, 0.6, 1); h.position.set(Math.sin(a) * r, -1, -Math.cos(a) * r); W.add(h);
      const cap2 = new THREE.Mesh(new THREE.SphereGeometry(7 + 3 * hash(i * 2.3), 20, 12, 0, 6.283, 0, 0.55), clay(0xf4f8ff, 0.9)); cap2.scale.copy(h.scale); cap2.position.copy(h.position); W.add(cap2); }
    // snowy ground outside the lake
    const sg = new THREE.Mesh(new THREE.RingGeometry(9, 60, 64), clay(0xf6f9ff, 0.95)); sg.rotation.x = -Math.PI / 2; sg.position.y = 0.06; sg.receiveShadow = true; W.add(sg);
    for (let i = 0; i < 26; i++) { const a = hash(i * 4.1) * 6.283, r = 9.2 + 1.5 * hash(i * 2.2); const b = new THREE.Mesh(new THREE.SphereGeometry(0.8 + 0.8 * hash(i * 3.3), 16, 10), clay(0xf2f6ff, 0.95)); b.scale.y = 0.35; b.position.set(Math.cos(a) * r, 0.05, Math.sin(a) * r); W.add(b); }
    // pines
    const pine = (x, z, s) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); W.add(g);
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.8, 8), clay(0x6b4a33, 0.8)); tr.position.y = 0.4; g.add(tr);
      for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.1 - k * 0.22, 1.1, 10), clay(0x2f6b55, 0.8)); c.position.y = 1.1 + k * 0.62; c.castShadow = true; g.add(c);
        const sn = new THREE.Mesh(new THREE.ConeGeometry((1.1 - k * 0.22) * 0.72, 0.45, 10), clay(0xffffff, 0.9)); sn.position.y = 1.1 + k * 0.62 + 0.36; g.add(sn); } };
    for (let i = 0; i < 22; i++) { const a = -2.4 + i * 0.23 + 0.1 * hash(i), r = 11 + 4 * hash(i * 1.7); pine(Math.sin(a) * r, -Math.cos(a) * r, 1.1 + 0.8 * hash(i * 3.1)); }
    // the ice with a hole at the origin (radius 0.72)
    const sh = new THREE.Shape(); sh.absarc(0, 0, 9.2, 0, Math.PI * 2, false);
    const hole = new THREE.Path(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, r = 0.72 + 0.07 * Math.sin(a * 5) + 0.04 * Math.sin(a * 9 + 1); i ? hole.lineTo(Math.cos(a) * r, Math.sin(a) * r) : hole.moveTo(Math.cos(a) * r, Math.sin(a) * r); } sh.holes.push(hole);
    K.iceM = new THREE.MeshStandardMaterial({ color: 0xcfe8fb, roughness: 0.18, metalness: 0.05, transparent: true, opacity: 1, emissive: 0x2a5a8a, emissiveIntensity: 0.08 });
    const ice = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: false, curveSegments: 48 }), K.iceM); ice.rotation.x = -Math.PI / 2; ice.position.y = -0.14; ice.receiveShadow = true; W.add(ice);
    const crk = tex(1024, 1024, (x, w, h) => { x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineCap = 'round';
      for (let i = 0; i < 16; i++) { let a = hash(i * 1.7) * 6.283, r = 95, px = w / 2 + Math.cos(a) * r, py = h / 2 + Math.sin(a) * r; x.lineWidth = 5; x.beginPath(); x.moveTo(px, py);
        for (let k = 0; k < 7; k++) { a += (hash(i * 9 + k) - 0.5) * 0.7; r += 30 + 30 * hash(i * 3 + k); px = w / 2 + Math.cos(a) * r; py = h / 2 + Math.sin(a) * r; x.lineTo(px, py); x.lineWidth = Math.max(1.5, 5 - k * 0.6); }
        x.stroke(); }
      x.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 40; i++) { const a = hash(i * 5.1) * 6.283, r = 92 + 10 * hash(i); x.beginPath(); x.arc(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r, 6 + 8 * hash(i * 2), 0, 7); x.fill(); } });
    K.crackM = new THREE.MeshBasicMaterial({ map: crk, transparent: true, depthWrite: false, opacity: 1 });
    const cr = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), K.crackM); cr.rotation.x = -Math.PI / 2; cr.position.y = 0.004; W.add(cr);
    // footprints in a light dusting of snow, leading to the hole from +z ("the way you came")
    const fpM = new THREE.MeshBasicMaterial({ color: 0x9cb8d6, transparent: true, opacity: 0.7, depthWrite: false });
    for (let i = 0; i < 9; i++) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.07, 14), fpM); f.scale.set(0.8, 1.6, 1); f.rotation.x = -Math.PI / 2; f.position.set(i % 2 ? 0.12 : -0.12, 0.006, 1.1 + i * 0.42); W.add(f); }
    const dust = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 4.2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false })); dust.rotation.x = -Math.PI / 2; dust.position.set(0, 0.003, 2.8); W.add(dust);
    // water in the hole + the underwater volume (seen in cross-section mode)
    K.holeW = new THREE.MeshStandardMaterial({ color: 0x1d5a7c, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.92, emissive: 0x0a2a44, emissiveIntensity: 0.4 });
    const hw = new THREE.Mesh(new THREE.CircleGeometry(0.8, 40), K.holeW); hw.rotation.x = -Math.PI / 2; hw.position.y = -0.05; W.add(hw);
    K.deepM = new THREE.MeshStandardMaterial({ color: 0x2a7fb0, roughness: 0.3, transparent: true, opacity: 0, depthWrite: false, emissive: 0x0a3a5a, emissiveIntensity: 0.3, side: THREE.DoubleSide });
    const deep = new THREE.Mesh(new THREE.BoxGeometry(5, 2.6, 5), K.deepM); deep.position.y = -1.45; W.add(deep); K.deep = deep;
    // falling snow (driven by the scene)
    const N = 500, sp = new Float32Array(N * 3); for (let i = 0; i < N; i++) { sp[i * 3] = (hash(i * 1.1) - 0.5) * 14; sp[i * 3 + 1] = hash(i * 2.3) * 7; sp[i * 3 + 2] = (hash(i * 3.7) - 0.5) * 14 + 1; }
    const sgeo = new THREE.BufferGeometry(); sgeo.setAttribute('position', new THREE.Float32BufferAttribute(sp.slice(), 3));
    const snowP = new THREE.Points(sgeo, new THREE.PointsMaterial({ size: 0.05, map: K.dotTex, color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false })); W.add(snowP);
    K.snowAt = t => { const a = sgeo.attributes.position.array; for (let i = 0; i < N; i++) { a[i * 3] = sp[i * 3] + 0.25 * Math.sin(t * 0.7 + i); a[i * 3 + 1] = 7 - ((7 - sp[i * 3 + 1] + t * (0.45 + 0.3 * hash(i * 5.5))) % 7); } sgeo.attributes.position.needsUpdate = true; };
    return W;
  };
  // ---------- retro diner at night: teal walls, red booth, chrome table, counter + stools, neon sign, jukebox, rainy window ----------
  K.env.diner = function () {
    const W = new THREE.Group(); S.add(W);
    const fl = tex(512, 512, (x, w, h) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { x.fillStyle = (r + c) % 2 ? '#fff4e0' : '#e8434f'; x.fillRect(c * 64, r * 64, 64, 64); } });
    fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(6, 6);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), clay(0xffffff, 0.35, { map: fl })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; W.add(f);
    const wallM = clay(0x3fb8ad, 0.8), lowM = clay(0xfff4e0, 0.7);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), wallM); back.position.set(0, 3.5, -2.9); back.receiveShadow = true; W.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), clay(0x35a79d, 0.8)); left.position.set(-3.4, 3.5, 0); left.rotation.y = Math.PI / 2; W.add(left);
    const right = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), clay(0x35a79d, 0.8)); right.position.set(3.6, 3.5, 0); right.rotation.y = -Math.PI / 2; W.add(right);
    const wains = new THREE.Mesh(new THREE.BoxGeometry(14, 0.9, 0.05), lowM); wains.position.set(0, 0.45, -2.87); W.add(wains);
    const chromeM = clay(0xdfe6ee, 0.15, { metalness: 0.85 });
    const strip = new THREE.Mesh(new THREE.BoxGeometry(14, 0.06, 0.07), chromeM); strip.position.set(0, 0.92, -2.85); W.add(strip);
    // rainy night window behind the booth
    const winT = tex(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1a1f4a'); g.addColorStop(1, '#3b2a5a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 14; i++) { x.fillStyle = ['#ff5fa2', '#ffd36b', '#5fe0ff'][i % 3]; x.globalAlpha = 0.5; x.beginPath(); x.arc(hash(i * 3.1) * w, h * 0.55 + hash(i * 1.7) * h * 0.4, 6 + 10 * hash(i), 0, 7); x.fill(); }
      x.globalAlpha = 0.6; x.strokeStyle = '#9fc8ff'; x.lineWidth = 1.5; for (let i = 0; i < 60; i++) { const px = hash(i * 7.3) * w, py = hash(i * 2.9) * h; x.beginPath(); x.moveTo(px, py); x.lineTo(px - 3, py + 14); x.stroke(); } x.globalAlpha = 1; });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.3), new THREE.MeshBasicMaterial({ map: winT })); win.position.set(-0.2, 1.85, -2.88); W.add(win);
    [[0, 0.65, 2.5, 0.06], [0, -0.65, 2.5, 0.06], [1.22, 0, 0.06, 1.36], [-1.22, 0, 0.06, 1.36], [0, 0, 0.04, 1.3]].forEach(([a, b, ww, hh]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(ww, hh, 0.06), chromeM); m.position.set(-0.2 + a, 1.85 + b, -2.85); W.add(m); });
    // neon sign over the window
    const neonT = tex(512, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.font = '900 96px sans-serif'; x.textAlign = 'center'; x.shadowColor = '#ff5fa2'; x.shadowBlur = 24; x.fillStyle = '#ffd1e6'; x.fillText('DINER', w / 2, 98); x.fillText('DINER', w / 2, 98); });
    K.neonM = new THREE.MeshBasicMaterial({ map: neonT, transparent: true, depthWrite: false, color: 0xffffff });
    const neon = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), K.neonM); neon.position.set(-0.2, 2.82, -2.86); W.add(neon);
    K.neonL = new THREE.PointLight(0xff5fa2, 3.5, 5, 1.6); K.neonL.position.set(-0.2, 2.7, -2.4); S.add(K.neonL);
    // red booth (seat + tall back) and chrome table
    const red = clay(0xd92f3e, 0.35), redD = clay(0xb32433, 0.4);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.16, 0.55), red); seat.position.set(0, 0.47, -0.05); seat.castShadow = true; W.add(seat);
    const sbase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.4, 0.5), redD); sbase.position.set(0, 0.2, -0.05); W.add(sbase);
    const bback = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.85, 0.18), red); bback.position.set(0, 0.95, -0.38); bback.castShadow = true; W.add(bback);
    for (let i = 0; i < 4; i++) { const tuft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.8, 6), redD); tuft.position.set(-0.6 + i * 0.4, 0.95, -0.285); W.add(tuft); }
    const ttop = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 0.75), clay(0xfff4e0, 0.4)); ttop.position.set(0, 0.77, 0.62); ttop.castShadow = true; ttop.receiveShadow = true; W.add(ttop);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.04, 0.79), chromeM); trim.position.set(0, 0.745, 0.62); W.add(trim);
    const tleg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.74, 12), chromeM); tleg.position.set(0, 0.37, 0.62); W.add(tleg);
    K.tableTop = ttop;
    // plate with a bitten nut cookie, milkshake
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.03, 40), clay(0xffffff, 0.25)); plate.position.set(0, 0.81, 0.45); W.add(plate);
    K.cookie = new THREE.Group(); K.cookie.position.set(0, 0.835, 0.45); W.add(K.cookie);
    const ck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 32, 1, false, 0.7, 5.3), clay(0xc98a4b, 0.8)); K.cookie.add(ck);
    for (let i = 0; i < 9; i++) { const nut = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), clay(0xe8c48a, 0.6)); const a = 0.9 + hash(i * 3) * 4.9, r = 0.03 + 0.05 * hash(i * 5); nut.scale.set(1.3, 0.7, 1); nut.position.set(Math.cos(a) * r, 0.018, Math.sin(a) * r); K.cookie.add(nut); }
    const shake = new THREE.Group(); shake.position.set(0.42, 0.79, 0.6); W.add(shake);
    const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.04, 0.24, 24), clay(0xff9fc8, 0.3)); gl.position.y = 0.12; shake.add(gl);
    const cream = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 10, 0, 6.283, 0, 1.6), clay(0xffffff, 0.6)); cream.position.y = 0.25; shake.add(cream);
    const cher = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 8), clay(0xd92f3e, 0.3)); cher.position.y = 0.32; shake.add(cher);
    const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.3, 8), clay(0xffffff, 0.4)); straw.position.set(0.03, 0.33, 0); straw.rotation.z = -0.25; shake.add(straw);
    // counter with stools on the right, jukebox on the left
    const ctr = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.0, 4.2), clay(0xfff4e0, 0.6)); ctr.position.set(2.8, 0.5, 0.2); W.add(ctr);
    const ctop = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.06, 4.3), red); ctop.position.set(2.75, 1.03, 0.2); W.add(ctop);
    for (let i = 0; i < 4; i++) { const st = new THREE.Group(); st.position.set(2.2, 0, -1.2 + i * 0.9); W.add(st);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 10), chromeM); pole.position.y = 0.35; st.add(pole);
      const top2 = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.09, 24), red); top2.position.y = 0.72; st.add(top2); }
    const jb = new THREE.Group(); jb.position.set(-2.6, 0, -2.4); W.add(jb);
    const jbB = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.3, 0.5), clay(0x6a3a2a, 0.5)); jbB.position.y = 0.65; jb.add(jbB);
    const jbT = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.5, 24, 1, false, -Math.PI / 2, Math.PI), clay(0x6a3a2a, 0.5)); jbT.rotation.x = Math.PI / 2; jbT.rotation.z = Math.PI / 2; jbT.position.y = 1.3; jb.add(jbT);
    K.jbM = new THREE.MeshBasicMaterial({ color: 0xffb84d }); const jbL = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 10, 30, Math.PI), K.jbM); jbL.position.set(0, 1.3, 0.26); jb.add(jbL);
    const jbL2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.6, 0.02), K.jbM); jbL2.position.set(-0.3, 1.0, 0.26); jb.add(jbL2); const jbL3 = jbL2.clone(); jbL3.position.x = 0.3; jb.add(jbL3);
    // pendant lamps
    for (const x of [-0.6, 0.6]) { const sh2 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 12, 0, 6.283, 0, 1.6), new THREE.MeshStandardMaterial({ color: 0xff5fa2, emissive: 0xff5fa2, emissiveIntensity: 0.5, side: THREE.DoubleSide })); sh2.position.set(x, 2.3, 0.6); sh2.rotation.x = Math.PI; W.add(sh2);
      const cd = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1.4, 6), chromeM); cd.position.set(x, 3.0, 0.6); W.add(cd); }
    K.lampL = new THREE.PointLight(0xffc89a, 3.0, 6, 1.4); K.lampL.position.set(0, 2.1, 0.7); S.add(K.lampL);
    return W;
  };
  // ---------- plain photo studio: curved backdrop (colour from SCENE_CFG.studio) ----------
  K.env.studio = function () {
    const W = new THREE.Group(); S.add(W); const col = (window.SCENE_CFG || {}).studio || 0x7fd6c8;
    const f = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), clay(col, 0.9)); f.rotation.x = -Math.PI / 2; f.position.z = 4; f.receiveShadow = true; W.add(f);
    const cyc = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 40, 32, 1, true, Math.PI, Math.PI / 2), clay(col, 0.9, { side: THREE.BackSide })); cyc.rotation.z = Math.PI / 2; cyc.position.set(0, 3, -3); W.add(cyc);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), clay(col, 0.9)); back.position.set(0, 13, -6); W.add(back);
    return W;
  };
  K.env.none = function () { const g = new THREE.Group(); S.add(g); return g; };
};
