// P05, Bandwidth (docs/rea/preferences.md).
import { __, invalid, raw, state } from 'forge';
import Frame from './Frame.tsx';
import { range } from './range.ts';

const maxUp = state(0, { min: 0, max: 1000000, save: 'maxUpload' });
const otherUpOn = state(false, { save: 'otherUploadOn' });
const otherUp = state(0, { min: 0, max: 1000000, save: 'otherUpload' });
const maxDown = state(0, { min: 0, max: 1000000, save: 'maxDownload' });
const overhead = state(false, { save: 'countOverhead' });
const limitUtp = state(true, { save: 'limitUtp' });
const stopInUse = state(false, { save: 'stopWhileInUse' });
const total = state(200, { min: 1, max: 65535, save: 'connections' });
const perTorrent = state(50, { min: 1, max: 65535, save: 'connectionsPerTorrent' });
const slots = state(4, { min: 1, max: 1000, save: 'uploadSlots' });
const extraSlots = state(true, { save: 'extraUploadSlots' });

export const title = __('Bandwidth');

export default function Bandwidth() {
  return (
    <Frame title={title}>
      <group class="pf-group" title={__('Upload')}>
        <view class="pf-row">
          <text class="pf-fill">Maximum upload speed (0: no limit):</text>
          <input class="pf-number" value={maxUp} />
          <text>{raw('kB/s')}</text>
        </view>
        <text class="pf-error" visible={invalid(maxUp)}>{range(0, 1000000)}</text>
        <view class="pf-row">
          <checkbox class="pf-fill" checked={otherUpOn}>Another upload limit when nothing is downloading:</checkbox>
          <input class="pf-number" value={otherUp} enabled={otherUpOn} />
          <text>{raw('kB/s')}</text>
        </view>
        <text class="pf-error" visible={invalid(otherUp)}>{range(0, 1000000)}</text>
      </group>
      <group class="pf-group" title={__('Download')}>
        <view class="pf-row">
          <text class="pf-fill">Maximum download speed (0: no limit):</text>
          <input class="pf-number" value={maxDown} />
          <text>{raw('kB/s')}</text>
        </view>
        <text class="pf-error" visible={invalid(maxDown)}>{range(0, 1000000)}</text>
      </group>
      <group class="pf-group" title={__('What counts')}>
        <checkbox checked={overhead}>Count the cost of the protocol in the limits</checkbox>
        <checkbox checked={limitUtp}>Limit uTP connections too</checkbox>
        <checkbox checked={stopInUse}>Stop transfers while I use the computer</checkbox>
      </group>
      <group class="pf-group" title={__('Connections')}>
        <view class="pf-row">
          <text class="pf-fill">Connections in total:</text>
          <input class="pf-number" value={total} />
        </view>
        <text class="pf-error" visible={invalid(total)}>{range(1, 65535)}</text>
        <view class="pf-row">
          <text class="pf-fill">Connections for each torrent:</text>
          <input class="pf-number" value={perTorrent} />
        </view>
        <text class="pf-error" visible={invalid(perTorrent)}>{range(1, 65535)}</text>
        <view class="pf-row">
          <text class="pf-fill">Uploads at once for each torrent:</text>
          <input class="pf-number" value={slots} />
        </view>
        <text class="pf-error" visible={invalid(slots)}>{range(1, 1000)}</text>
        <checkbox checked={extraSlots}>Allow more uploads when there is speed left over</checkbox>
      </group>
    </Frame>
  );
}
