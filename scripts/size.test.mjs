import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('size.mjs', import.meta.url));

function measure(files, ...flags) {
  const dir = mkdtempSync(join(tmpdir(), 'ftorrent-size-'));
  try {
    const paths = Object.entries(files).map(([name, size]) => {
      writeFileSync(join(dir, name), Buffer.alloc(size));
      return join(dir, name);
    });
    return spawnSync(process.execPath, [script, ...flags, ...paths], { encoding: 'utf8' });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe('given the downloaded files of a release', () => {
  it('when a file has exactly 399,736 bytes, then it passes and is listed', () => {
    const result = measure({ 'a.dmg': 399736 });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /\| a\.dmg \| 399,736 \| 0 \|/);
  });

  it('when a file has one byte more, then it fails and says by how much', () => {
    const result = measure({ 'a.dmg': 10, 'b.exe': 399737 });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /b\.exe is 1 byte over 399,736/);
  });

  it('when a format is only reported, then being over does not fail', () => {
    const result = measure({ 'c.AppImage': 500000 }, '--report-only=.AppImage');
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /c\.AppImage .*reported only/);
  });

  it('when the Windows arm64 download passes its own smaller ceiling, then it fails', () => {
    const name = 'ftorrent-2.2.1-windows-arm64.exe';
    assert.equal(measure({ [name]: 345169 }).status, 0);
    const result = measure({ [name]: 345170 });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /windows-arm64\.exe is 1 byte over 345,169/);
  });

  it('when there is nothing to measure, then it fails instead of passing silently', () => {
    assert.equal(measure({}).status, 1);
  });
});
