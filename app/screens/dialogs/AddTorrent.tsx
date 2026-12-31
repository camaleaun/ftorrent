// D01, Add torrent: where to save it and what is inside. No torrent is read yet, so the values are dashes and the list
// of files is an empty area until there are tables.
import { __, _n, _x, choice, closeWindow, raw, sprintf, state } from 'forge';
import './AddTorrent.css';

const folder = state('');
const skipCheck = state(false);
const startNow = state(true);
const first = state(false);
const label = choice('none');
const hide = state(false);
const off = state(false);

export default function AddTorrent() {
  return (
    <window class="d01-window" title={sprintf(_x('Add %s', 'window title'), 'torrent')}>
      <view class="d01-body white-pane">
        <group class="d01-box" title={__('Save in')}>
          <view class="d01-line">
            <input class="d01-grow" value={folder} />
            <button enabled={off}>Browse...</button>
          </view>
          <view class="d01-line">
            <view class="d01-column">
              <checkbox checked={skipCheck}>Do not check existing data</checkbox>
              <checkbox checked={startNow}>Start when added</checkbox>
            </view>
            <view class="d01-column">
              <view class="d01-line">
                <text>Label:</text>
                <select class="d01-grow" group={label}>
                  <option value="none">{__('No label')}</option>
                </select>
              </view>
              <checkbox checked={first}>Put first in the queue</checkbox>
            </view>
          </view>
        </group>
        <group class="d01-box" title={__('Contents')}>
          <view class="d01-line">
            <text class="d01-term">Name:</text>
            <text>{raw('—')}</text>
          </view>
          <view class="d01-line">
            <text class="d01-term">Comment:</text>
            <text>{raw('—')}</text>
          </view>
          <view class="d01-line">
            <text class="d01-term">Size:</text>
            <text>{sprintf(__('%s (free on the disk: %s)'), '—', '—')}</text>
          </view>
          <view class="d01-line">
            <text class="d01-term">Date:</text>
            <text>{raw('—')}</text>
            <view class="d01-space" />
            <button enabled={off}>{_x('All', 'files')}</button>
            <button enabled={off}>{_x('None', 'files')}</button>
          </view>
        </group>
        <view class="d01-head gray-band">
          <text class="d01-grow">Name</text>
          <text class="d01-size">Size</text>
        </view>
        <view class="d01-list" />
        <text>{sprintf(_n('%d file chosen', '%d files chosen', 0), 0)}</text>
      </view>
      <view class="d01-rule" />
      <view class="d01-footer gray-band">
        <view class="d01-line">
          <button class="d01-wide" enabled={off}>Advanced...</button>
          <view class="d01-space" />
          <button class="d01-button" primary onClick={closeWindow}>OK</button>
          <button class="d01-button" cancel onClick={closeWindow}>Cancel</button>
        </view>
        <checkbox checked={hide}>Do not show this window again</checkbox>
      </view>
    </window>
  );
}
