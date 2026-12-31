// M14, the status bar: DHT, download and upload, each with its right-click menu.
import { __, _n, _x, not, sprintf } from 'forge';
import { dht } from '../prefs/BitTorrent.tsx';
import { use } from '../prefs/Scheduler.tsx';
import { DownMenu, UpMenu } from './menus.tsx';
import { statusBar } from './view.ts';
import './StatusBar.css';

function DhtMenu() {
  return (
    <menu>
      <item checked={use}>{__('Use the &scheduler')}</item>
      <item checked={dht}>{__('Use &DHT')}</item>
    </menu>
  );
}

export default function StatusBar() {
  return (
    <view class="m14-block" visible={statusBar}>
      <view class="rule" />
      <view class="m14-bar gray-band">
        <view class="space" />
        <view contextMenu={<DhtMenu />}>
          <text visible={dht}>{sprintf(_n('DHT: %d node', 'DHT: %d nodes', 0), 0)}</text>
          <text visible={not(dht)}>DHT: off</text>
        </view>
        <text contextMenu={<DownMenu />}>{sprintf(_x('D: %s/s T: %s', 'download'), '0.0 kB', '0 B')}</text>
        <text contextMenu={<UpMenu />}>{sprintf(_x('U: %s/s T: %s', 'upload'), '0.0 kB', '0 B')}</text>
      </view>
    </view>
  );
}
