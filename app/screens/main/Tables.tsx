// M08 to M11, the tables of the picked torrent. A cell only holds text, so the bars of the pieces and of the files are
// percentages.
import { __, _x, choice, is, not, programRows, raw } from 'forge';
import { sampleRows } from '../sample.ts';
import { hasPeers, off, openProperties } from './view.ts';

const trackers = programRows('trackers', { preview: sampleRows('trackers') });
const peers = programRows('peers', { preview: sampleRows('peers') });
const pieces = programRows('pieces', { preview: sampleRows('pieces') });
const files = programRows('files', { preview: sampleRows('files') });

// What the program calls each of these.
const trackerName = { local: __('[Local discovery]'), exchange: __('[Peer exchange]') };
const trackerStatus = { working: _x('Working', 'tracker'), off: _x('Turned off', 'tracker') };
const pieceMode = { fast: _x('fast', 'mode'), slow: _x('slow', 'mode') };
const filePriority = { normal: _x('Normal', 'file priority') };

function TrackerMenu() {
  return (
    <menu>
      <item onClick={openProperties}>{__('Add trackers...')}</item>
      <item enabled={off}>{__('Remove the tracker')}</item>
      <item enabled={off}>{__('Update trac&ker')}</item>
    </menu>
  );
}

export function Trackers() {
  return (
    <table class="m07-table" rows={trackers} contextMenu={<TrackerMenu />}>
      <column width={260} texts={trackerName}>{__('Name')}</column>
      <column width={130} texts={trackerStatus}>{__('Status')}</column>
      <column width={140} align="end">{_x('Next update', 'column')}</column>
      <column width={72} align="end">{__('Seeds')}</column>
      <column width={64} align="end">{_x('Peers', 'column')}</column>
      <column width={90} align="end">{_x('Downloaded', 'column')}</column>
    </table>
  );
}

export function Peers() {
  return (
    <view class="m07-fill">
      <table class="m07-table" rows={peers}>
        <column width={130}>{_x('Address', 'column')}</column>
        <column width={130}>{_x('Program', 'column')}</column>
        <column width={60}>{_x('Flags', 'column')}</column>
        <column width={50} align="end">{raw('%')}</column>
        <column width={170} align="end">{__('Down speed')}</column>
        <column width={160} align="end">{__('Up speed')}</column>
        <column width={76} align="end">{_x('Requests', 'column')}</column>
        <column width={80} align="end">{_x('Uploaded', 'column')}</column>
        <column width={96} align="end">{_x('Downloaded', 'column')}</column>
        <column width={140} align="end">{_x('Peer speed', 'column')}</column>
      </table>
      <view class="m07-note" visible={not(hasPeers)}>
        <text class="muted">{__('Nobody is connected right now.')}</text>
      </view>
    </view>
  );
}

export function Pieces() {
  return (
    <table class="m07-table" rows={pieces}>
      <column width={56} align="end">{_x('Piece', 'column')}</column>
      <column width={80} align="end">{__('Size')}</column>
      <column width={60} align="end">{_x('Blocks', 'column')}</column>
      <column width={200} align="end">{_x('Progress', 'column')}</column>
      <column width={90} align="end">{_x('Completed', 'blocks')}</column>
      <column width={112} align="end">{__('Availability')}</column>
      <column width={60} texts={pieceMode}>{_x('Mode', 'column')}</column>
    </table>
  );
}

// Off until there is an engine: nothing keeps the priority of a file yet.
const priority = choice('normal');

function FileMenu() {
  return (
    <menu>
      <item enabled={off}>{_x('&Open', 'action')}</item>
      <item enabled={off}>{__('Open &folder')}</item>
      <separator />
      <item enabled={off} checked={is(priority, 'high')}>{_x('&High', 'priority')}</item>
      <item enabled={off} checked={is(priority, 'normal')}>{_x('&Normal', 'priority')}</item>
      <item enabled={off} checked={is(priority, 'low')}>{_x('&Low', 'priority')}</item>
      <item enabled={off} checked={is(priority, 'none')}>{_x('Do not download', 'priority')}</item>
    </menu>
  );
}

export function Files() {
  return (
    <table class="m07-table" rows={files} contextMenu={<FileMenu />}>
      <column width={300}>{_x('Path', 'column')}</column>
      <column width={80} align="end">{__('Size')}</column>
      <column width={72} align="end">{_x('Done', 'column')}</column>
      <column width={60} align="end">{raw('%')}</column>
      <column width={65} align="end">{_x('Pieces', 'column')}</column>
      <column width={120} align="end">{_x('Map', 'column')}</column>
      <column width={90} texts={filePriority}>{_x('Priority', 'column')}</column>
    </table>
  );
}
