// Opens the built Windows app and saves pictures of its windows, light and dark, so the screens can be looked at.
// Usage: node scripts/capture.mjs APP.exe PROBE.exe FOLDER   (the probe is forge's test/gen/fixtures/win_probe.cpp)
import { spawn, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [built, probe, folder] = process.argv.slice(2).map((path) => resolve(path));
mkdirSync(folder, { recursive: true });
// Under the name of the download it would offer to install itself.
const app = join(folder, 'ftorrent.exe');
copyFileSync(built, app);

for (const look of ['light', 'dark']) {
  const env = { ...process.env, FORGE_APPEARANCE: look, FORGE_LOCALE_PREFERENCE: 'en', FORGE_I18N_BASE_URL: 'http://127.0.0.1:9/' };
  const child = spawn(app, [], { env, stdio: 'ignore' });
  const drive = (...commands) => {
    const result = spawnSync(probe, [String(child.pid), ...commands], { encoding: 'utf8', timeout: 30000 });
    console.log(result.stdout);
    if (result.status !== 0) throw new Error(`the probe failed: ${commands.join(' ')}`);
  };
  try {
    drive('wait', '1500', 'dump', 'shot', join(folder, `main-${look}.bmp`));
    // The only button of the toolbar that answers: the last one with just an icon.
    drive('click', '', 'title', 'Preferences', 'wait', '800', 'dump', 'shot', join(folder, `preferences-${look}.bmp`));
  } finally {
    child.kill();
  }
}
