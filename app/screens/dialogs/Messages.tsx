// D14, Messages of the app. Help > Check for updates opens it; nothing looks for updates yet, and it says so.
import { closeWindow, raw } from 'forge';
import './Messages.css';

export default function Messages() {
  return (
    <window class="d14-window" title={raw('fTorrent')}>
      <text class="d14-text">fTorrent does not look for updates yet.</text>
      <view class="d14-space" />
      <view class="d14-buttons">
        <button class="d14-button" primary cancel onClick={closeWindow}>OK</button>
      </view>
    </window>
  );
}
