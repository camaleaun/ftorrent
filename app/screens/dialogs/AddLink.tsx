// D02, Add from a link: the address and nothing else. Nothing is downloaded yet, so the bar stays empty.
import { __, _x, closeWindow, state } from 'forge';
import './AddLink.css';

const address = state('');

export default function AddLink() {
  return (
    <window class="d02-window" title={_x('Add from a link', 'window title')}>
      <text>{__('Address of the torrent or magnet link:')}</text>
      <input value={address} />
      <view class="d02-buttons">
        <button class="d02-button" primary onClick={closeWindow}>OK</button>
        <button class="d02-button" cancel onClick={closeWindow}>Cancel</button>
      </view>
      <progress value={0} />
    </window>
  );
}
