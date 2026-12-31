// M19, Floating transfer bar: the progress of one torrent. There is no engine, so the speeds are dashes.
import { closeWindow, raw } from 'forge';
import './TransferBar.css';

export default function TransferBar() {
  return (
    <window class="m19-window" title={raw('fTorrent')}>
      <view class="m19-line">
        <text class="m19-name">{raw('torrent')}</text>
        <text>{raw('0%')}</text>
      </view>
      <progress value={0} />
      <view class="m19-line">
        <text class="m19-name">{raw('↓ —   ↑ —')}</text>
        <button class="m19-button" cancel onClick={closeWindow}>Close</button>
      </view>
    </window>
  );
}
