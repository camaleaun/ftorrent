// M08 to M11, the tables of one torrent. A cell only holds text, so the bars of the pieces and of the files are
// percentages.
import { __, _x, choice, is, raw, state } from 'forge';
import { off, openProperties } from './view.ts';

function TrackerMenu() {
  return (
    <menu>
      <item onClick={openProperties}>{__('Add trackers...')}</item>
      <item enabled={off}>{__('Remove the tracker')}</item>
      <item enabled={off}>{__('Update trac&ker')}</item>
    </menu>
  );
}

export function Trackers({ sample }) {
  const row = choice('none');
  const working = sample.state === 'downloading';
  const status = working ? _x('Working', 'tracker') : _x('Turned off', 'tracker');
  const next = working ? '27:14' : '';
  return (
    <table class="m07-table" group={row} contextMenu={<TrackerMenu />}>
      <column width={260}>{__('Name')}</column>
      <column width={130}>{__('Status')}</column>
      <column width={140} align="end">{_x('Next update', 'column')}</column>
      <column width={72} align="end">{__('Seeds')}</column>
      <column width={64} align="end">{_x('Peers', 'column')}</column>
      <column width={90} align="end">{_x('Downloaded', 'column')}</column>
      <row value="dht" cells={['[DHT]', status, '', '', '', '']} />
      <row value="local" cells={[__('[Local discovery]'), status, '', '', '', '']} />
      <row value="exchange" cells={[__('[Peer exchange]'), status, '', '', '', '']} />
      <row value="tracker" cells={['https://tracker.example.invalid/announce', status, next, working ? '796' : '', working ? '303' : '', working ? '12' : '']} />
    </table>
  );
}

export function Peers({ sample }) {
  const row = choice('none');
  return (
    <view class="m07-fill">
      <table class="m07-table" group={row}>
        <column width={130}>{_x('Address', 'column')}</column>
        <column width={130}>{_x('Program', 'column')}</column>
        <column width={60}>{_x('Flags', 'column')}</column>
        <column width={50} align="end">{raw('%')}</column>
        <column width={170} align="end">{__('Down speed')}</column>
        <column width={160} align="end">{__('Up speed')}</column>
        <column width={64} align="end">{_x('Requests', 'column')}</column>
        <column width={80} align="end">{_x('Uploaded', 'column')}</column>
        <column width={80} align="end">{_x('Downloaded', 'column')}</column>
        <column width={140} align="end">{_x('Peer speed', 'column')}</column>
        {sample.peerList.map((cells) => <row value={`p${cells[0]}`} cells={cells} />)}
      </table>
      {sample.peerList.length === 0 && (
        <view class="m07-note">
          <text class="muted">{__('Nobody is connected right now.')}</text>
        </view>
      )}
    </view>
  );
}

export function Pieces({ sample }) {
  const row = choice('none');
  const mode = { fast: _x('fast', 'mode'), slow: _x('slow', 'mode') };
  return (
    <table class="m07-table" group={row}>
      <column width={56} align="end">{_x('Piece', 'column')}</column>
      <column width={80} align="end">{__('Size')}</column>
      <column width={60} align="end">{_x('Blocks', 'column')}</column>
      <column width={200} align="end">{_x('Progress', 'column')}</column>
      <column width={90} align="end">{_x('Completed', 'blocks')}</column>
      <column width={112} align="end">{__('Availability')}</column>
      <column width={60}>{_x('Mode', 'column')}</column>
      {sample.pieceList.map((cells) => <row value={`i${cells[0]}`} cells={[...cells.slice(0, 6), mode[cells[6]]]} />)}
    </table>
  );
}

// The same mark in the menus of every file table, as nothing keeps it yet.
const priority = choice('normal');

function FileMenu({ done }) {
  return (
    <menu>
      <item enabled={done}>{_x('&Open', 'action')}</item>
      <item>{__('Open &folder')}</item>
      <separator />
      <item checked={is(priority, 'high')}>{_x('&High', 'priority')}</item>
      <item checked={is(priority, 'normal')}>{_x('&Normal', 'priority')}</item>
      <item checked={is(priority, 'low')}>{_x('&Low', 'priority')}</item>
      <item checked={is(priority, 'none')}>{_x('Do not download', 'priority')}</item>
    </menu>
  );
}

const always = state(true);

export function Files({ sample }) {
  const row = choice('none');
  return (
    <table class="m07-table" group={row} contextMenu={<FileMenu done={sample.state === 'finished' ? always : off} />}>
      <column width={300}>{_x('Path', 'column')}</column>
      <column width={80} align="end">{__('Size')}</column>
      <column width={72} align="end">{_x('Done', 'column')}</column>
      <column width={60} align="end">{raw('%')}</column>
      <column width={65} align="end">{_x('Pieces', 'column')}</column>
      <column width={120} align="end">{_x('Map', 'column')}</column>
      <column width={90}>{_x('Priority', 'column')}</column>
      {sample.fileList.map((cells, i) => <row value={`n${i}`} cells={[...cells, _x('Normal', 'file priority')]} />)}
    </table>
  );
}
