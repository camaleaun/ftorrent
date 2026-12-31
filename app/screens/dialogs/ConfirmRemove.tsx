// D10, Confirm removal: the question before one torrent is removed. The program knows which
// one: the one that was picked when this opened. "Always ask" is the option of the preferences, and No does not keep it.
import { _n, _x, call, closeWindow, saveSettings, sprintf } from 'forge';
import question from '../../icons/status-warning.svg';
import { askRemoveTorrents } from '../prefs/Interface.tsx';
import './ConfirmRemove.css';

const yes = () => {
  saveSettings();
  call('remove');
  closeWindow();
};

export default function ConfirmRemove() {
  return (
    <window class="d10-window" title={_x('Remove', 'window title')}>
      <view class="d10-line">
        <icon class="d10-glyph" src={question} />
        <text class="d10-question">{sprintf(_n('Remove %d torrent? The downloaded data stays.', 'Remove %d torrents? The downloaded data stays.', 1), 1)}</text>
      </view>
      <checkbox checked={askRemoveTorrents}>Always ask</checkbox>
      <view class="d10-space" />
      <view class="d10-buttons">
        <button class="d10-button" primary onClick={yes}>&amp;Yes</button>
        <button class="d10-button" cancel onClick={closeWindow}>&amp;No</button>
      </view>
    </window>
  );
}
