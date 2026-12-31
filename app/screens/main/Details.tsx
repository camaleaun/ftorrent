// The detail tabs (M07 to M13), still empty: nothing can be picked in the list.
import { __, _x, is } from 'forge';
import general from '../../icons/tab-general.svg';
import trackers from '../../icons/tab-trackers.svg';
import peers from '../../icons/tab-peers.svg';
import pieces from '../../icons/tab-pieces.svg';
import files from '../../icons/tab-files.svg';
import speed from '../../icons/tab-speed.svg';
import log from '../../icons/tab-log.svg';
import { details, tab } from './view.ts';
import './Details.css';

export default function Details() {
  return (
    <view class="m07-block" visible={details}>
      <view class="rule" />
      <view class="m07-tabs">
        <radio row group={tab} value="general" icon={general}>{_x('General', 'tab')}</radio>
        <radio row group={tab} value="trackers" icon={trackers}>{_x('Trackers', 'tab')}</radio>
        <radio row group={tab} value="peers" icon={peers}>{_x('Peers', 'tab')}</radio>
        <radio row group={tab} value="pieces" icon={pieces}>{_x('Pieces', 'tab')}</radio>
        <radio row group={tab} value="files" icon={files}>{_x('Files', 'tab')}</radio>
        <radio row group={tab} value="speed" icon={speed}>{_x('Speed', 'tab')}</radio>
        <radio row group={tab} value="log" icon={log}>{_x('Log', 'tab')}</radio>
        <view class="space" />
      </view>
      <view class="m07-page">
        <text class="muted" visible={is(tab, 'general')}>Choose a torrent to see its details.</text>
      </view>
    </view>
  );
}
