// The screens and the program behind them (app/native): the names are the same on both sides, and the buttons and menus
// do what they say. What needs forge runs with FORGE_DIR, the folder of a forge checkout.
import { before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const app = join(root, 'app');
const screens = readdirSync(join(app, 'screens'), { recursive: true }).filter((name) => /\.tsx?$/.test(name))
  .map((name) => readFileSync(join(app, 'screens', name), 'utf8')).join('\n');
const header = readFileSync(join(app, 'native/tests/forge_program.hpp'), 'utf8').split('namespace forge_program {')[1];

describe('given the names of the program', () => {
  const declared = (pattern) => [...header.matchAll(pattern)].map((match) => match[1]).sort();
  const used = (pattern) => [...new Set([...screens.matchAll(pattern)].map((match) => match[1]))].sort();
  const kinds = [
    ['rows', /forge::Row> (\w+)\(\);/g, /\bprogramRows\('(\w+)'/g],
    ['picks', /^void (\w+)\(const/gm, /\bonPick: '(\w+)'/g],
    ['flags', /^bool (\w+)\(\);/gm, /\bprogramFlag\('(\w+)'/g],
    ['texts', /^forge::Value (\w+)\(\);/gm, /\bprogramText\('(\w+)'/g],
    ['actions', /^void (\w+)\(\);/gm, /\bcall\('(\w+)'/g],
  ];
  for (const [kind, inHeader, inScreens] of kinds) {
    it(`when the screens ask for ${kind}, then they are the ones the simulation is tested with`, () => {
      assert.notEqual(declared(inHeader).length, 0);
      assert.deepEqual(used(inScreens), declared(inHeader));
    });
  }
});

const forge = process.env.FORGE_DIR && resolve(process.env.FORGE_DIR);

describe('given the app built from the screens', { skip: !forge && 'FORGE_DIR is not set' }, () => {
  let forgeOf;
  let ir;
  const load = async (dir, target) => {
    const built = await forgeOf.buildProjectIr(dir, target);
    assert.deepEqual(built.errors, []);
    return built.ir;
  };
  before(async () => {
    const from = (path) => import(pathToFileURL(join(forge, path)).href);
    forgeOf = { ...await from('src/project/build.ts'), ...await from('src/project/native.ts') };
    ir = await load(app, 'macos');
  });

  const nodesOf = (node) => [node, ...node.children.flatMap(nodesOf)];
  const flagOf = (id, from = ir) => from.flags.find((flag) => flag.id === id);
  // A state as the screens write it: canStart, not(hasPeers), or false for one that is never on.
  const said = (id, from = ir) => {
    const flag = flagOf(id, from);
    if (!flag) return undefined;
    if (flag.derived?.op === 'not') return `not(${said(flag.derived.of, from)})`;
    return flag.program ?? flag.save ?? flag.initial;
  };
  const effectsOf = (node) => (node.on ? ir.handlers.find((handler) => handler.id === node.on.click).effects : [])
    .map(({ op, name, flag }) => [op, name ?? (flag && said(flag))].filter(Boolean).join(' '));
  const acts = (items) => Object.fromEntries(items.map((node) => [node.content.text ?? node.content.value, [said(node.enabledBy), ...effectsOf(node)]]));
  const REMOVE = ['hasPick', 'call askRemove', 'when askRemoveTorrents', 'window confirmRemove', 'else', 'call remove', 'end'];

  it('when the toolbar is used, then each button asks the program, and is on when it says so', () => {
    const tools = nodesOf(ir.root).filter((node) => node.kind === 'button' && node.classes.includes('tool'));
    assert.deepEqual(tools.slice(3, 9).map((node) => [said(node.enabledBy), ...effectsOf(node)]), [
      REMOVE, ['canStart', 'call start'], ['canPause', 'call pause'], ['canStop', 'call stop'],
      ['canMoveUp', 'call moveUp'], ['canMoveDown', 'call moveDown'],
    ]);
  });

  it('when a menu of a torrent is open, then it does the same, and what does nothing yet is off', () => {
    const menus = nodesOf(ir.root).filter((node) => node.kind === 'menu' && node.children.some((item) => item.content?.text === 'Start no&w'));
    assert.equal(menus.length, 2);
    for (const menu of menus) {
      const items = acts(nodesOf(menu).filter((node) => node.kind === 'item'));
      assert.deepEqual(items['&Remove'], REMOVE);
      assert.deepEqual(items['&Start'], ['canStart', 'call start']);
      assert.deepEqual(items['&Pause'], ['canPause', 'call pause']);
      assert.deepEqual(items['S&top'], ['canStop', 'call stop']);
      assert.deepEqual(items['Move &up'], ['canMoveUp', 'call moveUp']);
      assert.deepEqual(items['Move dow&n'], ['canMoveDown', 'call moveDown']);
      assert.deepEqual(items['Propert&ies'], ['hasPick', 'window properties']);
      for (const [name, [enabled, ...effects]] of Object.entries(items)) {
        if (effects.length === 0) assert.equal(enabled, false, name);
      }
    }
  });

  it('when a menu item would only toggle a state that nothing uses, then it is off', () => {
    const all = [ir.root, ...ir.windows.map((window) => window.root)].flatMap(nodesOf);
    const used = new Set([
      ...all.flatMap((node) => [node.visibleBy, node.enabledBy, node.kind !== 'item' && node.checked]),
      ...ir.flags.flatMap((flag) => [flag.derived?.of ?? [], flag.autostart || flag.associate ? flag.id : []].flat()),
      ...ir.handlers.flatMap((handler) => handler.effects.map((effect) => effect.flag)),
    ]);
    const idle = all.filter((node) => node.kind === 'item' && node.checked && !used.has(node.checked) && said(node.enabledBy) !== false);
    assert.deepEqual(idle.map((node) => node.content.text ?? node.content.value), []);
  });

  it('when the question about removing is answered, then Yes keeps the option and removes, and No only closes', () => {
    const window = ir.windows.find((one) => one.name === 'confirmRemove').root;
    const nodes = nodesOf(window);
    assert.equal(said(nodes.find((node) => node.kind === 'checkbox').checked), 'askRemoveTorrents');
    assert.deepEqual(nodes.filter((node) => node.kind === 'button').map(effectsOf), [['save', 'call remove', 'close'], ['close']]);
  });

  it('when nothing is picked, no torrent is left or nobody is connected, then a note says so', () => {
    const shownBy = (text) => {
      const path = [];
      const find = (node) => node.content?.text === text || node.children.some(find) ? (path.push(said(node.visibleBy)), true) : false;
      assert.ok(find(ir.root), text);
      return path.filter((flag) => /has/.test(flag));
    };
    assert.deepEqual(shownBy('Nothing here yet. Add a torrent file or a magnet link to begin.'), ['not(hasTorrents)']);
    assert.deepEqual(shownBy('Choose a torrent to see its details.'), ['not(hasPick)']);
    assert.deepEqual(shownBy('Nobody is connected right now.'), ['not(hasPeers)', 'hasPick']);
  });

  it('when the program gives a state, then the screens have a text for it', () => {
    const texts = (rows) => nodesOf(ir.root).find((node) => node.table?.program === rows).table.columns.map((column) => Object.keys(column.texts ?? {}).join());
    assert.deepEqual(texts('torrents').filter(Boolean), ['downloading,queued,paused,seeding,stopped,finished', 'time']);
    assert.deepEqual(texts('trackers').filter(Boolean), ['local,exchange', 'working,off']);
    assert.deepEqual(texts('pieces').filter(Boolean), ['fast,slow']);
    assert.deepEqual(texts('files').filter(Boolean), ['normal']);
  });

  it('when a torrent is picked, then its details fit the window as it opens, in Portuguese too', () => {
    const [columns] = nodesOf(ir.root).filter((node) => node.classes.includes('m07-columns'));
    const window = ir.root.style.width;
    const beside = 169 + 20;  // the sidebar with its line, and the padding of the details
    const last = window - beside - columns.children.slice(0, -1).reduce((sum, column) => sum + column.style.width + columns.style.gap, 0);
    // The longest texts as macOS draws them: 'Velocidade de download:' and '36 conectados, 796 conhecidos'.
    for (const column of columns.children.slice(0, -1)) for (const line of column.children) assert.ok(line.children[0].style.width >= 156);
    for (const line of columns.children.at(-1).children) {
      const room = last - line.children[0].style.width - line.style.gap;
      assert.ok(room >= 200, `${room} px for the seeds`);
    }
  });

  it('when it is built for a system, then no invented torrent is in the screens', async () => {
    for (const target of ['macos', 'linux', 'windows']) assert.doesNotMatch(JSON.stringify(await load(app, target)), /Made-up|\.invalid/);
    assert.match(JSON.stringify(await load(app, 'web')), /Made-up/);
  });

  it('when the version is final, then the simulation stays out and the screens are of an app without torrents', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'ftorrent-final-'));
    try {
      for (const folder of ['app', 'assets', 'languages', 'LICENSE']) cpSync(join(root, folder), join(dir, folder), { recursive: true });  // the license screen reads it
      const file = join(dir, 'app/package.json');
      const pkg = JSON.parse(readFileSync(file, 'utf8'));
      assert.equal(forgeOf.loadNative(app, pkg.version).files.length, 1);
      const version = pkg.version.split('-')[0];
      writeFileSync(file, JSON.stringify({ ...pkg, version }));
      assert.deepEqual(forgeOf.loadNative(join(dir, 'app'), version), { files: [], errors: [] });
      // The preview, which shows what the app shows when no program says anything.
      const final = await load(join(dir, 'app'), 'web');
      assert.doesNotMatch(JSON.stringify(final), /Made-up|\.invalid/);
      assert.deepEqual(final.flags.filter((flag) => flag.program && flag.initial), []);
      assert.equal(final.flags.find((flag) => said(flag.id, final) === 'not(hasTorrents)').initial, true);
      const counts = final.states.filter((state) => state.program?.name.startsWith('count'));
      assert.deepEqual(counts.map((state) => state.initial.value), ['0', '0', '0', '0', '0']);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
