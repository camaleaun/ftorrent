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
    // An empty text picks the last of the buttons with just an icon: Preferences, after Add, Add link and Create.
    drive('click', '', 'title', 'Preferences', 'wait', '800', 'dump', 'shot', join(folder, `preferences-${look}.bmp`));
    // Every page of the sidebar: its rows are the buttons at the left edge.
    const dump = spawnSync(probe, [String(child.pid), 'title', 'Preferences', 'dump'], { encoding: 'utf8', timeout: 30000 }).stdout.split(/\r?\n/);
    const rows = dump.map((line) => line.split(' ')).filter((part) => part[0] === 'Button' && Number(part[1]) < 24 && Number(part[3]) > 100).map((part) => part.slice(6).join(' '));
    rows.forEach((row, i) => drive('title', 'Preferences', 'tick', row, 'wait', '300', 'dump', 'shot', join(folder, `page-${String(i).padStart(2, '0')}-${look}.bmp`)));
  } finally {
    child.kill();
  }
}
