// D07, Speed guide: the speed of the connection and the port. Nothing is tested yet, and the values it would use wait
// for a measurement, so they are dashes.
import { __, _x, choice, closeWindow, invalid, raw, saveSettings, sprintf, state, unsaved } from 'forge';
import './SpeedGuide.css';

const speedOn = state(true, { save: 'guideSpeed' });
const speed = choice('keep', { save: 'guideUpload' });
const location = choice('auto', { save: 'guideLocation' });
const networkOn = state(true, { save: 'guideNetwork' });
const port = state(0, { min: 0, max: 65535, save: 'guidePort' });
const mapping = state(true, { save: 'guideMapping' });
const off = state(false);

const KBITS = [64, 96, 128, 192, 256, 384, 512, 640, 768];
const MBITS = ['1', '1.5', '2', '5', '10', '20', '40', '50', '100'];

const accept = () => {
  saveSettings();
  closeWindow();
};

export default function SpeedGuide() {
  return (
    <window class="d07-window" title={_x('Speed guide', 'window title')}>
      <view class="d07-band gray-band">
        <text class="d07-title">Two steps to a good connection</text>
      </view>
      <view class="d07-rule" />
      <view class="d07-body white-pane">
        <checkbox checked={speedOn}>Speed</checkbox>
        <group class="d07-box" title={__('Speed')} enabled={speedOn}>
          <view class="d07-line">
            <text class="d07-term">Test location:</text>
            <select class="d07-list" group={location}>
              <option value="auto">{__('Automatic')}</option>
            </select>
          </view>
          <view class="d07-line">
            <text class="d07-term">Upload speed of your connection:</text>
            <select class="d07-list" group={speed}>
              <option value="keep">{__('Keep the current values')}</option>
              {KBITS.map((value) => (
                <option value={`k${value}`}>{sprintf(__('%s kbit/s'), String(value))}</option>
              ))}
              {MBITS.map((value) => (
                <option value={`m${value}`}>{sprintf(__('%s Mbit/s'), value)}</option>
              ))}
            </select>
          </view>
          <text class="d07-note">The test uses Measurement Lab, a service of other people. It receives your IP address and makes the results public.</text>
        </group>
        <group class="d07-box" title={__('What fTorrent will use')}>
          <view class="d07-line">
            <text class="d07-half">Upload limit:</text>
            <text class="d07-value">{raw('—')}</text>
            <text class="d07-half">Upload slots:</text>
            <text class="d07-value">{raw('—')}</text>
          </view>
        </group>
        <checkbox checked={networkOn}>Network</checkbox>
        <group class="d07-box" title={__('Network')} enabled={networkOn}>
          <view class="d07-line">
            <text>Port (0: any):</text>
            <input class="d07-port" value={port} />
            <checkbox checked={mapping}>Open the port automatically (recommended)</checkbox>
          </view>
          <text visible={invalid(port)}>{sprintf(__('Type a whole number from %d to %d.'), 0, 65535)}</text>
        </group>
      </view>
      <view class="d07-rule" />
      <view class="d07-footer gray-band">
        <button class="d07-button" cancel onClick={closeWindow}>Cancel</button>
        <view class="d07-space" />
        <button class="d07-wide" enabled={off}>Test the port</button>
        <view class="d07-space" />
        <button class="d07-wide" primary enabled={unsaved()} onClick={accept}>Save and close</button>
      </view>
    </window>
  );
}
