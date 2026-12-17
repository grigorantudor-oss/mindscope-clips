// node render.mjs snap  t1,t2,...  [query]          -> out/snap_<t>.jpg
// node render.mjs video out.mp4 [query] [from] [to]  -> chunked, resumable 60fps render (video only)
import http from 'http'; import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process'; import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), OUT = path.join(ROOT, 'shipfall/out'); fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(d); } }); }).listen(0);
const port = srv.address().port, [mode, arg, qs = 'w=540&h=960&fps=30&sc=1&k=1', from, to] = process.argv.slice(2);
const P = Object.fromEntries(new URLSearchParams(qs));
const br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await br.newPage({ viewport: { width: +P.w || 1080, height: +P.h || 1920 } });
pg.on('console', m => m.type() === 'error' && console.error('PAGE', m.text())); pg.on('pageerror', e => console.error('PAGEERR', e.message));
await pg.goto(`http://localhost:${port}/shipfall/index.html?${qs}`); await pg.waitForFunction('window.ready', null, { timeout: 120000 });
const meta = await pg.evaluate('window.META');
const grab = n => pg.evaluate(n => { try { window.renderFrame(n); } catch (e) { throw new Error(e.stack); } return document.querySelector('canvas').toDataURL('image/jpeg', 0.95); }, n);
const buf = d => Buffer.from(d.slice(d.indexOf(',') + 1), 'base64');
if (mode === 'snap') {
  for (const s of arg.split(',')) { const n = Math.round(+s * meta.FPS), t0 = Date.now(); fs.writeFileSync(path.join(OUT, `snap_${s}.jpg`), buf(await grab(n))); console.log(s, Date.now() - t0, 'ms'); }
} else {
  const fps = meta.FPS, N = meta.N, a = +(from || 0), b = Math.min(N, +(to || N)), CH = 300, dir = path.join(OUT, 'chunks_' + path.basename(arg, '.mp4')); fs.mkdirSync(dir, { recursive: true });
  const T0 = Date.now();
  for (let c = Math.floor(a / CH) * CH; c < b; c += CH) {
    const fin = path.join(dir, `c${String(c).padStart(5, '0')}.mp4`); if (fs.existsSync(fin)) continue;
    const tmp = fin.replace('.mp4', '.part.mp4'), e = Math.min(c + CH, N);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', P.crf || '16', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', String(fps), tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let n = c; n < e; n++) { const ok = ff.stdin.write(buf(await grab(n))); if (!ok) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); fs.renameSync(tmp, fin);
    const el = (Date.now() - T0) / 1000; console.log(`chunk ${c}-${e} done, ${el.toFixed(0)}s elapsed`);
  }
  const done = fs.readdirSync(dir).filter(f => /^c\d+\.mp4$/.test(f)).sort();
  if (done.length * CH >= N) { fs.writeFileSync(path.join(dir, 'list.txt'), done.map(f => `file '${f}'`).join('\n'));
    await new Promise(r => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt'), '-c', 'copy', '-r', String(fps), path.resolve(arg)], { stdio: 'inherit' }).on('close', r)); console.log('concat ->', arg); }
}
await br.close(); srv.close();
