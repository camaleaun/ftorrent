// M13: the lines of the log, with its menu. There is no log yet: release candidates show one invented line.
import { __, choice, raw, sprintf, state } from 'forge';
import { samples, version } from '../sample.ts';
import { off } from './view.ts';

const peers = state(false);
const errors = state(true);
const verbose = state(false);
const line = choice('none');

function LogMenu() {
  return (
    <menu>
      <item enabled={off} checked={peers}>{__('Log &peers')}</item>
      <item enabled={off} checked={errors}>{__('Log &errors')}</item>
      <item enabled={off} checked={verbose}>{__('Log de&tails')}</item>
      <separator />
      <item enabled={off}>{__('&Copy')}</item>
      <item enabled={off}>{__('&Save to a file...')}</item>
      <separator />
      <item enabled={off}>{__('Log DHT &nodes')}</item>
      <item enabled={off}>{__('Log DHT &items')}</item>
      <item enabled={off}>{__('Log &memory use')}</item>
      <separator />
      <item enabled={off}>{__('C&lear the log')}</item>
    </menu>
  );
}

export default function Log() {
  return (
    <table class="m07-table" group={line} contextMenu={<LogMenu />}>
      <column width={170} />
      <column width={500} />
      {samples && <row value="start" cells={['[2026-12-31 09:00:00]', sprintf(__('fTorrent %s started'), version)]} />}
    </table>
  );
}
