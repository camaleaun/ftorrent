// D10, Confirm removal: the question before one torrent is removed. Nothing is selected yet, so it always asks about one.
import { _n, _x, closeWindow, sprintf, state } from 'forge';
import question from '../../icons/status-warning.svg';
import './ConfirmRemove.css';

const always = state(true);

export default function ConfirmRemove() {
  return (
    <window class="d10-window" title={_x('Remove', 'window title')}>
      <view class="d10-line">
        <icon class="d10-glyph" src={question} />
        <text class="d10-question">{sprintf(_n('Remove %d torrent? The downloaded data stays.', 'Remove %d torrents? The downloaded data stays.', 1), 1)}</text>
      </view>
      <checkbox checked={always}>Always ask</checkbox>
      <view class="d10-space" />
      <view class="d10-buttons">
        <button class="d10-button" primary onClick={closeWindow}>&amp;Yes</button>
        <button class="d10-button" cancel onClick={closeWindow}>&amp;No</button>
      </view>
    </window>
  );
}
