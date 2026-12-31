// M05, the torrent list: the 17 columns of docs/rea/main-window.md, wide enough for the headers in Portuguese.
// The narrow column after Status has no name yet (X02), and a cell only holds text, so the progress is a number.
import { __, _x, raw, sprintf } from 'forge';
import { samples } from '../sample.ts';
import type { Sample } from '../sample.ts';
import { TorrentMenu } from './menus.tsx';
import { torrent } from './view.ts';

const status = { downloading: _x('Downloading', 'state'), finished: _x('Finished', 'state') };

const cells = (one: Sample) => [
  one.name, one.queue, one.size, one.done, status[one.state], '', one.seeds, one.peers, one.down, one.up,
  one.left ? sprintf(_x('%dm %ds', 'time left'), one.left[0], one.left[1]) : '',
  one.uploaded, one.ratio, one.availability, '', one.added, one.completed,
];

export default function List() {
  return (
    <view class="m05-block">
      <table class={samples.length ? 'm05-list' : 'm05-empty'} group={torrent} contextMenu={<TorrentMenu />}>
        <column width={220}>{__('Name')}</column>
        <column width={56} align="end">{_x('Queue', 'column')}</column>
        <column width={72} align="end">{__('Size')}</column>
        <column width={64} align="end">{_x('Done', 'column')}</column>
        <column width={100}>{__('Status')}</column>
        <column width={16} />
        <column width={72} align="end">{__('Seeds')}</column>
        <column width={64} align="end">{_x('Peers', 'column')}</column>
        <column width={170} align="end">{__('Down speed')}</column>
        <column width={160} align="end">{__('Up speed')}</column>
        <column width={112} align="end">{__('Time left')}</column>
        <column width={72} align="end">{_x('Uploaded', 'column')}</column>
        <column width={76} align="end">{__('Ratio')}</column>
        <column width={112} align="end">{__('Availability')}</column>
        <column width={72}>{_x('Label', 'column')}</column>
        <column width={136}>{_x('Added', 'date')}</column>
        <column width={136}>{_x('Completed', 'date')}</column>
        {samples.map((one) => <row value={one.id} cells={cells(one)} />)}
      </table>
      {samples.length === 0 && (
        <view class="m05-note">
          <text>{__('Nothing here yet. Add a torrent file or a magnet link to begin.')}</text>
        </view>
      )}
    </view>
  );
}
