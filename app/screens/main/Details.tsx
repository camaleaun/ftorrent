// M07 to M13, the detail tabs. Each sample torrent has its own views and tables, shown while its row is picked.
import { __, _x, is } from 'forge';
import general from '../../icons/tab-general.svg';
import trackers from '../../icons/tab-trackers.svg';
import peers from '../../icons/tab-peers.svg';
import pieces from '../../icons/tab-pieces.svg';
import files from '../../icons/tab-files.svg';
import speed from '../../icons/tab-speed.svg';
import log from '../../icons/tab-log.svg';
import { samples } from '../sample.ts';
import General from './General.tsx';
import Log from './Log.tsx';
import Speed from './Speed.tsx';
import { Files, Peers, Pieces, Trackers } from './Tables.tsx';
import { details, tab, torrent } from './view.ts';
import './Details.css';

function Chosen({ name, of: Content }) {
  return (
    <view class="m07-fill" visible={is(tab, name)}>
      <view class="m07-note" visible={is(torrent, 'none')}>
        <text class="muted">{__('Choose a torrent to see its details.')}</text>
      </view>
      {samples.map((one) => (
        <view class="m07-fill" visible={is(torrent, one.id)}>
          <Content sample={one} />
        </view>
      ))}
    </view>
  );
}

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
        <Chosen name="general" of={General} />
        <Chosen name="trackers" of={Trackers} />
        <Chosen name="peers" of={Peers} />
        <Chosen name="pieces" of={Pieces} />
        <Chosen name="files" of={Files} />
        <view class="m07-fill" visible={is(tab, 'speed')}>
          <Speed />
        </view>
        <view class="m07-fill" visible={is(tab, 'log')}>
          <Log />
        </view>
      </view>
    </view>
  );
}
