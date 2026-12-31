// The rules of the made-up program behind the screens (app/native/simulation.cpp), compiled without forge.
import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const native = fileURLToPath(new URL('../app/native', import.meta.url));
// One that builds with the standard library it finds: a clang++ can be too old for the headers of Visual Studio.
const compiler = ['clang++', 'g++'].find((name) => spawnSync(name, ['-std=c++20', '-fsyntax-only', '-x', 'c++', '-'], { input: '#include <algorithm>\n#include <string>\n' }).status === 0);
const dir = mkdtempSync(join(tmpdir(), 'ftorrent-simulation-'));
const program = join(dir, 'simulation.exe');
after(() => rmSync(dir, { recursive: true, force: true }));

// What the screens get after these actions, from a new start.
function seenAfter(...actions) {
  const { status, stdout, stderr } = spawnSync(program, actions, { encoding: 'utf8' });
  assert.equal(status, 0, stderr);
  return JSON.parse(stdout);
}
const ids = (seen) => seen.torrents.map((row) => row.id).join('');
const row = (seen, id) => {
  const [name, queue, size, done, status, , seeds, peers, down, up, left] = seen.torrents.find((one) => one.id === id).cells;
  return { name, queue, size, done, status, seeds, peers, down, up, left };
};
const queue = (seen) => seen.torrents.map((one) => one.cells[1]);
const enabled = (seen) => ['canStart', 'canPause', 'canStop', 'canMoveUp', 'canMoveDown'].filter((name) => seen[name]);
const counts = (seen) => ['All', 'Downloading', 'Completed', 'Active', 'Inactive'].map((name) => seen[`count${name}`]).join(' ');

describe('given the three made-up torrents', { skip: !compiler && !process.env.CI && 'no C++ compiler' }, () => {
  before(() => {
    assert.ok(compiler, 'no C++ compiler');
    const built = spawnSync(compiler, [
      '-std=c++20', '-Os', '-fno-exceptions', '-fno-rtti', '-Wall', '-Wextra', '-Werror', '-Wmissing-declarations',
      '-I', join(native, 'tests'), join(native, 'simulation.cpp'), join(native, 'tests/print_simulation.cpp'), '-o', program,
    ], { encoding: 'utf8' });
    assert.equal(built.status, 0, built.stderr);
  });

  it('when the app opens, then they are in the order of the queue and nothing is picked', () => {
    const seen = seenAfter();
    assert.equal(ids(seen), 'acb');
    assert.deepEqual(seen.torrents.map((one) => one.cells[4]), ['downloading', 'queued', 'finished']);
    assert.deepEqual(queue(seen), ['1', '2', '']);
    assert.equal(counts(seen), '3 2 1 1 2');
    assert.equal(seen.hasTorrents, true);
    assert.equal(seen.hasPick, false);
    assert.deepEqual(enabled(seen), []);
    assert.equal(seen.done, '');
    for (const list of ['trackers', 'peers', 'pieces', 'files']) assert.deepEqual(seen[list], []);
    for (const one of seen.torrents) assert.match(one.cells[0], /^Made-up /);
  });

  it('when any is picked in any state, then each row has a cell for each column', () => {
    const columns = { torrents: 17, trackers: 6, peers: 10, pieces: 7, files: 7 };
    for (const pick of ['pick:a', 'pick:b', 'pick:c']) {
      for (const then of [[], ['pause'], ['stop'], ['pause', 'start'], ['stop', 'start'], ['start']]) {
        const seen = seenAfter(pick, ...then);
        for (const [list, count] of Object.entries(columns)) {
          for (const one of seen[list]) assert.equal(one.cells.length, count, `${list} ${one.id}`);
          assert.equal(new Set(seen[list].map((one) => one.id)).size, seen[list].length);
        }
        assert.equal(seen.trackers.length, 4);
        assert.notEqual(seen.files.length, 0);
        assert.equal(seen.hasPeers, seen.peers.length > 0);
      }
    }
  });

  it('when one is picked, then the tabs show it and the buttons follow its state', () => {
    const a = seenAfter('pick:a');
    assert.equal(a.hasPick, true);
    assert.deepEqual(enabled(a), ['canPause', 'canStop', 'canMoveDown']);
    assert.deepEqual([a.done, a.timeLeft, a.timeElapsed, a.connectedSeeds], ['35.5%', 'time(8,40)', 'time(5,2)', 'known(36,796)']);
    assert.equal(a.peers.length, 2);
    assert.deepEqual(a.trackers.map((one) => one.cells.slice(0, 2)), [
      ['[DHT]', 'working'], ['local', 'working'], ['exchange', 'working'], ['https://tracker.example.invalid/announce', 'working'],
    ]);
    assert.deepEqual(enabled(seenAfter('pick:b')), ['canStart']);
    assert.deepEqual(enabled(seenAfter('pick:c')), ['canPause', 'canStop', 'canMoveUp']);
  });

  it('when the pick goes away or is unknown, then nothing is picked', () => {
    assert.equal(seenAfter('pick:a', 'pick:').hasPick, false);
    assert.equal(seenAfter('pick:a', 'pick:z').hasPick, false);
  });

  it('when one that downloads is paused, then its speed and time left go away, and starting brings them back', () => {
    const paused = seenAfter('pick:a', 'pause');
    assert.deepEqual(row(paused, 'a'), {
      name: 'Made-up sample Alpha.bin', queue: '*', size: '1.20 GB', done: '35.5%', status: 'paused', seeds: '', peers: '', down: '', up: '', left: '',
    });
    assert.deepEqual([paused.downSpeed, paused.upSpeed, paused.timeLeft, paused.connectedSeeds], ['', '', '', 'known(0,796)']);
    assert.equal(paused.hasPeers, false);
    assert.equal(paused.trackers[0].cells[1], 'off');
    assert.equal(ids(paused), 'acb');
    assert.deepEqual(queue(paused), ['*', '1', '']);
    assert.deepEqual(enabled(paused), ['canStart', 'canStop']);
    assert.equal(counts(paused), '3 2 1 0 3');
    assert.deepEqual(seenAfter('pick:a', 'pause', 'start'), seenAfter('pick:a'));
  });

  it('when one that waits is paused and started, then it downloads', () => {
    const seen = seenAfter('pick:c', 'pause', 'start');
    assert.equal(row(seen, 'c').status, 'downloading');
    assert.notEqual(row(seen, 'c').down, '');
    assert.equal(counts(seen), '3 2 1 2 1');
  });

  it('when one is stopped before the end, then it loses its place, and starting puts it last in the queue', () => {
    const stopped = seenAfter('pick:a', 'stop');
    assert.equal(row(stopped, 'a').status, 'stopped');
    assert.equal(ids(stopped), 'cab');
    assert.deepEqual(queue(stopped), ['1', '', '']);
    assert.deepEqual(enabled(stopped), ['canStart']);
    assert.equal(stopped.done, '35.5%');
    const started = seenAfter('pick:a', 'stop', 'start');
    assert.equal(ids(started), 'cab');
    assert.deepEqual(queue(started), ['1', '2', '']);
    assert.equal(row(started, 'a').status, 'downloading');
  });

  it('when a complete one is started, paused and stopped, then it seeds, waits and is finished again', () => {
    const seeding = seenAfter('pick:b', 'start');
    assert.deepEqual([row(seeding, 'b').status, row(seeding, 'b').queue, row(seeding, 'b').down], ['seeding', '*', '']);
    assert.notEqual(seeding.upSpeed, '');
    assert.equal(seeding.timeLeft, '');
    assert.equal(counts(seeding), '3 2 1 2 1');
    assert.deepEqual(enabled(seeding), ['canPause', 'canStop']);
    const paused = seenAfter('pick:b', 'start', 'pause');
    assert.equal(row(paused, 'b').status, 'paused');
    assert.equal(counts(paused), '3 2 1 1 2');
    assert.deepEqual(seenAfter('pick:b', 'start', 'stop'), seenAfter('pick:b'));
    assert.deepEqual(seenAfter('pick:b', 'start', 'pause', 'stop'), seenAfter('pick:b'));
  });

  it('when one is moved, then it changes places and stays picked, as far as there is a place to go', () => {
    const down = seenAfter('pick:a', 'moveDown');
    assert.equal(ids(down), 'cab');
    assert.deepEqual(queue(down), ['1', '2', '']);
    assert.equal(down.identifier, seenAfter('pick:a').identifier);
    assert.deepEqual(enabled(down), ['canPause', 'canStop', 'canMoveUp']);
    assert.deepEqual(seenAfter('pick:a', 'moveDown', 'moveDown'), down);
    assert.deepEqual(seenAfter('pick:a', 'moveDown', 'moveUp'), seenAfter('pick:a'));
  });

  it('when one without a number is between, then moving goes past it', () => {
    const between = ['pick:b', 'start', 'pick:c', 'stop', 'start'];
    assert.equal(ids(seenAfter(...between)), 'abc');
    assert.deepEqual(queue(seenAfter(...between)), ['1', '*', '2']);
    assert.equal(ids(seenAfter(...between, 'moveUp')), 'cba');
    assert.deepEqual(enabled(seenAfter('pick:c', 'pause', 'pick:a')), ['canPause', 'canStop']);
  });

  it('when an action is not enabled, then it does nothing', () => {
    for (const action of ['start', 'pause', 'stop', 'moveUp', 'moveDown', 'askRemove', 'remove']) {
      assert.deepEqual(seenAfter(action), seenAfter(), action);
    }
    for (const [pick, ...actions] of [['pick:a', 'start', 'moveUp'], ['pick:b', 'pause', 'stop', 'moveUp', 'moveDown'], ['pick:c', 'start', 'moveDown']]) {
      for (const action of actions) assert.deepEqual(seenAfter(pick, action), seenAfter(pick), `${pick} ${action}`);
    }
  });

  it('when one is removed, then its row goes and nothing is picked', () => {
    const seen = seenAfter('pick:a', 'askRemove', 'remove');
    assert.equal(ids(seen), 'cb');
    assert.deepEqual(queue(seen), ['1', '']);
    assert.equal(seen.hasPick, false);
    assert.equal(counts(seen), '2 1 1 0 2');
  });

  it('when another is picked after the question opens, then the one asked about goes and the pick stays', () => {
    const seen = seenAfter('pick:a', 'askRemove', 'pick:b', 'remove');
    assert.equal(ids(seen), 'cb');
    assert.equal(seen.identifier, seenAfter('pick:b').identifier);
  });

  it('when the answer was No, then the next question is about the one picked then', () => {
    assert.equal(ids(seenAfter('pick:a', 'askRemove', 'pick:b', 'askRemove', 'remove')), 'ac');
    assert.equal(ids(seenAfter('pick:a', 'askRemove', 'pick:', 'askRemove', 'remove')), 'acb');
    assert.equal(ids(seenAfter('pick:a', 'askRemove', 'remove', 'remove')), 'cb');
  });

  it('when all are removed, then the list is empty', () => {
    const seen = seenAfter(...['a', 'b', 'c'].flatMap((id) => [`pick:${id}`, 'askRemove', 'remove']));
    assert.equal(seen.hasTorrents, false);
    assert.equal(counts(seen), '0 0 0 0 0');
  });
});
