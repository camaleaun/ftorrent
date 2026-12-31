// M17, the question before the app is closed from the menu.
import { closeWindow, quit, raw } from 'forge';
import './QuitQuestion.css';

export default function QuitQuestion() {
  return (
    <window class="m17-window" title={raw('fTorrent')}>
      <text>Close fTorrent? The transfers stop until you open it again.</text>
      <view class="m17-space" />
      <view class="m17-buttons">
        <button class="m17-button" primary onClick={quit}>&amp;Yes</button>
        <button class="m17-button" cancel onClick={closeWindow}>&amp;No</button>
      </view>
    </window>
  );
}
