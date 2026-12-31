// Measures each downloaded file against the size ceiling: node scripts/size.mjs [--report-only=.ext] <file>...
import { statSync } from 'node:fs';
import { basename } from 'node:path';

const CEILING = 399736; // the reference 2.2.1 client as distributed (docs/rea/README.md)
// Windows on arm64 measures 139,264 bytes where x86_64 measures 161,280: its ceiling keeps that proportion.
const SMALLER = [['-windows-arm64.exe', 345169]];
const ceilingOf = (file) => SMALLER.find(([end]) => file.endsWith(end))?.[1] ?? CEILING;

const args = process.argv.slice(2);
const reportOnly = args.filter((arg) => arg.startsWith('--report-only=')).map((arg) => arg.slice('--report-only='.length));
const files = args.filter((arg) => !arg.startsWith('--'));
const number = (value) => value.toLocaleString('en-US');

if (files.length === 0) {
  console.error('size: no file to measure');
  process.exit(1);
}

let failed = false;
console.log('| File | Bytes | Left |\n|---|---|---|');
for (const file of files) {
  const size = statSync(file).size;
  const ceiling = ceilingOf(file);
  const exempt = reportOnly.some((extension) => file.endsWith(extension));
  console.log(`| ${basename(file)} | ${number(size)} | ${number(ceiling - size)}${exempt ? ' (reported only)' : ''} |`);
  if (size > ceiling && !exempt) {
    console.error(`size: ${basename(file)} is ${number(size - ceiling)} byte${size - ceiling === 1 ? '' : 's'} over ${number(ceiling)}`);
    failed = true;
  }
}
process.exit(failed ? 1 : 0);
