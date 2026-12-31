// D13, New label: the name of the label. There are no labels yet to compare it with.
import { __, _x, closeWindow, state } from 'forge';
import './NewLabel.css';

const name = state('');

export default function NewLabel() {
  return (
    <window class="d13-window" title={_x('New label', 'window title')}>
      <text>{__('Name of the label:')}</text>
      <input value={name} />
      <view class="d13-buttons">
        <button class="d13-button" primary onClick={closeWindow}>OK</button>
        <button class="d13-button" cancel onClick={closeWindow}>Cancel</button>
      </view>
    </window>
  );
}
