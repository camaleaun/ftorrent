// Measures each downloaded file against the size ceiling: node scripts/size.mjs [--report-only=.ext] <file>...
import { statSync } from 'node:fs';
import { basename } from 'node:path';

const CEILING = 399736; // the reference 2.2.1 client as distributed (docs/rea/README.md)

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
  const exempt = reportOnly.some((extension) => file.endsWith(extension));
  console.log(`| ${basename(file)} | ${number(size)} | ${number(CEILING - size)}${exempt ? ' (reported only)' : ''} |`);
  if (size > CEILING && !exempt) {
    console.error(`size: ${basename(file)} is ${number(size - CEILING)} byte${size - CEILING === 1 ? '' : 's'} over ${number(CEILING)}`);
    failed = true;
  }
}
process.exit(failed ? 1 : 0);
