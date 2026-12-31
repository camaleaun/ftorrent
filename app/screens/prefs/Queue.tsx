// P08, Queue (docs/rea/preferences.md).
import { __, _x, invalid, raw, state } from 'forge';
import Frame from './Frame.tsx';
import { range } from './range.ts';

const active = state(8, { min: 1, max: 100000, save: 'activeTorrents' });
const downloads = state(5, { min: 1, max: 100000, save: 'activeDownloads' });
const ratio = state(150, { min: 0, max: 1000000, save: 'minRatio' });
const minutes = state(0, { min: 0, max: 1000000, save: 'minSeedMinutes' });
const shareFirst = state(false, { save: 'seedFirst' });
const limitUp = state(false, { save: 'goalLimitOn' });
const goalUp = state(4, { min: 0, max: 1000000, save: 'goalUpload' });

export const title = _x('Queue', 'page');

export default function Queue() {
  return (
    <Frame title={title}>
      <group class="pf-group" title={__('At the same time')}>
        <view class="pf-row">
          <text class="pf-fill">Active torrents:</text>
          <input class="pf-number" value={active} />
        </view>
        <text class="pf-error" visible={invalid(active)}>{range(1, 100000)}</text>
        <view class="pf-row">
          <text class="pf-fill">Active downloads:</text>
          <input class="pf-number" value={downloads} />
        </view>
        <text class="pf-error" visible={invalid(downloads)}>{range(1, 100000)}</text>
      </group>
      <group class="pf-group" title={__('How long to share')}>
        <view class="pf-row">
          <text class="pf-fill">Minimum ratio (%):</text>
          <input class="pf-number" value={ratio} />
        </view>
        <text class="pf-error" visible={invalid(ratio)}>{range(0, 1000000)}</text>
        <view class="pf-row">
          <text class="pf-fill">Minimum time (minutes):</text>
          <input class="pf-number" value={minutes} />
        </view>
        <text class="pf-error" visible={invalid(minutes)}>{range(0, 1000000)}</text>
        <checkbox checked={shareFirst}>Sharing comes before downloading</checkbox>
      </group>
      <group class="pf-group" title={__('When the goal is reached')}>
        <view class="pf-row">
          <checkbox class="pf-fill" checked={limitUp}>Limit the upload to (0: stop):</checkbox>
          <input class="pf-number" value={goalUp} enabled={limitUp} />
          <text>{raw('kB/s')}</text>
        </view>
        <text class="pf-error" visible={invalid(goalUp)}>{range(0, 1000000)}</text>
      </group>
    </Frame>
  );
}
