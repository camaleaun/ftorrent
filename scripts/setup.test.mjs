// The screens of the first run and of the installer: what each system shows, in which order, and what the buttons do.
// It runs with FORGE_DIR, the folder of a forge checkout: FORGE_DIR=../forge node --test scripts/setup.test.mjs
import { before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const forge = process.env.FORGE_DIR && resolve(process.env.FORGE_DIR);
const nodesOf = (node) => [node, ...node.children.flatMap(nodesOf)];
const said = (text) => text?.text ?? text?.value;
const textOf = (node) => said(node.content);

describe('given the setup screens', { skip: !forge && 'FORGE_DIR is not set' }, () => {
  const of = {};
  before(async () => {
    const { buildProjectIr } = await import(pathToFileURL(join(forge, 'src/project/build.ts')).href);
    for (const target of ['macos', 'linux', 'windows', 'web']) {
      const { ir, errors } = await buildProjectIr(join(root, 'app'), target);
      assert.deepEqual(errors, []);
      const steps = nodesOf(ir.setup).filter((node) => node.kind === 'step');
      of[target] = {
        ir,
        ids: steps.map((step) => step.id),
        step: (id) => nodesOf(steps.find((step) => step.id === id)),
        effects: (node) => (node.on ? ir.handlers.find((handler) => handler.id === node.on.click).effects : [])
          .map(({ op, to }) => (op === 'go' ? (to.step ?? to) : op)).join(' '),
        flag: (id) => ir.flags.find((flag) => flag.id === id),
      };
    }
  });
  const buttons = ({ step, effects }, id) => Object.fromEntries(step(id).filter((node) => node.kind === 'button').map((node) => [textOf(node), effects(node)]));
  const boxes = ({ step, flag }, id) => Object.fromEntries(step(id).filter((node) => node.kind === 'checkbox')
    .map((node) => [textOf(node), { on: flag(node.checked).initial, usable: node.enabledBy === undefined, save: flag(node.checked).save }]));

  it('when a system shows them, then they come in this order, and the ones forge cannot serve yet are only in the preview', () => {
    const first = ['language', 'welcome', 'warning', 'licence'];
    assert.deepEqual(of.macos.ids, [...first, 'system']);
    assert.deepEqual(of.linux.ids, [...first, 'system']);
    assert.deepEqual(of.windows.ids, [...first, 'location', 'system']);
    assert.deepEqual(of.web.ids, [...first, 'location', 'system', 'installing', 'installFailed', 'stillOpen', 'updating', 'installed', 'removing', 'removed']);
  });

  it('when the licence is open, then it is the LICENSE file word by word, it scrolls and it can be accepted at once', () => {
    const words = (text) => text.split(/\s+/).filter(Boolean).join(' ');
    for (const target of ['macos', 'linux', 'windows', 'web']) {
      const licence = of[target].step('licence');
      const box = licence.find((node) => node.style.overflow === 'scroll');
      assert.equal(words(nodesOf(box).filter((node) => node.kind === 'text').map(textOf).join(' ')), words(readFileSync(join(root, 'LICENSE'), 'utf8')));
      assert.deepEqual(buttons(of[target], 'licence'), { '&Back': 'back', 'I &accept': 'next', Cancel: 'quit' });
      const accept = licence.find((node) => textOf(node) === 'I &accept');
      assert.equal(accept.primary, true);
      assert.equal(accept.enabledBy, undefined);
    }
  });

  it('when Windows shows where it installs, then what cannot be chosen yet says what happens and cannot be changed', () => {
    assert.deepEqual(boxes(of.windows, 'location'), {
      'Add to the Start menu': { on: true, usable: false, save: undefined },
      'Add a desktop icon': { on: true, usable: false, save: undefined },
    });
    assert.deepEqual(boxes(of.windows, 'system'), {
      'Allow incoming connections in the Windows firewall (asks for an administrator)': { on: true, usable: false, save: undefined },
      'Start with the computer': { on: false, usable: false, save: undefined },
      'Open torrent files and magnet links with fTorrent': { on: false, usable: false, save: undefined },
    });
    assert.deepEqual(buttons(of.windows, 'location'), { '&Back': 'back', '&Next': 'next', Cancel: 'quit' });
    assert.deepEqual(buttons(of.windows, 'system'), { '&Back': 'back', '&Install': 'finish', Cancel: 'quit' });
  });

  it('when macOS and Linux show the system options, then they can be changed and Finish ends the screens', () => {
    for (const target of ['macos', 'linux']) {
      assert.deepEqual(boxes(of[target], 'system'), {
        'Start with the computer': { on: false, usable: true, save: 'startWithSystem' },
        'Open torrent files and magnet links with fTorrent': { on: false, usable: true, save: 'isDefault' },
      });
      assert.deepEqual(buttons(of[target], 'system'), { '&Back': 'back', '&Finish': 'finish', Cancel: 'quit' });
    }
  });

  it('when the preview is open, then every control of the installer can be used', () => {
    assert.deepEqual(Object.values(boxes(of.web, 'location')).map(({ on, usable }) => [on, usable]), [[true, true], [true, true], [true, true]]);
    assert.deepEqual(Object.values(boxes(of.web, 'system')).map(({ on, usable }) => [on, usable]), [[true, true], [false, true], [false, true], [false, true]]);
    const location = of.web.step('location');
    assert.equal(location.find((node) => textOf(node) === 'Browse...').choose.what, 'folder');
    assert.ok(location.some((node) => node.kind === 'input'));
  });

  it('when the preview is clicked through, then every screen can be reached from the first one', () => {
    const { ids, step, effects } = of.web;
    const seen = new Set();
    const visit = (id) => {
      if (id === undefined || seen.has(id)) return;
      seen.add(id);
      for (const node of step(id)) {
        for (const to of effects(node).split(' ')) visit(to === 'next' ? ids[ids.indexOf(id) + 1] : ids.includes(to) ? to : undefined);
      }
    };
    visit(ids[0]);
    assert.deepEqual([...seen].sort(), [...ids].sort());
  });

  it('when it installs, then no button of the page can be pressed', () => {
    const labels = ['&Back', '&Install', 'Cancel'];
    const found = of.web.step('installing').filter((node) => labels.includes(textOf(node)));
    assert.deepEqual(found.map((node) => [textOf(node), node.enabledBy && of.web.flag(node.enabledBy).initial]), labels.map((label) => [label, false]));
  });

  it('when any screen is open, then it has one button for Enter and one for Esc', () => {
    for (const target of Object.values(of)) {
      for (const id of target.ids) {
        const count = (key) => target.step(id).filter((node) => node[key] === true).length;
        assert.deepEqual([id, count('primary'), count('cancel')], [id, 1, 1]);
      }
    }
  });
});
