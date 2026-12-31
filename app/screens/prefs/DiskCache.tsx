// P14, Disk cache (docs/rea/preferences.md). There is no cache yet.
import { __, _x, invalid, sprintf, state } from 'forge';
import Frame from './Frame.tsx';
import './DiskCache.css';

const ownSize = state(false, { save: 'cacheOwnSize' });
const size = state(32, { min: 1, max: 4096, save: 'cacheSize' });
const giveBack = state(true, { save: 'cacheGiveBack' });
const writes = state(true, { save: 'cacheWrites' });
const writeWaiting = state(true, { save: 'cacheWriteWaiting' });
const writeFinished = state(true, { save: 'cacheWriteFinished' });
const reads = state(true, { save: 'cacheReads' });
const notWhileSlow = state(true, { save: 'cacheNotWhileSlow' });
const dropOld = state(true, { save: 'cacheDropOld' });
const grow = state(false, { save: 'cacheGrow' });
const noSystemWrites = state(true, { save: 'cacheNoSystemWrites' });
const noSystemReads = state(true, { save: 'cacheNoSystemReads' });

export const title = _x('Disk cache', 'page');

export default function DiskCache() {
  return (
    <Frame title={title}>
      <text class="p14-note">The cache keeps data in memory so that the disk works less. fTorrent usually decides the size by itself.</text>
      <group class="box" title={__('Size')}>
        <view class="p14-row">
          <checkbox checked={ownSize}>Choose the size (MB):</checkbox>
          <input class="p14-number" value={size} enabled={ownSize} />
        </view>
        <text class="p14-note" visible={invalid(size)}>{sprintf(__('Type a whole number from %d to %d.'), 1, 4096)}</text>
        <checkbox checked={giveBack}>Give the memory back when it is not needed</checkbox>
      </group>
      <group class="box" title={__('Writing')}>
        <checkbox checked={writes}>Keep writes in the cache</checkbox>
        <view class="p14-children">
          <checkbox checked={writeWaiting} enabled={writes}>Write waiting data every 2 minutes</checkbox>
          <checkbox checked={writeFinished} enabled={writes}>Write finished pieces at once</checkbox>
        </view>
        <only windows>
          <checkbox checked={noSystemWrites}>Do not use the Windows cache for writes</checkbox>
        </only>
      </group>
      <group class="box" title={__('Reading')}>
        <checkbox checked={reads}>Keep reads in the cache</checkbox>
        <view class="p14-children">
          <checkbox checked={notWhileSlow} enabled={reads}>Not while the upload is slow</checkbox>
          <checkbox checked={dropOld} enabled={reads}>Drop old data</checkbox>
          <checkbox checked={grow} enabled={reads}>Grow when the cache is too small</checkbox>
        </view>
        <only windows>
          <checkbox checked={noSystemReads}>Do not use the Windows cache for reads</checkbox>
        </only>
      </group>
    </Frame>
  );
}
