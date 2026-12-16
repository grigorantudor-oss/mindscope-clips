import {Config} from '@remotion/cli/config';
// this workspace has no Remotion-downloaded Chrome: use the installed headless shell
Config.setBrowserExecutable('/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell');
Config.setChromeMode('headless-shell');
Config.setConcurrency(2);
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setChromiumOpenGlRenderer('swangle'); // software WebGL for the 3D (no GPU here)
