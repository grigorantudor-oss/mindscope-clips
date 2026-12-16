// Render a few stills of a composition with ONE bundle (much faster than `remotion still` per frame), then a contact
// sheet. usage: node tools/stills.mjs <CompositionId> <outDir> <seconds,comma,separated> [fps=50]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {execSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [id, outDir, list, fpsArg] = process.argv.slice(2);
const fps = Number(fpsArg ?? 50);
fs.mkdirSync(outDir, {recursive: true});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public')});
const chromiumOptions = {gl: 'swangle'};
const composition = await selectComposition({serveUrl, id, browserExecutable, chromeMode: 'headless-shell', chromiumOptions});
const secs = list.split(',').map(Number);
const files = [];
for (const s of secs) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(s * fps));
  const out = path.join(outDir, `f${String(frame).padStart(5, '0')}.jpg`);
  await renderStill({composition, serveUrl, output: out, frame, imageFormat: 'jpeg', jpegQuality: 88, browserExecutable, chromeMode: 'headless-shell', chromiumOptions});
  files.push(out);
  console.log('still', s, frame);
}
// contact sheet: 6 per row at 270 x 480 with the time written under each
const cols = 6, w = 270, h = 480;
const inputs = files.map((f) => `-i ${f}`).join(' ');
const parts = files.map((_, i) => `[${i}:v]scale=${w}:${h},drawtext=text='${secs[i].toFixed(2)}s':x=8:y=h-34:fontsize=26:fontcolor=red:box=1:boxcolor=white@0.8[v${i}]`).join(';');
const rows = Math.ceil(files.length / cols);
const layout = files.map((_, i) => `${(i % cols) * w}_${Math.floor(i / cols) * h}`).join('|');
execSync(`ffmpeg -v error -y ${inputs} -filter_complex "${parts};${files.map((_, i) => `[v${i}]`).join('')}xstack=inputs=${files.length}:layout=${layout}:fill=white" -frames:v 1 ${path.join(outDir, 'sheet.jpg')}`);
console.log('sheet', rows, 'rows');
