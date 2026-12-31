// M05, the torrent list: the 17 columns of docs/rea/main-window.md, wide enough for the headers in Portuguese.
// The narrow column after Status has no name yet (X02), and a cell only holds text, so the progress is a number.
import { __, _x, not, programRows } from 'forge';
import { sampleRows } from '../sample.ts';
import { TorrentMenu } from './menus.tsx';
import { hasTorrents } from './view.ts';

const torrents = programRows('torrents', { onPick: 'pickTorrent', preview: sampleRows('torrents') });

// What the program calls each state, and the time left.
const status = {
  downloading: _x('Downloading', 'state'),
  queued: _x('Queued', 'state'),
  paused: _x('Paused', 'state'),
  seeding: _x('Seeding', 'state'),
  stopped: _x('Stopped', 'state'),
  finished: _x('Finished', 'state'),
};
const left = { time: _x('%dm %ds', 'time left') };

type Texts = Record<string, unknown>;
const columns = (statusTexts?: Texts, leftTexts?: Texts) => (
  <>
    <column width={220}>{__('Name')}</column>
    <column width={56} align="end">{_x('Queue', 'column')}</column>
    <column width={72} align="end">{__('Size')}</column>
    <column width={64} align="end">{_x('Done', 'column')}</column>
    <column width={100} texts={statusTexts}>{__('Status')}</column>
    <column width={16} />
    <column width={72} align="end">{__('Seeds')}</column>
    <column width={64} align="end">{_x('Peers', 'column')}</column>
    <column width={170} align="end">{__('Down speed')}</column>
    <column width={160} align="end">{__('Up speed')}</column>
    <column width={112} align="end" texts={leftTexts}>{__('Time left')}</column>
    <column width={72} align="end">{_x('Uploaded', 'column')}</column>
    <column width={76} align="end">{__('Ratio')}</column>
    <column width={112} align="end">{__('Availability')}</column>
    <column width={72}>{_x('Label', 'column')}</column>
    <column width={136}>{_x('Added', 'date')}</column>
    <column width={136}>{_x('Completed', 'date')}</column>
  </>
);

export default function List() {
  return (
    <view class="m05-block">
      <table class="m05-list" rows={torrents} visible={hasTorrents} contextMenu={<TorrentMenu />}>
        {columns(status, left)}
      </table>
      <view class="m01-block" visible={not(hasTorrents)}>
        <table class="m05-empty">{columns()}</table>
        <view class="m05-note">
          <text>{__('Nothing here yet. Add a torrent file or a magnet link to begin.')}</text>
        </view>
      </view>
    </view>
  );
}
