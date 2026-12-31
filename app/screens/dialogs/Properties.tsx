// D11, Torrent properties: the trackers, limits and goals of one torrent, and the Advanced tab (D12). No torrent is
// read yet, so nothing typed here is kept.
import { __, _x, choice, closeWindow, invalid, is, saveSettings, sprintf, state } from 'forge';
import { range } from '../prefs/range.ts';
import PropertiesAdvanced from './PropertiesAdvanced.tsx';
import './Properties.css';

const tab = choice('general');
const trackers = state('');
const upload = state(0, { min: 0, max: 1000000 });
const download = state(0, { min: 0, max: 1000000 });
const slots = state(0, { min: 0, max: 100000 });
const ownGoal = state(false);
const ratio = state(150, { min: 0, max: 1000000 });
const minutes = state(0, { min: 0, max: 1000000 });
const shareFirst = state(false);
const useDht = state(true);
const exchange = state(true);
const local = state(true);

// A wrong number keeps the window open.
const accept = () => {
  saveSettings();
  closeWindow();
};

export default function Properties() {
  return (
    <window class="d11-window" title={sprintf(_x('%s: properties', 'window title'), 'torrent')}>
      <view class="d11-tabs gray-band">
        <radio row class="d11-tab" group={tab} value="general">{_x('General', 'tab')}</radio>
        <radio row class="d11-tab" group={tab} value="advanced">{_x('Advanced', 'tab')}</radio>
      </view>
      <view class="d11-rule" />
      <view class="d11-body white-pane" visible={is(tab, 'general')}>
        <group class="d11-box" title={__('Trackers (an empty line between groups)')}>
          <input value={trackers} lines={4} />
        </group>
        <group class="d11-box" title={__('Limits for this torrent')}>
          <view class="d11-line">
            <text class="d11-grow">Upload speed (0: default):</text>
            <input class="d11-number" value={upload} />
          </view>
          <text visible={invalid(upload)}>{range(0, 1000000)}</text>
          <view class="d11-line">
            <text class="d11-grow">Download speed (0: default):</text>
            <input class="d11-number" value={download} />
          </view>
          <text visible={invalid(download)}>{range(0, 1000000)}</text>
          <view class="d11-line">
            <text class="d11-grow">Uploads at once (0: default):</text>
            <input class="d11-number" value={slots} />
          </view>
          <text visible={invalid(slots)}>{range(0, 100000)}</text>
        </group>
        <group class="d11-box" title={_x('Queue', 'page')}>
          <checkbox checked={ownGoal}>Use another goal for this torrent</checkbox>
          <view class="d11-line">
            <text class="d11-grow">Minimum ratio (%):</text>
            <input class="d11-number" value={ratio} enabled={ownGoal} />
          </view>
          <text visible={invalid(ratio)}>{range(0, 1000000)}</text>
          <view class="d11-line">
            <text class="d11-grow">Minimum time (minutes):</text>
            <input class="d11-number" value={minutes} enabled={ownGoal} />
          </view>
          <text visible={invalid(minutes)}>{range(0, 1000000)}</text>
        </group>
        <group class="d11-box" title={__('Other options')}>
          <checkbox checked={shareFirst}>First to share</checkbox>
          <checkbox checked={useDht}>Use DHT</checkbox>
          <checkbox checked={exchange}>Exchange peers</checkbox>
          <checkbox checked={local}>Find people in the local network</checkbox>
        </group>
      </view>
      <view class="d11-advanced white-pane" visible={is(tab, 'advanced')}>
        <PropertiesAdvanced />
      </view>
      <view class="d11-rule" />
      <view class="d11-footer gray-band">
        <button class="d11-button" primary onClick={accept}>OK</button>
        <button class="d11-button" cancel onClick={closeWindow}>Cancel</button>
      </view>
    </window>
  );
}
